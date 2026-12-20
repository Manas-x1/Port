/**
 * Reusable low-poly terrain builder. OWNER: World.
 *
 * A terrain is a set of nested regular grids ("levels"): a detailed near field
 * covering the playable area, then coarser rings reaching far enough for the
 * ground to dissolve into fog. Every level stores its heights, so `heightAt`
 * interpolates on exactly the triangles that are rendered (same grid, same
 * diagonal) — feet never float or sink. Level seams are crack-free: the outer
 * boundary of each level is snapped onto the edges of the coarser one.
 *
 * Height = sum of noise layers, then authored features applied in order.
 * Colour = a caller-supplied painter evaluated per vertex (height, slope,
 * hollow-ness …) so each chapter owns its own palette logic.
 *
 * Usage:
 *   const terrain = generateTerrain({ seed, levels, layers, features, paint, surface });
 *   group.add(terrain.group);  terrain.heightAt(x, z);  terrain.dispose();
 */
import * as THREE from 'three';
import type { Disposable, ITerrain, SurfaceType } from '../core/types';
import { clamp, clamp01, createNoise2D, fbm, lerp, ridged, smoothstep, type Noise2D } from '../core/math';

// ------------------------------------------------------------------ config

export interface TerrainRect {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/** One nested grid. List levels fine → coarse; each rect must contain the previous one. */
export interface TerrainLevel extends TerrainRect {
  /** Cell size in metres. Each level's cell must be an integer multiple of the previous one. */
  cell: number;
  /** Chunk size in cells (frustum-culling granularity). Default 48. */
  chunkCells?: number;
}

export interface TerrainNoiseLayer {
  kind: 'fbm' | 'ridged';
  /** Metres. fbm spans ±amplitude, ridged spans 0…amplitude. */
  amplitude: number;
  /** Metres per noise period (before stretch). */
  wavelength: number;
  octaves?: number;
  gain?: number;
  lacunarity?: number;
  /** Stretches the pattern along its local X axis (> 1 = long features). Default 1. */
  stretch?: number;
  /** Rotation of the pattern about Y in radians. */
  rotation?: number;
  /** Domain warp in metres (breaks up straight ridges). */
  warp?: number;
  /** Sharpens (> 1) or softens (< 1) the noise response. Default 1. */
  power?: number;
  /** Spatial amplitude mask (e.g. calm inside the playable bounds, rough outside). */
  mask?: (x: number, z: number) => number;
}

export type TerrainFeature =
  /** A dune / rock ridge following a polyline. `side` is the signed distance: + is left of the travel direction. */
  | {
      type: 'ridge';
      points: ReadonlyArray<readonly [number, number]>;
      height: number;
      /** Half-width on the left (+) side of the polyline, metres. */
      widthLeft: number;
      /** Half-width on the right (−) side. */
      widthRight: number;
      /** 0..1 — how much the crest height wanders along its length. */
      variation?: number;
      /** Slides the crest-height variation along the ridge (pick one that puts a high or low point where you need it). */
      variationPhase?: number;
      /** Metres over which the ridge fades out at both ends. Default 0 (no taper). */
      taper?: number;
    }
  /** A furrow from → to. Depth is interpolated along its length; `berm` raises the lips. */
  | {
      type: 'trench';
      from: readonly [number, number];
      to: readonly [number, number];
      width: number;
      depthStart: number;
      depthEnd: number;
      berm?: number;
    }
  /** Blends the ground toward a fixed height (or the height at the disc centre when `height` is omitted). */
  | { type: 'flatten'; x: number; z: number; radius: number; falloff: number; height?: number; strength?: number }
  /** Adds `amount` metres (negative = bowl) with a smooth falloff. */
  | { type: 'raise'; x: number; z: number; radius: number; falloff: number; amount: number }
  /** Impact crater with a raised rim. */
  | { type: 'crater'; x: number; z: number; radius: number; depth: number; rim: number }
  /** Escape hatch: returns the new height. */
  | { type: 'custom'; apply: (x: number, z: number, height: number) => number };

/** What the painter knows about a vertex. Reused between calls — do not keep a reference. */
export interface TerrainSample {
  x: number;
  z: number;
  height: number;
  /** Smoothed surface normal. */
  nx: number;
  ny: number;
  nz: number;
  /** 0 flat … 1 vertical. */
  slope: number;
  /** Metres the vertex sits below (+) or above (−) the average of its surroundings: + hollow, − crest. */
  hollow: number;
  /** Cell size of the level being painted (use it to fade out detail the mesh cannot resolve). */
  cell: number;
}

export interface TerrainConfig {
  seed: number;
  levels: TerrainLevel[];
  layers: TerrainNoiseLayer[];
  features?: TerrainFeature[];
  /** Writes a LINEAR-space colour into `out` (THREE.Color setters already convert from sRGB hex). */
  paint: (sample: TerrainSample, out: THREE.Color) => void;
  surface?: (x: number, z: number, height: number, slope: number) => SurfaceType;
  /** ± fraction of per-facet brightness variation that keeps facets readable in flat light. Default 0.012. */
  facetJitter?: number;
  /** 0 = hard facets (default), 1 = fully smooth shading. Dunes want ~0.8; broken rock wants 0. */
  facetSoftness?: number;
  /** Radius in metres over which `hollow` is measured. Default 7. */
  hollowRadius?: number;
  castShadow?: boolean;
  material?: THREE.MeshStandardMaterial;
}

// ------------------------------------------------------------- helpers

/** Distance from (px, pz) to the segment a→b; `out` receives [distance, t along 0..1, signed side]. */
export function distToSegment(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number,
  out: { distance: number; t: number; side: number },
): void {
  const sx = bx - ax;
  const sz = bz - az;
  const lengthSq = sx * sx + sz * sz;
  let t = lengthSq > 0 ? ((px - ax) * sx + (pz - az) * sz) / lengthSq : 0;
  t = clamp01(t);
  const cx = ax + sx * t;
  const cz = az + sz * t;
  const dx = px - cx;
  const dz = pz - cz;
  out.distance = Math.sqrt(dx * dx + dz * dz);
  out.t = t;
  // Left of the travel direction is positive.
  out.side = sz * (px - ax) - sx * (pz - az) >= 0 ? 1 : -1;
}

/** Smooth 1 → 0 falloff between `inner` and `outer`. */
export const falloff = (distance: number, inner: number, outer: number): number =>
  1 - smoothstep(inner, outer, distance);

/**
 * Long streaky noise for wind bands: features `along` metres long in the
 * `heading` direction and `across` metres wide. Returns −1…1.
 */
export function createStreakNoise(seed: number, heading: number, along: number, across: number): Noise2D {
  const noise = createNoise2D(seed);
  const dx = Math.sin(heading);
  const dz = Math.cos(heading);
  return (x: number, z: number): number => {
    const u = (x * dx + z * dz) / along;
    const v = (x * dz - z * dx) / across;
    return noise(u, v) * 0.8 + noise(u * 1.9 + 17.1, v * 2.1 - 9.3) * 0.2;
  };
}

// ---------------------------------------------------------------- internals

interface Level {
  minX: number;
  minZ: number;
  maxX: number;
  maxZ: number;
  cell: number;
  nx: number; // cells
  nz: number;
  chunkCells: number;
  heights: Float32Array; // (nx+1)*(nz+1)
  colors: Float32Array; // 3 per vertex
}

interface LayerRuntime {
  layer: TerrainNoiseLayer;
  noise: Noise2D;
  warpNoise: Noise2D | null;
  cos: number;
  sin: number;
}

const segScratch = { distance: 0, t: 0, side: 1 };

function applyFeature(feature: TerrainFeature, x: number, z: number, h: number, crestNoise: Noise2D): number {
  switch (feature.type) {
    case 'ridge': {
      const pts = feature.points;
      let best = Infinity;
      let bestSide = 1;
      let bestAlong = 0;
      let along = 0;
      let total = 0;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const segLength = Math.hypot(b[0] - a[0], b[1] - a[1]);
        distToSegment(x, z, a[0], a[1], b[0], b[1], segScratch);
        if (segScratch.distance < best) {
          best = segScratch.distance;
          bestSide = segScratch.side;
          bestAlong = along + segScratch.t * segLength;
        }
        along += segLength;
        total = along;
      }
      const width = bestSide > 0 ? feature.widthLeft : feature.widthRight;
      if (best >= width) return h;
      const profile = 0.5 + 0.5 * Math.cos((Math.PI * best) / width);
      let crest = feature.height;
      if (feature.variation) {
        crest *= 1 + feature.variation * crestNoise(bestAlong / 55 + (feature.variationPhase ?? 0), 3.7);
      }
      if (feature.taper && feature.taper > 0) {
        crest *= smoothstep(0, feature.taper, bestAlong) * smoothstep(0, feature.taper, total - bestAlong);
      }
      return h + crest * profile;
    }
    case 'trench': {
      distToSegment(x, z, feature.from[0], feature.from[1], feature.to[0], feature.to[1], segScratch);
      const half = feature.width * 0.5;
      const reach = half * 2.2;
      if (segScratch.distance >= reach) return h;
      const depth = lerp(feature.depthStart, feature.depthEnd, segScratch.t);
      const d = segScratch.distance / half;
      // Rounded furrow inside, soft raised lip just outside.
      const cut = d < 1 ? 0.5 + 0.5 * Math.cos(Math.PI * d) : 0;
      const lip = feature.berm ? feature.berm * Math.exp(-((d - 1.15) * (d - 1.15)) / 0.12) * clamp01(depth / 0.6) : 0;
      return h - depth * cut + lip;
    }
    case 'flatten': {
      const d = Math.hypot(x - feature.x, z - feature.z);
      const outer = feature.radius + feature.falloff;
      if (d >= outer) return h;
      const w = falloff(d, feature.radius, outer) * (feature.strength ?? 1);
      return lerp(h, feature.height ?? h, w);
    }
    case 'raise': {
      const d = Math.hypot(x - feature.x, z - feature.z);
      const outer = feature.radius + feature.falloff;
      if (d >= outer) return h;
      return h + feature.amount * falloff(d, feature.radius, outer);
    }
    case 'crater': {
      const d = Math.hypot(x - feature.x, z - feature.z) / feature.radius;
      if (d >= 1.8) return h;
      const bowl = d < 1 ? -feature.depth * (1 - d * d) : 0;
      const rim = feature.rim * Math.exp(-((d - 1) * (d - 1)) / 0.08);
      return h + bowl + rim;
    }
    case 'custom':
      return feature.apply(x, z, h);
  }
}

// ------------------------------------------------------------------ terrain

export class Terrain implements ITerrain, Disposable {
  readonly group = new THREE.Group();
  readonly material: THREE.MeshStandardMaterial;
  /** Total rendered triangles. */
  triangleCount = 0;
  /** Number of chunk meshes (upper bound on terrain draw calls). */
  chunkCount = 0;

  private readonly levels: Level[] = [];
  private readonly layers: LayerRuntime[] = [];
  private readonly features: TerrainFeature[];
  private readonly flattenHeights = new Map<TerrainFeature, number>();
  private readonly crestNoise: Noise2D;
  private readonly surfaceFn: TerrainConfig['surface'];
  private readonly ownsMaterial: boolean;
  private readonly geometries: THREE.BufferGeometry[] = [];

  constructor(config: TerrainConfig) {
    this.group.name = 'terrain';
    this.features = config.features ?? [];
    this.surfaceFn = config.surface;
    this.crestNoise = createNoise2D(config.seed ^ 0x51f15e);
    this.ownsMaterial = !config.material;
    this.material =
      config.material ??
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        // Normals are baked per vertex (face normal blended toward the smooth normal by facetSoftness).
        flatShading: false,
        roughness: 1,
        metalness: 0,
      });

    config.layers.forEach((layer, index) => {
      const rotation = layer.rotation ?? 0;
      this.layers.push({
        layer,
        noise: createNoise2D(config.seed + index * 7919 + 13),
        warpNoise: layer.warp ? createNoise2D(config.seed + index * 104729 + 71) : null,
        cos: Math.cos(rotation),
        sin: Math.sin(rotation),
      });
    });

    // Flatten discs without an explicit height settle at the pre-feature ground height of their centre.
    for (const feature of this.features) {
      if (feature.type === 'flatten' && feature.height === undefined) {
        this.flattenHeights.set(feature, this.baseHeight(feature.x, feature.z));
      }
    }

    this.buildLevels(config);
    this.paintLevels(config);
    this.stitch();
    this.buildMeshes(config);
  }

  // ------------------------------------------------------------- queries

  /** Height of the rendered surface. */
  heightAt(x: number, z: number): number {
    const levels = this.levels;
    for (let i = 0; i < levels.length; i++) {
      const level = levels[i];
      if (x >= level.minX && x <= level.maxX && z >= level.minZ && z <= level.maxZ) {
        return this.sampleLevel(level, x, z);
      }
    }
    const outer = levels[levels.length - 1];
    return this.sampleLevel(outer, clamp(x, outer.minX, outer.maxX), clamp(z, outer.minZ, outer.maxZ));
  }

  /** Smoothed normal of the rendered surface (central differences, so it does not pop between facets). */
  normalAt(x: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    const e = 1.2;
    const dx = this.heightAt(x + e, z) - this.heightAt(x - e, z);
    const dz = this.heightAt(x, z + e) - this.heightAt(x, z - e);
    return out.set(-dx, 2 * e, -dz).normalize();
  }

  surfaceAt(x: number, z: number): SurfaceType {
    if (!this.surfaceFn) return 'sand';
    const e = 1.2;
    const h = this.heightAt(x, z);
    const dx = this.heightAt(x + e, z) - this.heightAt(x - e, z);
    const dz = this.heightAt(x, z + e) - this.heightAt(x, z - e);
    const ny = (2 * e) / Math.sqrt(dx * dx + dz * dz + 4 * e * e);
    return this.surfaceFn(x, z, h, 1 - ny);
  }

  /** The analytic (un-triangulated) height function — for placing things while authoring, not for feet. */
  analyticHeightAt(x: number, z: number): number {
    let h = this.baseHeight(x, z);
    for (let i = 0; i < this.features.length; i++) {
      const feature = this.features[i];
      if (feature.type === 'flatten' && feature.height === undefined) {
        const d = Math.hypot(x - feature.x, z - feature.z);
        const outer = feature.radius + feature.falloff;
        if (d < outer) {
          const w = falloff(d, feature.radius, outer) * (feature.strength ?? 1);
          h = lerp(h, this.flattenHeights.get(feature) ?? h, w);
        }
      } else {
        h = applyFeature(feature, x, z, h, this.crestNoise);
      }
    }
    return h;
  }

  dispose(): void {
    for (const geometry of this.geometries) geometry.dispose();
    this.geometries.length = 0;
    if (this.ownsMaterial) this.material.dispose();
    this.group.clear();
  }

  // ------------------------------------------------------------ building

  private baseHeight(x: number, z: number): number {
    let h = 0;
    for (let i = 0; i < this.layers.length; i++) {
      const rt = this.layers[i];
      const layer = rt.layer;
      const mask = layer.mask ? layer.mask(x, z) : 1;
      if (mask <= 0) continue;
      let px = x;
      let pz = z;
      if (rt.warpNoise && layer.warp) {
        const w = layer.wavelength * 1.7;
        px += rt.warpNoise(x / w, z / w) * layer.warp;
        pz += rt.warpNoise(x / w + 31.4, z / w - 12.7) * layer.warp;
      }
      const rx = (px * rt.cos - pz * rt.sin) / (layer.wavelength * (layer.stretch ?? 1));
      const rz = (px * rt.sin + pz * rt.cos) / layer.wavelength;
      const octaves = layer.octaves ?? 4;
      let n =
        layer.kind === 'ridged'
          ? ridged(rt.noise, rx, rz, octaves, layer.lacunarity ?? 2, layer.gain ?? 0.5)
          : fbm(rt.noise, rx, rz, octaves, layer.lacunarity ?? 2, layer.gain ?? 0.5);
      if (layer.power && layer.power !== 1) n = Math.sign(n) * Math.pow(Math.abs(n), layer.power);
      h += n * layer.amplitude * mask;
    }
    return h;
  }

  private buildLevels(config: TerrainConfig): void {
    const specs = config.levels;
    if (specs.length === 0) throw new Error('Terrain needs at least one level');

    // Snap every rect outward onto the grid of the next coarser level so seams line up.
    const rects = specs.map((spec) => ({ ...spec }));
    for (let i = rects.length - 1; i >= 0; i--) {
      const snap = i < rects.length - 1 ? rects[i + 1].cell : rects[i].cell;
      const r = rects[i];
      r.minX = Math.floor(r.minX / snap) * snap;
      r.maxX = Math.ceil(r.maxX / snap) * snap;
      r.minZ = Math.floor(r.minZ / snap) * snap;
      r.maxZ = Math.ceil(r.maxZ / snap) * snap;
      if (i < rects.length - 1) {
        const outer = rects[i + 1];
        // Keep at least one coarse cell of margin so a level never touches its parent's rim.
        r.minX = Math.max(r.minX, Math.ceil(outer.minX / snap) * snap + snap);
        r.maxX = Math.min(r.maxX, Math.floor(outer.maxX / snap) * snap - snap);
        r.minZ = Math.max(r.minZ, Math.ceil(outer.minZ / snap) * snap + snap);
        r.maxZ = Math.min(r.maxZ, Math.floor(outer.maxZ / snap) * snap - snap);
      }
    }

    for (const r of rects) {
      const nx = Math.round((r.maxX - r.minX) / r.cell);
      const nz = Math.round((r.maxZ - r.minZ) / r.cell);
      const heights = new Float32Array((nx + 1) * (nz + 1));
      for (let j = 0; j <= nz; j++) {
        const z = r.minZ + j * r.cell;
        for (let i = 0; i <= nx; i++) {
          heights[j * (nx + 1) + i] = this.analyticHeightAt(r.minX + i * r.cell, z);
        }
      }
      this.levels.push({
        minX: r.minX,
        minZ: r.minZ,
        maxX: r.minX + nx * r.cell,
        maxZ: r.minZ + nz * r.cell,
        cell: r.cell,
        nx,
        nz,
        chunkCells: r.chunkCells ?? 48,
        heights,
        colors: new Float32Array((nx + 1) * (nz + 1) * 3),
      });
    }
  }

  private paintLevels(config: TerrainConfig): void {
    const sample: TerrainSample = { x: 0, z: 0, height: 0, nx: 0, ny: 1, nz: 0, slope: 0, hollow: 0, cell: 1 };
    const color = new THREE.Color();
    const hollowRadius = config.hollowRadius ?? 7;

    for (const level of this.levels) {
      const { nx, nz, cell, heights, colors } = level;
      const stride = nx + 1;
      const k = Math.max(1, Math.round(hollowRadius / cell));
      const at = (i: number, j: number): number =>
        heights[clamp(j, 0, nz) * stride + clamp(i, 0, nx)];

      sample.cell = cell;
      for (let j = 0; j <= nz; j++) {
        for (let i = 0; i <= nx; i++) {
          const h = heights[j * stride + i];
          const dx = (at(i + 1, j) - at(i - 1, j)) / (2 * cell);
          const dz = (at(i, j + 1) - at(i, j - 1)) / (2 * cell);
          const inv = 1 / Math.sqrt(dx * dx + dz * dz + 1);
          const around =
            (at(i + k, j) + at(i - k, j) + at(i, j + k) + at(i, j - k) +
              at(i + k, j + k) + at(i - k, j - k) + at(i + k, j - k) + at(i - k, j + k)) / 8;
          sample.x = level.minX + i * cell;
          sample.z = level.minZ + j * cell;
          sample.height = h;
          sample.nx = -dx * inv;
          sample.ny = inv;
          sample.nz = -dz * inv;
          sample.slope = 1 - inv;
          sample.hollow = around - h;
          config.paint(sample, color);
          const o = (j * stride + i) * 3;
          colors[o] = color.r;
          colors[o + 1] = color.g;
          colors[o + 2] = color.b;
        }
      }
    }
  }

  /** Snaps the rim of every level onto the (linear) edges of the next coarser level: no cracks, no colour seams. */
  private stitch(): void {
    for (let l = 0; l < this.levels.length - 1; l++) {
      const fine = this.levels[l];
      const coarse = this.levels[l + 1];
      const stride = fine.nx + 1;
      const snapVertex = (i: number, j: number): void => {
        const x = fine.minX + i * fine.cell;
        const z = fine.minZ + j * fine.cell;
        const index = j * stride + i;
        fine.heights[index] = this.sampleLevel(coarse, x, z);
        this.sampleColor(coarse, x, z, fine.colors, index * 3);
      };
      for (let i = 0; i <= fine.nx; i++) {
        snapVertex(i, 0);
        snapVertex(i, fine.nz);
      }
      for (let j = 1; j < fine.nz; j++) {
        snapVertex(0, j);
        snapVertex(fine.nx, j);
      }
    }
  }

  private sampleLevel(level: Level, x: number, z: number): number {
    const fx = (x - level.minX) / level.cell;
    const fz = (z - level.minZ) / level.cell;
    let i = Math.floor(fx);
    let j = Math.floor(fz);
    if (i < 0) i = 0;
    else if (i >= level.nx) i = level.nx - 1;
    if (j < 0) j = 0;
    else if (j >= level.nz) j = level.nz - 1;
    const u = clamp01(fx - i);
    const v = clamp01(fz - j);
    const stride = level.nx + 1;
    const h = level.heights;
    const o = j * stride + i;
    const h00 = h[o];
    const h10 = h[o + 1];
    const h01 = h[o + stride];
    const h11 = h[o + stride + 1];
    if (((i + j) & 1) === 0) {
      // Diagonal p10–p01.
      return u + v <= 1
        ? h00 + u * (h10 - h00) + v * (h01 - h00)
        : h11 + (1 - u) * (h01 - h11) + (1 - v) * (h10 - h11);
    }
    // Diagonal p00–p11.
    return u >= v ? h00 + u * (h10 - h00) + v * (h11 - h10) : h00 + v * (h01 - h00) + u * (h11 - h01);
  }

  private sampleColor(level: Level, x: number, z: number, out: Float32Array, offset: number): void {
    const fx = (x - level.minX) / level.cell;
    const fz = (z - level.minZ) / level.cell;
    const i = clamp(Math.floor(fx), 0, level.nx - 1);
    const j = clamp(Math.floor(fz), 0, level.nz - 1);
    const u = clamp01(fx - i);
    const v = clamp01(fz - j);
    const stride = level.nx + 1;
    const c = level.colors;
    const o00 = (j * stride + i) * 3;
    const o10 = o00 + 3;
    const o01 = o00 + stride * 3;
    const o11 = o01 + 3;
    for (let k = 0; k < 3; k++) {
      const top = lerp(c[o00 + k], c[o10 + k], u);
      const bottom = lerp(c[o01 + k], c[o11 + k], u);
      out[offset + k] = lerp(top, bottom, v);
    }
  }

  private buildMeshes(config: TerrainConfig): void {
    const jitter = config.facetJitter ?? 0.012;
    const softness = clamp(config.facetSoftness ?? 0, 0, 1);
    const jitterNoise = createNoise2D(config.seed ^ 0x2f6e2b1);

    for (let l = 0; l < this.levels.length; l++) {
      const level = this.levels[l];
      const hole = l > 0 ? this.levels[l - 1] : null;
      const chunk = level.chunkCells;
      const stride = level.nx + 1;

      for (let cj = 0; cj < level.nz; cj += chunk) {
        for (let ci = 0; ci < level.nx; ci += chunk) {
          const iEnd = Math.min(ci + chunk, level.nx);
          const jEnd = Math.min(cj + chunk, level.nz);

          // Count the cells that are not covered by the finer level.
          let cells = 0;
          for (let j = cj; j < jEnd; j++) {
            for (let i = ci; i < iEnd; i++) {
              if (!hole || !this.cellInside(level, i, j, hole)) cells++;
            }
          }
          if (cells === 0) continue;

          const positions = new Float32Array(cells * 18);
          const normals = new Float32Array(cells * 18);
          const colors = new Float32Array(cells * 18);
          let p = 0;

          const pushTriangle = (ia: number, ib: number, ic: number): void => {
            const h = level.heights;
            const c = level.colors;
            const ax = level.minX + (ia % stride) * level.cell;
            const az = level.minZ + Math.floor(ia / stride) * level.cell;
            const bx = level.minX + (ib % stride) * level.cell;
            const bz = level.minZ + Math.floor(ib / stride) * level.cell;
            const cx = level.minX + (ic % stride) * level.cell;
            const cz = level.minZ + Math.floor(ic / stride) * level.cell;
            const ay = h[ia];
            const by = h[ib];
            const cy = h[ic];
            // Face normal.
            const ux = bx - ax;
            const uy = by - ay;
            const uz = bz - az;
            const vx = cx - ax;
            const vy = cy - ay;
            const vz = cz - az;
            let nx = uy * vz - uz * vy;
            let ny = uz * vx - ux * vz;
            let nz = ux * vy - uy * vx;
            const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);
            nx *= inv;
            ny *= inv;
            nz *= inv;
            const shade =
              1 + jitter * jitterNoise((ax + bx + cx) * 0.131 + l * 9.1, (az + bz + cz) * 0.131 - l * 4.3);
            const xs = [ax, bx, cx];
            const ys = [ay, by, cy];
            const zs = [az, bz, cz];
            const is = [ia, ib, ic];
            for (let k = 0; k < 3; k++) {
              positions[p] = xs[k];
              positions[p + 1] = ys[k];
              positions[p + 2] = zs[k];
              let vnx = nx;
              let vny = ny;
              let vnz = nz;
              if (softness > 0) {
                // Smooth normal from the level's own height grid (central differences).
                const gi = is[k] % stride;
                const gj = Math.floor(is[k] / stride);
                const il = gi > 0 ? gi - 1 : gi;
                const ir = gi < level.nx ? gi + 1 : gi;
                const jd = gj > 0 ? gj - 1 : gj;
                const ju = gj < level.nz ? gj + 1 : gj;
                const sx = -(h[gj * stride + ir] - h[gj * stride + il]) / ((ir - il) * level.cell);
                const sz = -(h[ju * stride + gi] - h[jd * stride + gi]) / ((ju - jd) * level.cell);
                const sl = 1 / Math.sqrt(sx * sx + 1 + sz * sz);
                vnx = nx + (sx * sl - nx) * softness;
                vny = ny + (sl - ny) * softness;
                vnz = nz + (sz * sl - nz) * softness;
                const vl = 1 / Math.sqrt(vnx * vnx + vny * vny + vnz * vnz);
                vnx *= vl;
                vny *= vl;
                vnz *= vl;
              }
              normals[p] = vnx;
              normals[p + 1] = vny;
              normals[p + 2] = vnz;
              const o = is[k] * 3;
              colors[p] = c[o] * shade;
              colors[p + 1] = c[o + 1] * shade;
              colors[p + 2] = c[o + 2] * shade;
              p += 3;
            }
          };

          for (let j = cj; j < jEnd; j++) {
            for (let i = ci; i < iEnd; i++) {
              if (hole && this.cellInside(level, i, j, hole)) continue;
              const i00 = j * stride + i;
              const i10 = i00 + 1;
              const i01 = i00 + stride;
              const i11 = i01 + 1;
              if (((i + j) & 1) === 0) {
                pushTriangle(i00, i01, i10);
                pushTriangle(i10, i01, i11);
              } else {
                pushTriangle(i00, i01, i11);
                pushTriangle(i00, i11, i10);
              }
            }
          }

          const geometry = new THREE.BufferGeometry();
          geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
          geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
          geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
          geometry.computeBoundingBox();
          geometry.computeBoundingSphere();
          this.geometries.push(geometry);

          const mesh = new THREE.Mesh(geometry, this.material);
          mesh.name = `terrain-L${l}-${ci}-${cj}`;
          mesh.receiveShadow = true;
          mesh.castShadow = config.castShadow ?? false;
          mesh.matrixAutoUpdate = false;
          this.group.add(mesh);
          this.triangleCount += cells * 2;
          this.chunkCount++;
        }
      }
    }
  }

  /** True when cell (i, j) of `level` lies inside the rect of the finer level `hole`. */
  private cellInside(level: Level, i: number, j: number, hole: Level): boolean {
    const x = level.minX + (i + 0.5) * level.cell;
    const z = level.minZ + (j + 0.5) * level.cell;
    return x > hole.minX && x < hole.maxX && z > hole.minZ && z < hole.maxZ;
  }
}

export function generateTerrain(config: TerrainConfig): Terrain {
  return new Terrain(config);
}
