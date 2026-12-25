/**
 * Banners on two cables over a drop. Limp, they hang like curtains. Give them one breath of the cape's wind
 * and they lift one after another into a road, and then let go again behind him. OWNER: World.
 */
import * as THREE from 'three';
import { createRng } from '../core/math';

const ACROSS = 6;
const ALONG = 7;
const LIFT_EVERY = 0.26;
const LAST = 5.2;
const LAST_EVERY = 1.3;

export class BannerRoad {
  readonly group = new THREE.Group();
  /** 0 … 1 for each. */
  readonly fill: Float32Array;
  private clock = Infinity;
  private readonly cloths: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>[] = [];
  private readonly things: { dispose(): void }[] = [];
  private readonly phase: number[] = [];

  /** The road runs north from (x, y, z), `count` banners of `length` metres. */
  constructor(
    private readonly at: THREE.Vector3,
    private readonly count: number,
    private readonly length: number,
    private readonly width: number,
    colors: readonly number[],
    bronze: THREE.Material,
  ) {
    this.fill = new Float32Array(count);
    const rng = createRng(5150);
    for (let i = 0; i < count; i++) {
      const g = new THREE.PlaneGeometry(1, 1, ACROSS, ALONG);
      const m = new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 1, side: THREE.DoubleSide, flatShading: true });
      const mesh = new THREE.Mesh(g, m);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      this.cloths.push(mesh);
      this.group.add(mesh);
      this.things.push(g, m);
      this.phase.push(rng() * 6);
    }
    // the cables, a little slack, on four short posts
    const total = count * length;
    for (const s of [-1, 1]) {
      const x = at.x + (s * width) / 2;
      const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, at.y + 0.12, at.z + 0.8), new THREE.Vector3(x, at.y - 0.35, at.z - total / 2), new THREE.Vector3(x, at.y + 0.12, at.z - total - 0.8));
      const g = new THREE.TubeGeometry(curve, 28, 0.055, 5);
      const cable = new THREE.Mesh(g, bronze);
      cable.castShadow = true;
      this.group.add(cable);
      this.things.push(g);
      for (const z of [at.z + 0.8, at.z - total - 0.8]) {
        const pg = new THREE.CylinderGeometry(0.13, 0.2, 0.95, 7);
        const post = new THREE.Mesh(pg, bronze);
        post.position.set(x, at.y + 0.1, z);
        post.castShadow = true;
        this.group.add(post);
        this.things.push(pg);
      }
    }
    this.update(0, 0);
  }

  /** One breath of wind. */
  blow(): void {
    this.clock = 0;
  }

  get up(): boolean {
    return this.clock < LAST + this.count * LAST_EVERY;
  }

  private slack(z: number): number {
    const t = (this.at.z - z) / (this.count * this.length);
    return this.at.y - 0.94 * t * (1 - t);
  }

  topAt(x: number, z: number): number {
    const i = Math.floor((this.at.z - z) / this.length);
    if (i < 0 || i >= this.count || Math.abs(x - this.at.x) > this.width / 2 || this.fill[i] < 0.62) return -Infinity;
    const u = (x - this.at.x) / this.width + 0.5;
    return this.slack(z) + 0.3 * Math.sin(Math.PI * u);
  }

  update(dt: number, elapsed: number): void {
    this.clock += dt;
    for (let i = 0; i < this.count; i++) {
      const want = this.clock > 0.3 + i * LIFT_EVERY && this.clock < LAST + i * LAST_EVERY ? 1 : 0;
      this.fill[i] += (want - this.fill[i]) * Math.min(1, dt * (want ? 5 : 2.6));
      const f = this.fill[i];
      const p = this.cloths[i].geometry.getAttribute('position') as THREE.BufferAttribute;
      const angle = (1 - f) * 1.42;
      // about to go: it begins to shiver
      const tired = want === 1 && this.clock > LAST + i * LAST_EVERY - 1.1 ? 1 : 0;
      for (let r = 0; r <= ALONG; r++) {
        for (let c = 0; c <= ACROSS; c++) {
          const u = c / ACROSS;
          const v = r / ALONG;
          const z = this.at.z - (i + 0.015 + v * 0.97) * this.length;
          const limp = (1 - f) * 0.24 * Math.sin(v * 13 + this.phase[i] + elapsed * 0.7) * u;
          const flutter = f * (0.03 + 0.09 * tired) * Math.sin(elapsed * 9 + v * 6 + u * 4 + this.phase[i]) * Math.sin(Math.PI * u);
          const reach = u * this.width * (1 - 0.12 * (1 - f));
          p.setXYZ(r * (ACROSS + 1) + c, this.at.x - this.width / 2 + reach * Math.cos(angle) + limp, this.slack(z) - reach * Math.sin(angle) + f * 0.3 * Math.sin(Math.PI * u) + flutter, z);
        }
      }
      p.needsUpdate = true;
    }
  }

  dispose(): void {
    for (const t of this.things) t.dispose();
  }
}
