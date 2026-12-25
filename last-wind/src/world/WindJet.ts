/** A gap in the rock that breathes: a hard side wind, then a rest. Get caught in it and it throws him back. OWNER: World. */
import * as THREE from 'three';
import type { GameContext } from '../core/types';

const FRAG = /* glsl */ `
uniform float uTime;
uniform float uAmount;
uniform vec3 uColor;
varying vec2 vUv;
float hash(float n) { return fract(sin(n * 78.233) * 43758.5453); }
void main() {
  float lane = floor(vUv.y * 26.0);
  float r = hash(lane + 3.0);
  float run = fract(vUv.x * (0.7 + 0.5 * r) - uTime * (1.5 + 1.3 * r) + r * 9.0);
  float streak = smoothstep(0.0, 0.55, run) * smoothstep(1.0, 0.8, run);
  float across = abs(fract(vUv.y * 26.0) - 0.5);
  streak *= smoothstep(0.5, 0.1, across) * step(0.35, hash(lane * 1.7 + 11.0));
  float haze = 0.22 * smoothstep(0.5, 0.15, abs(vUv.y - 0.5));
  float ends = smoothstep(0.0, 0.06, vUv.x) * smoothstep(1.0, 0.55, vUv.x) * smoothstep(0.5, 0.36, abs(vUv.y - 0.5));
  gl_FragColor = vec4(uColor, (streak * 0.75 + haze) * ends * uAmount);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface WindJetOptions {
  /** Where it comes out of the rock, and where it blows (heading). */
  from: THREE.Vector3;
  heading: number;
  length: number;
  width: number;
  /** Metres per second at full blast. */
  power: number;
  /** Seconds blowing, seconds resting, and where in the cycle it starts. */
  blow: number;
  rest: number;
  phase: number;
  color: THREE.ColorRepresentation;
}

export class WindJet {
  readonly group = new THREE.Group();
  /** 0..1 now. */
  amount = 0;
  /** 0..1: how much of it is on him this frame. */
  onPlayer = 0;
  private clock: number;
  private readonly material: THREE.ShaderMaterial;
  private readonly plane: THREE.PlaneGeometry;
  private readonly dir: THREE.Vector3;
  private blowing = false;

  constructor(private readonly ctx: GameContext, private readonly o: WindJetOptions) {
    this.clock = o.phase;
    this.dir = new THREE.Vector3(Math.sin(o.heading), 0, Math.cos(o.heading));
    this.material = new THREE.ShaderMaterial({
      uniforms: { uTime: ctx.wind.uniforms.uTime, uAmount: { value: 0 }, uColor: { value: new THREE.Color(o.color) } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    // u runs with the wind, v across it
    this.plane = new THREE.PlaneGeometry(o.length, o.width);
    this.plane.rotateX(-Math.PI / 2);
    this.plane.translate(o.length / 2, 0, 0);
    for (const y of [0.35, 1.05, 1.8]) {
      const sheet = new THREE.Mesh(this.plane, this.material);
      sheet.position.y = y;
      sheet.renderOrder = 12;
      this.group.add(sheet);
    }
    this.group.position.copy(o.from);
    this.group.rotation.y = o.heading - Math.PI / 2;
  }

  update(dt: number, push: THREE.Vector3): void {
    const { blow, rest } = this.o;
    this.clock = (this.clock + dt) % (blow + rest);
    const on = this.clock < blow;
    // it draws breath a moment before: thin dust, no push yet
    const breath = this.clock > blow + rest - 0.7 ? 0.22 : 0;
    this.amount += ((on ? 1 : breath) - this.amount) * Math.min(1, dt * (on ? 9 : 5));
    this.material.uniforms.uAmount.value = this.amount;
    this.group.visible = this.amount > 0.02;
    const p = this.ctx.player.position;
    const dx = p.x - this.o.from.x;
    const dz = p.z - this.o.from.z;
    if (on && !this.blowing && Math.hypot(dx, dz) < 34) this.ctx.audio.play('gust', { position: this.o.from, volume: 0.5 });
    this.blowing = on;
    const along = dx * this.dir.x + dz * this.dir.z;
    const across = Math.abs(dx * this.dir.z - dz * this.dir.x);
    this.onPlayer = 0;
    if (on && Math.abs(p.y - this.o.from.y) < 8 && along > -0.5 && along < this.o.length && across < this.o.width / 2) {
      this.onPlayer = this.amount;
      push.addScaledVector(this.dir, this.o.power * this.amount);
    }
  }

  dispose(): void {
    this.material.dispose();
    this.plane.dispose();
  }
}
