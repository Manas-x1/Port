/** Chapter 4 set pieces that move: crumbling bridges, beams that give way, people behind the windows. OWNER: World. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createRng } from '../../core/math';
import { part, stoneMaterial, tapered } from './TempleProps';

const G = 17;

/** Loose stones that fly off whatever just broke. */
export class Rubble {
  readonly mesh: THREE.InstancedMesh;
  private readonly at: THREE.Vector3[];
  private readonly go: THREE.Vector3[];
  private readonly size: number[];
  private next = 0;
  private readonly o = new THREE.Object3D();

  constructor(color: number, private readonly count = 40) {
    this.mesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(1, 0), stoneMaterial(color), count);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.at = Array.from({ length: count }, () => new THREE.Vector3(0, -900, 0));
    this.go = Array.from({ length: count }, () => new THREE.Vector3());
    this.size = Array.from({ length: count }, () => 0);
    this.update(0, 0);
  }

  burst(from: THREE.Vector3, amount: number, spread: number): void {
    for (let i = 0; i < amount; i++) {
      const k = this.next++ % this.count;
      this.at[k].copy(from).add(new THREE.Vector3((Math.random() - 0.5) * spread, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * spread));
      this.go[k].set((Math.random() - 0.5) * 3.4, Math.random() * 2.6, (Math.random() - 0.5) * 3.4);
      this.size[k] = 0.07 + Math.random() * Math.random() * 0.3;
    }
  }

  update(dt: number, elapsed: number): void {
    for (let i = 0; i < this.count; i++) {
      this.go[i].y -= G * dt;
      this.at[i].addScaledVector(this.go[i], dt);
      this.o.position.copy(this.at[i]);
      this.o.scale.setScalar(this.at[i].y < -60 ? 0 : this.size[i]);
      this.o.rotation.set(elapsed * 3 + i, i, elapsed * 2.2 + i * 2);
      this.o.updateMatrix();
      this.mesh.setMatrixAt(i, this.o.matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.mesh.dispose();
  }
}

/** A line of slabs over a drop. Each one lets go soon after it has been stood on. */
export class CrumblingBridge {
  readonly object = new THREE.Group();
  /** True for the one frame in which the first slab gives way. */
  broke = false;
  private readonly slabs: { mesh: THREE.Mesh; x: number; y: number; z: number; clock: number; fall: number }[] = [];
  private readonly depth: number;

  constructor(
    private readonly from: THREE.Vector3,
    to: THREE.Vector3,
    private readonly width: number,
    material: THREE.Material,
    seed: number,
  ) {
    const rng = createRng(seed);
    const n = Math.max(3, Math.round(Math.abs(to.z - from.z) / 1.35));
    this.depth = Math.abs(to.z - from.z) / n;
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n;
      const mesh = part(tapered(width * 0.82, this.depth * 0.8, width - 0.06 - rng() * 0.2, this.depth - 0.07, 0.42), material);
      const x = from.x + (to.x - from.x) * t;
      const y = from.y + (to.y - from.y) * t + 0.35 * Math.sin(Math.PI * t);
      const z = from.z + (to.z - from.z) * t;
      mesh.rotation.y = (rng() - 0.5) * 0.06;
      this.object.add(mesh);
      this.slabs.push({ mesh, x, y, z, clock: -1, fall: 0 });
    }
    this.reset();
  }

  /** The top of the slab at a point, or -Infinity. */
  topAt(x: number, z: number): number {
    for (const s of this.slabs) {
      if (s.fall === 0 && Math.abs(x - s.x) <= this.width / 2 && Math.abs(z - s.z) <= this.depth / 2 + 0.02) return s.y;
    }
    return -Infinity;
  }

  update(dt: number, feet: THREE.Vector3, grounded: boolean, rubble: Rubble): void {
    this.broke = false;
    for (const s of this.slabs) {
      const on = grounded && Math.abs(feet.x - s.x) <= this.width / 2 + 0.2 && Math.abs(feet.z - s.z) <= this.depth / 2 && Math.abs(feet.y - s.y) < 0.8;
      if (on && s.clock < 0) s.clock = 0;
      if (s.clock >= 0 && s.fall === 0) {
        s.clock += dt;
        const shake = Math.min(1, s.clock * 2) * 0.035;
        s.mesh.position.set(s.x + shake * Math.sin(s.clock * 61), s.y - 0.42 - 0.05 * Math.min(1, s.clock), s.z + shake * Math.sin(s.clock * 47));
        if (s.clock > 0.72) {
          s.fall = 0.001;
          this.broke = true;
          rubble.burst(s.mesh.position, 5, this.width);
        }
      } else if (s.fall > 0) {
        s.fall += dt;
        s.mesh.position.y = s.y - 0.42 - 0.5 * G * s.fall * s.fall;
        s.mesh.rotation.x += dt * 1.3;
        s.mesh.rotation.z += dt * 0.8;
        s.mesh.visible = s.fall < 3;
      }
    }
  }

  /** Whole again, for another try. */
  reset(): void {
    for (const s of this.slabs) {
      s.clock = -1;
      s.fall = 0;
      s.mesh.visible = true;
      s.mesh.rotation.x = s.mesh.rotation.z = 0;
      s.mesh.position.set(s.x, s.y - 0.42, s.z);
    }
  }

  get touched(): boolean {
    return this.slabs.some((s) => s.clock >= 0);
  }

  get start(): THREE.Vector3 {
    return this.from;
  }

  dispose(): void {
    for (const s of this.slabs) s.mesh.geometry.dispose();
  }
}

type Figure = 'one' | 'pair' | 'child' | 'wave';

const person = (x: number, tall: number, raised = false): THREE.Shape[] => {
  const body = new THREE.Shape();
  const w = tall * 0.17;
  body.moveTo(x - w * 1.25, 0);
  body.lineTo(x - w * 0.95, tall * 0.5);
  body.quadraticCurveTo(x - w * 1.05, tall * 0.8, x - w * 0.3, tall * 0.83);
  body.lineTo(x + w * 0.3, tall * 0.83);
  if (raised) {
    body.lineTo(x + w * 1.5, tall * 1.02);
    body.lineTo(x + w * 1.8, tall * 0.97);
    body.lineTo(x + w * 1.0, tall * 0.68);
  } else body.quadraticCurveTo(x + w * 1.05, tall * 0.8, x + w * 0.95, tall * 0.5);
  body.lineTo(x + w * 1.25, 0);
  body.closePath();
  const head = new THREE.Shape();
  head.absellipse(x, tall * 0.92, tall * 0.062, tall * 0.082, 0, Math.PI * 2, false, 0);
  return [body, head];
};

/** A lit window with somebody in it. Come close and there is nobody, and no light. */
export class LitWindow {
  readonly object = new THREE.Group();
  /** 0 dark … 1 lit. */
  glow = 1;
  /** True for the one frame in which it goes out. */
  went = false;
  private gone = false;
  private readonly light: THREE.MeshBasicMaterial;
  private readonly shade: THREE.MeshBasicMaterial;
  private readonly figure: THREE.Mesh;
  private readonly warm = new THREE.Color(0xffb765);
  private readonly dark = new THREE.Color(0x17141c);
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly phase = Math.random() * 9;

  constructor(wall: THREE.Material, figure: Figure, seed: number) {
    const rng = createRng(seed);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
      this.geometries.push(g);
      const mesh = part(g, m, x, y, z);
      this.object.add(mesh);
      return mesh;
    };
    // a piece of house front left standing: courses of stone round one tall window
    const stones: THREE.BufferGeometry[] = [];
    for (let row = 0; row < 11; row++) {
      const y = 0.31 + row * 0.62;
      const reach = 3 - Math.max(0, row - 7) * (0.5 + rng() * 0.35);
      for (const s of [-1, 1]) {
        const inner = row >= 1 && row <= 6 ? 0.95 : 0;
        for (let x = inner; x < reach - 0.2; ) {
          const w = Math.min(0.8 + rng() * 0.8, reach - x);
          if (row < 8 || rng() > 0.25) stones.push(new THREE.BoxGeometry(w - 0.03, 0.59, 0.72 + rng() * 0.08).translate(s * (x + w / 2), y, 0));
          x += w;
        }
      }
    }
    stones.push(new THREE.BoxGeometry(2.6, 0.26, 1.02).translate(0, 0.62, 0.1));
    add(mergeGeometries(stones), wall, 0, 0, 0);
    for (const g of stones) g.dispose();
    this.light = new THREE.MeshBasicMaterial({ color: this.warm, toneMapped: false });
    this.shade = new THREE.MeshBasicMaterial({ color: 0x2a1610, transparent: true });
    const pane = add(new THREE.PlaneGeometry(1.95, 3.75), this.light, 0, 2.5, -0.12);
    pane.castShadow = pane.receiveShadow = false;
    const shapes =
      figure === 'pair' ? [...person(-0.34, 2.05), ...person(0.36, 1.9)] : figure === 'child' ? [...person(-0.3, 2.1), ...person(0.38, 1.25)] : figure === 'wave' ? person(-0.1, 2, true) : person(0.05, 2.1);
    this.figure = add(new THREE.ShapeGeometry(shapes, 8), this.shade, 0, 0.72, -0.05);
    this.figure.castShadow = this.figure.receiveShadow = false;
  }

  update(dt: number, elapsed: number, distance: number): void {
    this.went = false;
    if (!this.gone && distance < 8.5) {
      this.gone = true;
      this.went = true;
    }
    // the light gutters, then it is simply an empty window
    this.glow = this.gone ? Math.max(0, this.glow - dt / 0.8) : 1;
    const flicker = this.gone ? (Math.sin(elapsed * 38) > -0.2 ? 1 : 0.35) : 0.94 + 0.06 * Math.sin(elapsed * 4.1 + this.phase);
    this.light.color.copy(this.dark).lerp(this.warm, this.glow * flicker).multiplyScalar(1 + 0.7 * this.glow);
    this.shade.opacity = Math.max(0, this.glow * 1.6 - 0.6);
    this.figure.visible = this.shade.opacity > 0.01;
    this.figure.position.x = 0.05 * Math.sin(elapsed * 0.5 + this.phase);
  }

  dispose(): void {
    for (const g of this.geometries) g.dispose();
    this.light.dispose();
    this.shade.dispose();
  }
}

/** A beam sticking out of the spire. He gets a hand to it; it does not hold. */
export class FailingBeam {
  readonly object = new THREE.Group();
  private readonly beam: THREE.Mesh;
  private clock = -1;

  constructor(material: THREE.Material, position: THREE.Vector3, yaw: number) {
    this.beam = part(new THREE.BoxGeometry(0.42, 0.36, 3.4).translate(0, 0, 1.7), material);
    this.object.add(this.beam);
    this.object.position.copy(position);
    this.object.rotation.y = yaw;
  }

  strain(amount: number): void {
    if (this.clock < 0) this.beam.rotation.x = 0.22 * amount * amount;
  }

  snap(): void {
    if (this.clock < 0) this.clock = 0;
  }

  update(dt: number): void {
    if (this.clock < 0) return;
    this.clock += dt;
    this.beam.position.y = -0.5 * G * this.clock * this.clock;
    this.beam.position.z = 0.7 * this.clock;
    this.beam.rotation.x += dt * 1.9;
    this.beam.visible = this.clock < 3;
  }

  dispose(): void {
    this.beam.geometry.dispose();
  }
}
