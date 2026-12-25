/** Skitters: hand-high animals with a sail on their backs. Walk up to them and the wind takes them away. OWNER: World. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TAU, createRng } from '../core/math';
import type { GameContext, ITerrain } from '../core/types';

interface Skitter {
  x: number;
  y: number;
  z: number;
  yaw: number;
  size: number;
  /** Seconds until the next small thing it does. */
  idle: number;
  hop: number;
  /** -1 calm; otherwise seconds since it took off (negative wait counts up to 0). */
  flight: number;
  vx: number;
  vz: number;
  lift: number;
  gone: boolean;
}

export interface SkitterOptions {
  clusters: readonly (readonly [x: number, z: number, count: number, radius: number])[];
  seed: number;
  body: THREE.ColorRepresentation;
  sail: THREE.ColorRepresentation;
  /** How near he can get (metres). */
  shy?: number;
}

const CALM = -99;

export class WindCreatures {
  readonly mesh: THREE.InstancedMesh;
  /** How many took off this frame, and where the last one was. */
  startled = 0;
  readonly where = new THREE.Vector3();
  private readonly all: Skitter[] = [];
  private readonly dummy = new THREE.Object3D();
  private readonly rng: () => number;
  private readonly shy: number;

  constructor(private readonly ctx: GameContext, private readonly terrain: ITerrain, o: SkitterOptions) {
    this.rng = createRng(o.seed);
    this.shy = o.shy ?? 6.5;
    const rng = this.rng;
    const paint = (g: THREE.BufferGeometry, color: THREE.ColorRepresentation, tip?: THREE.ColorRepresentation): THREE.BufferGeometry => {
      const flat = g.index ? g.toNonIndexed() : g;
      flat.deleteAttribute('uv');
      flat.computeVertexNormals();
      const p = flat.getAttribute('position');
      const a = new THREE.Color(color);
      const b = new THREE.Color(tip ?? color);
      const c = new THREE.Color();
      const colors = new Float32Array(p.count * 3);
      for (let i = 0; i < p.count; i++) c.copy(a).lerp(b, THREE.MathUtils.clamp(p.getY(i) * 0.9 - 0.25, 0, 1)).toArray(colors, i * 3);
      flat.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      return flat;
    };
    const parts: THREE.BufferGeometry[] = [];
    // body, nose, two thin legs, ears
    parts.push(paint(new THREE.IcosahedronGeometry(0.3, 0).scale(0.72, 0.8, 1.35).translate(0, 0.46, 0), o.body));
    parts.push(paint(new THREE.ConeGeometry(0.13, 0.34, 5).rotateX(Math.PI / 2).translate(0, 0.55, 0.5), o.body));
    for (const s of [-1, 1]) {
      parts.push(paint(new THREE.CylinderGeometry(0.022, 0.03, 0.34, 4).translate(s * 0.12, 0.17, 0.05), o.body));
      parts.push(paint(new THREE.ConeGeometry(0.045, 0.26, 4).rotateX(-0.6).translate(s * 0.09, 0.78, 0.3), o.body));
    }
    // the sail: a fan of thin ribs' width, standing along the back
    const fan = new THREE.Shape();
    fan.moveTo(0.3, 0);
    fan.quadraticCurveTo(0.44, 0.62, 0.06, 1);
    fan.quadraticCurveTo(-0.32, 0.92, -0.62, 0.5);
    fan.quadraticCurveTo(-0.52, 0.12, -0.34, 0);
    for (const s of [-1, 1]) {
      const g = new THREE.ShapeGeometry(fan, 4).rotateY(-Math.PI / 2 + s * 0.09).translate(s * 0.012, 0.62, 0);
      if (s < 0) g.scale(1, 1, 1);
      parts.push(paint(g, o.sail, new THREE.Color(o.sail).lerp(new THREE.Color(0xffffff), 0.35)));
    }
    const geometry = mergeGeometries(parts);
    for (const g of parts) g.dispose();
    for (const [cx, cz, count, radius] of o.clusters) {
      for (let i = 0; i < count; i++) {
        const a = rng() * TAU;
        const r = Math.sqrt(rng()) * radius;
        const x = cx + Math.cos(a) * r;
        const z = cz + Math.sin(a) * r;
        this.all.push({ x, y: terrain.heightAt(x, z), z, yaw: rng() * TAU, size: 0.42 + rng() * 0.3, idle: rng() * 4, hop: 9, flight: CALM, vx: 0, vz: 0, lift: 0, gone: false });
      }
    }
    this.mesh = new THREE.InstancedMesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85, side: THREE.DoubleSide }), this.all.length);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
    this.mesh.name = 'skitters';
  }

  update(dt: number, elapsed: number): void {
    this.startled = 0;
    const p = this.ctx.player.position;
    const wind = this.ctx.wind.direction;
    const gust = this.ctx.wind.gust;
    for (let i = 0; i < this.all.length; i++) {
      const c = this.all[i];
      let y = 0;
      let pitch = 0;
      let roll = 0;
      if (c.flight === CALM) {
        const dx = c.x - p.x;
        const dz = c.z - p.z;
        const d = Math.hypot(dx, dz);
        if (d < 40) {
          c.idle -= dt;
          c.hop += dt;
          if (c.idle < 0) {
            c.idle = 1.2 + this.rng() * 4;
            c.yaw += (this.rng() - 0.5) * 2.2;
            c.hop = 0;
          }
          if (c.hop < 0.36) {
            y = 0.34 * Math.sin((c.hop / 0.36) * Math.PI);
            c.x += Math.sin(c.yaw) * dt * 1.1;
            c.z += Math.cos(c.yaw) * dt * 1.1;
            c.y = this.terrain.heightAt(c.x, c.z);
          }
          // one runs, and the rest follow it
          if (d < this.shy + 0.25 * Math.hypot(this.ctx.player.velocity.x, this.ctx.player.velocity.z)) {
            c.flight = -this.rng() * 0.28;
            const away = Math.atan2(dx, dz) + (this.rng() - 0.5) * 0.9;
            const heading = Math.atan2(Math.sin(away) + 0.55 * wind.x, Math.cos(away) + 0.55 * wind.z);
            const speed = 6.5 + this.rng() * 3.5;
            c.vx = Math.sin(heading) * speed;
            c.vz = Math.cos(heading) * speed;
            c.lift = 2.2 + this.rng() * 3.4;
            this.startled++;
            this.where.set(c.x, c.y, c.z);
          }
        }
      } else if (!c.gone) {
        c.flight += dt;
        if (c.flight > 0) {
          const t = c.flight;
          c.x += c.vx * dt * Math.min(1, t * 3);
          c.z += c.vz * dt * Math.min(1, t * 3);
          c.y = this.terrain.heightAt(c.x, c.z);
          // two running hops, and then the sail fills
          y = t < 0.7 ? 0.45 * Math.abs(Math.sin((t / 0.35) * Math.PI)) : c.lift * (1 - Math.exp(-(t - 0.7) * 0.9)) + 0.25 * Math.sin(t * 5 + i);
          c.yaw = Math.atan2(c.vx, c.vz);
          pitch = t > 0.7 ? -0.25 : 0;
          roll = 0.25 * Math.sin(t * 4 + i * 1.7);
          c.gone = t > 6;
        }
      }
      this.dummy.position.set(c.x, c.y + y, c.z);
      this.dummy.rotation.set(pitch, c.yaw, roll + 0.12 * gust * Math.sin(elapsed * 9 + i));
      const out = c.flight > 4.8 ? Math.max(0, 1 - (c.flight - 4.8) / 1.2) : 1;
      this.dummy.scale.setScalar(c.size * out);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}
