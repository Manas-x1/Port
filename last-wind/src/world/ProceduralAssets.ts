/**
 * Procedural environment assets shared by every chapter. OWNER: World.
 *
 * - GeoBuilder: tiny non-indexed, per-face-coloured triangle soup builder.
 * - placeProp: positions a hero Prop on the terrain and carries its local
 *   colliders / anchors into world space.
 * - Rocks (boulder / slab / spire / shard) with strata bands and chiselled
 *   facets, as hero props or as an instanced field.
 * - Distant mesa / pillar formations merged into one mesh.
 * - Pebbles, the dead thorn tree, generic instanced scatter.
 *
 * Everything is deterministic from its seed and flat-shaded with vertex colours.
 */
import * as THREE from 'three';
import type { Collider, Disposable, ITerrain, Prop } from '../core/types';
import { TAU, createNoise2D, createRng, lerp, randRange, smoothstep, type Noise2D } from '../core/math';

// ------------------------------------------------------------- GeoBuilder

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();

/** Collects flat-coloured triangles and turns them into a non-indexed BufferGeometry. */
export class GeoBuilder {
  private readonly positions: number[] = [];
  private readonly colors: number[] = [];
  /** Optional extra float attribute (one value per vertex), e.g. a sway weight. */
  private readonly extra: number[] = [];

  get triangleCount(): number {
    return this.positions.length / 9;
  }

  /** Counter-clockwise triangle (seen from outside). */
  tri(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, color: THREE.Color, ea = 0, eb = 0, ec = 0): this {
    this.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    for (let i = 0; i < 3; i++) this.colors.push(color.r, color.g, color.b);
    this.extra.push(ea, eb, ec);
    return this;
  }

  /** Triangle with a colour per corner (soft gradient inside the facet). */
  triGradient(
    a: THREE.Vector3,
    ca: THREE.Color,
    b: THREE.Vector3,
    cb: THREE.Color,
    c: THREE.Vector3,
    cc: THREE.Color,
  ): this {
    this.positions.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z);
    this.colors.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
    this.extra.push(0, 0, 0);
    return this;
  }

  /** Quad a→b→c→d counter-clockwise. */
  quad(a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3, color: THREE.Color): this {
    this.tri(a, b, c, color);
    this.tri(a, c, d, color);
    return this;
  }

  /**
   * Faceted tube along a path. `radii[i]` is the radius at `path[i]`.
   * `color(t, side)` receives 0..1 along the path. Ends are capped with a point.
   */
  tube(
    path: THREE.Vector3[],
    radii: number[],
    sides: number,
    color: (t: number, side: number, out: THREE.Color) => THREE.Color,
  ): this {
    const rings: THREE.Vector3[][] = [];
    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const binormal = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < path.length; i++) {
      const prev = path[Math.max(0, i - 1)];
      const next = path[Math.min(path.length - 1, i + 1)];
      tangent.subVectors(next, prev).normalize();
      if (Math.abs(tangent.dot(binormal)) > 0.92) binormal.set(1, 0, 0);
      normal.crossVectors(binormal, tangent).normalize();
      binormal.crossVectors(tangent, normal).normalize();
      const ring: THREE.Vector3[] = [];
      for (let s = 0; s < sides; s++) {
        const angle = (s / sides) * TAU + i * 0.35;
        ring.push(
          new THREE.Vector3()
            .copy(path[i])
            .addScaledVector(normal, Math.cos(angle) * radii[i])
            .addScaledVector(binormal, Math.sin(angle) * radii[i]),
        );
      }
      rings.push(ring);
    }
    const tint = new THREE.Color();
    for (let i = 0; i < rings.length - 1; i++) {
      const t = (i + 0.5) / (rings.length - 1);
      for (let s = 0; s < sides; s++) {
        const s1 = (s + 1) % sides;
        color(t, s, tint);
        this.tri(rings[i][s], rings[i][s1], rings[i + 1][s1], tint);
        this.tri(rings[i][s], rings[i + 1][s1], rings[i + 1][s], tint);
      }
    }
    // Pointed tip.
    const last = rings[rings.length - 1];
    const tipDir = tangent.subVectors(path[path.length - 1], path[path.length - 2]).normalize();
    const tip = new THREE.Vector3().copy(path[path.length - 1]).addScaledVector(tipDir, radii[radii.length - 1] * 2.2);
    color(1, 0, tint);
    for (let s = 0; s < sides; s++) this.tri(last[s], last[(s + 1) % sides], tip, tint);
    return this;
  }

  /** `extraName`: also emit the per-vertex extra value passed to `tri` as a float attribute of that name. */
  build(extraName?: string): THREE.BufferGeometry {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3));
    if (extraName) {
      geometry.setAttribute(extraName, new THREE.Float32BufferAttribute(this.extra, 1));
    }
    geometry.computeVertexNormals(); // non-indexed → face normals
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    return geometry;
  }
}

/** The shared look: faceted, matte, vertex-coloured. */
export function createFacetedMaterial(options: { roughness?: number; side?: THREE.Side } = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: options.roughness ?? 0.96,
    metalness: 0,
    side: options.side ?? THREE.FrontSide,
  });
}

// --------------------------------------------------------------- placeProp

export interface PlaceOptions {
  /** Prefix for the world collider ids (`<id>:<local id>`). */
  id: string;
  x: number;
  z: number;
  /** Yaw in radians (Object3D.rotation.y). */
  rotation?: number;
  scale?: number;
  /** Added to the sampled ground height. */
  yOffset?: number;
  /**
   * Radius of the footprint. When set the prop settles toward the lowest
   * ground under its footprint so no edge floats on a slope.
   */
  footprint?: number;
}

export interface PlacedProp<T extends Prop = Prop> {
  readonly prop: T;
  readonly id: string;
  /** World-space colliders, ready for `ctx.collision.add`. */
  readonly colliders: Collider[];
  /** World height of the prop's local y = 0. */
  readonly baseY: number;
  /** World position of a named anchor (falls back to 1 m above the base if the prop lacks it). */
  anchor(name: string, out?: THREE.Vector3): THREE.Vector3;
  /** Local point → world. */
  toWorld(local: THREE.Vector3, out?: THREE.Vector3): THREE.Vector3;
}

const UP = new THREE.Vector3(0, 1, 0);

export function placeProp<T extends Prop>(prop: T, terrain: ITerrain, options: PlaceOptions): PlacedProp<T> {
  const rotation = options.rotation ?? 0;
  const scale = options.scale ?? 1;
  let ground = terrain.heightAt(options.x, options.z);
  if (options.footprint && options.footprint > 0) {
    let lowest = ground;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * TAU;
      lowest = Math.min(
        lowest,
        terrain.heightAt(options.x + Math.cos(angle) * options.footprint, options.z + Math.sin(angle) * options.footprint),
      );
    }
    ground = lerp(ground, lowest, 0.7);
  }
  const baseY = ground + (options.yOffset ?? 0);

  prop.object.position.set(options.x, baseY, options.z);
  prop.object.rotation.set(0, rotation, 0);
  prop.object.scale.setScalar(scale);
  prop.object.updateMatrixWorld(true);

  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);
  const colliders: Collider[] = prop.colliders.map((local) => ({
    ...local,
    id: `${options.id}:${local.id}`,
    x: options.x + scale * (local.x * cos + local.z * sin),
    z: options.z + scale * (-local.x * sin + local.z * cos),
    radius: local.radius !== undefined ? local.radius * scale : undefined,
    halfX: local.halfX !== undefined ? local.halfX * scale : undefined,
    halfZ: local.halfZ !== undefined ? local.halfZ * scale : undefined,
    rotation: local.kind === 'box' ? (local.rotation ?? 0) + rotation : local.rotation,
    top: local.top !== undefined ? baseY + local.top * scale : undefined,
  }));

  const toWorld = (local: THREE.Vector3, out = new THREE.Vector3()): THREE.Vector3 =>
    out.copy(local).multiplyScalar(scale).applyAxisAngle(UP, rotation).add(prop.object.position);

  const fallback = new THREE.Vector3(0, 1, 0);
  let warned = false;
  return {
    prop,
    id: options.id,
    colliders,
    baseY,
    toWorld,
    anchor(name: string, out = new THREE.Vector3()): THREE.Vector3 {
      const local = prop.anchors[name];
      if (!local) {
        if (!warned) {
          warned = true;
          console.warn(`[world] prop "${options.id}" has no anchor "${name}"`);
        }
        return toWorld(fallback, out);
      }
      return toWorld(local, out);
    },
  };
}

// -------------------------------------------------------------------- rocks

export type RockKind = 'boulder' | 'slab' | 'spire' | 'shard';

export interface RockPalette {
  base: THREE.ColorRepresentation;
  dark: THREE.ColorRepresentation;
  /** Accent strata band (use sparingly — e.g. rust). */
  band: THREE.ColorRepresentation;
  /** The ground colour the rock is dusted with at its foot and on flat tops. */
  dust: THREE.ColorRepresentation;
}

export interface RockOptions {
  seed: number;
  kind: RockKind;
  /** Footprint radius in metres. */
  radius: number;
  /** Height above ground in metres. */
  height: number;
  /** Shear per metre of height (lean). */
  lean?: number;
  leanHeading?: number;
  palette: RockPalette;
  /** 0..1 strength of the accent band. Default 0.5. */
  bandStrength?: number;
}

export interface RockShape {
  geometry: THREE.BufferGeometry;
  /** Collision radius at ground level. */
  radius: number;
  /** Highest point above local y = 0. */
  height: number;
  /** Local position of the highest vertex (a natural perch). */
  top: THREE.Vector3;
}

const ROCK_SOURCE = new THREE.IcosahedronGeometry(1, 1);

/** A chiselled, strata-banded rock. y = 0 is ground; roughly a quarter of it is buried. */
export function createRockShape(options: RockOptions): RockShape {
  const rng = createRng(options.seed);
  const noise = createNoise2D(options.seed ^ 0x9e3779b9);
  const { kind, radius, height } = options;

  // Chisel planes: anything outside is projected back onto the plane.
  const planeCount = kind === 'boulder' ? 5 : kind === 'slab' ? 4 : 6;
  const planes: { n: THREE.Vector3; d: number }[] = [];
  for (let i = 0; i < planeCount; i++) {
    const n = new THREE.Vector3(randRange(rng, -1, 1), randRange(rng, -0.25, 1), randRange(rng, -1, 1));
    if (kind === 'spire' || kind === 'shard') n.y *= 0.35; // mostly vertical cuts → faceted column
    n.normalize();
    planes.push({ n, d: randRange(rng, 0.52, 0.86) });
  }
  // Slabs and spires get one decisive top cut so the silhouette reads.
  if (kind === 'slab') planes.push({ n: new THREE.Vector3(randRange(rng, -0.2, 0.2), 1, randRange(rng, -0.2, 0.2)).normalize(), d: 0.45 });
  if (kind === 'spire') planes.push({ n: new THREE.Vector3(randRange(rng, 0.35, 0.7), 1, randRange(rng, -0.3, 0.3)).normalize(), d: 0.78 });
  if (kind === 'shard') planes.push({ n: new THREE.Vector3(randRange(rng, 0.8, 1.2), 1, 0).normalize(), d: 0.6 });

  const aspect = randRange(rng, 0.72, 1.0);
  const lean = options.lean ?? 0;
  const leanHeading = options.leanHeading ?? rng() * TAU;
  const leanX = Math.sin(leanHeading) * lean;
  const leanZ = Math.cos(leanHeading) * lean;
  const buried = kind === 'spire' || kind === 'shard' ? 0.18 : 0.3;

  const shape = (v: THREE.Vector3): void => {
    const bump = 1 + 0.2 * noise(v.x * 1.3 + v.z * 0.7, v.y * 1.4) + 0.1 * noise(v.z * 2.6 + 5.1, v.x * 2.6 - 3.3);
    v.multiplyScalar(bump);
    for (const plane of planes) {
      const over = v.dot(plane.n) - plane.d;
      if (over > 0) v.addScaledVector(plane.n, -over);
    }
    // Unit blob → footprint × height, sunk into the ground.
    const y01 = (v.y + 1) * 0.5; // 0 bottom … 1 top
    let taper = 1;
    if (kind === 'spire') taper = lerp(1, 0.55, smoothstep(0.2, 1, y01));
    if (kind === 'shard') taper = lerp(1, 0.25, smoothstep(0.1, 1, y01));
    const y = (y01 - buried) / (1 - buried) * height;
    v.set(v.x * radius * taper, y, v.z * radius * aspect * taper);
    if (y > 0) {
      v.x += leanX * y;
      v.z += leanZ * y;
    }
  };

  const source = ROCK_SOURCE.getAttribute('position');
  const builder = new GeoBuilder();
  const base = new THREE.Color(options.palette.base);
  const dark = new THREE.Color(options.palette.dark);
  const band = new THREE.Color(options.palette.band);
  const dust = new THREE.Color(options.palette.dust);
  const bandStrength = options.bandStrength ?? 0.5;
  const bandHeight = height * randRange(rng, 0.16, 0.24);
  const bandIndex = 1 + Math.floor(rng() * 3);
  const strataTilt = randRange(rng, -0.25, 0.25);
  const face = new THREE.Color();
  const normal = new THREE.Vector3();
  const top = new THREE.Vector3(0, -Infinity, 0);
  let maxRadius = 0;

  for (let i = 0; i < source.count; i += 3) {
    _a.fromBufferAttribute(source, i);
    _b.fromBufferAttribute(source, i + 1);
    _c.fromBufferAttribute(source, i + 2);
    shape(_a);
    shape(_b);
    shape(_c);
    for (const v of [_a, _b, _c]) {
      if (v.y > top.y) top.copy(v);
      if (v.y > -0.05 && v.y < height * 0.35) maxRadius = Math.max(maxRadius, Math.hypot(v.x, v.z));
    }
    const cy = (_a.y + _b.y + _c.y) / 3;
    const cx = (_a.x + _b.x + _c.x) / 3;
    normal.subVectors(_b, _a).cross(_d.subVectors(_c, _a)).normalize();

    // Strata: alternating tone bands across the height, slightly tilted.
    const strata = Math.floor((cy + cx * strataTilt + bandHeight * 10) / bandHeight);
    const tone = (strata & 1) === 0 ? 0.0 : 0.38;
    face.copy(base).lerp(dark, tone + 0.14 * noise(cx * 0.9 + strata * 3.1, cy * 0.4));
    if (strata - 10 === bandIndex) face.lerp(band, bandStrength);
    // Under-facing facets fall darker; flat tops and the foot collect dust.
    if (normal.y < -0.1) face.lerp(dark, 0.45);
    if (normal.y > 0.72) face.lerp(dust, 0.32);
    face.lerp(dust, 0.75 * (1 - smoothstep(0, Math.max(0.18, height * 0.13), cy)));
    builder.tri(_a, _b, _c, face);
  }

  return { geometry: builder.build(), radius: Math.max(maxRadius * 0.92, radius * 0.6), height: top.y, top };
}

/** A single hero rock as a Prop (anchors: 'top'). */
export function createRockProp(options: RockOptions): Prop {
  const shape = createRockShape(options);
  const material = createFacetedMaterial();
  const mesh = new THREE.Mesh(shape.geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const object = new THREE.Group();
  object.name = `rock-${options.kind}`;
  object.add(mesh);
  return {
    object,
    colliders: [{ id: 'body', kind: 'circle', x: 0, z: 0, radius: shape.radius, top: shape.height }],
    anchors: { top: shape.top.clone() },
    dispose(): void {
      shape.geometry.dispose();
      material.dispose();
    },
  };
}

// --------------------------------------------------------- instanced scatter

export interface ScatterInstance {
  variant: number;
  x: number;
  y: number;
  z: number;
  /** Euler rotation (XYZ order applied as yaw · pitch · roll). */
  yaw: number;
  pitch?: number;
  roll?: number;
  scale: number;
  scaleY?: number;
}

/** One InstancedMesh per geometry variant. Static (matrices written once). */
export class InstancedScatter implements Disposable {
  readonly group = new THREE.Group();
  readonly meshes: THREE.InstancedMesh[] = [];

  constructor(
    geometries: THREE.BufferGeometry[],
    material: THREE.Material,
    instances: ScatterInstance[],
    options: { castShadow?: boolean; receiveShadow?: boolean; name?: string } = {},
  ) {
    this.group.name = options.name ?? 'scatter';
    const matrix = new THREE.Matrix4();
    const quaternion = new THREE.Quaternion();
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');
    const position = new THREE.Vector3();
    const scale = new THREE.Vector3();

    geometries.forEach((geometry, variant) => {
      const own = instances.filter((instance) => instance.variant === variant);
      if (own.length === 0) return;
      const mesh = new THREE.InstancedMesh(geometry, material, own.length);
      own.forEach((instance, index) => {
        euler.set(instance.pitch ?? 0, instance.yaw, instance.roll ?? 0);
        quaternion.setFromEuler(euler);
        position.set(instance.x, instance.y, instance.z);
        scale.set(instance.scale, instance.scaleY ?? instance.scale, instance.scale);
        matrix.compose(position, quaternion, scale);
        mesh.setMatrixAt(index, matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingBox();
      mesh.computeBoundingSphere();
      mesh.castShadow = options.castShadow ?? true;
      mesh.receiveShadow = options.receiveShadow ?? true;
      mesh.matrixAutoUpdate = false;
      this.meshes.push(mesh);
      this.group.add(mesh);
    });
  }

  /** Does not dispose the shared geometries / material (their owner does). */
  dispose(): void {
    for (const mesh of this.meshes) mesh.dispose();
    this.meshes.length = 0;
    this.group.clear();
  }
}

// --------------------------------------------------------------- rock field

export interface RockPlacement {
  /** Index into the variants of the field. */
  variant: number;
  x: number;
  z: number;
  scale: number;
  scaleY?: number;
  yaw?: number;
  /** Tilt in radians (leaning stones). */
  pitch?: number;
  /** Extra metres to bury. */
  sink?: number;
  /** Register a collider. Default: true when the rock stands taller than 0.7 m. */
  collide?: boolean;
}

/**
 * A handful of shared rock shapes drawn with InstancedMesh, plus the world
 * colliders of the instances. Variants are authored at ~unit size.
 */
export class RockField implements Disposable {
  readonly group: THREE.Group;
  readonly colliders: Collider[] = [];
  readonly shapes: RockShape[];
  private readonly scatter: InstancedScatter;
  private readonly material: THREE.MeshStandardMaterial;

  constructor(
    variants: RockOptions[],
    placements: RockPlacement[],
    terrain: ITerrain,
    idPrefix: string,
  ) {
    this.shapes = variants.map((variant) => createRockShape(variant));
    this.material = createFacetedMaterial();
    const instances: ScatterInstance[] = placements.map((p, index) => {
      const shape = this.shapes[p.variant];
      const y = terrain.heightAt(p.x, p.z) - (p.sink ?? 0);
      const sy = p.scaleY ?? p.scale;
      const collide = p.collide ?? shape.height * sy > 0.7;
      if (collide) {
        this.colliders.push({
          id: `${idPrefix}:${index}`,
          kind: 'circle',
          x: p.x,
          z: p.z,
          radius: shape.radius * p.scale,
          top: y + shape.height * sy,
        });
      }
      return { variant: p.variant, x: p.x, y, z: p.z, yaw: p.yaw ?? 0, pitch: p.pitch, scale: p.scale, scaleY: sy };
    });
    this.scatter = new InstancedScatter(
      this.shapes.map((shape) => shape.geometry),
      this.material,
      instances,
      { name: 'rock-field' },
    );
    this.group = this.scatter.group;
  }

  get triangleCount(): number {
    let total = 0;
    for (const mesh of this.scatter.meshes) {
      total += (mesh.geometry.getAttribute('position').count / 3) * mesh.count;
    }
    return total;
  }

  dispose(): void {
    this.scatter.dispose();
    for (const shape of this.shapes) shape.geometry.dispose();
    this.material.dispose();
  }
}

// ------------------------------------------------------- distant formations

export interface FormationOptions {
  seed: number;
  x: number;
  z: number;
  /** Footprint radius at the base. */
  radius: number;
  height: number;
  /** Number of terraces. */
  tiers?: number;
  /** Polygon sides. */
  sides?: number;
  /** Shear per metre of height → leaning pillars. */
  lean?: number;
  leanHeading?: number;
  /** Stretch of the footprint along X before rotation (long mesas). */
  elongation?: number;
  yaw?: number;
  /** How much each terrace steps in (0.05 = sheer pillar, 0.3 = stepped mesa). */
  step?: number;
}

/** Terraced mesas / leaning pillars for the far field, merged into a single mesh (one draw call). */
export class Formations implements Disposable {
  readonly mesh: THREE.Mesh;
  readonly triangleCount: number;
  private readonly material: THREE.MeshStandardMaterial;

  constructor(formations: FormationOptions[], terrain: ITerrain, palette: RockPalette) {
    const builder = new GeoBuilder();
    for (const formation of formations) addFormation(builder, formation, terrain, palette);
    this.triangleCount = builder.triangleCount;
    this.material = createFacetedMaterial({ roughness: 1 });
    this.mesh = new THREE.Mesh(builder.build(), this.material);
    this.mesh.name = 'formations';
    this.mesh.castShadow = false; // far outside the shadow frustum
    this.mesh.receiveShadow = false;
    this.mesh.matrixAutoUpdate = false;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.material.dispose();
  }
}

function addFormation(builder: GeoBuilder, options: FormationOptions, terrain: ITerrain, palette: RockPalette): void {
  const rng = createRng(options.seed);
  const noise: Noise2D = createNoise2D(options.seed ^ 0x7f4a7c15);
  const sides = options.sides ?? 8;
  const tiers = options.tiers ?? 3;
  const step = options.step ?? 0.16;
  const yaw = options.yaw ?? rng() * TAU;
  const elongation = options.elongation ?? 1;
  const lean = options.lean ?? 0;
  const leanHeading = options.leanHeading ?? rng() * TAU;
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);

  // Sit the base below the lowest ground under the footprint.
  let ground = terrain.heightAt(options.x, options.z);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * TAU;
    ground = Math.min(
      ground,
      terrain.heightAt(options.x + Math.cos(angle) * options.radius, options.z + Math.sin(angle) * options.radius),
    );
  }
  const baseY = ground - 2;

  // Column profile shared by all tiers so walls stay coherent.
  const angles: number[] = [];
  const reach: number[] = [];
  for (let s = 0; s < sides; s++) {
    angles.push(((s + randRange(rng, -0.3, 0.3)) / sides) * TAU);
    reach.push(randRange(rng, 0.72, 1.08));
  }

  const point = (s: number, radius: number, y: number, out: THREE.Vector3): THREE.Vector3 => {
    const lx = Math.cos(angles[s]) * radius * reach[s] * elongation;
    const lz = Math.sin(angles[s]) * radius * reach[s];
    const h = Math.max(0, y - 2);
    return out.set(
      options.x + lx * cosY + lz * sinY + Math.sin(leanHeading) * lean * h,
      baseY + y,
      options.z - lx * sinY + lz * cosY + Math.cos(leanHeading) * lean * h,
    );
  };

  const base = new THREE.Color(palette.base);
  const dark = new THREE.Color(palette.dark);
  const band = new THREE.Color(palette.band);
  const dust = new THREE.Color(palette.dust);
  const wall = new THREE.Color();
  const ledge = new THREE.Color();
  const bandTier = Math.floor(rng() * tiers);

  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();
  const p2 = new THREE.Vector3();
  const p3 = new THREE.Vector3();
  const centre = new THREE.Vector3();

  // Per-column wander so terraces are not concentric copies of each other, and ledges are not level.
  const wander = (s: number, k: number): number => 1 + 0.13 * noise(s * 1.9 + 3.1, k * 2.7 + 0.4);
  const ledgeY = (s: number, k: number, tierHeight: number): number => tierHeight * 0.16 * noise(s * 2.3 - 1.7, k * 3.1 + 5.5);

  let radius = options.radius;
  let y = 0;
  const totalHeight = options.height + 2;
  for (let tier = 0; tier < tiers; tier++) {
    const last = tier === tiers - 1;
    const tierHeight = (totalHeight / tiers) * (last ? 1 : randRange(rng, 0.75, 1.25));
    const yTop = last ? totalHeight : Math.min(totalHeight - 1, y + tierHeight);
    const topRadius = radius * randRange(rng, 0.86, 0.95);
    const nextRadius = topRadius * (1 - step * randRange(rng, 0.6, 1.4));

    for (let s = 0; s < sides; s++) {
      const s1 = (s + 1) % sides;
      const yA = yTop + ledgeY(s, tier, tierHeight) * (last ? 0.6 : 1);
      const yB = yTop + ledgeY(s1, tier, tierHeight) * (last ? 0.6 : 1);
      const footA = tier === 0 ? 0 : y + ledgeY(s, tier - 1, tierHeight);
      const footB = tier === 0 ? 0 : y + ledgeY(s1, tier - 1, tierHeight);
      point(s, radius * (tier === 0 ? 1 : wander(s, tier + 0.5)), footA, p0);
      point(s1, radius * (tier === 0 ? 1 : wander(s1, tier + 0.5)), footB, p1);
      point(s1, topRadius * wander(s1, tier), yB, p2);
      point(s, topRadius * wander(s, tier), yA, p3);
      wall.copy(base).lerp(dark, 0.25 + 0.3 * (tier & 1) + 0.18 * noise(s * 2.3 + tier, 9.1));
      if (tier === bandTier) wall.lerp(band, 0.28);
      if (tier === 0) wall.lerp(dust, 0.35);
      builder.quad(p0, p3, p2, p1, wall);

      // Ledge between this tier's top and the next tier's foot (or the cap).
      ledge.copy(base).lerp(dust, 0.45);
      if (!last) {
        point(s, nextRadius * wander(s, tier + 1.5), yA, p0);
        point(s1, nextRadius * wander(s1, tier + 1.5), yB, p1);
        builder.quad(p3, p0, p1, p2, ledge);
      } else {
        point(0, 0, yTop + options.height * 0.03, centre);
        builder.tri(p3, centre, p2, ledge);
      }
    }
    radius = nextRadius;
    y = yTop;
  }
}

// ------------------------------------------------------------------ pebbles

/** Three tiny chipped stones (unit ≈ 0.1 m) for an instanced scatter. */
export function createPebbleGeometries(seed: number, palette: RockPalette): THREE.BufferGeometry[] {
  const out: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 3; i++) {
    const shape = createRockShape({
      seed: seed + i * 31,
      kind: i === 2 ? 'slab' : 'boulder',
      radius: 0.1,
      height: i === 2 ? 0.05 : 0.08,
      palette,
      bandStrength: 0,
    });
    out.push(shape.geometry);
  }
  return out;
}

// --------------------------------------------------------------- thorn tree

export interface ThornTreeColors {
  bark: THREE.ColorRepresentation;
  barkDark: THREE.ColorRepresentation;
  /** Bleached dead wood toward the tips. */
  bone: THREE.ColorRepresentation;
  thorn: THREE.ColorRepresentation;
}

/**
 * A gnarled, dry alien tree (~4 m) with hooked branches and thorns.
 * anchors: 'snag' (the crook of the main hooked branch — where cloth catches), 'top'.
 */
export function createThornTree(seed: number, colors: ThornTreeColors): Prop {
  const rng = createRng(seed);
  const builder = new GeoBuilder();
  const bark = new THREE.Color(colors.bark);
  const barkDark = new THREE.Color(colors.barkDark);
  const bone = new THREE.Color(colors.bone);
  const thornColor = new THREE.Color(colors.thorn);

  const barkTint = (t: number, side: number, out: THREE.Color): THREE.Color =>
    out.copy(barkDark).lerp(bark, 0.35 + 0.4 * ((side * 7 + Math.floor(t * 9)) % 3) * 0.5).lerp(bone, t * t * 0.55);

  const thorn = (at: THREE.Vector3, direction: THREE.Vector3, length: number): void => {
    const side = new THREE.Vector3(direction.z, 0.2, -direction.x).normalize().multiplyScalar(length * 0.16);
    const up = new THREE.Vector3().crossVectors(direction, side).normalize().multiplyScalar(length * 0.16);
    const tip = new THREE.Vector3().copy(at).addScaledVector(direction, length);
    const a = new THREE.Vector3().copy(at).add(side);
    const b = new THREE.Vector3().copy(at).sub(side).add(up);
    const c = new THREE.Vector3().copy(at).sub(side).sub(up);
    builder.tri(a, b, tip, thornColor).tri(b, c, tip, thornColor).tri(c, a, tip, thornColor);
  };

  /** Grows a curved limb and returns its path. `hook` bends the last third downward. */
  const limb = (
    start: THREE.Vector3,
    heading: number,
    rise: number,
    length: number,
    radius: number,
    segments: number,
    hook: number,
    sides: number,
  ): THREE.Vector3[] => {
    const path: THREE.Vector3[] = [start.clone()];
    const radii: number[] = [radius];
    const position = start.clone();
    let pitch = rise;
    let yaw = heading;
    for (let i = 1; i <= segments; i++) {
      const t = i / segments;
      yaw += randRange(rng, -0.35, 0.35);
      pitch += randRange(rng, -0.22, 0.22) - hook * smoothstep(0.45, 1, t) * 0.9;
      const stepLength = (length / segments) * randRange(rng, 0.85, 1.15);
      position.x += Math.sin(yaw) * Math.cos(pitch) * stepLength;
      position.y += Math.sin(pitch) * stepLength;
      position.z += Math.cos(yaw) * Math.cos(pitch) * stepLength;
      path.push(position.clone());
      radii.push(Math.max(0.012, radius * (1 - t * 0.82)));
    }
    builder.tube(path, radii, sides, barkTint);
    // Thorns along the outer half.
    const direction = new THREE.Vector3();
    for (let i = Math.floor(segments / 2); i < path.length - 1; i++) {
      direction.set(randRange(rng, -1, 1), randRange(rng, 0.1, 1), randRange(rng, -1, 1)).normalize();
      thorn(path[i], direction, randRange(rng, 0.1, 0.2));
    }
    return path;
  };

  // Trunk: thick, twisting, leaning away from the wind.
  const trunk: THREE.Vector3[] = [];
  const trunkRadii: number[] = [];
  const trunkSegments = 6;
  for (let i = 0; i <= trunkSegments; i++) {
    const t = i / trunkSegments;
    trunk.push(
      new THREE.Vector3(
        Math.sin(t * 2.4 + 0.4) * 0.28 * t + t * t * 0.35,
        -0.5 + t * 3.1,
        Math.cos(t * 3.1) * 0.22 * t - t * t * 0.5,
      ),
    );
    trunkRadii.push(lerp(0.3, 0.09, Math.pow(t, 0.8)) * (i === 0 ? 1.25 : 1));
  }
  builder.tube(trunk, trunkRadii, 6, barkTint);

  // Root flares so it grips the sand.
  for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * TAU + randRange(rng, -0.4, 0.4);
    const root = [
      new THREE.Vector3(Math.sin(angle) * 0.12, 0.35, Math.cos(angle) * 0.12),
      new THREE.Vector3(Math.sin(angle) * 0.42, 0.08, Math.cos(angle) * 0.42),
      new THREE.Vector3(Math.sin(angle) * 0.8, -0.3, Math.cos(angle) * 0.8),
    ];
    builder.tube(root, [0.13, 0.09, 0.04], 4, barkTint);
  }

  // The main hooked branch: reaches out toward local +X / −Z and curls over — the snag.
  const snagPath = limb(trunk[4], 2.2, 0.55, 2.3, 0.1, 7, 1.0, 5);
  const snag = snagPath[5].clone();
  limb(snagPath[3], 2.9, 0.5, 0.9, 0.04, 4, 0.8, 4);

  // Other limbs.
  limb(trunk[3], -1.1, 0.7, 1.9, 0.09, 6, 0.9, 5);
  limb(trunk[5], 0.3, 0.9, 1.5, 0.07, 5, 1.1, 4);
  const crown = limb(trunk[trunkSegments], -2.3, 1.0, 1.6, 0.08, 6, 0.7, 4);
  limb(crown[2], -0.6, 0.6, 0.8, 0.035, 4, 1.2, 4);
  limb(trunk[2], 1.0, 0.3, 0.7, 0.05, 3, 0.6, 4); // a broken stub low down

  let topY = 0;
  const top = new THREE.Vector3();
  for (const p of [...crown, ...snagPath, ...trunk]) {
    if (p.y > topY) {
      topY = p.y;
      top.copy(p);
    }
  }

  const geometry = builder.build();
  const material = createFacetedMaterial({ roughness: 1, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const object = new THREE.Group();
  object.name = 'thorn-tree';
  object.add(mesh);

  return {
    object,
    colliders: [{ id: 'trunk', kind: 'circle', x: 0.05, z: -0.05, radius: 0.42, top: topY }],
    anchors: { snag, top },
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}

// ------------------------------------------------------------------ ribbons

/**
 * A thin strip draped on the terrain (drag marks, tracks, faint paths).
 * `width(t)` and `color(t)` are sampled along the polyline; the strip is
 * re-sampled every `step` metres and lifted a few centimetres off the ground.
 */
export function createGroundRibbon(
  points: ReadonlyArray<readonly [number, number]>,
  terrain: ITerrain,
  options: {
    width: (t: number) => number;
    color: (t: number, out: THREE.Color) => THREE.Color;
    step?: number;
    lift?: number;
  },
): THREE.BufferGeometry {
  const step = options.step ?? 0.4;
  const lift = options.lift ?? 0.03;
  // Resample the polyline.
  const samples: { x: number; z: number; dx: number; dz: number }[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i];
    const [bx, bz] = points[i + 1];
    const length = Math.hypot(bx - ax, bz - az);
    const count = Math.max(1, Math.ceil(length / step));
    for (let k = i === 0 ? 0 : 1; k <= count; k++) {
      const t = k / count;
      samples.push({ x: lerp(ax, bx, t), z: lerp(az, bz, t), dx: (bx - ax) / length, dz: (bz - az) / length });
    }
  }
  const builder = new GeoBuilder();
  const tint = new THREE.Color();
  const left0 = new THREE.Vector3();
  const right0 = new THREE.Vector3();
  const left1 = new THREE.Vector3();
  const right1 = new THREE.Vector3();
  const edge = (index: number, left: THREE.Vector3, right: THREE.Vector3): void => {
    const s = samples[index];
    const t = index / (samples.length - 1);
    const half = options.width(t) * 0.5;
    const lx = s.x - s.dz * half;
    const lz = s.z + s.dx * half;
    const rx = s.x + s.dz * half;
    const rz = s.z - s.dx * half;
    left.set(lx, terrain.heightAt(lx, lz) + lift, lz);
    right.set(rx, terrain.heightAt(rx, rz) + lift, rz);
  };
  for (let i = 0; i < samples.length - 1; i++) {
    edge(i, left0, right0);
    edge(i + 1, left1, right1);
    options.color((i + 0.5) / (samples.length - 1), tint);
    builder.tri(left0, left1, right0, tint).tri(right0, left1, right1, tint);
  }
  return builder.build();
}

/** Random point in a disc (uniform), deterministic. */
export function randomInDisc(rng: () => number, x: number, z: number, radius: number): [number, number] {
  const angle = rng() * TAU;
  const r = Math.sqrt(rng()) * radius;
  return [x + Math.cos(angle) * r, z + Math.sin(angle) * r];
}
