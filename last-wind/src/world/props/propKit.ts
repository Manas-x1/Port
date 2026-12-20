/**
 * Hero-prop geometry toolkit — shared by Wreckage.ts and AncientStones.ts.
 * OWNER: Environment Artist (hero props).
 *
 * - GeoBuilder: accumulates a faceted, vertex-coloured triangle soup (one draw
 *   call per prop). Faces are painted once (flat colour per facet) and then get
 *   prop-space effects: lighter tops / darker undersides and dust near the sand.
 * - GlowMesh: one unlit HDR mesh holding every carved seam / glyph of a prop,
 *   with per-section "flood" control so light can travel along a carving.
 * - createSpiralGlyphGeometry: the game's recurring symbol — a three-turn
 *   spiral with a short streamer tail.
 *
 * Everything here runs at build time only; the per-frame paths (GlowMesh
 * setters) do not allocate.
 */
import * as THREE from 'three';
import { TAU } from '../../core/math';

export type Rng = () => number;

/** Flat colour of one facet. `p` = facet centroid, `n` = facet normal, both in part-local space. */
export type Paint = (p: THREE.Vector3, n: THREE.Vector3, out: THREE.Color) => void;

export const col = (hex: number): THREE.Color => new THREE.Color(hex);
export const mixHex = (a: number, b: number, t: number, scale = 1): THREE.Color =>
  col(a).lerp(col(b), t).multiplyScalar(scale);
export const flat =
  (c: THREE.Color): Paint =>
  (_p, _n, out) => {
    out.copy(c);
  };
export const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);
export const rr = (rng: Rng, a: number, b: number): number => a + (b - a) * rng();

/** Cheap deterministic hash of a number → [0, 1). */
export function hash1(n: number, salt = 0): number {
  const s = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

export function centroidOf(ring: readonly THREE.Vector3[], out = new THREE.Vector3()): THREE.Vector3 {
  out.set(0, 0, 0);
  for (const p of ring) out.add(p);
  return out.multiplyScalar(1 / ring.length);
}

/** Twice the vector area of a ring about `c` — its direction is the ring's right-hand normal. */
export function areaVector(ring: readonly THREE.Vector3[], c: THREE.Vector3, closed: boolean): THREE.Vector3 {
  const out = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const n = ring.length;
  const edges = closed ? n : n - 1;
  for (let j = 0; j < edges; j++) {
    a.subVectors(ring[j], c);
    b.subVectors(ring[(j + 1) % n], c);
    out.add(a.cross(b));
  }
  return out;
}

/** Copy of `ring` scaled about its own centroid. */
export function insetRing(ring: readonly THREE.Vector3[], scale: number): THREE.Vector3[] {
  const c = centroidOf(ring);
  return ring.map((p) => p.clone().sub(c).multiplyScalar(scale).add(c));
}

/** Random offset on every point of a ring (buckled plating, torn edges). */
export function roughen(
  ring: THREE.Vector3[],
  rng: Rng,
  amount: number,
  axis?: THREE.Vector3,
  axisAmount = 0,
): THREE.Vector3[] {
  for (const p of ring) {
    p.x += (rng() - 0.5) * 2 * amount;
    p.y += (rng() - 0.5) * 2 * amount;
    p.z += (rng() - 0.5) * 2 * amount;
    if (axis) p.addScaledVector(axis, (rng() - 0.5) * 2 * axisAmount);
  }
  return ring;
}

// ------------------------------------------------------------------ builder

export interface DustOptions {
  color: THREE.Color;
  /** Dust fades out at this prop-space height. */
  height: number;
  /** Blend at / below y = 0. */
  amount: number;
}

export interface BuilderOptions {
  rng: Rng;
  /** Brightness swing between up-facing and down-facing facets. Default 0.14. */
  skyShade?: number;
  /** Random per-facet brightness variation. Default 0.05. */
  faceJitter?: number;
  dust?: DustOptions;
}

export interface LoftOptions {
  capStart?: boolean;
  capEnd?: boolean;
  /** Rings are open arcs (no face between the last and first point). */
  open?: boolean;
  /** Faces look toward the axis instead of away from it (liners). */
  inward?: boolean;
  skip?: (i: number, j: number) => boolean;
  /** Per-face paint override (span i, face j); return null for the default. */
  facePaint?: (i: number, j: number) => Paint | null;
  capPaint?: Paint;
}

const _e1 = new THREE.Vector3();
const _e2 = new THREE.Vector3();
const _n = new THREE.Vector3();
const _c = new THREE.Vector3();
const _wa = new THREE.Vector3();
const _wb = new THREE.Vector3();
const _wc = new THREE.Vector3();
const _wn = new THREE.Vector3();
const _q1 = new THREE.Vector3();
const _q2 = new THREE.Vector3();
const _qn = new THREE.Vector3();
const _qc = new THREE.Vector3();
const _col = new THREE.Color();
const _ga = new THREE.Vector3();
const _gb = new THREE.Vector3();
const _gc = new THREE.Vector3();

export class GeoBuilder {
  private readonly pos: number[] = [];
  private readonly rgb: number[] = [];
  private readonly matrix = new THREE.Matrix4();
  private transformed = false;
  private readonly rng: Rng;
  private readonly skyShade: number;
  private readonly faceJitter: number;
  private readonly dust: DustOptions | null;

  constructor(options: BuilderOptions) {
    this.rng = options.rng;
    this.skyShade = options.skyShade ?? 0.14;
    this.faceJitter = options.faceJitter ?? 0.05;
    this.dust = options.dust ?? null;
  }

  get triangles(): number {
    return this.pos.length / 9;
  }

  /** Part-local → prop-space transform applied to everything emitted afterwards (null = identity). */
  setTransform(m: THREE.Matrix4 | null): this {
    if (m) {
      this.matrix.copy(m);
      this.transformed = true;
    } else {
      this.matrix.identity();
      this.transformed = false;
    }
    return this;
  }

  private jitter(): number {
    return 1 + (this.rng() - 0.5) * 2 * this.faceJitter;
  }

  private pushVertex(v: THREE.Vector3, shade: number): void {
    let r = _col.r * shade;
    let g = _col.g * shade;
    let b = _col.b * shade;
    const d = this.dust;
    if (d) {
      const t = v.y / d.height;
      const k = d.amount * (t <= 0 ? 1 : t >= 1 ? 0 : 1 - t);
      if (k > 0) {
        r += (d.color.r - r) * k;
        g += (d.color.g - g) * k;
        b += (d.color.b - b) * k;
      }
    }
    this.pos.push(v.x, v.y, v.z);
    this.rgb.push(r, g, b);
  }

  /** Emits one triangle using the colour currently in `_col`. */
  private pushTri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, jit: number): void {
    _wa.copy(a);
    _wb.copy(b);
    _wc.copy(c);
    if (this.transformed) {
      _wa.applyMatrix4(this.matrix);
      _wb.applyMatrix4(this.matrix);
      _wc.applyMatrix4(this.matrix);
    }
    _e1.subVectors(_wb, _wa);
    _e2.subVectors(_wc, _wa);
    _wn.crossVectors(_e1, _e2);
    const len = _wn.length();
    if (len < 1e-9) return;
    const shade = (1 + (this.skyShade * _wn.y) / len) * jit;
    this.pushVertex(_wa, shade);
    this.pushVertex(_wb, shade);
    this.pushVertex(_wc, shade);
  }

  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, paint: Paint): void {
    _e1.subVectors(b, a);
    _e2.subVectors(c, a);
    _n.crossVectors(_e1, _e2);
    const len = _n.length();
    if (len < 1e-9) return;
    _n.multiplyScalar(1 / len);
    _c.copy(a).add(b).add(c).multiplyScalar(1 / 3);
    paint(_c, _n, _col);
    this.pushTri(a, b, c, this.jitter());
  }

  /** a → b → c → d around the perimeter. Both triangles share one colour. */
  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, paint: Paint): void {
    _e1.subVectors(c, a);
    _e2.subVectors(d, b);
    _n.crossVectors(_e1, _e2);
    const len = _n.length();
    if (len < 1e-9) return;
    _n.multiplyScalar(1 / len);
    _c.copy(a).add(b).add(c).add(d).multiplyScalar(0.25);
    paint(_c, _n, _col);
    const jit = this.jitter();
    this.pushTri(a, b, c, jit);
    this.pushTri(a, c, d, jit);
  }

  /** Both windings — for thin sheets (glass, threads). */
  quadDouble(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, paint: Paint): void {
    this.quad(a, b, c, d, paint);
    this.quad(d, c, b, a, paint);
  }

  /** Triangle wound so that it faces away from `away` (or toward it when `invert`). */
  triOut(
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    away: THREE.Vector3,
    paint: Paint,
    invert = false,
  ): void {
    _q1.subVectors(b, a);
    _q2.subVectors(c, a);
    _qn.crossVectors(_q1, _q2);
    _qc.copy(a).add(b).add(c).multiplyScalar(1 / 3).sub(away);
    if (_qn.dot(_qc) < 0 !== invert) this.tri(a, c, b, paint);
    else this.tri(a, b, c, paint);
  }

  /** Quad wound so that it faces away from `away` (or toward it when `invert`). */
  quadOut(
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    d: THREE.Vector3,
    away: THREE.Vector3,
    paint: Paint,
    invert = false,
  ): void {
    _q1.subVectors(c, a);
    _q2.subVectors(d, b);
    _qn.crossVectors(_q1, _q2);
    _qc.copy(a).add(b).add(c).add(d).multiplyScalar(0.25).sub(away);
    if (_qn.dot(_qc) < 0 !== invert) this.quad(a, d, c, b, paint);
    else this.quad(a, b, c, d, paint);
  }

  /**
   * Skin between consecutive rings (all the same length). Winding is resolved
   * once per span from the rings' own turning direction about the loft axis, so
   * faces always look away from the axis (or toward it with `inward`).
   */
  loft(rings: readonly THREE.Vector3[][], paint: Paint, opts: LoftOptions = {}): void {
    const count = rings.length;
    if (count < 2) return;
    const closed = !opts.open;
    const cens = rings.map((r) => centroidOf(r));
    const areas = rings.map((r, i) => areaVector(r, cens[i], closed));
    const signs: number[] = [];
    const axis = new THREE.Vector3();
    const sum = new THREE.Vector3();
    for (let i = 0; i < count - 1; i++) {
      axis.subVectors(cens[i + 1], cens[i]);
      sum.addVectors(areas[i], areas[i + 1]);
      const d = axis.lengthSq() < 1e-10 ? 0 : sum.dot(axis);
      signs.push(d > 0 ? 1 : d < 0 ? -1 : 0);
    }
    for (let i = 1; i < signs.length; i++) if (signs[i] === 0) signs[i] = signs[i - 1];
    for (let i = signs.length - 2; i >= 0; i--) if (signs[i] === 0) signs[i] = signs[i + 1];
    const inward = opts.inward ?? false;
    for (let i = 0; i < count - 1; i++) {
      const r0 = rings[i];
      const r1 = rings[i + 1];
      const n = r0.length;
      const faces = opts.open ? n - 1 : n;
      const ccw = signs[i] >= 0 !== inward;
      for (let j = 0; j < faces; j++) {
        if (opts.skip?.(i, j)) continue;
        const j1 = (j + 1) % n;
        const p = opts.facePaint?.(i, j) ?? paint;
        if (ccw) this.quad(r0[j], r0[j1], r1[j1], r1[j], p);
        else this.quad(r0[j], r1[j], r1[j1], r0[j1], p);
      }
    }
    const capPaint = opts.capPaint ?? paint;
    const last = signs.length - 1;
    if (opts.capStart) this.fan(rings[0], cens[0], capPaint, signs[0] >= 0 !== inward);
    if (opts.capEnd) this.fan(rings[count - 1], cens[count - 1], capPaint, signs[last] < 0 !== inward);
  }

  /** Triangle fan from `apex` round a ring. Unflipped, it faces along the ring's own area vector. */
  private fan(ring: readonly THREE.Vector3[], apex: THREE.Vector3, paint: Paint, flip: boolean): void {
    const n = ring.length;
    for (let j = 0; j < n; j++) {
      const j1 = (j + 1) % n;
      if (flip) this.tri(apex, ring[j1], ring[j], paint);
      else this.tri(apex, ring[j], ring[j1], paint);
    }
  }

  /** Triangle fan closing a ring from `apex`; the whole cap faces away from `away`. */
  cap(
    ring: readonly THREE.Vector3[],
    apex: THREE.Vector3,
    away: THREE.Vector3,
    paint: Paint,
    invert = false,
  ): void {
    const cen = centroidOf(ring);
    const dir = new THREE.Vector3().subVectors(cen, away);
    if (dir.lengthSq() < 1e-10) dir.subVectors(apex, away);
    this.fan(ring, apex, paint, areaVector(ring, cen, true).dot(dir) < 0 !== invert);
  }

  /**
   * A thin-walled shell: outer skin, inward-facing liner, and rims along every
   * torn edge (open ends and holes made with `skip`).
   */
  shell(
    rings: readonly THREE.Vector3[][],
    inner: readonly THREE.Vector3[][],
    paintOut: Paint,
    paintIn: Paint,
    paintRim: Paint,
    opts: LoftOptions = {},
  ): void {
    this.loft(rings, paintOut, opts);
    this.loft(inner, paintIn, { skip: opts.skip, open: opts.open, inward: true });
    const spans = rings.length - 1;
    const n = rings[0].length;
    const faces = opts.open ? n - 1 : n;
    const isHole = (i: number, j: number): boolean => {
      if (i < 0) return !opts.capStart;
      if (i >= spans) return !opts.capEnd;
      if (j < 0 || j >= faces) {
        if (opts.open) return true;
        j = (j + n) % n;
      }
      return opts.skip ? opts.skip(i, j) : false;
    };
    const qc = new THREE.Vector3();
    for (let i = 0; i < spans; i++) {
      for (let j = 0; j < faces; j++) {
        if (isHole(i, j)) continue;
        const j1 = (j + 1) % n;
        const a = rings[i][j];
        const b = rings[i][j1];
        const c = rings[i + 1][j1];
        const d = rings[i + 1][j];
        qc.copy(a).add(b).add(c).add(d).multiplyScalar(0.25);
        if (isHole(i - 1, j)) this.quadOut(a, b, inner[i][j1], inner[i][j], qc, paintRim);
        if (isHole(i + 1, j)) this.quadOut(d, c, inner[i + 1][j1], inner[i + 1][j], qc, paintRim);
        if (isHole(i, j - 1)) this.quadOut(a, d, inner[i + 1][j], inner[i][j], qc, paintRim);
        if (isHole(i, j + 1)) this.quadOut(b, c, inner[i + 1][j1], inner[i][j1], qc, paintRim);
      }
    }
  }

  /**
   * A structural frame (rib / hoop): the band between two planar rings, extruded
   * `thickness` along `axis`. `arc` = [first face, face count] for a broken frame.
   */
  frame(
    outer: readonly THREE.Vector3[],
    inner: readonly THREE.Vector3[],
    axis: THREE.Vector3,
    thickness: number,
    paint: Paint,
    arc?: [number, number],
  ): void {
    const h = thickness / 2;
    const n = outer.length;
    const oF = outer.map((p) => p.clone().addScaledVector(axis, -h));
    const oB = outer.map((p) => p.clone().addScaledVector(axis, h));
    const iF = inner.map((p) => p.clone().addScaledVector(axis, -h));
    const iB = inner.map((p) => p.clone().addScaledVector(axis, h));
    const centre = centroidOf(outer);
    const start = arc ? arc[0] : 0;
    const faces = arc ? arc[1] : n;
    for (let k = 0; k < faces; k++) {
      const j = (start + k) % n;
      const j1 = (j + 1) % n;
      this.quadOut(oF[j], oF[j1], iF[j1], iF[j], centre, paint);
      this.quadOut(oB[j], oB[j1], iB[j1], iB[j], centre, paint);
      this.quadOut(iF[j], iF[j1], iB[j1], iB[j], centre, paint, true);
      this.quadOut(oF[j], oF[j1], oB[j1], oB[j], centre, paint);
    }
    if (arc && faces < n) {
      const j0 = start % n;
      const j0n = (j0 + 1) % n;
      const jE = (start + faces) % n;
      const jEp = (jE - 1 + n) % n;
      const mid0 = new THREE.Vector3().addVectors(outer[j0n], inner[j0n]).multiplyScalar(0.5);
      const midE = new THREE.Vector3().addVectors(outer[jEp], inner[jEp]).multiplyScalar(0.5);
      this.quadOut(oF[j0], iF[j0], iB[j0], oB[j0], mid0, paint);
      this.quadOut(oF[jE], iF[jE], iB[jE], oB[jE], midE, paint);
    }
  }

  /** Tapered n-sided prism from a to b. */
  strut(
    a: THREE.Vector3,
    b: THREE.Vector3,
    r0: number,
    r1: number,
    sides: number,
    paint: Paint,
    roll = 0,
    caps = true,
  ): void {
    const axis = new THREE.Vector3().subVectors(b, a);
    if (axis.lengthSq() < 1e-10) return;
    axis.normalize();
    const ref = Math.abs(axis.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
    const u = new THREE.Vector3().crossVectors(ref, axis).normalize();
    const v = new THREE.Vector3().crossVectors(axis, u);
    const ring0: THREE.Vector3[] = [];
    const ring1: THREE.Vector3[] = [];
    for (let j = 0; j < sides; j++) {
      const phi = roll + (j / sides) * TAU;
      const cx = Math.cos(phi);
      const sx = Math.sin(phi);
      ring0.push(a.clone().addScaledVector(u, cx * r0).addScaledVector(v, sx * r0));
      ring1.push(b.clone().addScaledVector(u, cx * r1).addScaledVector(v, sx * r1));
    }
    this.loft([ring0, ring1], paint, { capStart: caps, capEnd: caps });
  }

  /** Rectangular beam from a to b; `w` across, `h` along `up`. */
  beam(a: THREE.Vector3, b: THREE.Vector3, w: number, h: number, paint: Paint, up?: THREE.Vector3): void {
    const axis = new THREE.Vector3().subVectors(b, a);
    if (axis.lengthSq() < 1e-10) return;
    axis.normalize();
    const ref = up ?? (Math.abs(axis.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0));
    const u = new THREE.Vector3().crossVectors(ref, axis);
    if (u.lengthSq() < 1e-8) u.set(1, 0, 0);
    u.normalize();
    const v = new THREE.Vector3().crossVectors(axis, u);
    const ring = (p: THREE.Vector3): THREE.Vector3[] => [
      p.clone().addScaledVector(u, w / 2).addScaledVector(v, h / 2),
      p.clone().addScaledVector(u, -w / 2).addScaledVector(v, h / 2),
      p.clone().addScaledVector(u, -w / 2).addScaledVector(v, -h / 2),
      p.clone().addScaledVector(u, w / 2).addScaledVector(v, -h / 2),
    ];
    this.loft([ring(a), ring(b)], paint, { capStart: true, capEnd: true });
  }

  /** n-sided tube along a polyline (cables, pipes, bent poles). */
  tube(
    points: readonly THREE.Vector3[],
    radius: number | ((s: number) => number),
    sides: number,
    paint: Paint,
    opts: LoftOptions = { capStart: true, capEnd: true },
  ): void {
    const count = points.length;
    if (count < 2) return;
    const rings: THREE.Vector3[][] = [];
    const t = new THREE.Vector3();
    const u = new THREE.Vector3();
    const v = new THREE.Vector3();
    for (let i = 0; i < count; i++) {
      t.subVectors(points[Math.min(count - 1, i + 1)], points[Math.max(0, i - 1)]).normalize();
      if (i === 0) {
        const ref = Math.abs(t.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0);
        u.crossVectors(ref, t).normalize();
      } else {
        u.addScaledVector(t, -u.dot(t));
        if (u.lengthSq() < 1e-8) u.set(1, 0, 0);
        u.normalize();
      }
      v.crossVectors(t, u);
      const r = typeof radius === 'number' ? radius : radius(i / (count - 1));
      const ring: THREE.Vector3[] = [];
      for (let j = 0; j < sides; j++) {
        const phi = (j / sides) * TAU;
        ring.push(points[i].clone().addScaledVector(u, Math.cos(phi) * r).addScaledVector(v, Math.sin(phi) * r));
      }
      rings.push(ring);
    }
    this.loft(rings, paint, opts);
  }

  /** Flat slab from a 2D outline (x, z), optionally bent by `lift(x, z)`. Closed solid. */
  plate(
    outline: readonly THREE.Vector2[],
    thickness: number,
    paint: Paint,
    lift: (x: number, z: number) => number = () => 0,
    paintEdge: Paint = paint,
  ): void {
    const top = outline.map((p) => V(p.x, lift(p.x, p.y) + thickness, p.y));
    const bottom = outline.map((p) => V(p.x, lift(p.x, p.y), p.y));
    const ct = centroidOf(top);
    const cb = centroidOf(bottom);
    ct.y = lift(ct.x, ct.z) + thickness;
    cb.y = lift(cb.x, cb.z);
    const mid = new THREE.Vector3().addVectors(ct, cb).multiplyScalar(0.5);
    this.cap(top, ct, mid, paint);
    this.cap(bottom, cb, mid, paint);
    const n = outline.length;
    for (let j = 0; j < n; j++) {
      const j1 = (j + 1) % n;
      this.quadOut(top[j], top[j1], bottom[j1], bottom[j], mid, paintEdge);
    }
  }

  /** Bakes a three.js geometry in (after `matrix`), painting each triangle. */
  addGeometry(geo: THREE.BufferGeometry, matrix: THREE.Matrix4 | null, paint: Paint, doubleSided = false): void {
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.getAttribute('position');
    for (let i = 0; i + 2 < p.count; i += 3) {
      _ga.fromBufferAttribute(p, i);
      _gb.fromBufferAttribute(p, i + 1);
      _gc.fromBufferAttribute(p, i + 2);
      if (matrix) {
        _ga.applyMatrix4(matrix);
        _gb.applyMatrix4(matrix);
        _gc.applyMatrix4(matrix);
      }
      this.tri(_ga, _gb, _gc, paint);
      if (doubleSided) this.tri(_ga, _gc, _gb, paint);
    }
    if (g !== geo) g.dispose();
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.rgb, 3));
    g.computeVertexNormals(); // non-indexed → one normal per facet
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }
}

// --------------------------------------------------------------- glow strips

/** Triangle soup of a carved line plus, per vertex, how far along the carving it sits (0..1). */
export interface GlowStrip {
  positions: number[];
  along: number[];
  length: number;
}

/** Ribbon along a centreline; `sides[i]` is the unit across-direction at point i. */
export function ribbon(
  points: readonly THREE.Vector3[],
  sides: readonly THREE.Vector3[],
  halfWidth: number | ((s: number) => number),
): GlowStrip {
  const n = points.length;
  const cum: number[] = [0];
  for (let i = 1; i < n; i++) cum.push(cum[i - 1] + points[i].distanceTo(points[i - 1]));
  const total = cum[n - 1] > 0 ? cum[n - 1] : 1;
  const left: THREE.Vector3[] = [];
  const right: THREE.Vector3[] = [];
  for (let i = 0; i < n; i++) {
    const hw = typeof halfWidth === 'number' ? halfWidth : halfWidth(cum[i] / total);
    left.push(points[i].clone().addScaledVector(sides[i], hw));
    right.push(points[i].clone().addScaledVector(sides[i], -hw));
  }
  const positions: number[] = [];
  const along: number[] = [];
  const put = (p: THREE.Vector3, u: number): void => {
    positions.push(p.x, p.y, p.z);
    along.push(u);
  };
  for (let i = 0; i < n - 1; i++) {
    const u0 = cum[i] / total;
    const u1 = cum[i + 1] / total;
    put(left[i], u0);
    put(right[i], u0);
    put(right[i + 1], u1);
    put(left[i], u0);
    put(right[i + 1], u1);
    put(left[i + 1], u1);
  }
  return { positions, along, length: total };
}

/** Chains strips end to end; `along` is re-spread over the combined length. */
export function joinStrips(strips: readonly GlowStrip[]): GlowStrip {
  let total = 0;
  for (const s of strips) total += s.length;
  if (total <= 0) total = 1;
  const positions: number[] = [];
  const along: number[] = [];
  let offset = 0;
  for (const s of strips) {
    for (const p of s.positions) positions.push(p);
    for (const u of s.along) along.push((offset + u * s.length) / total);
    offset += s.length;
  }
  return { positions, along, length: total };
}

const _sv = new THREE.Vector3();

export function transformStrip(strip: GlowStrip, m: THREE.Matrix4): GlowStrip {
  const p = strip.positions;
  for (let i = 0; i < p.length; i += 3) {
    _sv.set(p[i], p[i + 1], p[i + 2]).applyMatrix4(m);
    p[i] = _sv.x;
    p[i + 1] = _sv.y;
    p[i + 2] = _sv.z;
  }
  return strip;
}

export interface GlowMeshOptions {
  /** Lit colour (linear). */
  glow: THREE.Color;
  /** Unlit colour of the carving — reads as a shadowed groove. */
  dark: THREE.Color;
  /** HDR multiplier at level 1 so bloom catches it. Default 2.3. */
  gain?: number;
  /** Softness of the travelling light front, in `along` units. Default 0.2. */
  feather?: number;
}

interface GlowSection {
  start: number;
  end: number;
  fill: number;
  level: number;
  floor: number;
}

/**
 * Every emissive carving of a prop in one unlit mesh. Each strip is a section
 * whose light can be flooded along its length (`fill`) and scaled (`level`).
 */
export class GlowMesh {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  private readonly sections: GlowSection[] = [];
  private readonly along: Float32Array;
  private readonly colors: Float32Array;
  private readonly attr: THREE.BufferAttribute;
  private readonly feather: number;
  private readonly dr: number;
  private readonly dg: number;
  private readonly db: number;
  private readonly gr: number;
  private readonly gg: number;
  private readonly gb: number;

  constructor(strips: readonly GlowStrip[], options: GlowMeshOptions) {
    const gain = options.gain ?? 2.3;
    this.feather = options.feather ?? 0.2;
    this.dr = options.dark.r;
    this.dg = options.dark.g;
    this.db = options.dark.b;
    this.gr = options.glow.r * gain;
    this.gg = options.glow.g * gain;
    this.gb = options.glow.b * gain;

    let vertexCount = 0;
    for (const s of strips) vertexCount += s.along.length;
    const positions = new Float32Array(vertexCount * 3);
    this.along = new Float32Array(vertexCount);
    this.colors = new Float32Array(vertexCount * 3);
    let v = 0;
    for (const s of strips) {
      const start = v;
      positions.set(s.positions, v * 3);
      this.along.set(s.along, v);
      v += s.along.length;
      this.sections.push({ start, end: v, fill: 0, level: 0, floor: 0 });
    }
    for (let i = 0; i < vertexCount; i++) {
      this.colors[i * 3] = this.dr;
      this.colors[i * 3 + 1] = this.dg;
      this.colors[i * 3 + 2] = this.db;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.attr = new THREE.BufferAttribute(this.colors, 3);
    this.attr.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('color', this.attr);
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const material = new THREE.MeshBasicMaterial({
      vertexColors: true,
      toneMapped: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = 'glow';
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
  }

  get sectionCount(): number {
    return this.sections.length;
  }

  /**
   * @param fill 0..1 — how far the light has travelled along the carving.
   * @param level brightness of the lit part (1 = full, may exceed 1 for a flash).
   * @param floor minimum brightness everywhere (proximity highlight).
   */
  setSection(index: number, fill: number, level: number, floor = 0): void {
    const s = this.sections[index];
    if (!s) return;
    if (s.fill === fill && s.level === level && s.floor === floor) return;
    s.fill = fill;
    s.level = level;
    s.floor = floor;
    const f = this.feather;
    const edge = fill * (1 + f);
    const c = this.colors;
    const along = this.along;
    for (let v = s.start; v < s.end; v++) {
      let k = (edge - along[v]) / f;
      k = (k < 0 ? 0 : k > 1 ? 1 : k) * level;
      if (k < floor) k = floor;
      const o = v * 3;
      c[o] = this.dr + (this.gr - this.dr) * k;
      c[o + 1] = this.dg + (this.gg - this.dg) * k;
      c[o + 2] = this.db + (this.gb - this.db) * k;
    }
    this.attr.needsUpdate = true;
  }

  /** Uniform brightness on every section. */
  setAll(level: number): void {
    for (let i = 0; i < this.sections.length; i++) this.setSection(i, 1, level);
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

// ------------------------------------------------------------- spiral glyph

export interface SpiralGlyphOptions {
  /** Radius of the outermost turn (the tail reaches a little further). */
  radius: number;
  /** Default 3. */
  turns?: number;
  /** Line width. Default 9 % of the radius. */
  width?: number;
  /** Tail length as a fraction of the radius. Default 0.45. */
  tail?: number;
  /** Default 18. */
  segmentsPerTurn?: number;
}

/**
 * The wind glyph as a glow strip: a three-turn spiral unwinding from its
 * centre with a short tail that lifts away like a streamer. Lies in the XZ
 * plane at y = 0; `along` runs from the centre (0) to the tail tip (1). The
 * last turn ends on +X and the tail leaves toward +Z.
 */
export function createSpiralGlyphStrip(options: SpiralGlyphOptions): GlowStrip {
  const R = options.radius;
  const turns = options.turns ?? 3;
  const width = options.width ?? R * 0.09;
  const tail = options.tail ?? 0.45;
  const spt = options.segmentsPerTurn ?? 18;
  const pts: THREE.Vector3[] = [];
  const n = Math.round(turns * spt);
  const r0 = R * 0.07;
  for (let k = 0; k <= n; k++) {
    const s = k / n;
    const th = s * turns * TAU;
    const r = r0 + (R - r0) * Math.pow(s, 0.92);
    pts.push(V(Math.cos(th) * r, 0, Math.sin(th) * r));
  }
  const end = pts[n];
  const tangent = new THREE.Vector3().subVectors(pts[n], pts[n - 1]).normalize();
  const outward = end.clone().normalize();
  const tailSegs = tail > 0 ? 7 : 0;
  const L = tail * R;
  for (let q = 1; q <= tailSegs; q++) {
    const s = q / tailSegs;
    pts.push(
      end
        .clone()
        .addScaledVector(tangent, L * s)
        .addScaledVector(outward, L * (0.4 * s * s + 0.07 * Math.sin(s * Math.PI * 2))),
    );
  }
  const total = pts.length;
  const sides: THREE.Vector3[] = [];
  const t = new THREE.Vector3();
  for (let i = 0; i < total; i++) {
    t.subVectors(pts[Math.min(total - 1, i + 1)], pts[Math.max(0, i - 1)]).normalize();
    sides.push(V(-t.z, 0, t.x));
  }
  const spiralShare = n / (total - 1);
  return ribbon(pts, sides, (s) => {
    if (s <= spiralShare) {
      const k = Math.min(1, (s / spiralShare) * turns * 1.4); // thin start, full width after ~0.7 turn
      return (width / 2) * (0.45 + 0.55 * k);
    }
    const q = (s - spiralShare) / (1 - spiralShare);
    return (width / 2) * (1 - 0.6 * Math.pow(q, 1.2));
  });
}

/**
 * The same glyph as a standalone geometry (XZ plane, facing +Y) with a float
 * attribute `along` (0 at the centre → 1 at the tail tip) for animated reveals.
 */
export function createSpiralGlyphGeometry(options: SpiralGlyphOptions): THREE.BufferGeometry {
  const strip = createSpiralGlyphStrip(options);
  const p = strip.positions;
  const u = strip.along;
  // Make every triangle face +Y.
  for (let i = 0; i + 8 < p.length; i += 9) {
    const ax = p[i + 3] - p[i];
    const az = p[i + 5] - p[i + 2];
    const bx = p[i + 6] - p[i];
    const bz = p[i + 8] - p[i + 2];
    if (az * bx - ax * bz < 0) {
      for (let k = 0; k < 3; k++) {
        const tmp = p[i + 3 + k];
        p[i + 3 + k] = p[i + 6 + k];
        p[i + 6 + k] = tmp;
      }
      const v = i / 3;
      const tu = u[v + 1];
      u[v + 1] = u[v + 2];
      u[v + 2] = tu;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.setAttribute('along', new THREE.Float32BufferAttribute(u, 1));
  const normals = new Float32Array(p.length);
  for (let i = 1; i < normals.length; i += 3) normals[i] = 1;
  g.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  g.computeBoundingBox();
  g.computeBoundingSphere();
  return g;
}

// ------------------------------------------------------------------- common

/** Frees every geometry and material under `root`. */
export function disposeObject(root: THREE.Object3D): void {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry.dispose();
    const m = mesh.material;
    if (Array.isArray(m)) for (const one of m) one.dispose();
    else m.dispose();
  });
}

export function solidMesh(geometry: THREE.BufferGeometry, material: THREE.Material, name: string): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Position + rotation transform. Euler order YXZ: roll (rz), then pitch (rx), then yaw (ry) about the vertical. */
export function placement(x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.Matrix4 {
  return new THREE.Matrix4().compose(
    V(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')),
    V(1, 1, 1),
  );
}
