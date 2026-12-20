/**
 * FacetBuilder — tiny helper for hand-authored low-poly geometry.
 * OWNER: Gameplay.
 *
 * Accumulates non-indexed, per-face coloured triangles so every face is a clean
 * facet under a `flatShading` + `vertexColors` material. Shapes are described as
 * "lofts": stacks of rings joined by quads, which is enough to build tapered
 * limbs, helmets, packs and fabric panels without ever emitting a plain cube or
 * sphere. Build-time only (never used per frame).
 */
import * as THREE from 'three';
import { createRng } from '../core/math';

export interface LoftRing {
  y: number;
  /** Half extents of the ring on X / Z. */
  rx: number;
  rz: number;
  /** Ring centre offset. */
  cx?: number;
  cz?: number;
  /** Colour of the band that STARTS at this ring (falls back to the current colour). */
  color?: number;
}

export interface LoftOptions {
  sides: number;
  /** Angular offset of the first vertex in radians (0 puts a vertex on +Z). */
  phase?: number;
  capStart?: boolean;
  capEnd?: boolean;
  /** Optional per-vertex tweak (ragged hems, bulges). */
  shape?: (ring: number, index: number, point: THREE.Vector3) => void;
}

export class FacetBuilder {
  private readonly positions: number[] = [];
  private readonly colors: number[] = [];
  private readonly matrix = new THREE.Matrix4();
  private readonly stack: THREE.Matrix4[] = [];
  private readonly color = new THREE.Color();
  private readonly faceColor = new THREE.Color();
  private readonly rng: () => number;
  private readonly va = new THREE.Vector3();
  private readonly vb = new THREE.Vector3();
  private readonly vc = new THREE.Vector3();
  /** Per-face brightness variation (weathering). */
  jitter = 0.09;

  constructor(seed = 1) {
    this.rng = createRng(seed);
    this.color.setHex(0xffffff);
  }

  // ------------------------------------------------------------- transform

  push(): this {
    this.stack.push(this.matrix.clone());
    return this;
  }

  pop(): this {
    const m = this.stack.pop();
    if (m) this.matrix.copy(m);
    return this;
  }

  identity(): this {
    this.matrix.identity();
    return this;
  }

  translate(x: number, y: number, z: number): this {
    this.matrix.multiply(new THREE.Matrix4().makeTranslation(x, y, z));
    return this;
  }

  rotate(x: number, y: number, z: number, order: THREE.EulerOrder = 'XYZ'): this {
    this.matrix.multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(x, y, z, order)));
    return this;
  }

  scale(x: number, y: number, z: number): this {
    this.matrix.multiply(new THREE.Matrix4().makeScale(x, y, z));
    return this;
  }

  setColor(hex: number): this {
    this.color.setHex(hex);
    return this;
  }

  // ------------------------------------------------------------ primitives

  /** One facet. Winding is irrelevant: the explorer materials are double sided and flat shaded. */
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, hex?: number): this {
    const k = 1 + (this.rng() - 0.5) * 2 * this.jitter;
    const face = this.faceColor;
    if (hex === undefined) face.copy(this.color);
    else face.setHex(hex);
    face.multiplyScalar(k);
    const va = this.va.copy(a).applyMatrix4(this.matrix);
    const vb = this.vb.copy(b).applyMatrix4(this.matrix);
    const vc = this.vc.copy(c).applyMatrix4(this.matrix);
    this.positions.push(va.x, va.y, va.z, vb.x, vb.y, vb.z, vc.x, vc.y, vc.z);
    for (let i = 0; i < 3; i++) this.colors.push(face.r, face.g, face.b);
    return this;
  }

  /** A quad split into two facets that share one colour (reads as a single plane). */
  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, hex?: number): this {
    const jitter = this.jitter;
    const k = 1 + (this.rng() - 0.5) * 2 * jitter;
    const base = this.faceColor;
    if (hex === undefined) base.copy(this.color);
    else base.setHex(hex);
    const tinted = base.clone().multiplyScalar(k).getHex();
    this.jitter = jitter * 0.25;
    this.tri(a, b, c, tinted);
    this.tri(a, c, d, tinted);
    this.jitter = jitter;
    return this;
  }

  /** Joins consecutive rings of points (same count per ring) with quads. */
  polyLoft(rings: THREE.Vector3[][], options: { capStart?: boolean; capEnd?: boolean; closed?: boolean; colors?: (number | undefined)[] } = {}): this {
    const closed = options.closed !== false;
    for (let r = 0; r < rings.length - 1; r++) {
      const lower = rings[r];
      const upper = rings[r + 1];
      const n = lower.length;
      const hex = options.colors ? options.colors[r] : undefined;
      const last = closed ? n : n - 1;
      for (let i = 0; i < last; i++) {
        const j = (i + 1) % n;
        this.quad(lower[i], lower[j], upper[j], upper[i], hex);
      }
    }
    if (options.capStart) this.fan(rings[0], options.colors ? options.colors[0] : undefined);
    if (options.capEnd) this.fan(rings[rings.length - 1], options.colors ? options.colors[Math.max(0, rings.length - 2)] : undefined);
    return this;
  }

  /** Stack of elliptical rings along local Y. */
  loft(rings: LoftRing[], options: LoftOptions): this {
    const sides = options.sides;
    const phase = options.phase ?? 0;
    const points: THREE.Vector3[][] = [];
    const colors: (number | undefined)[] = [];
    for (let r = 0; r < rings.length; r++) {
      const ring = rings[r];
      const row: THREE.Vector3[] = [];
      for (let i = 0; i < sides; i++) {
        const angle = phase + (i / sides) * Math.PI * 2;
        const p = new THREE.Vector3((ring.cx ?? 0) + Math.sin(angle) * ring.rx, ring.y, (ring.cz ?? 0) + Math.cos(angle) * ring.rz);
        if (options.shape) options.shape(r, i, p);
        row.push(p);
      }
      points.push(row);
      colors.push(ring.color);
    }
    return this.polyLoft(points, { capStart: options.capStart, capEnd: options.capEnd, colors });
  }

  /** Four-sided loft whose rings are axis-aligned rectangles (half extents hx / hz). */
  boxLoft(rings: { y: number; hx: number; hz: number; cx?: number; cz?: number; color?: number }[], caps = true): this {
    const mapped: LoftRing[] = rings.map((ring) => ({
      y: ring.y,
      rx: ring.hx * Math.SQRT2,
      rz: ring.hz * Math.SQRT2,
      cx: ring.cx,
      cz: ring.cz,
      color: ring.color,
    }));
    return this.loft(mapped, { sides: 4, phase: Math.PI / 4, capStart: caps, capEnd: caps });
  }

  /** Flat polygon as a triangle fan around its centroid. */
  fan(points: THREE.Vector3[], hex?: number): this {
    const centre = new THREE.Vector3();
    for (const p of points) centre.add(p);
    centre.multiplyScalar(1 / points.length);
    for (let i = 0; i < points.length; i++) {
      this.tri(centre, points[i], points[(i + 1) % points.length], hex);
    }
    return this;
  }

  // ----------------------------------------------------------------- output

  build(): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    geometry.computeBoundingBox();
    this.positions.length = 0;
    this.colors.length = 0;
    this.matrix.identity();
    this.stack.length = 0;
    return geometry;
  }
}
