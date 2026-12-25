/**
 * Long sand slopes he goes down on his heels, faster and faster, with the cloth racing beside him.
 * The slopes run north (−Z). OWNER: World.
 */
import * as THREE from 'three';
import { DEFAULT_FRAMING } from '../core/defaults';
import type { CameraFraming, GameContext, ITerrain } from '../core/types';

export interface Slope {
  minX: number;
  maxX: number;
  /** z of the top and the bottom (bottom < top). */
  top: number;
  bottom: number;
}

const GRAINS = 220;
const LIFE = 1.25;
const VERT = /* glsl */ `
attribute float aAge;
uniform float uScale;
varying float vFade;
void main() {
  vec4 v = modelViewMatrix * vec4(position, 1.0);
  vFade = aAge >= 1.0 ? 0.0 : (1.0 - aAge) * smoothstep(0.0, 0.12, aAge);
  gl_PointSize = uScale * (0.16 + 0.75 * aAge) / max(1.0, -v.z);
  gl_Position = projectionMatrix * v;
}`;
const FRAG = /* glsl */ `
uniform vec3 uColor;
varying float vFade;
void main() {
  float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5)) * vFade * 0.5;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const FASTEST = 14.5;

export class SandSlide {
  readonly spray: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  /** m/s now; 0 when he is on his feet. */
  speed = 0;
  private readonly racer = new THREE.Object3D();
  private racing = false;
  private side = 1;
  private cursor = 0;
  private owed = 0;
  private readonly at = Array.from({ length: GRAINS }, () => new THREE.Vector3());
  private readonly go = Array.from({ length: GRAINS }, () => new THREE.Vector3());
  private readonly age = new Float32Array(GRAINS).fill(9);

  constructor(
    private readonly ctx: GameContext,
    private readonly terrain: ITerrain,
    private readonly slopes: readonly Slope[],
    color: THREE.ColorRepresentation,
    private readonly home: Partial<CameraFraming> = {},
  ) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(GRAINS * 3), 3));
    geometry.setAttribute('aAge', new THREE.BufferAttribute(new Float32Array(GRAINS).fill(1), 1));
    this.spray = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({ uniforms: { uColor: { value: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.18) }, uScale: { value: 900 } }, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false }),
    );
    this.spray.frustumCulled = false;
    this.write();
  }

  get active(): boolean {
    return this.speed > 0;
  }

  update(dt: number, elapsed: number, push: THREE.Vector3): void {
    const { player, camera, cloth } = this.ctx;
    const p = player.position;
    const slope = this.slopes.find((s) => p.x > s.minX && p.x < s.maxX && p.z < s.top && p.z > s.bottom);
    // metres down for each metre north, over a body length
    const fall = (this.terrain.heightAt(p.x, p.z + 0.8) - this.terrain.heightAt(p.x, p.z - 0.8)) / 1.6;
    if (this.speed === 0) {
      if (slope && fall > 0.24 && player.controlEnabled && !player.airborne && player.velocity.z < -1.2 && !camera.inShot) {
        this.speed = 3;
        this.side = p.x > (slope.minX + slope.maxX) / 2 ? -1 : 1;
        camera.setFraming({ distance: 21, pitch: THREE.MathUtils.degToRad(27), lookAhead: 0.6 }, 1.4);
        this.ctx.audio.play('gust', { position: p, volume: 0.5 });
        if (!cloth.worn && cloth.position.distanceTo(p) < 70) {
          this.racing = true;
          this.place(elapsed);
          cloth.holdAt(this.racer);
        }
      }
    } else {
      // holding back digs his heels in
      const braking = this.ctx.input.move.y < -0.5 ? 7 : 0;
      const gain = slope ? 15 * Math.max(0, fall - 0.09) : 0;
      this.speed = Math.min(FASTEST, this.speed + (gain - 1.6 - (fall < 0.12 ? 9 : 0) - braking) * dt);
      if (this.speed < 2.2 || player.airborne || !player.controlEnabled) this.stop();
    }
    if (this.speed > 0) {
      player.carriage = 'slide';
      push.z -= this.speed;
      this.place(elapsed);
      this.owed += dt * this.speed * 13;
      while (this.owed > 1) {
        this.owed--;
        const k = this.cursor++ % GRAINS;
        const s = Math.random() < 0.5 ? -1 : 1;
        this.at[k].set(p.x + s * 0.3, p.y + 0.1, p.z + 0.2);
        this.go[k].set(s * (0.6 + Math.random() * 2), 1 + Math.random() * 1.8, -this.speed * 0.35);
        this.age[k] = 0;
      }
    }
    for (let i = 0; i < GRAINS; i++) {
      if (this.age[i] > LIFE) continue;
      this.age[i] += dt;
      this.go[i].y -= 5 * dt;
      this.at[i].addScaledVector(this.go[i], dt);
    }
    this.write();
  }

  private place(elapsed: number): void {
    const p = this.ctx.player.position;
    this.racer.position.set(p.x + this.side * (2.6 + 0.7 * Math.sin(elapsed * 1.9)), p.y + 1.7 + 0.5 * Math.sin(elapsed * 2.7), p.z - 2.4 - 1.2 * Math.sin(elapsed * 1.3));
  }

  private stop(): void {
    this.speed = 0;
    this.ctx.player.carriage = 'none';
    this.ctx.camera.setFraming({ distance: DEFAULT_FRAMING.distance, pitch: DEFAULT_FRAMING.pitch, lookAhead: DEFAULT_FRAMING.lookAhead, ...this.home }, 2.6);
    if (this.racing) this.ctx.cloth.holdAt(null);
    this.racing = false;
  }

  private write(): void {
    const at = this.spray.geometry.getAttribute('position') as THREE.BufferAttribute;
    const age = this.spray.geometry.getAttribute('aAge') as THREE.BufferAttribute;
    let alive = false;
    for (let i = 0; i < GRAINS; i++) {
      at.setXYZ(i, this.at[i].x, this.at[i].y, this.at[i].z);
      age.setX(i, Math.min(1, this.age[i] / LIFE));
      alive ||= this.age[i] < LIFE;
    }
    at.needsUpdate = age.needsUpdate = true;
    this.spray.visible = alive;
  }

  dispose(): void {
    if (this.active) this.stop();
    this.spray.geometry.dispose();
    this.spray.material.dispose();
  }
}
