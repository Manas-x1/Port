/**
 * CHAPTER 02 — THE RED CANYONS: rock kit and hero props. OWNER: Chapter 2 builder.
 *
 * - STRATA / strataColor: one global table of horizontal colour bands, so every
 *   mesa, pillar and cliff in the chapter is sliced by the same strata.
 * - RockMass: merges strata solids (mesas, pillars, canyon walls) and stepped
 *   terraces into a single faceted mesh. Solids are extruded band by band from
 *   a footprint polygon: hard bands stand as cliffs, soft bands recede, ledges
 *   catch pale dust. A per-vertex `run` turns any flank into a staircase.
 * - Hero props (same `Prop` conventions as Chapter 1): balanced rock, rock horn,
 *   the Vane, the sand plug, the Organ Cliff with the Low Door, the Weaver's
 *   Niche mural, pillar "voices" (bored holes), carved Throat walls.
 * - DustStreamers: ground dust running along a path (secondary navigation clue).
 *
 * Everything is deterministic from its seed, flat-shaded and vertex-coloured.
 */
import * as THREE from 'three';
import { TAU, clamp, clamp01, createNoise2D, createRng, easeInOutCubic, lerp, smoothstep } from '../../core/math';
import { PALETTE } from '../../core/palette';
import type { Collider, Prop } from '../../core/types';
import { GeoBuilder as SoupBuilder, createFacetedMaterial, createRockShape } from '../ProceduralAssets';
import { GlowMesh, V, col, createSpiralGlyphStrip, hash1, mixHex, ribbon, transformStrip } from './propKit';
import type { GlowStrip } from './propKit';

// ------------------------------------------------------------------ palette

const C = PALETTE.redCanyons;
const K = PALETTE.crashSite;

/** Linear-space colours of the chapter (derived from the palette only). */
export const RC = {
  sand: col(C.sand),
  sandstone: col(C.sandstone),
  terracotta: col(C.terracotta),
  burnt: col(C.burnt),
  crimson: col(C.crimson),
  shadow: col(C.shadow),
  dust: mixHex(C.sand, C.terracotta, 0.3),
  terracottaDeep: mixHex(C.terracotta, C.crimson, 0.45),
  burntPale: mixHex(C.burnt, C.sandstone, 0.38),
  /** Dressed (carved) red rock: paler and smoother than the living cliff. */
  carved: mixHex(C.sandstone, C.terracotta, 0.34),
  carvedDark: mixHex(C.terracotta, C.crimson, 0.25),
  /** The builders' own stone and bronze (Chapter 1 vocabulary). */
  ancient: col(K.ancient),
  ancientDark: col(K.ancient).multiplyScalar(0.66),
  ancientLight: mixHex(K.ancient, K.rock, 0.42),
  bronze: mixHex(PALETTE.silentArchitecture.gold, K.ancient, 0.5, 0.85),
  bronzeDark: mixHex(PALETTE.silentArchitecture.gold, K.ancient, 0.72, 0.72),
  glow: col(K.glow),
  groove: col(C.shadow).multiplyScalar(0.55),
  husk: mixHex(C.sandstone, C.plant, 0.3),
  /** Mural pigments: never red (the red rule) — ochre, ivory and the builders' violet-grey. */
  pigment: mixHex(C.burnt, C.sandstone, 0.55),
  plaster: mixHex(C.sandstone, K.sandLight, 0.45),
};

// ------------------------------------------------------------------- strata

export interface Band {
  y0: number;
  y1: number;
  color: THREE.Color;
  /** 0 = soft slope-former, 1 = hard caprock. */
  hard: number;
}

/** World-height strata shared by every rock in the chapter (the desert floor is y ≈ 0). */
export const STRATA: Band[] = (() => {
  const kinds: Array<[number, THREE.Color, number]> = [
    [4.3, RC.terracotta, 0.5],
    [1.6, RC.crimson, 0.9],
    [5.5, RC.burnt, 0.4],
    [1.4, RC.sandstone, 1],
    [6.4, RC.terracottaDeep, 0.55],
    [2.1, RC.crimson, 0.85],
    [4.9, RC.burntPale, 0.4],
    [1.5, RC.sandstone, 1],
  ];
  const bands: Band[] = [{ y0: -40, y1: 0.9, color: RC.dust, hard: 0.3 }];
  let y = 0.9;
  for (let i = 0; y < 140; i++) {
    const [thickness, color, hard] = kinds[i % kinds.length];
    const t = thickness * (0.82 + 0.36 * hash1(i, 2.7));
    bands.push({ y0: y, y1: y + t, color, hard });
    y += t;
  }
  return bands;
})();

export function strataIndex(y: number): number {
  for (let i = 0; i < STRATA.length; i++) if (y < STRATA[i].y1) return i;
  return STRATA.length - 1;
}

/** Colour of the strata band at world height `y`. */
export function strataColor(y: number, out: THREE.Color): THREE.Color {
  return out.copy(STRATA[strataIndex(y)].color);
}

// --------------------------------------------------------------- rock mass

export interface SolidOptions {
  seed: number;
  /** World height of the flat top. */
  topY: number;
  /** World height of the (buried) base. Default −3. */
  baseY?: number;
  /** 'normal' offsets along vertex normals (any polygon, small insets); 'radial' shrinks toward `centre` (star-shaped footprints, any inset). */
  mode?: 'normal' | 'radial';
  centre?: readonly [number, number];
  /** Horizontal run per metre of rise for a vertex with outward normal (nx, nz): ~0.1 sheer, 2 = a staircase at 27°. */
  run?: (nx: number, nz: number, index: number) => number;
  /** Radial mode: silhouette multiplier over the height (t = 0 at the ground … 1 at the top). */
  profile?: (t: number) => number;
  /** Shear per metre of height (leaning pillars). */
  lean?: readonly [number, number];
  /** Per-ring vertex jitter in metres. Default 0.35. */
  rough?: number;
  /** Width of the natural ledge above hard bands. Default 0.9. */
  ledge?: number;
  /** Radial mode: the footprint never shrinks below this fraction. Default 0.12. */
  minFraction?: number;
  /** Blend every colour toward this (distance haze, carved stone …). */
  tint?: THREE.Color;
  tintAmount?: number;
  /** ± brightness variation per facet. Default 0.045. */
  jitter?: number;
}

export interface SolidInfo {
  /** Highest point (centre of the cap). */
  top: THREE.Vector3;
  /** Point and outward horizontal normal on the wall facing `heading` at world height `y`. */
  faceAt(heading: number, y: number): { position: THREE.Vector3; normal: THREE.Vector3 };
}

export interface BenchOptions {
  minX: number;
  maxX: number;
  /** North edge (smaller z). */
  minZ: number;
  maxZ: number;
  /** Grid cell in metres; contours are traced through it by marching squares. */
  cell: number;
  /**
   * Continuous level field: below 0 is open floor, [k, k + 1) is bench k.
   * Give it the distance from the walkable ground in treads and the benches
   * become contour lines round it.
   */
  level: (x: number, z: number) => number;
  /** Height of bench 0 above `floorY`, and of every further riser. */
  first: number;
  rise: number;
  floorY: number;
}

/** The bench layout, kept so the terrain can be laid under the same steps. */
export interface BenchTable {
  /** Surface height of the benches at a point (`floorY` on open floor and outside the grid). */
  heightAt(x: number, z: number): number;
}

const _n = new THREE.Vector3();
const _d1 = new THREE.Vector3();
const _d2 = new THREE.Vector3();
const _tint = new THREE.Color();
const _p0 = new THREE.Vector3();
const _p1 = new THREE.Vector3();
const _p2 = new THREE.Vector3();
const _p3 = new THREE.Vector3();

/** Accumulates rock into one flat-shaded, vertex-coloured mesh. */
export class RockMass {
  readonly soup = new SoupBuilder();
  private readonly rng: () => number;
  private readonly corners = Array.from({ length: 8 }, () => new THREE.Vector3());

  constructor(seed: number) {
    this.rng = createRng(seed);
  }

  get triangleCount(): number {
    return this.soup.triangleCount;
  }

  /** Triangle wound to face (dx, dy, dz). Degenerate triangles are dropped. */
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, dx: number, dy: number, dz: number, color: THREE.Color): void {
    _n.crossVectors(_d1.subVectors(b, a), _d2.subVectors(c, a));
    if (_n.lengthSq() < 1e-10) return;
    if (_n.x * dx + _n.y * dy + _n.z * dz >= 0) this.soup.tri(a, b, c, color);
    else this.soup.tri(a, c, b, color);
  }

  /** Quad a→b→c→d wound to face (dx, dy, dz). */
  quad(
    a: THREE.Vector3,
    b: THREE.Vector3,
    c: THREE.Vector3,
    d: THREE.Vector3,
    dx: number,
    dy: number,
    dz: number,
    color: THREE.Color,
  ): void {
    _n.crossVectors(_d1.subVectors(c, a), _d2.subVectors(d, b));
    const facing = _n.x * dx + _n.y * dy + _n.z * dz >= 0;
    if (facing) {
      this.tri(a, b, c, dx, dy, dz, color);
      this.tri(a, c, d, dx, dy, dz, color);
    } else {
      this.tri(a, d, c, dx, dy, dz, color);
      this.tri(a, c, b, dx, dy, dz, color);
    }
  }

  /** Box with half extents (hx, hy, hz), optionally yawed about its centre. */
  box(cx: number, cy: number, cz: number, hx: number, hy: number, hz: number, color: THREE.Color, yaw = 0): void {
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const corners = this.corners;
    let q = 0;
    for (let sx = -1; sx <= 1; sx += 2) {
      for (let sy = -1; sy <= 1; sy += 2) {
        for (let sz = -1; sz <= 1; sz += 2) {
          corners[q++].set(cx + sx * hx * cos + sz * hz * sin, cy + sy * hy, cz - sx * hx * sin + sz * hz * cos);
        }
      }
    }
    this.quad(corners[4], corners[5], corners[7], corners[6], cos, 0, -sin, color);
    this.quad(corners[0], corners[1], corners[3], corners[2], -cos, 0, sin, color);
    this.quad(corners[2], corners[3], corners[7], corners[6], 0, 1, 0, color);
    this.quad(corners[0], corners[1], corners[5], corners[4], 0, -1, 0, color);
    this.quad(corners[1], corners[3], corners[7], corners[5], sin, 0, cos, color);
    this.quad(corners[0], corners[2], corners[6], corners[4], -sin, 0, -cos, color);
  }

  private shade(color: THREE.Color, jitter: number, o?: SolidOptions): THREE.Color {
    _tint.copy(color);
    if (o?.tint && o.tintAmount) _tint.lerp(o.tint, o.tintAmount);
    return _tint.multiplyScalar(1 + (this.rng() - 0.5) * 2 * jitter);
  }

  /**
   * Extrudes a footprint polygon (x, z) upward through the strata. Each band is
   * a wall of flat planes; between bands sit ledges (or staircase treads where
   * `run` is large); the top is capped in pale sandstone.
   */
  addSolid(footprint: ReadonlyArray<readonly [number, number]>, o: SolidOptions): SolidInfo {
    const rng = this.rng;
    const pts = footprint.map((p) => [p[0], p[1]] as [number, number]);
    let area = 0;
    for (let j = 0; j < pts.length; j++) {
      const k = (j + 1) % pts.length;
      area += pts[j][0] * pts[k][1] - pts[k][0] * pts[j][1];
    }
    if (area < 0) pts.reverse();
    const n = pts.length;
    const baseY = o.baseY ?? -3;
    const topY = o.topY;
    const radial = o.mode === 'radial';
    const rough = o.rough ?? 0.35;
    const ledgeWidth = o.ledge ?? 0.9;
    const minFraction = o.minFraction ?? 0.12;
    const jitter = o.jitter ?? 0.045;
    const leanX = o.lean ? o.lean[0] : 0;
    const leanZ = o.lean ? o.lean[1] : 0;
    const profile = o.profile ?? (() => 1);

    let cx = 0;
    let cz = 0;
    if (o.centre) {
      cx = o.centre[0];
      cz = o.centre[1];
    } else {
      for (const p of pts) {
        cx += p[0] / n;
        cz += p[1] / n;
      }
    }

    // outward normals (polygon is counter-clockwise in the x–z plane), miter factors, radial frames
    const nx = new Float32Array(n);
    const nz = new Float32Array(n);
    const miter = new Float32Array(n);
    const dirX = new Float32Array(n);
    const dirZ = new Float32Array(n);
    const reach = new Float32Array(n);
    const run = new Float32Array(n);
    for (let j = 0; j < n; j++) {
      const prev = pts[(j - 1 + n) % n];
      const next = pts[(j + 1) % n];
      const p = pts[j];
      let ax = p[1] - prev[1];
      let az = -(p[0] - prev[0]);
      const al = Math.hypot(ax, az) || 1;
      ax /= al;
      az /= al;
      let bx = next[1] - p[1];
      let bz = -(next[0] - p[0]);
      const bl = Math.hypot(bx, bz) || 1;
      bx /= bl;
      bz /= bl;
      let sx = ax + bx;
      let sz = az + bz;
      const sl = Math.hypot(sx, sz);
      if (sl < 1e-4) {
        sx = ax;
        sz = az;
      } else {
        sx /= sl;
        sz /= sl;
      }
      nx[j] = sx;
      nz[j] = sz;
      miter[j] = Math.min(1.7, 1 / Math.max(0.4, sx * ax + sz * az));
      const rx = p[0] - cx;
      const rz = p[1] - cz;
      reach[j] = Math.hypot(rx, rz) || 1;
      dirX[j] = rx / reach[j];
      dirZ[j] = rz / reach[j];
      run[j] = o.run ? o.run(sx, sz, j) : 0.12;
    }

    const inset = new Float32Array(n);
    const span = Math.max(1, topY - Math.max(0, baseY));
    const ring = (y: number): THREE.Vector3[] => {
      const t = clamp01(y / span);
      const out: THREE.Vector3[] = [];
      const rise = Math.max(0, y);
      for (let j = 0; j < n; j++) {
        const wobble = (rng() - 0.5) * 2 * rough;
        if (radial) {
          const r = Math.max(reach[j] * minFraction, reach[j] * profile(t) - inset[j] + wobble);
          out.push(new THREE.Vector3(cx + dirX[j] * r + leanX * rise, y, cz + dirZ[j] * r + leanZ * rise));
        } else {
          const d = (inset[j] + wobble * 0.6) * miter[j];
          out.push(new THREE.Vector3(pts[j][0] - nx[j] * d + leanX * rise, y, pts[j][1] - nz[j] * d + leanZ * rise));
        }
      }
      return out;
    };

    const walls: Array<{ bottom: THREE.Vector3[]; top: THREE.Vector3[] }> = [];
    const ledgeColor = new THREE.Color();
    let yb = baseY;
    let bottom = ring(yb);
    let top = bottom;
    let band = STRATA[0];
    for (let i = strataIndex(baseY + 1e-4); ; i++) {
      band = STRATA[Math.min(i, STRATA.length - 1)];
      const yt = Math.min(band.y1, topY);
      const h = yt - yb;
      const last = yt >= topY - 1e-5 || i >= STRATA.length - 1;
      for (let j = 0; j < n; j++) inset[j] += h * Math.min(run[j], 0.3) * (1.25 - band.hard) * (0.7 + 0.6 * rng());
      top = ring(yt);
      if (last) for (const p of top) p.y += (rng() - 0.5) * Math.min(0.8, rough * 1.6);
      walls.push({ bottom, top });
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n;
        this.quad(bottom[j], bottom[k], top[k], top[j], nx[j] + nx[k], 0, nz[j] + nz[k], this.shade(band.color, jitter, o));
      }
      if (last) break;

      // ledge / tread up to the foot of the next band
      const next = STRATA[i + 1];
      let total = 0;
      for (let j = 0; j < n; j++) {
        let step = h * Math.max(0, run[j] - 0.3);
        if (band.hard > 0.8) step += ledgeWidth * (0.35 + rng()) * Math.min(1, 0.4 + run[j] * 4);
        else if (next.hard > 0.8 && run[j] < 0.5) step -= 0.32 * rng(); // the caprock above stands proud
        inset[j] += step;
        total += step;
      }
      const shelf = ring(yt);
      const up = total >= 0;
      ledgeColor.copy(band.color).lerp(up ? RC.sandstone : RC.shadow, up ? 0.5 : 0.6);
      for (let j = 0; j < n; j++) {
        const k = (j + 1) % n;
        this.quad(top[j], top[k], shelf[k], shelf[j], 0, up ? 1 : -1, 0, this.shade(ledgeColor, jitter, o));
      }
      bottom = shelf;
      yb = yt;
    }

    // cap
    const contour = top.map((p) => new THREE.Vector2(p.x, p.z));
    const faces = THREE.ShapeUtils.triangulateShape(contour, []);
    ledgeColor.copy(RC.sandstone).lerp(band.color, 0.22);
    for (const face of faces) {
      this.tri(top[face[0]], top[face[1]], top[face[2]], 0, 1, 0, this.shade(ledgeColor, jitter, o));
    }
    const summit = new THREE.Vector3();
    for (const p of top) summit.add(p);
    summit.multiplyScalar(1 / n);

    return {
      top: summit,
      faceAt(heading: number, y: number) {
        const hx = Math.sin(heading);
        const hz = Math.cos(heading);
        let wall = walls[walls.length - 1];
        for (const w of walls) {
          if (y <= w.top[0].y) {
            wall = w;
            break;
          }
        }
        let best = 0;
        let bestDot = -Infinity;
        const centreX = summit.x - leanX * (summit.y - Math.max(0, y));
        const centreZ = summit.z - leanZ * (summit.y - Math.max(0, y));
        for (let j = 0; j < n; j++) {
          const k = (j + 1) % n;
          const mx = (wall.bottom[j].x + wall.bottom[k].x + wall.top[j].x + wall.top[k].x) * 0.25 - centreX;
          const mz = (wall.bottom[j].z + wall.bottom[k].z + wall.top[j].z + wall.top[k].z) * 0.25 - centreZ;
          const ml = Math.hypot(mx, mz) || 1;
          const dot = (mx * hx + mz * hz) / ml;
          if (dot > bestDot) {
            bestDot = dot;
            best = j;
          }
        }
        const k = (best + 1) % n;
        const y0 = wall.bottom[best].y;
        const y1 = wall.top[best].y;
        const f = y1 > y0 ? clamp01((y - y0) / (y1 - y0)) : 0;
        const a = new THREE.Vector3().lerpVectors(wall.bottom[best], wall.top[best], f);
        const b = new THREE.Vector3().lerpVectors(wall.bottom[k], wall.top[k], f);
        const position = a.clone().lerp(b, 0.5);
        const edge = b.sub(a);
        const normal = new THREE.Vector3(edge.z, 0, -edge.x).normalize();
        if (normal.x * (position.x - centreX) + normal.z * (position.z - centreZ) < 0) normal.negate();
        return { position, normal };
      },
    };
  }

  /**
   * Stepped benches traced as contour lines of a level field (marching squares):
   * flat treads, vertical risers, every riser one strata band. This is the
   * camera-side wall of every canyon in the chapter — fed with the distance from
   * the walkable floor, it can never rise above the sight line that passes over it.
   */
  addBenches(o: BenchOptions): BenchTable {
    const { cell, minX, minZ } = o;
    const nx = Math.round((o.maxX - minX) / cell);
    const nz = Math.round((o.maxZ - minZ) / cell);
    const stride = nx + 1;
    const field = new Float32Array(stride * (nz + 1));
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) field[j * stride + i] = o.level(minX + i * cell, minZ + j * cell);
    }
    const heightOf = (k: number): number => (k < 0 ? o.floorY : o.floorY + o.first + o.rise * k);
    const treadTone = new THREE.Color();
    const riserTone = new THREE.Color();
    const treadColor = (k: number, x: number, z: number): THREE.Color => {
      strataColor(heightOf(k) - 0.4, treadTone).lerp(RC.sandstone, 0.55);
      // tone varies in broad patches, never cell by cell
      return treadTone.multiplyScalar(0.95 + 0.1 * hash1(Math.floor(x / 13) * 7 + Math.floor(z / 11) * 13 + k * 3, 1.7));
    };
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const c = new THREE.Vector3();
    const d = new THREE.Vector3();
    const px = [0, 0, 0, 0];
    const pz = [0, 0, 0, 0];
    const v = [0, 0, 0, 0];
    const polyX: number[] = [];
    const polyZ: number[] = [];
    const polyCross: boolean[] = [];

    const cellRange = (i: number, j: number): [number, number] => {
      const o0 = j * stride + i;
      const lo = Math.min(field[o0], field[o0 + 1], field[o0 + stride], field[o0 + stride + 1]);
      const hi = Math.max(field[o0], field[o0 + 1], field[o0 + stride], field[o0 + stride + 1]);
      return [Math.floor(lo), Math.floor(hi)];
    };

    for (let j = 0; j < nz; j++) {
      const z0 = minZ + j * cell;
      const z1 = z0 + cell;
      // the level top beyond the last riser: one long quad instead of a row of cells
      let run = nx;
      const [endLo, endHi] = cellRange(nx - 1, j);
      if (endLo === endHi && endLo >= 0) {
        while (run > 0) {
          const [lo, hi] = cellRange(run - 1, j);
          if (lo !== endLo || hi !== endLo) break;
          run--;
        }
        const y = heightOf(endLo);
        a.set(minX + run * cell, y, z0);
        b.set(o.maxX, y, z0);
        c.set(o.maxX, y, z1);
        d.set(minX + run * cell, y, z1);
        this.quad(a, b, c, d, 0, 1, 0, treadColor(endLo, (minX + run * cell + o.maxX) / 2, z0));
      }
      for (let i = 0; i < run; i++) {
        const o0 = j * stride + i;
        const x0 = minX + i * cell;
        px[0] = x0;
        pz[0] = z0;
        v[0] = field[o0];
        px[1] = x0 + cell;
        pz[1] = z0;
        v[1] = field[o0 + 1];
        px[2] = x0 + cell;
        pz[2] = z1;
        v[2] = field[o0 + stride + 1];
        px[3] = x0;
        pz[3] = z1;
        v[3] = field[o0 + stride];
        const kMin = Math.floor(Math.min(v[0], v[1], v[2], v[3]));
        const kMax = Math.floor(Math.max(v[0], v[1], v[2], v[3]));
        if (kMax < 0) continue;
        if (kMin >= 0) {
          const y = heightOf(kMin);
          a.set(px[0], y, pz[0]);
          b.set(px[1], y, pz[1]);
          c.set(px[2], y, pz[2]);
          d.set(px[3], y, pz[3]);
          this.quad(a, b, c, d, 0, 1, 0, treadColor(kMin, x0, z0));
        }
        for (let k = Math.max(kMin + 1, 0); k <= kMax; k++) {
          // the part of the cell at or above level k
          polyX.length = 0;
          polyZ.length = 0;
          polyCross.length = 0;
          for (let e = 0; e < 4; e++) {
            const f = (e + 1) % 4;
            const inA = v[e] >= k;
            const inB = v[f] >= k;
            if (inA) {
              polyX.push(px[e]);
              polyZ.push(pz[e]);
              polyCross.push(false);
            }
            if (inA !== inB) {
              const t = (k - v[e]) / (v[f] - v[e]);
              polyX.push(px[e] + (px[f] - px[e]) * t);
              polyZ.push(pz[e] + (pz[f] - pz[e]) * t);
              polyCross.push(true);
            }
          }
          const count = polyX.length;
          if (count < 3) continue;
          const yTop = heightOf(k);
          const yFoot = k === 0 ? o.floorY - 1.5 : heightOf(k - 1);
          let cx = 0;
          let cz = 0;
          for (let m = 0; m < count; m++) {
            cx += polyX[m] / count;
            cz += polyZ[m] / count;
          }
          const tread = treadColor(k, cx, cz);
          a.set(polyX[0], yTop, polyZ[0]);
          for (let m = 1; m < count - 1; m++) {
            b.set(polyX[m], yTop, polyZ[m]);
            c.set(polyX[m + 1], yTop, polyZ[m + 1]);
            this.tri(a, b, c, 0, 1, 0, tread);
          }
          for (let m = 0; m < count; m++) {
            const m1 = (m + 1) % count;
            if (!polyCross[m] || !polyCross[m1]) continue;
            strataColor((yTop + yFoot) * 0.5 + 0.3, riserTone);
            if (k === 0) riserTone.lerp(RC.dust, 0.35);
            riserTone.multiplyScalar(0.95 + 0.1 * this.rng());
            a.set(polyX[m], yFoot, polyZ[m]);
            b.set(polyX[m1], yFoot, polyZ[m1]);
            c.set(polyX[m1], yTop, polyZ[m1]);
            d.set(polyX[m], yTop, polyZ[m]);
            this.quad(a, b, c, d, (polyX[m] + polyX[m1]) / 2 - cx, 0, (polyZ[m] + polyZ[m1]) / 2 - cz, riserTone);
          }
        }
      }
    }

    return {
      heightAt(x: number, z: number): number {
        const fx = (x - minX) / cell;
        const fz = (z - minZ) / cell;
        if (fx < 0 || fz < 0 || fx >= nx || fz >= nz) return o.floorY;
        const i = Math.floor(fx);
        const j = Math.floor(fz);
        const u = fx - i;
        const w = fz - j;
        const o0 = j * stride + i;
        const level = lerp(lerp(field[o0], field[o0 + 1], u), lerp(field[o0 + stride], field[o0 + stride + 1], u), w);
        return heightOf(Math.floor(level));
      },
    };
  }

  build(name: string, castShadow: boolean): THREE.Mesh {
    const mesh = new THREE.Mesh(this.soup.build(), createFacetedMaterial({ roughness: 1 }));
    mesh.name = name;
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    mesh.updateMatrix();
    return mesh;
  }
}

/** An irregular n-gon footprint around (x, z): the plan of a pillar or butte. */
export function polygonFootprint(
  seed: number,
  x: number,
  z: number,
  radius: number,
  sides: number,
  options: { elongation?: number; yaw?: number; irregularity?: number } = {},
): Array<[number, number]> {
  const rng = createRng(seed);
  const elongation = options.elongation ?? 1;
  const yaw = options.yaw ?? 0;
  const irregularity = options.irregularity ?? 0.22;
  const cos = Math.cos(yaw);
  const sin = Math.sin(yaw);
  const out: Array<[number, number]> = [];
  for (let s = 0; s < sides; s++) {
    const angle = ((s + (rng() - 0.5) * 0.5) / sides) * TAU;
    const r = radius * (1 - irregularity + 2 * irregularity * rng());
    const lx = Math.cos(angle) * r * elongation;
    const lz = Math.sin(angle) * r;
    out.push([x + lx * cos + lz * sin, z - lx * sin + lz * cos]);
  }
  return out;
}

/** Silhouettes for free-standing pillars (radial `profile` functions, t = 0 ground … 1 top). */
export const PILLAR_PROFILES = {
  /** Slight taper under a flaring caprock. */
  column: (t: number): number => lerp(1, 0.76, smoothstep(0, 0.85, t)) + 0.2 * smoothstep(0.86, 0.92, t),
  /** Tapers to a blunt point. */
  needle: (t: number): number => lerp(1, 0.3, Math.pow(t, 0.9)) + 0.14 * smoothstep(0.05, 0, t),
  /** Narrow neck under a wide cap. */
  hoodoo: (t: number): number =>
    lerp(1, 0.5, smoothstep(0, 0.7, t)) + 0.4 * smoothstep(0.76, 0.83, t) - 0.14 * smoothstep(0.93, 1, t),
  /** Three decisive steps. */
  stepped: (t: number): number => 1 - 0.2 * smoothstep(0.28, 0.31, t) - 0.2 * smoothstep(0.58, 0.61, t) - 0.14 * smoothstep(0.84, 0.87, t),
  /** A pedestal pinched almost through (the balanced rock's foot). */
  pedestal: (t: number): number => lerp(1, 0.36, Math.pow(t, 1.4)),
} as const;

function meshProp(mass: RockMass, name: string): { object: THREE.Group; mesh: THREE.Mesh } {
  const object = new THREE.Group();
  object.name = name;
  const mesh = mass.build(name, true);
  object.add(mesh);
  return { object, mesh };
}

function disposeMeshes(root: THREE.Object3D): void {
  root.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh && !(o as THREE.Points).isPoints) return;
    mesh.geometry.dispose();
    const m = mesh.material;
    if (Array.isArray(m)) for (const one of m) one.dispose();
    else m.dispose();
  });
}

// ------------------------------------------------------------ small fittings

/** A dull bronze banner hook: wall plate, arm, upturned nib, two rotted threads. `normal` is horizontal. */
function addHook(mass: RockMass, at: THREE.Vector3, normal: THREE.Vector3, scale: number): THREE.Vector3 {
  const yaw = Math.atan2(normal.x, normal.z);
  const s = scale;
  const along = (d: number, up: number, out: THREE.Vector3): THREE.Vector3 =>
    out.set(at.x + normal.x * d, at.y + up, at.z + normal.z * d);
  const p = new THREE.Vector3();
  along(0.03 * s, 0, p);
  mass.box(p.x, p.y, p.z, 0.16 * s, 0.2 * s, 0.035 * s, RC.bronzeDark, yaw);
  along(0.24 * s, -0.02 * s, p);
  mass.box(p.x, p.y, p.z, 0.05 * s, 0.05 * s, 0.22 * s, RC.bronze, yaw);
  along(0.44 * s, 0.07 * s, p);
  mass.box(p.x, p.y, p.z, 0.05 * s, 0.13 * s, 0.05 * s, RC.bronze, yaw);
  // threads
  const tip = along(0.36 * s, -0.06 * s, new THREE.Vector3());
  const side = new THREE.Vector3(normal.z, 0, -normal.x);
  for (let i = 0; i < 2; i++) {
    const length = (0.5 + 0.35 * i) * s;
    const a = tip.clone().addScaledVector(side, (i - 0.5) * 0.06 * s);
    const b = a.clone().addScaledVector(side, 0.03 * s);
    const c = b.clone().add(V(0.02 * i, -length, 0.03 * s));
    const d = a.clone().add(V(0.02 * i, -length, 0.03 * s));
    mass.quad(a, b, c, d, normal.x, 0, normal.z, RC.husk);
    mass.quad(a, b, c, d, -normal.x, 0, -normal.z, RC.husk);
  }
  return tip;
}

/** A small heap of husks and seed-flakes: what the wind could carry to an empty hook. */
function addHuskDrift(mass: RockMass, x: number, y: number, z: number, radius: number, seed: number): void {
  const rng = createRng(seed);
  const tone = new THREE.Color();
  const apex = new THREE.Vector3(x + (rng() - 0.5) * radius * 0.3, y + radius * 0.34, z + (rng() - 0.5) * radius * 0.3);
  const rim: THREE.Vector3[] = [];
  const sides = 7;
  for (let s = 0; s < sides; s++) {
    const a = (s / sides) * TAU;
    const r = radius * (0.75 + 0.5 * rng());
    rim.push(new THREE.Vector3(x + Math.cos(a) * r, y - 0.05, z + Math.sin(a) * r));
  }
  for (let s = 0; s < sides; s++) {
    tone.copy(RC.husk).multiplyScalar(0.85 + 0.3 * rng());
    mass.tri(apex, rim[s], rim[(s + 1) % sides], 0, 1, 0, tone);
  }
  // a few loose flakes
  for (let i = 0; i < 5; i++) {
    const a = rng() * TAU;
    const r = radius * (0.9 + 0.9 * rng());
    const fx = x + Math.cos(a) * r;
    const fz = z + Math.sin(a) * r;
    const size = 0.07 + 0.08 * rng();
    const turn = rng() * TAU;
    tone.copy(RC.husk).multiplyScalar(0.9 + 0.25 * rng());
    _p0.set(fx + Math.cos(turn) * size * 1.6, y + 0.03, fz + Math.sin(turn) * size * 1.6);
    _p1.set(fx - Math.sin(turn) * size, y + 0.05, fz + Math.cos(turn) * size);
    _p2.set(fx + Math.sin(turn) * size, y + 0.03, fz - Math.cos(turn) * size);
    mass.tri(_p0, _p1, _p2, 0, 1, 0, tone);
  }
}

// ------------------------------------------------------------- balanced rock

/** A great boulder balanced on a pinched pedestal, ≈ 9 m tall. Anchors: 'top'. */
export function createBalancedRock(seed: number): Prop {
  const mass = new RockMass(seed);
  mass.addSolid(polygonFootprint(seed + 1, 0, 0, 2.5, 7), {
    seed,
    topY: 5.5,
    baseY: -1.5,
    mode: 'radial',
    profile: PILLAR_PROFILES.pedestal,
    rough: 0.16,
    ledge: 0.25,
    lean: [0.03, -0.02],
  });
  const { object } = meshProp(mass, 'balanced-rock');
  const shape = createRockShape({
    seed: seed + 5,
    kind: 'boulder',
    radius: 2.7,
    height: 4.3,
    palette: { base: C.burnt, dark: C.crimson, band: C.sandstone, dust: C.terracotta },
    bandStrength: 0.75,
  });
  const boulder = new THREE.Mesh(shape.geometry, createFacetedMaterial({ roughness: 1 }));
  boulder.name = 'balanced-boulder';
  boulder.castShadow = true;
  boulder.receiveShadow = true;
  boulder.position.set(0.45, 4.9, -0.25);
  boulder.rotation.set(0.09, 0.7, -0.07);
  boulder.updateMatrixWorld(true);
  object.add(boulder);
  const top = shape.top.clone().applyMatrix4(boulder.matrixWorld);
  return {
    object,
    colliders: [{ id: 'pedestal', kind: 'circle', x: 0, z: 0, radius: 2.4, top: top.y }],
    anchors: { top },
    dispose(): void {
      disposeMeshes(object);
    },
  };
}

// ----------------------------------------------------------------- rock horn

/** A horn of rock curling over the path, ≈ 5 m. It leans toward local +X. Anchors: 'tip'. */
export function createRockHorn(seed: number): Prop {
  const rng = createRng(seed);
  const soup = new SoupBuilder();
  const path = [
    V(0, -0.7, 0),
    V(0.1, 0.9, 0.05),
    V(0.32, 2.2, 0.12),
    V(0.74, 3.4, 0.16),
    V(1.3, 4.3, 0.12),
    V(1.9, 4.85, 0.04),
  ];
  const radii = [1.05, 0.86, 0.68, 0.5, 0.33, 0.17];
  const tone = new THREE.Color();
  soup.tube(path, radii, 6, (t, side, out) => {
    strataColor(lerp(-0.5, 5, t), tone);
    return out.copy(tone).multiplyScalar(0.94 + 0.12 * hash1(side * 7 + Math.floor(t * 9), seed % 13));
  });
  // a broken stub beside it
  const stub = [V(-0.9, -0.5, 0.5), V(-1.0, 0.5, 0.62), V(-0.95, 1.15, 0.7)];
  soup.tube(stub, [0.6, 0.45, 0.26], 5, (t, _side, out) => strataColor(lerp(-0.5, 1.2, t), out).multiplyScalar(0.95 + 0.1 * rng()));
  const object = new THREE.Group();
  object.name = 'rock-horn';
  const mesh = new THREE.Mesh(soup.build(), createFacetedMaterial({ roughness: 1 }));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  object.add(mesh);
  const tip = V(2.2, 5.0, 0.0);
  return {
    object,
    colliders: [{ id: 'horn', kind: 'circle', x: 0.1, z: 0.1, radius: 1.05, top: 3.2 }],
    anchors: { tip },
    dispose(): void {
      disposeMeshes(object);
    },
  };
}

// ------------------------------------------------------------------ the Vane

export interface VaneProp extends Prop {
  /** 0 = jammed edge-on to the canyon, 1 = turned 70° (instant setter; the chapter animates it). */
  setAngle(amount: number): void;
  /** 0..1 proximity glow on the fin's seam (interaction indicator). */
  setHighlight(amount: number): void;
  /** 0..1 — the seam floods with light once the Vane has turned. */
  setLit(amount: number): void;
}

const VANE_TURN = THREE.MathUtils.degToRad(70);

/**
 * A stone fin 3 m tall on a bronze pivot — the builders' violet-grey stone, the
 * first made thing in the canyon. At angle 0 its chord lies along local Z.
 * Anchors: 'top', 'pivot'.
 */
export function createVane(seed: number): VaneProp {
  const rng = createRng(seed);
  const base = new RockMass(seed);
  // socket stone sunk in the floor, bronze collar
  const socket = polygonFootprint(seed + 1, 0, 0, 1.05, 8, { irregularity: 0.06 });
  const ring: THREE.Vector3[][] = [-0.5, 0.28, 0.36].map((y, index) =>
    socket.map(([x, z]) => new THREE.Vector3(x * (index === 2 ? 0.86 : 1), y, z * (index === 2 ? 0.86 : 1))),
  );
  const tone = new THREE.Color();
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 8; j++) {
      const k = (j + 1) % 8;
      tone.copy(i === 0 ? RC.ancient : RC.ancientLight).multiplyScalar(0.93 + 0.14 * rng());
      base.quad(ring[i][j], ring[i][k], ring[i + 1][k], ring[i + 1][j], ring[i][j].x + ring[i][k].x, i, ring[i][j].z + ring[i][k].z, tone);
    }
  }
  const centre = V(0, 0.36, 0);
  for (let j = 0; j < 8; j++) base.tri(centre, ring[2][j], ring[2][(j + 1) % 8], 0, 1, 0, RC.ancientLight);
  base.box(0, 0.42, 0, 0.52, 0.07, 0.52, RC.bronzeDark, Math.PI / 4);
  // index marks: where the fin should point
  base.box(0.0, 0.37, -0.82, 0.05, 0.02, 0.16, RC.bronze, 0);
  base.box(Math.sin(VANE_TURN) * -0.82, 0.37, Math.cos(VANE_TURN) * -0.82, 0.05, 0.02, 0.16, RC.bronze, VANE_TURN);

  const object = new THREE.Group();
  object.name = 'vane';
  object.add(base.build('vane-socket', true));

  // the fin
  const fin = new RockMass(seed + 9);
  const outline: Array<[number, number]> = [
    [0, -0.86],
    [0.17, -0.3],
    [0.14, 0.5],
    [0, 0.86],
    [-0.14, 0.5],
    [-0.17, -0.3],
  ];
  const heights = [0.42, 1.0, 1.7, 2.4, 2.95];
  const rings = heights.map((y, i) => {
    const t = i / (heights.length - 1);
    const chord = lerp(1, 0.66, Math.pow(t, 1.4));
    const thick = lerp(1, 0.7, t);
    const shift = 0.1 * t * t; // the fin rakes back a little
    return outline.map(([x, z]) => {
      const slant = i === heights.length - 1 ? 0.22 * z : 0;
      return new THREE.Vector3(x * thick, y + slant, z * chord + shift);
    });
  });
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < 6; j++) {
      const k = (j + 1) % 6;
      const mid = (heights[i] + heights[i + 1]) * 0.5;
      tone.copy(hash1(Math.floor(mid * 2.3), seed % 11) > 0.55 ? RC.ancientLight : RC.ancient).multiplyScalar(0.92 + 0.16 * rng());
      if (hash1(i * 6 + j, 4.2) > 0.86) tone.lerp(RC.ancientDark, 0.6);
      fin.quad(rings[i][j], rings[i][k], rings[i + 1][k], rings[i + 1][j], rings[i][j].x + rings[i][k].x, 0, rings[i][j].z + rings[i][k].z, tone);
    }
  }
  const crown = rings[rings.length - 1];
  const apex = V(0, 3.12, 0.12);
  for (let j = 0; j < 6; j++) fin.tri(apex, crown[j], crown[(j + 1) % 6], 0, 1, 0, RC.ancientLight);
  // bronze shoe and leading-edge strip
  fin.box(0, 0.5, 0, 0.2, 0.12, 0.62, RC.bronze, 0);
  fin.box(0, 1.55, -0.74, 0.035, 1.0, 0.035, RC.bronzeDark, 0);

  const rotor = new THREE.Group();
  rotor.name = 'vane-fin';
  const finMesh = fin.build('vane-fin-stone', true);
  rotor.add(finMesh);

  // carved seam on both broad faces + a small glyph where the hand goes
  const strips: GlowStrip[] = [];
  for (const side of [1, -1]) {
    const pts: THREE.Vector3[] = [];
    const sides: THREE.Vector3[] = [];
    for (let i = 0; i <= 6; i++) {
      const y = lerp(0.72, 2.7, i / 6);
      const t = (y - 0.42) / (2.95 - 0.42);
      pts.push(V(side * (0.165 * lerp(1, 0.7, t) + 0.012), y, 0.08 * t * t + 0.06));
      sides.push(V(0, 0, 1));
    }
    strips.push(ribbon(pts, sides, 0.035));
    const glyph = createSpiralGlyphStrip({ radius: 0.2, turns: 2, width: 0.035, tail: 0.4, segmentsPerTurn: 12 });
    const m = new THREE.Matrix4()
      .makeRotationZ((side * Math.PI) / 2)
      .setPosition(side * 0.172, 1.42, -0.32);
    strips.push(transformStrip(glyph, m));
  }
  const glow = new GlowMesh(strips, { glow: RC.glow, dark: RC.ancientDark.clone().multiplyScalar(0.6) });
  rotor.add(glow.mesh);
  object.add(rotor);

  let highlight = 0;
  let lit = 0;
  const refresh = (): void => {
    for (let i = 0; i < glow.sectionCount; i++) glow.setSection(i, 1, Math.max(lit, highlight * 0.75), 0);
  };
  refresh();

  return {
    object,
    colliders: [{ id: 'vane', kind: 'circle', x: 0, z: 0, radius: 0.95, top: 3.1 }],
    anchors: { top: V(0, 3.2, 0), pivot: V(0, 1.3, 0) },
    setAngle(amount: number): void {
      rotor.rotation.y = clamp01(amount) * VANE_TURN + Math.max(0, amount - 1) * VANE_TURN;
    },
    setHighlight(amount: number): void {
      const v = clamp01(amount);
      if (v === highlight) return;
      highlight = v;
      refresh();
    },
    setLit(amount: number): void {
      const v = clamp01(amount);
      if (v === lit) return;
      lit = v;
      refresh();
    },
    dispose(): void {
      glow.dispose();
      disposeMeshes(object);
    },
  };
}

// ------------------------------------------------------------- the sand plug

export interface SandPlugProp extends Prop {
  /** 0 = the slot is choked with sand, 1 = blasted clear (instant setter; the chapter animates it over ~4 s). */
  setCleared(amount: number): void;
  readonly cleared: number;
}

const PLUG_PARTICLES = 240;

/**
 * The carved slot's two piers, the wedge of sand that chokes it, the spiral
 * glyph the sand has buried on the west pier and the hook above its drift.
 * Local space: origin at the slot mouth, +Z toward the Choke, the passage runs
 * to −Z; the slot is 4 m wide. Anchors: 'mouth', 'hook', 'glyph'.
 */
export function createSandPlug(seed: number): SandPlugProp {
  const rng = createRng(seed);
  const object = new THREE.Group();
  object.name = 'sand-plug';

  // --- piers (dressed red rock: the first carved surfaces in the canyon)
  const stone = new RockMass(seed + 1);
  const tone = new THREE.Color();
  const pier = (x: number, height: number, depth: number): void => {
    const courses = Math.round(height / 1.15);
    for (let i = 0; i < courses; i++) {
      const y0 = -0.6 + (i * (height + 0.6)) / courses;
      const y1 = -0.6 + ((i + 1) * (height + 0.6)) / courses;
      tone.copy(i % 2 === 0 ? RC.carved : RC.carvedDark).lerp(RC.carved, 0.55).multiplyScalar(0.95 + 0.1 * rng());
      const taper = 1 - 0.03 * i;
      stone.box(x, (y0 + y1) * 0.5, -0.2, 0.5 * taper, (y1 - y0) * 0.5, depth * taper, tone, 0);
    }
    tone.copy(RC.sandstone);
    stone.box(x, height + 0.12, -0.2, 0.6, 0.14, depth + 0.1, tone, 0);
  };
  pier(-2.5, 5.2, 1.0);
  pier(2.5, 2.9, 0.9);
  // the hook on the west pier, facing the chamber, and what the wind has left under it
  const hookTip = addHook(stone, V(-2.5, 3.5, 0.82), V(0, 0, 1), 1.0);
  addHuskDrift(stone, -2.7, 0.02, 1.9, 0.6, seed + 3);
  object.add(stone.build('slot-piers', true));

  // --- the sand
  const sand = new RockMass(seed + 2);
  const sections: Array<{ z: number; h: number; w: number }> = [
    { z: 6.2, h: 0.0, w: 4.6 },
    { z: 4.0, h: 1.0, w: 3.9 },
    { z: 1.6, h: 3.1, w: 2.6 },
    { z: -0.6, h: 4.5, w: 2.02 },
    { z: -3.6, h: 4.3, w: 2.02 },
    { z: -7.0, h: 3.0, w: 2.02 },
    { z: -10.0, h: 0.5, w: 2.02 },
    { z: -11.5, h: 0.0, w: 2.02 },
  ];
  const across = [-1, -0.5, 0, 0.5, 1];
  const crown = [0.78, 0.95, 1, 0.93, 0.74];
  const grid = sections.map((s) =>
    across.map(
      (u, k) =>
        new THREE.Vector3(u * s.w, s.h === 0 ? -0.2 : s.h * crown[k] * (0.93 + 0.14 * rng()), s.z + (rng() - 0.5) * 0.5),
    ),
  );
  const sandTone = new THREE.Color();
  for (let i = 0; i < grid.length - 1; i++) {
    for (let k = 0; k < across.length - 1; k++) {
      sandTone.copy(RC.sand).lerp(RC.sandstone, rng() * 0.7).lerp(RC.dust, 0.25 * rng());
      sand.quad(grid[i][k], grid[i][k + 1], grid[i + 1][k + 1], grid[i + 1][k], 0, 1, 0, sandTone);
    }
  }
  const sandMesh = sand.build('plug-sand', true);
  sandMesh.matrixAutoUpdate = true;
  object.add(sandMesh);

  // --- the buried glyph on the inner (east) face of the west pier
  const glyphStrip = createSpiralGlyphStrip({ radius: 0.82, turns: 3, width: 0.085, tail: 0.5 });
  transformStrip(glyphStrip, new THREE.Matrix4().makeRotationZ(-Math.PI / 2).setPosition(-1.985, 2.3, -0.2));
  const glow = new GlowMesh([glyphStrip], { glow: RC.glow, dark: RC.groove });
  object.add(glow.mesh);

  // --- the blast
  const start = new Float32Array(PLUG_PARTICLES * 3);
  const velocity = new Float32Array(PLUG_PARTICLES * 3);
  const delay = new Float32Array(PLUG_PARTICLES);
  const positions = new Float32Array(PLUG_PARTICLES * 3);
  for (let i = 0; i < PLUG_PARTICLES; i++) {
    start[i * 3] = (rng() - 0.5) * 3.6;
    start[i * 3 + 1] = 0.2 + rng() * 3.8;
    start[i * 3 + 2] = 2.5 - rng() * 9;
    velocity[i * 3] = (rng() - 0.5) * 5;
    velocity[i * 3 + 1] = 1.5 + rng() * 6.5;
    velocity[i * 3 + 2] = -(9 + rng() * 17);
    delay[i] = rng() * 0.55;
    positions[i * 3 + 1] = -60;
  }
  const burstGeometry = new THREE.BufferGeometry();
  const burstAttribute = new THREE.BufferAttribute(positions, 3);
  burstAttribute.setUsage(THREE.DynamicDrawUsage);
  burstGeometry.setAttribute('position', burstAttribute);
  burstGeometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 4, -12), 40);
  const burstMaterial = new THREE.PointsMaterial({
    color: RC.sandstone,
    size: 0.5,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const burst = new THREE.Points(burstGeometry, burstMaterial);
  burst.name = 'plug-burst';
  burst.visible = false;
  object.add(burst);

  let cleared = -1;
  const prop: SandPlugProp = {
    object,
    colliders: [
      { id: 'pier-west', kind: 'box', x: -2.6, z: -0.2, halfX: 0.6, halfZ: 1.1, rotation: 0, top: 5.2 },
      { id: 'pier-east', kind: 'box', x: 2.6, z: -0.2, halfX: 0.6, halfZ: 1.0, rotation: 0, top: 2.9 },
    ],
    anchors: { mouth: V(0, 0, 0), hook: hookTip, glyph: V(-1.9, 2.3, -0.2) },
    get cleared(): number {
      return Math.max(0, cleared);
    },
    setCleared(amount: number): void {
      const t = clamp01(amount);
      if (t === cleared) return;
      cleared = t;
      // the wedge collapses and is dragged north through the slot
      const gone = easeInOutCubic(clamp01(t / 0.8));
      sandMesh.scale.set(1, Math.max(0.001, 1 - gone), 1);
      sandMesh.position.z = -7 * gone * gone;
      sandMesh.visible = t < 0.8;
      // sand scours off the pier and the glyph comes clean
      glow.setSection(0, smoothstep(0.3, 0.95, t), 1, 0);
      const active = t > 0 && t < 1;
      burst.visible = active;
      if (active) {
        for (let i = 0; i < PLUG_PARTICLES; i++) {
          const tau = (t - delay[i]) / 0.42;
          const o = i * 3;
          if (tau <= 0 || tau >= 1) {
            positions[o + 1] = -60;
            continue;
          }
          const s = tau * 1.5;
          positions[o] = start[o] + velocity[o] * s;
          positions[o + 1] = Math.max(0.05, start[o + 1] + velocity[o + 1] * s - 4.5 * s * s);
          positions[o + 2] = start[o + 2] + velocity[o + 2] * s;
        }
        burstAttribute.needsUpdate = true;
        burstMaterial.opacity = 0.85 * (1 - smoothstep(0.8, 1, t));
      }
    },
    dispose(): void {
      glow.dispose();
      disposeMeshes(object);
    },
  };
  prop.setCleared(0);
  return prop;
}

// ------------------------------------------------------------ carved passage

/**
 * Dressed stone lining for the Throat: a tall coursed band at the foot of the
 * living cliff on one side, a low cut-away wall on the camera side. `west` and
 * `east` are the wall-foot polylines (same length, world space, y = floor).
 */
export function createThroatLiner(
  seed: number,
  west: THREE.Vector3[],
  east: THREE.Vector3[],
  westHeight: number,
  eastHeight: number,
): { mesh: THREE.Mesh; dispose(): void } {
  const rng = createRng(seed);
  const mass = new RockMass(seed);
  const tone = new THREE.Color();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  const wall = (line: THREE.Vector3[], height: number, facing: number, thickness: number): void => {
    const courses = Math.max(2, Math.round(height / 1.15));
    for (let i = 0; i < line.length - 1; i++) {
      const p = line[i];
      const q = line[i + 1];
      for (let k = 0; k < courses; k++) {
        const y0 = -0.4 + (k * (height + 0.4)) / courses;
        const y1 = -0.4 + ((k + 1) * (height + 0.4)) / courses;
        tone.copy((i + k) % 2 === 0 ? RC.carved : RC.carvedDark).lerp(RC.carved, 0.5).multiplyScalar(0.93 + 0.12 * rng());
        const lean = -0.035 * facing;
        a.set(p.x + lean * Math.max(0, y0), p.y + y0, p.z);
        b.set(q.x + lean * Math.max(0, y0), q.y + y0, q.z);
        c.set(q.x + lean * y1, q.y + y1, q.z);
        d.set(p.x + lean * y1, p.y + y1, p.z);
        mass.quad(a, b, c, d, facing, 0, 0, tone);
      }
      // coping and back
      const top = height;
      tone.copy(RC.sandstone).multiplyScalar(0.95 + 0.08 * rng());
      const lean = -0.035 * facing * top;
      a.set(p.x + lean, p.y + top, p.z);
      b.set(q.x + lean, q.y + top, q.z);
      c.set(q.x + lean - facing * thickness, q.y + top, q.z);
      d.set(p.x + lean - facing * thickness, p.y + top, p.z);
      mass.quad(a, b, c, d, 0, 1, 0, tone);
      tone.copy(RC.carvedDark);
      a.set(p.x + lean - facing * thickness, p.y - 0.4, p.z);
      b.set(q.x + lean - facing * thickness, q.y - 0.4, q.z);
      mass.quad(a, b, c, d, -facing, 0, 0, tone);
    }
    // end faces
    for (const end of [0, line.length - 1]) {
      const p = line[end];
      const lean = -0.035 * facing * height;
      a.set(p.x, p.y - 0.4, p.z);
      b.set(p.x - facing * thickness, p.y - 0.4, p.z);
      c.set(p.x + lean - facing * thickness, p.y + height, p.z);
      d.set(p.x + lean, p.y + height, p.z);
      mass.quad(a, b, c, d, 0, 0, end === 0 ? 1 : -1, RC.carved);
    }
  };
  wall(west, westHeight, 1, 0.7);
  wall(east, eastHeight, -1, 1.3);
  const mesh = mass.build('throat-liner', true);
  return {
    mesh,
    dispose(): void {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
    },
  };
}

// ---------------------------------------------------------- the Organ Cliff

export interface OrganCliffProp extends Prop {
  readonly pipeCount: number;
  /** Local-space centres of the pipe mouths (positional sound, cloth). */
  readonly mouths: THREE.Vector3[];
  /** 0..1 — the pipe's mouth and seam light as it speaks. */
  setPipeGlow(index: number, amount: number): void;
  /** 0..1 — warm light inside the Low Door. */
  setDoorGlow(amount: number): void;
}

const ORGAN_PIPES = 23;
const ORGAN_SPACING = 6.5;
const ORGAN_FACE_Z = -6.5;
const PLINTH_HALF = 24;
const PLINTH_HEIGHT = 7.2;
const PLINTH_FRONT = -1.2;
const DOOR_HALF = 1.9;
/** The lit back of the door passage. */
const DOOR_BACK = -4.9;
/** Corbelled arch: [y0, y1, half-width]. */
const DOOR_COURSES: Array<[number, number, number]> = [
  [0, 1.2, DOOR_HALF],
  [1.2, 2.4, DOOR_HALF],
  [2.4, 3.6, DOOR_HALF],
  [3.6, 4.8, DOOR_HALF],
  [4.8, 5.4, 1.25],
  [5.4, 6.0, 0.6],
  [6.0, PLINTH_HEIGHT, 0],
];

/**
 * A cliff 70–95 m tall whose 23 engaged hoodoo columns are bored into organ
 * pipes — natural at the foot, machined above the mouth — over a coursed plinth
 * with the corbelled Low Door. Local space: origin at the door threshold,
 * +Z looks out into the Amphitheatre, the cliff face stands at z ≈ −6.5.
 * Anchors: 'door', 'above' (4 m up in front of the door), 'inside'.
 */
export function createOrganCliff(seed: number): OrganCliffProp {
  const rng = createRng(seed);
  const mass = new RockMass(seed);
  const tone = new THREE.Color();

  // --- the living cliff: three stepped masses, the middle one tallest
  const block = (x0: number, x1: number, front: number, topY: number, salt: number): void => {
    const pts: Array<[number, number]> = [];
    const steps = Math.max(2, Math.round((x1 - x0) / 9));
    for (let i = 0; i <= steps; i++) pts.push([lerp(x0, x1, i / steps), front + (i > 0 && i < steps ? (rng() - 0.5) * 1.2 : 0)]);
    pts.push([x1 + 2, front - 34], [x0 - 2, front - 34]);
    mass.addSolid(pts, {
      seed: seed + salt,
      topY,
      baseY: -4,
      run: (_nx, nz) => (nz > 0.5 ? 0.035 : 0.12),
      rough: 0.3,
      ledge: 0.7,
    });
  };
  block(-34, 34, ORGAN_FACE_Z, 95, 1);
  block(-62, -30, ORGAN_FACE_Z - 0.5, 85, 2);
  block(30, 62, ORGAN_FACE_Z - 0.5, 82, 3);
  block(-90, -58, ORGAN_FACE_Z - 1.1, 73, 4);
  block(58, 90, ORGAN_FACE_Z - 1.1, 70, 5);

  // --- the pipes
  const strips: GlowStrip[] = [];
  const mouths: THREE.Vector3[] = [];
  const SIDES = 10;
  const half = (ORGAN_PIPES - 1) / 2;
  for (let i = 0; i < ORGAN_PIPES; i++) {
    const x = (i - half) * ORGAN_SPACING;
    const centreWeight = 1 - Math.abs(i - half) / half;
    const radius = 2.15 + 0.5 * hash1(i, 5.1) + 0.25 * centreWeight;
    const height = 56 + 30 * Math.pow(centreWeight, 1.25) - (i % 2 === 1 ? 4.5 : 0) + 2 * hash1(i, 9.3);
    const mouthY = Math.abs(x) < PLINTH_HALF ? 14.5 + (i % 2) * 1.4 : 11.5 + (i % 2) * 1.4;
    const pz = ORGAN_FACE_Z + radius * 0.3;

    // ring heights: rough natural foot, then one ring per strata boundary up the machined shaft.
    // The middle pipes stand on the plinth (and clear of the door); the outer ones rise from the ground.
    const onPlinth = Math.abs(x) < PLINTH_HALF;
    const footY = onPlinth ? PLINTH_HEIGHT - 0.4 : -3;
    const flare = onPlinth ? 1.2 : 1.42;
    const ys: number[] = [footY, lerp(footY, mouthY - 0.5, 0.4), lerp(footY, mouthY - 0.5, 0.75), mouthY - 0.5, mouthY, mouthY + 2.6];
    for (let b = strataIndex(mouthY + 2.6); STRATA[b].y1 < height - 2.4; b++) {
      if (STRATA[b].y1 > mouthY + 3.4) ys.push(STRATA[b].y1);
    }
    ys.push(height - 1.7, height - 0.7, height);
    const scale = (y: number): number => {
      if (y < mouthY - 0.5) return lerp(flare, 1.0, smoothstep(footY, mouthY - 0.5, y));
      if (y >= height - 0.01) return 1.1;
      if (y >= height - 0.75) return 1.22;
      return lerp(1.0, 0.9, clamp01((y - mouthY) / (height - mouthY)));
    };
    const rings = ys.map((y) => {
      const natural = y < mouthY - 0.6 || y > height - 1.0;
      const out: THREE.Vector3[] = [];
      for (let s = 0; s < SIDES; s++) {
        const heading = ((s - 0.5) / SIDES) * TAU; // face 0 looks straight out (+Z)
        const r = radius * scale(y) * (natural ? 0.9 + 0.22 * rng() : 1);
        out.push(new THREE.Vector3(x + Math.sin(heading) * r, y + (natural && y > 0 ? (rng() - 0.5) * 0.5 : 0), pz + Math.cos(heading) * r));
      }
      return out;
    });
    for (let k = 0; k < rings.length - 1; k++) {
      const yMid = (ys[k] + ys[k + 1]) * 0.5;
      const machined = ys[k] >= mouthY - 0.6 && ys[k + 1] <= height - 1.7;
      for (let s = 0; s < SIDES; s++) {
        const heading = (s / SIDES) * TAU;
        if (Math.cos(heading) < -0.4) continue; // buried in the cliff
        const s1 = (s + 1) % SIDES;
        strataColor(yMid, tone);
        if (machined) tone.lerp(RC.carved, 0.3).multiplyScalar(0.97 + 0.06 * rng());
        else tone.multiplyScalar(0.9 + 0.2 * rng());
        if (ys[k + 1] > height - 0.71) tone.copy(RC.sandstone).multiplyScalar(0.92 + 0.12 * rng());
        mass.quad(rings[k][s], rings[k][s1], rings[k + 1][s1], rings[k + 1][s], Math.sin(heading), 0, Math.cos(heading), tone);
      }
    }
    const crown = rings[rings.length - 1];
    const apex = new THREE.Vector3(x + (rng() - 0.5) * radius * 0.5, height + radius * 0.3, pz);
    tone.copy(RC.sandstone);
    for (let s = 0; s < SIDES; s++) mass.tri(apex, crown[s], crown[(s + 1) % SIDES], 0, 1, 0, tone);

    // the mouth: a dark cut on the front facet, bronze lips, a hook under it, a seam above it
    const front = pz + radius * Math.cos(Math.PI / SIDES) * 1.0;
    const mouthHalf = radius * Math.sin(Math.PI / SIDES) * 0.82;
    const mouthCentre = new THREE.Vector3(x, mouthY + 1.3, front + 0.05);
    mouths.push(mouthCentre.clone());
    mass.box(x, mouthY + 2.72, front + 0.08, mouthHalf + 0.18, 0.13, 0.14, RC.bronze, 0);
    mass.box(x, mouthY - 0.1, front + 0.14, mouthHalf + 0.12, 0.1, 0.2, RC.bronzeDark, 0);
    addHook(mass, V(x, mouthY - 0.75, front + 0.06), V(0, 0, 1), 1.25);
    const driftY = onPlinth ? PLINTH_HEIGHT : 0;
    const driftZ = onPlinth ? -2.3 : front + radius * 0.5 + 0.9;
    addHuskDrift(mass, x + 0.2, driftY + 0.02, driftZ, 0.75, seed + 40 + i);

    strips.push(
      ribbon(
        [V(x, mouthY + 0.08, front + 0.06), V(x, mouthY + 2.56, front + 0.06)],
        [V(1, 0, 0), V(1, 0, 0)],
        mouthHalf,
      ),
    );
    const seamTop = height - 4.5;
    const seamPts: THREE.Vector3[] = [];
    const seamSides: THREE.Vector3[] = [];
    for (let q = 0; q <= 6; q++) {
      const y = lerp(mouthY + 3.4, seamTop, q / 6);
      seamPts.push(V(x, y, pz + radius * scale(y) * Math.cos(Math.PI / SIDES) + 0.07));
      seamSides.push(V(1, 0, 0));
    }
    strips.push(ribbon(seamPts, seamSides, (s) => 0.27 * (1 - 0.4 * s)));
  }

  // --- the plinth: coursed, battered, with the corbelled door
  const zAt = (y: number): number => PLINTH_FRONT - 0.07 * y;
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  for (const [y0, y1, halfDoor] of DOOR_COURSES) {
    for (const side of [-1, 1]) {
      let x = halfDoor;
      let blockIndex = 0;
      while (x < PLINTH_HALF - 0.01) {
        const next = Math.min(PLINTH_HALF, x + 2.6 + 2.6 * rng() + (blockIndex === 0 ? 0.4 * (y0 * 0.7 % 1) : 0));
        tone.copy(RC.carved).lerp(RC.carvedDark, 0.12 + 0.5 * hash1(Math.round(y0 * 10) + blockIndex * 3, side + 2)).multiplyScalar(0.95 + 0.08 * rng());
        a.set(side * x, y0, zAt(y0));
        b.set(side * next, y0, zAt(y0));
        c.set(side * next, y1, zAt(y1));
        d.set(side * x, y1, zAt(y1));
        mass.quad(a, b, c, d, 0, 0, 1, tone);
        x = next;
        blockIndex++;
      }
      // door reveal (jamb) for this course, back into the dark
      if (halfDoor > 0) {
        a.set(side * halfDoor, y0, zAt(y0));
        b.set(side * halfDoor, y1, zAt(y1));
        c.set(side * halfDoor, y1, DOOR_BACK - 0.1);
        d.set(side * halfDoor, y0, DOOR_BACK - 0.1);
        tone.copy(RC.carvedDark).lerp(RC.shadow, 0.5);
        mass.quad(a, b, c, d, -side, 0, 0, tone);
      }
    }
  }
  // soffits of the corbel steps
  for (let k = 3; k < DOOR_COURSES.length - 1; k++) {
    const y = DOOR_COURSES[k][1];
    const wide = DOOR_COURSES[k][2];
    const narrow = DOOR_COURSES[k + 1][2];
    for (const side of [-1, 1]) {
      a.set(side * narrow, y, zAt(y));
      b.set(side * wide, y, zAt(y));
      c.set(side * wide, y, DOOR_BACK - 0.1);
      d.set(side * narrow, y, DOOR_BACK - 0.1);
      mass.quad(a, b, c, d, 0, -1, 0, RC.shadow);
    }
  }
  // top, ends, cornice, door frame
  tone.copy(RC.sandstone).lerp(RC.carved, 0.4);
  a.set(-PLINTH_HALF, PLINTH_HEIGHT, zAt(PLINTH_HEIGHT));
  b.set(PLINTH_HALF, PLINTH_HEIGHT, zAt(PLINTH_HEIGHT));
  c.set(PLINTH_HALF, PLINTH_HEIGHT, ORGAN_FACE_Z - 1);
  d.set(-PLINTH_HALF, PLINTH_HEIGHT, ORGAN_FACE_Z - 1);
  mass.quad(a, b, c, d, 0, 1, 0, tone);
  for (const side of [-1, 1]) {
    a.set(side * PLINTH_HALF, -1, zAt(0));
    b.set(side * PLINTH_HALF, PLINTH_HEIGHT, zAt(PLINTH_HEIGHT));
    c.set(side * PLINTH_HALF, PLINTH_HEIGHT, ORGAN_FACE_Z - 1);
    d.set(side * PLINTH_HALF, -1, ORGAN_FACE_Z - 1);
    mass.quad(a, b, c, d, side, 0, 0, RC.carvedDark);
  }
  mass.box(0, PLINTH_HEIGHT - 0.22, zAt(PLINTH_HEIGHT) + 0.12, PLINTH_HALF + 0.35, 0.26, 0.3, RC.sandstone, 0);
  for (const side of [-1, 1]) {
    const inner = DOOR_HALF + 0.6;
    mass.box(side * (inner + PLINTH_HALF + 0.2) * 0.5, 0.5, zAt(0.5) + 0.1, (PLINTH_HALF + 0.2 - inner) * 0.5, 0.55, 0.22, RC.carvedDark, 0);
  }
  for (const side of [-1, 1]) {
    mass.box(side * (DOOR_HALF + 0.3), 2.4, zAt(2.4) + 0.1, 0.3, 2.4, 0.16, RC.sandstone, 0);
    mass.box(side * (1.25 + 0.62), 5.1, zAt(5.1) + 0.1, 0.62, 0.3, 0.16, RC.sandstone, 0);
    mass.box(side * (0.6 + 0.62), 5.7, zAt(5.7) + 0.1, 0.62, 0.3, 0.16, RC.sandstone, 0);
  }
  mass.box(0, 6.32, zAt(6.3) + 0.1, 1.5, 0.32, 0.16, RC.sandstone, 0);
  // three worn steps down into the bowl
  for (let k = 0; k < 3; k++) {
    tone.copy(RC.carved).multiplyScalar(0.96 + 0.05 * k);
    mass.box(0, -0.28 - 0.26 * k, PLINTH_FRONT + 0.9 + 1.15 * k, 5 + 1.4 * k, 0.26, 1.2, tone, 0);
  }
  // threshold slab and the floor inside
  mass.box(0, -0.2, -3.6, DOOR_HALF + 0.1, 0.22, 2.9, RC.carvedDark, 0);

  // door light: the back of the passage, shaped like the opening, and a thin line round the arch
  const doorStrip: GlowStrip = { positions: [], along: [], length: 6 };
  for (const [y0, y1, halfDoor] of DOOR_COURSES) {
    if (halfDoor <= 0) continue;
    const w = halfDoor - 0.03;
    const z = DOOR_BACK;
    doorStrip.positions.push(-w, y0, z, w, y0, z, w, y1, z, -w, y0, z, w, y1, z, -w, y1, z);
    doorStrip.along.push(y0 / 6, y0 / 6, y1 / 6, y0 / 6, y1 / 6, y1 / 6);
  }
  const pipeSections = strips.length;
  strips.push(doorStrip);

  const object = new THREE.Group();
  object.name = 'organ-cliff';
  object.add(mass.build('organ-cliff-rock', true));
  const glow = new GlowMesh(strips, { glow: RC.glow, dark: RC.groove, gain: 2.5, feather: 0.25 });
  object.add(glow.mesh);

  const colliders: Collider[] = [
    { id: 'cliff', kind: 'box', x: 0, z: ORGAN_FACE_Z - 17, halfX: 92, halfZ: 17, rotation: 0, top: 70 },
    { id: 'plinth-west', kind: 'box', x: -(PLINTH_HALF + DOOR_HALF) / 2, z: -3.9, halfX: (PLINTH_HALF - DOOR_HALF) / 2 + 0.2, halfZ: 2.9, rotation: 0, top: PLINTH_HEIGHT },
    { id: 'plinth-east', kind: 'box', x: (PLINTH_HALF + DOOR_HALF) / 2, z: -3.9, halfX: (PLINTH_HALF - DOOR_HALF) / 2 + 0.2, halfZ: 2.9, rotation: 0, top: PLINTH_HEIGHT },
    { id: 'door-back', kind: 'box', x: 0, z: DOOR_BACK - 1.2, halfX: DOOR_HALF + 0.2, halfZ: 1.3, rotation: 0, top: 6 },
    { id: 'pipes-west', kind: 'box', x: -(PLINTH_HALF + 92) / 2, z: -4.4, halfX: (92 - PLINTH_HALF) / 2, halfZ: 2.6, rotation: 0, top: 50 },
    { id: 'pipes-east', kind: 'box', x: (PLINTH_HALF + 92) / 2, z: -4.4, halfX: (92 - PLINTH_HALF) / 2, halfZ: 2.6, rotation: 0, top: 50 },
  ];

  return {
    object,
    colliders,
    anchors: { door: V(0, 0, 0), above: V(0, 4, 4), inside: V(0, 2.2, -3.2), top: V(0, 95, ORGAN_FACE_Z) },
    pipeCount: ORGAN_PIPES,
    mouths,
    setPipeGlow(index: number, amount: number): void {
      if (index < 0 || index >= ORGAN_PIPES) return;
      const v = clamp(amount, 0, 1.4);
      glow.setSection(index * 2, 1, v, 0);
      glow.setSection(index * 2 + 1, clamp01(v * 1.2), v, 0);
    },
    setDoorGlow(amount: number): void {
      glow.setSection(pipeSections, 1, clamp(amount, 0, 1.5), 0);
    },
    dispose(): void {
      glow.dispose();
      disposeMeshes(object);
    },
  };
}

// --------------------------------------------------------- the Weaver's Niche

export interface NicheProp extends Prop {
  setHighlight(amount: number): void;
  /** Starts the glow travelling along the procession (~4 s). */
  play(): void;
  /** Instantly in the found state (save restore). */
  setFound(): void;
}

const MURAL_FIGURES = 6;

/**
 * A shallow carved alcove with the first mural: six tall figures in procession,
 * each carrying a streamer on a staff, and one small empty hook. Local space:
 * origin at the foot of the wall, +Z out of the wall. Anchors: 'centre', 'hook'.
 */
export function createNicheMural(seed: number): NicheProp {
  const rng = createRng(seed);
  const mass = new RockMass(seed);
  const W = 2.7; // half width of the opening
  const H = 3.5;
  // surround: sill, pilasters, corbelled head
  mass.box(0, 0.12, 0.42, W + 0.75, 0.32, 0.62, RC.carved, 0);
  for (const side of [-1, 1]) {
    mass.box(side * (W + 0.38), 1.95, 0.3, 0.38, 1.55, 0.42, RC.carved, 0);
    mass.box(side * (W - 0.2), H + 0.02, 0.3, 0.75, 0.26, 0.46, RC.burntPale, 0);
  }
  mass.box(0, H + 0.5, 0.32, W + 0.9, 0.24, 0.5, RC.sandstone, 0);
  // a solid back so the alcove sits tight against an uneven cliff
  mass.box(0, 1.9, -0.42, W + 0.95, 2.15, 0.48, RC.carvedDark, 0);
  // plastered back panel
  const tone = new THREE.Color();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  const d = new THREE.Vector3();
  const panelZ = 0.07;
  for (let i = 0; i < 6; i++) {
    const x0 = -W + (i * 2 * W) / 6;
    const x1 = -W + ((i + 1) * 2 * W) / 6;
    tone.copy(RC.plaster).multiplyScalar(0.93 + 0.1 * rng());
    a.set(x0, 0.4, panelZ);
    b.set(x1, 0.4, panelZ);
    c.set(x1, H + 0.3, panelZ);
    d.set(x0, H + 0.3, panelZ);
    mass.quad(a, b, c, d, 0, 0, 1, tone);
  }
  // a painted ground line and a band of small squares above (weave pattern)
  const paintZ = panelZ + 0.025;
  a.set(-W + 0.15, 0.82, paintZ);
  b.set(W - 0.15, 0.82, paintZ);
  c.set(W - 0.15, 0.9, paintZ);
  d.set(-W + 0.15, 0.9, paintZ);
  mass.quad(a, b, c, d, 0, 0, 1, RC.pigment);
  for (let i = 0; i < 17; i++) {
    const x = -W + 0.3 + i * ((2 * W - 0.6) / 16);
    tone.copy(i % 2 === 0 ? RC.pigment : RC.ancient);
    a.set(x - 0.08, 3.3, paintZ);
    b.set(x + 0.08, 3.3, paintZ);
    c.set(x + 0.08, 3.46, paintZ);
    d.set(x - 0.08, 3.46, paintZ);
    mass.quad(a, b, c, d, 0, 0, 1, tone);
  }

  // the procession walks toward +X; each figure's streamer trails behind it
  const strips: GlowStrip[] = [];
  for (let i = 0; i < MURAL_FIGURES; i++) {
    const x = -W + 0.62 + i * ((2 * W - 1.0) / (MURAL_FIGURES - 1)) * 0.94;
    const tall = 1.55 + 0.22 * hash1(i, 3.1);
    const base = 0.9;
    tone.copy(RC.ancient).multiplyScalar(0.8 + 0.2 * rng());
    // robe: a tall narrow trapezoid
    a.set(x - 0.15, base, paintZ);
    b.set(x + 0.17, base, paintZ);
    c.set(x + 0.08, base + tall, paintZ);
    d.set(x - 0.07, base + tall, paintZ);
    mass.quad(a, b, c, d, 0, 0, 1, tone);
    // head
    a.set(x - 0.07, base + tall + 0.04, paintZ);
    b.set(x + 0.09, base + tall + 0.04, paintZ);
    c.set(x + 0.07, base + tall + 0.22, paintZ);
    d.set(x - 0.05, base + tall + 0.22, paintZ);
    mass.quad(a, b, c, d, 0, 0, 1, tone);
    // staff, held forward
    const staffX = x + 0.26;
    const staffTop = base + tall + 0.52;
    a.set(staffX - 0.018, base + 0.25, paintZ);
    b.set(staffX + 0.018, base + 0.25, paintZ);
    c.set(staffX + 0.018, staffTop, paintZ);
    d.set(staffX - 0.018, staffTop, paintZ);
    mass.quad(a, b, c, d, 0, 0, 1, RC.pigment);
    // streamer: a glow strip streaming back over the figure's head
    const pts: THREE.Vector3[] = [];
    const sides: THREE.Vector3[] = [];
    const length = 0.62;
    for (let q = 0; q <= 7; q++) {
      const s = q / 7;
      pts.push(V(staffX - s * length, staffTop - 0.06 + 0.07 * Math.sin(s * 5.5 + i) - 0.05 * s, paintZ + 0.012));
      sides.push(V(0, 1, 0));
    }
    strips.push(ribbon(pts, sides, (s) => 0.055 * (1 - 0.55 * s)));
  }
  // the last thing in the procession's path: a small spiral
  const glyph = createSpiralGlyphStrip({ radius: 0.2, turns: 2.5, width: 0.035, tail: 0.5, segmentsPerTurn: 12 });
  transformStrip(glyph, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(W - 0.42, 2.3, paintZ + 0.012));
  strips.push(glyph);

  const hookTip = addHook(mass, V(0, H - 0.05, panelZ + 0.02), V(0, 0, 1), 0.7);
  addHuskDrift(mass, 0.1, 0.44, 0.45, 0.34, seed + 7);

  const object = new THREE.Group();
  object.name = 'weavers-niche';
  object.add(mass.build('niche', true));
  const glow = new GlowMesh(strips, { glow: RC.glow, dark: RC.pigment, feather: 0.3 });
  object.add(glow.mesh);

  let highlight = 0;
  let clock = -1;
  let found = false;
  const refresh = (): void => {
    for (let i = 0; i < strips.length; i++) {
      let level = found ? 0.6 : 0;
      let fill = 1;
      if (clock >= 0) {
        const t = clock - i * 0.5;
        fill = clamp01(t / 0.7);
        level = fill > 0 ? lerp(1.25, 0.6, clamp01((t - 0.7) / 1.5)) : 0;
      }
      glow.setSection(i, level > 0 ? fill : 1, level, highlight * 0.5);
    }
  };

  return {
    object,
    colliders: [{ id: 'niche', kind: 'box', x: 0, z: 0.2, halfX: W + 0.9, halfZ: 0.75, rotation: 0, top: 4.2 }],
    anchors: { centre: V(0, 1.3, 1.5), hook: hookTip },
    setHighlight(amount: number): void {
      const v = clamp01(amount);
      if (v === highlight) return;
      highlight = v;
      if (clock < 0) refresh();
    },
    play(): void {
      if (clock >= 0 || found) return;
      clock = 0;
    },
    setFound(): void {
      found = true;
      clock = -1;
      refresh();
    },
    update(dt: number): void {
      if (clock < 0) return;
      clock += dt;
      refresh();
      if (clock > strips.length * 0.5 + 2.4) {
        found = true;
        clock = -1;
        refresh();
      }
    },
    dispose(): void {
      glow.dispose();
      disposeMeshes(object);
    },
  };
}

// ------------------------------------------------------------- pillar voices

export interface VoiceProp {
  readonly object: THREE.Group;
  /** 0..1.4 — the ring round each bore lights as the pillar sounds. */
  setGlow(amount: number): void;
  dispose(): void;
}

/**
 * Bored holes in a "natural" pillar: a dark throat, a thin carved ring that can
 * glow. `holes` are world-space points on the pillar's face with their outward
 * (horizontal) normals — get them from `SolidInfo.faceAt`.
 */
export function createVoice(holes: Array<{ position: THREE.Vector3; normal: THREE.Vector3; radius: number }>): VoiceProp {
  const mass = new RockMass(17);
  const strips: GlowStrip[] = [];
  for (const hole of holes) {
    const n = hole.normal.clone().normalize();
    const side = new THREE.Vector3(n.z, 0, -n.x);
    const up = new THREE.Vector3(0, 1, 0);
    const centre = hole.position.clone().addScaledVector(n, 0.06);
    const sidesCount = 9;
    const rim: THREE.Vector3[] = [];
    for (let s = 0; s < sidesCount; s++) {
      const a = (s / sidesCount) * TAU;
      rim.push(centre.clone().addScaledVector(side, Math.cos(a) * hole.radius).addScaledVector(up, Math.sin(a) * hole.radius));
    }
    const throat = centre.clone().addScaledVector(n, -0.5);
    for (let s = 0; s < sidesCount; s++) mass.tri(throat, rim[s], rim[(s + 1) % sidesCount], n.x, 0, n.z, RC.groove);
    // carved ring
    const pts: THREE.Vector3[] = [];
    const across: THREE.Vector3[] = [];
    for (let s = 0; s <= 18; s++) {
      const a = (s / 18) * TAU;
      const radial = side.clone().multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
      pts.push(centre.clone().addScaledVector(radial, hole.radius * 1.32).addScaledVector(n, 0.03));
      across.push(radial);
    }
    strips.push(ribbon(pts, across, Math.max(0.035, hole.radius * 0.11)));
  }
  const object = new THREE.Group();
  object.name = 'pillar-voice';
  const mesh = mass.build('bores', false);
  object.add(mesh);
  const glow = new GlowMesh(strips, { glow: RC.glow, dark: RC.groove });
  object.add(glow.mesh);
  return {
    object,
    setGlow(amount: number): void {
      const v = clamp(amount, 0, 1.4);
      for (let i = 0; i < glow.sectionCount; i++) glow.setSection(i, 1, v, 0);
    },
    dispose(): void {
      glow.dispose();
      disposeMeshes(object);
    },
  };
}

// ----------------------------------------------------------- dust streamers

const _matrix = new THREE.Matrix4();
const _quat = new THREE.Quaternion();
const _pos = new THREE.Vector3();
const _scale = new THREE.Vector3();
const _axisY = new THREE.Vector3(0, 1, 0);

/**
 * Thin streaks of sand skating along a path just above the floor — the canyon's
 * own wind made visible, and the clue that points round the bend. One
 * InstancedMesh; per-frame work is a matrix per streak, no allocation.
 */
export class DustStreamers {
  readonly mesh: THREE.InstancedMesh;
  /** Streaks fade out this far along the path (metres from its start). */
  reach: number;
  private readonly path: THREE.Vector3[];
  private readonly cumulative: number[] = [0];
  private readonly total: number;
  private readonly along: Float32Array;
  private readonly lane: Float32Array;
  private readonly pace: Float32Array;
  private readonly size: Float32Array;
  private readonly halfWidth: number;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.MeshLambertMaterial;
  private clock = 0;

  constructor(path: THREE.Vector3[], count: number, seed: number, halfWidth: number) {
    this.path = path;
    for (let i = 1; i < path.length; i++) this.cumulative.push(this.cumulative[i - 1] + path[i].distanceTo(path[i - 1]));
    this.total = this.cumulative[this.cumulative.length - 1];
    this.reach = this.total;
    this.halfWidth = halfWidth;
    const rng = createRng(seed);
    this.along = new Float32Array(count);
    this.lane = new Float32Array(count);
    this.pace = new Float32Array(count);
    this.size = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      this.along[i] = rng() * this.total;
      this.lane[i] = rng() * 2 - 1;
      this.pace[i] = 0.7 + 0.6 * rng();
      this.size[i] = 1.4 + 2.2 * rng();
    }
    // a long thin diamond lying on the ground, pointing along +Z
    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute([0, 0, -0.5, -0.5, 0, 0, 0, 0, 0.5, 0, 0, -0.5, 0, 0, 0.5, 0.5, 0, 0], 3),
    );
    this.geometry.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    this.material = new THREE.MeshLambertMaterial({
      color: RC.sandstone,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.InstancedMesh(this.geometry, this.material, count);
    this.mesh.name = 'dust-streamers';
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.update(0, 0.5);
  }

  /** `wind` is the current overall strength (≈ 0..1.6, `uWindStrength`). */
  update(dt: number, wind: number): void {
    this.clock += dt;
    const speed = 1.5 + 9 * wind;
    const presence = clamp(wind * 2.4, 0.12, 1);
    const reach = Math.min(this.reach, this.total);
    const path = this.path;
    const cumulative = this.cumulative;
    for (let i = 0; i < this.along.length; i++) {
      let s = this.along[i] + speed * this.pace[i] * dt;
      if (s > reach) s = reach > 0 ? s % reach : 0;
      this.along[i] = s;
      let seg = 0;
      while (seg < cumulative.length - 2 && cumulative[seg + 1] < s) seg++;
      const a = path[seg];
      const b = path[seg + 1];
      const length = cumulative[seg + 1] - cumulative[seg] || 1;
      const f = (s - cumulative[seg]) / length;
      const dx = (b.x - a.x) / length;
      const dz = (b.z - a.z) / length;
      const sway = this.lane[i] * this.halfWidth * (0.65 + 0.35 * Math.sin(s * 0.21 + i));
      _pos.set(a.x + (b.x - a.x) * f - dz * sway, a.y + (b.y - a.y) * f + 0.1 + 0.07 * Math.sin(this.clock * 3 + i * 1.7), a.z + (b.z - a.z) * f + dx * sway);
      const fade = smoothstep(0, 5, s) * (1 - smoothstep(reach - 6, reach, s)) * presence;
      _quat.setFromAxisAngle(_axisY, Math.atan2(dx, dz));
      _scale.set(0.05 + 0.09 * fade, 1, Math.max(0.001, this.size[i] * fade * (0.7 + 0.5 * wind)));
      _matrix.compose(_pos, _quat, _scale);
      this.mesh.setMatrixAt(i, _matrix);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.mesh.dispose();
    this.geometry.dispose();
    this.material.dispose();
  }
}
