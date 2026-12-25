/**
 * Lightning in the sandstorm. For the length of one flash it shows what is standing out there: figures as
 * tall as towers, and their shadows thrown across the sand. OWNER: World.
 */
import * as THREE from 'three';
import type { GameContext, ITerrain } from '../core/types';
import { createRng } from '../core/math';

const FW = 384;
const FH = 512;
/** Where the feet stand across the picture, and how tall the figure is in it. */
const FOOT = 0.4;

/** One hooded figure, robe to the ground, long strips of cloth streaming off its shoulders. Feet lost in the dust. */
function paintFigure(seed: number): THREE.CanvasTexture {
  const r = createRng(seed);
  const canvas = document.createElement('canvas');
  canvas.width = FW;
  canvas.height = FH;
  const g = canvas.getContext('2d');
  if (g) {
    const X = (x: number): number => (FOOT + x * 0.92) * FW;
    const Y = (y: number): number => FH * (0.985 - y * 0.95);
    const lean = (r() - 0.5) * 0.05;
    const k = 0.85 + r() * 0.35;
    g.fillStyle = '#fff';
    g.filter = 'blur(1.6px)';
    // the robe
    g.beginPath();
    g.moveTo(X(-0.17 * k), Y(0));
    g.bezierCurveTo(X(-0.1 * k), Y(0.3), X(-0.105 * k + lean), Y(0.55), X(-0.088 * k + lean), Y(0.74));
    g.quadraticCurveTo(X(-0.08 * k + lean), Y(0.82), X(-0.03 + lean), Y(0.845));
    // the hood, bent forward
    g.bezierCurveTo(X(-0.062 + lean), Y(0.9), X(-0.05 + lean), Y(0.965), X(0.012 + lean), Y(1));
    g.bezierCurveTo(X(0.036 + lean), Y(0.96), X(0.052 + lean), Y(0.89), X(0.032 + lean), Y(0.845));
    g.quadraticCurveTo(X(0.085 * k + lean), Y(0.82), X(0.088 * k + lean), Y(0.74));
    g.bezierCurveTo(X(0.09 * k + lean), Y(0.5), X(0.1 * k), Y(0.25), X(0.19 * k), Y(0));
    g.closePath();
    g.fill();
    // the cloths
    const strips = 3 + Math.floor(r() * 2);
    for (let i = 0; i < strips; i++) {
      const root = 0.82 - i * 0.045;
      const reach = 0.34 + r() * 0.3;
      const drop = 0.02 + i * 0.05 + r() * 0.08;
      const wide = 0.028 + r() * 0.018;
      const beat = r() * 6;
      g.globalAlpha = 0.6 + r() * 0.35;
      g.beginPath();
      const at = (t: number, s: number): [number, number] => [X(lean + 0.03 + reach * t), Y(root - drop * t * t + 0.035 * t * Math.sin(beat + t * 7) + s * wide * (1 - 0.94 * t * t))];
      for (let n = 0; n <= 24; n++) g.lineTo(...at(n / 24, 1));
      for (let n = 24; n >= 0; n--) g.lineTo(...at(n / 24, -1));
      g.closePath();
      g.fill();
    }
    g.globalAlpha = 1;
    g.filter = 'none';
    // the dust takes the feet
    g.globalCompositeOperation = 'destination-in';
    const fade = g.createLinearGradient(0, FH, 0, FH * 0.5);
    fade.addColorStop(0, 'rgba(0,0,0,0)');
    fade.addColorStop(0.35, 'rgba(0,0,0,0.35)');
    fade.addColorStop(1, 'rgba(0,0,0,1)');
    g.fillStyle = fade;
    g.fillRect(0, 0, FW, FH);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

const GLOW_FRAG = /* glsl */ `
uniform float uFlash;
varying vec2 vUv;
void main() {
  vec2 p = vUv - vec2(0.5, 0.34);
  float a = smoothstep(0.5, 0.0, length(p * vec2(1.0, 1.25)));
  gl_FragColor = vec4(vec3(1.0, 0.93, 0.84) * a * a * uFlash, 1.0);
  #include <colorspace_fragment>
}`;

const SHADOW_COLUMNS = 26;
const SHADOW_ROWS = 34;

export class StormLightning {
  readonly group = new THREE.Group();
  /** 0..1, this instant. */
  flash = 0;
  private readonly giants: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
  private readonly plane: THREE.PlaneGeometry;
  private readonly textures: THREE.CanvasTexture[] = [];
  private readonly glow: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  private readonly light = new THREE.DirectionalLight(0xfff0dc, 0);
  private readonly shadow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private clock = 9;
  private wait = 11;
  private thunder = 0;
  private wide = false;
  private readonly rng = createRng(6113);

  constructor(private readonly ctx: GameContext, private readonly terrain: ITerrain) {
    this.plane = new THREE.PlaneGeometry(FW / FH, 1).translate((0.5 - FOOT) * (FW / FH), 0.5, 0);
    for (let i = 0; i < 6; i++) {
      if (i < 3) this.textures.push(paintFigure(70 + i));
      const dark = new THREE.MeshBasicMaterial({ color: 0x3a2a2a, map: this.textures[i % 3], transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(this.plane, dark);
      mesh.renderOrder = 41;
      this.giants.push(mesh);
      this.group.add(mesh);
    }
    this.glow = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        uniforms: { uFlash: { value: 0 } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: GLOW_FRAG,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    this.glow.renderOrder = 40;
    const plane = new THREE.PlaneGeometry(1, 1, SHADOW_COLUMNS, SHADOW_ROWS);
    this.shadow = new THREE.Mesh(
      plane,
      new THREE.MeshBasicMaterial({ color: 0x2a1c22, map: this.textures[0], transparent: true, opacity: 0, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
    );
    this.shadow.frustumCulled = false;
    this.shadow.renderOrder = 39;
    this.group.add(this.glow, this.shadow, this.light, this.light.target);
    this.group.visible = false;
  }

  /** One strike now. `wide`: the camera is looking at the horizon, so stand the figures where it looks. */
  strike(wide = false): void {
    this.clock = 0;
    this.wide = wide;
    this.thunder = wide ? 0.55 : 0.7 + this.rng() * 1.3;
    const at = this.ctx.player.position;
    const yaw = this.ctx.camera.yaw;
    // into the picture, away from the camera
    const ahead = new THREE.Vector2(-Math.sin(yaw), -Math.cos(yaw));
    this.giants.forEach((m, i) => {
      const side = (i - 2.5) * 0.2 + (this.rng() - 0.5) * 0.09;
      const reach = 62 + 38 * ((i * 2) % 3) + this.rng() * 12;
      const x = at.x + (ahead.x * Math.cos(side) - ahead.y * Math.sin(side)) * reach;
      const z = at.z + (ahead.y * Math.cos(side) + ahead.x * Math.sin(side)) * reach;
      const height = 40 + this.rng() * 16;
      m.position.set(x, this.terrain.heightAt(x, z) - 4, z);
      // all the cloths stream the same way: it is one wind
      m.scale.set(height, height, 1);
      m.material.color.setHex(0x3a2a2a).lerp(new THREE.Color(0x9b7a63), (reach - 62) / 130);
      m.rotation.y = yaw;
    });
    this.glow.position.set(at.x + ahead.x * 128, at.y + 30, at.z + ahead.y * 128);
    this.glow.rotation.y = yaw;
    this.glow.scale.set(250, 130, 1);
    this.light.position.set(at.x + ahead.x * 40, at.y + 26, at.z + ahead.y * 40);
    this.light.target.position.copy(at);
    // the shadow falls toward the camera, over him
    const side = new THREE.Vector2(-ahead.y, ahead.x);
    const offset = (this.rng() - 0.5) * 7;
    const p = this.shadow.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let r = 0; r <= SHADOW_ROWS; r++) {
      for (let c = 0; c <= SHADOW_COLUMNS; c++) {
        const across = (c / SHADOW_COLUMNS - FOOT) * 27 + offset;
        const along = 21 - (1 - r / SHADOW_ROWS) * 36;
        const x = at.x + ahead.x * along + side.x * across;
        const z = at.z + ahead.y * along + side.y * across;
        p.setXYZ(r * (SHADOW_COLUMNS + 1) + c, x, this.terrain.heightAt(x, z) + 0.05, z);
      }
    }
    p.needsUpdate = true;
  }

  /** `storm` 0..1: how thick it is out there. Below a third there is no lightning. */
  update(dt: number, storm: number): void {
    this.clock += dt;
    if (storm > 0.33 && !this.ctx.camera.inShot) {
      this.wait -= dt;
      if (this.wait <= 0) {
        this.wait = 13 + this.rng() * 15;
        this.strike();
      }
    }
    if (this.thunder > 0) {
      this.thunder -= dt;
      if (this.thunder <= 0) this.ctx.audio.play('thunder', { volume: this.wide ? 0.8 : 0.45 + 0.3 * this.rng() });
    }
    // Two soft pulses, never a strobe: a leader, a breath, the stroke, and a slow fall.
    const t = this.clock;
    const pulse = (from: number, rise: number, fall: number): number => (t < from ? 0 : t < from + rise ? (t - from) / rise : Math.exp(-(t - from - rise) / fall));
    this.flash = t > 1.6 ? 0 : Math.min(1, 0.55 * pulse(0, 0.05, 0.07) + pulse(0.34, 0.07, this.wide ? 0.42 : 0.2));
    this.group.visible = this.flash > 0.004;
    for (const m of this.giants) m.material.opacity = Math.min(1, this.flash * 1.5) * 0.9;
    this.glow.material.uniforms.uFlash.value = this.flash * 0.85;
    this.light.intensity = this.flash * 5;
    this.shadow.material.opacity = Math.min(1, this.flash * 1.4) * 0.62;
    this.shadow.visible = !this.wide;
  }

  dispose(): void {
    for (const m of this.giants) m.material.dispose();
    for (const t of this.textures) t.dispose();
    this.plane.dispose();
    this.glow.geometry.dispose();
    this.glow.material.dispose();
    this.shadow.geometry.dispose();
    this.shadow.material.dispose();
    this.light.dispose();
  }
}
