/**
 * Sparse alien ground life: tiny dark mushroom-like growths and dry spiky
 * tufts, drawn with InstancedMesh and swayed in the vertex shader by the
 * shared wind uniforms. OWNER: World.
 *
 * Placement is authored as small clusters (never a carpet) and is fully
 * deterministic from the seed.
 */
import * as THREE from 'three';
import type { Disposable, ITerrain, WindUniforms } from '../core/types';
import { TAU, createRng, lerp, randRange } from '../core/math';
import { GeoBuilder } from './ProceduralAssets';

// --------------------------------------------------------------- wind sway

export interface SwayOptions {
  /** Metres of tip travel per unit of wind strength, multiplied by the per-vertex `aSway` weight. */
  amount: number;
  /** Flutter speed multiplier. */
  speed?: number;
}

/**
 * Patches a standard material so vertices lean and flutter with the wind.
 * The geometry must carry a float attribute `aSway` (0 at the root, larger
 * toward the tips). `uniforms` must be the live objects from `ctx.wind.uniforms`
 * — they are referenced, never cloned. Works with and without instancing.
 */
export function applyWindSway(material: THREE.Material, uniforms: WindUniforms, options: SwayOptions): void {
  const speed = options.speed ?? 1;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uWindDir = uniforms.uWindDir;
    shader.uniforms.uWindStrength = uniforms.uWindStrength;
    shader.uniforms.uGust = uniforms.uGust;
    shader.uniforms.uSwayAmount = { value: options.amount };
    shader.uniforms.uSwaySpeed = { value: speed };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
attribute float aSway;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform float uSwayAmount;
uniform float uSwaySpeed;`,
      )
      .replace(
        '#include <project_vertex>',
        /* glsl */ `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
{
	vec4 swayWorld = modelMatrix * mvPosition;
	float swayPhase = swayWorld.x * 0.37 + swayWorld.z * 0.29;
	float swayFlutter = sin( uTime * 2.3 * uSwaySpeed + swayPhase ) * 0.6
		+ sin( uTime * 5.1 * uSwaySpeed + swayPhase * 1.7 ) * 0.4;
	float swayLean = uWindStrength * ( 0.6 + 0.4 * swayFlutter ) + uGust * 0.45;
	float swayReach = swayLean * aSway * uSwayAmount;
	swayWorld.xz += uWindDir * swayReach;
	swayWorld.y -= swayReach * swayReach * 0.6;
	mvPosition = viewMatrix * swayWorld;
}
gl_Position = projectionMatrix * mvPosition;`,
      );
  };
  material.customProgramCacheKey = () => `lw-sway-${options.amount.toFixed(3)}-${speed.toFixed(2)}`;
  material.needsUpdate = true;
}

// -------------------------------------------------------------- geometries

export interface VegetationColors {
  /** Mushroom cap. */
  cap: THREE.ColorRepresentation;
  capDark: THREE.ColorRepresentation;
  /** Mushroom stalk / gill underside. */
  stalk: THREE.ColorRepresentation;
  /** Tuft blade base → tip. */
  blade: THREE.ColorRepresentation;
  bladeDark: THREE.ColorRepresentation;
  bladeTip: THREE.ColorRepresentation;
}

/** A tiny faceted mushroom, ~0.22 m tall at scale 1. `aSway` grows with height. */
function createMushroomGeometry(seed: number, colors: VegetationColors, squat: number): THREE.BufferGeometry {
  const rng = createRng(seed);
  const builder = new GeoBuilder();
  const cap = new THREE.Color(colors.cap);
  const capDark = new THREE.Color(colors.capDark);
  const stalk = new THREE.Color(colors.stalk);
  const tint = new THREE.Color();

  const height = 0.22 * (1 - squat * 0.45);
  const stalkRadius = 0.022 + squat * 0.01;
  const capRadius = 0.085 + squat * 0.05;
  const capHeight = 0.06 - squat * 0.02;
  const bendX = randRange(rng, -0.03, 0.03);
  const bendZ = randRange(rng, -0.03, 0.03);
  const sway = (y: number): number => (y / height) * (y / height) * height;

  // Stalk: 4-sided, slightly bent, sunk a little into the ground.
  const stalkSides = 4;
  const base: THREE.Vector3[] = [];
  const neck: THREE.Vector3[] = [];
  for (let s = 0; s < stalkSides; s++) {
    const angle = (s / stalkSides) * TAU + 0.4;
    base.push(new THREE.Vector3(Math.cos(angle) * stalkRadius * 1.5, -0.04, Math.sin(angle) * stalkRadius * 1.5));
    neck.push(new THREE.Vector3(bendX + Math.cos(angle) * stalkRadius, height - capHeight, bendZ + Math.sin(angle) * stalkRadius));
  }
  for (let s = 0; s < stalkSides; s++) {
    const s1 = (s + 1) % stalkSides;
    tint.copy(stalk).multiplyScalar(0.88 + 0.12 * (s & 1));
    // Angles increase x → z, which is clockwise seen from above, so wind b→a for outward faces.
    builder.tri(base[s1], base[s], neck[s], tint, 0, 0, sway(neck[s].y));
    builder.tri(base[s1], neck[s], neck[s1], tint, 0, sway(neck[s].y), sway(neck[s1].y));
  }

  // Cap: a low faceted cone over a wide rim, with a pale underside.
  const capSides = 6;
  const rim: THREE.Vector3[] = [];
  const apex = new THREE.Vector3(bendX + randRange(rng, -0.012, 0.012), height, bendZ + randRange(rng, -0.012, 0.012));
  const under = new THREE.Vector3(bendX, height - capHeight * 0.75, bendZ);
  for (let s = 0; s < capSides; s++) {
    const angle = (s / capSides) * TAU + rng() * 0.3;
    const r = capRadius * randRange(rng, 0.85, 1.1);
    rim.push(new THREE.Vector3(bendX + Math.cos(angle) * r, height - capHeight + randRange(rng, -0.01, 0.008), bendZ + Math.sin(angle) * r));
  }
  for (let s = 0; s < capSides; s++) {
    const s1 = (s + 1) % capSides;
    tint.copy(cap).lerp(capDark, 0.2 + 0.5 * ((s * 5) % 3) * 0.5);
    builder.tri(rim[s1], rim[s], apex, tint, sway(rim[s1].y), sway(rim[s].y), sway(apex.y));
    tint.copy(stalk).multiplyScalar(0.7);
    builder.tri(rim[s], rim[s1], under, tint, sway(rim[s].y), sway(rim[s1].y), sway(under.y));
  }
  return builder.build('aSway');
}

/** A dry spiky tuft: a few folded blades radiating from a point, ~0.5 m tall at scale 1. */
function createTuftGeometry(seed: number, colors: VegetationColors, blades: number): THREE.BufferGeometry {
  const rng = createRng(seed);
  const builder = new GeoBuilder();
  const blade = new THREE.Color(colors.blade);
  const bladeDark = new THREE.Color(colors.bladeDark);
  const tip = new THREE.Color(colors.bladeTip);
  const tint = new THREE.Color();

  for (let b = 0; b < blades; b++) {
    const heading = (b / blades) * TAU + randRange(rng, -0.4, 0.4);
    const splay = randRange(rng, 0.15, 0.75);
    const length = randRange(rng, 0.28, 0.55) * (b === 0 ? 1.15 : 1);
    const width = randRange(rng, 0.018, 0.034);
    const dx = Math.sin(heading);
    const dz = Math.cos(heading);
    // Root, knee and tip of the blade; the knee kinks outward for a hooked, dry look.
    const root = new THREE.Vector3(dx * 0.02, -0.03, dz * 0.02);
    const kneeH = length * 0.55 * Math.cos(splay * 0.6);
    const kneeR = length * 0.55 * Math.sin(splay * 0.6) + 0.02;
    const tipH = kneeH + length * 0.45 * Math.cos(splay * 1.5);
    const tipR = kneeR + length * 0.45 * Math.sin(splay * 1.5);
    const knee = new THREE.Vector3(dx * kneeR, kneeH, dz * kneeR);
    const end = new THREE.Vector3(dx * tipR, tipH, dz * tipR);
    const sideX = dz * width;
    const sideZ = -dx * width;
    const rootL = new THREE.Vector3(root.x - sideX, root.y, root.z - sideZ);
    const rootR = new THREE.Vector3(root.x + sideX, root.y, root.z + sideZ);
    const kneeL = new THREE.Vector3(knee.x - sideX * 0.8, knee.y, knee.z - sideZ * 0.8);
    const kneeR2 = new THREE.Vector3(knee.x + sideX * 0.8, knee.y, knee.z + sideZ * 0.8);
    const sKnee = (kneeH / 0.5) * kneeH;
    const sTip = (tipH / 0.5) * tipH + tipR * 0.3;

    tint.copy(bladeDark).lerp(blade, 0.4 + 0.5 * rng());
    builder.tri(rootL, rootR, kneeR2, tint, 0, 0, sKnee);
    builder.tri(rootL, kneeR2, kneeL, tint, 0, sKnee, sKnee);
    tint.lerp(tip, 0.55);
    builder.tri(kneeL, kneeR2, end, tint, sKnee, sKnee, sTip);
  }
  return builder.build('aSway');
}

// --------------------------------------------------------------- placement

export interface VegetationCluster {
  kind: 'mushroom' | 'tuft';
  x: number;
  z: number;
  /** Number of individuals at full quality. */
  count: number;
  /** Scatter radius in metres. */
  radius: number;
  /** Size multiplier. Default 1. */
  scale?: number;
}

export interface VegetationOptions {
  seed: number;
  clusters: VegetationCluster[];
  terrain: ITerrain;
  /** The live objects from `ctx.wind.uniforms`. */
  windUniforms: WindUniforms;
  colors: VegetationColors;
  /** 0..1 from QUALITY[settings.quality].vegetation — thins every cluster. */
  density?: number;
}

const MUSHROOM_VARIANTS = 3;
const TUFT_VARIANTS = 2;

export class Vegetation implements Disposable {
  readonly group = new THREE.Group();
  /** Total instances placed. */
  instanceCount = 0;
  triangleCount = 0;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly meshes: THREE.InstancedMesh[] = [];

  constructor(options: VegetationOptions) {
    this.group.name = 'vegetation';
    const rng = createRng(options.seed);
    const density = options.density ?? 1;

    const mushroomGeometries: THREE.BufferGeometry[] = [];
    for (let i = 0; i < MUSHROOM_VARIANTS; i++) {
      mushroomGeometries.push(createMushroomGeometry(options.seed + 101 * i, options.colors, i / (MUSHROOM_VARIANTS - 1)));
    }
    const tuftGeometries: THREE.BufferGeometry[] = [];
    for (let i = 0; i < TUFT_VARIANTS; i++) {
      tuftGeometries.push(createTuftGeometry(options.seed + 733 * i, options.colors, 5 + i * 2));
    }
    this.geometries.push(...mushroomGeometries, ...tuftGeometries);

    const mushroomMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.85 });
    applyWindSway(mushroomMaterial, options.windUniforms, { amount: 0.22, speed: 0.8 });
    const tuftMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 1,
      side: THREE.DoubleSide,
    });
    applyWindSway(tuftMaterial, options.windUniforms, { amount: 0.5, speed: 1.3 });
    this.materials.push(mushroomMaterial, tuftMaterial);

    // Scatter every cluster, bucketed by geometry variant.
    const mushroomBuckets: THREE.Matrix4[][] = mushroomGeometries.map(() => []);
    const tuftBuckets: THREE.Matrix4[][] = tuftGeometries.map(() => []);
    const position = new THREE.Vector3();
    const quaternion = new THREE.Quaternion();
    const euler = new THREE.Euler(0, 0, 0, 'YXZ');
    const scale = new THREE.Vector3();

    for (const cluster of options.clusters) {
      const buckets = cluster.kind === 'mushroom' ? mushroomBuckets : tuftBuckets;
      const clusterScale = cluster.scale ?? 1;
      for (let i = 0; i < cluster.count; i++) {
        // Always consume the same random numbers so lower densities are a subset of the full layout.
        const angle = rng() * TAU;
        const reach = Math.pow(rng(), 0.7) * cluster.radius;
        const variant = Math.floor(rng() * buckets.length);
        const size = lerp(0.6, 1.5, rng() * rng()) * clusterScale;
        const yaw = rng() * TAU;
        const tilt = randRange(rng, -0.16, 0.16);
        const keep = rng();
        if (i > 0 && keep > density) continue; // the first of every cluster always survives
        const x = cluster.x + Math.cos(angle) * reach;
        const z = cluster.z + Math.sin(angle) * reach;
        position.set(x, options.terrain.heightAt(x, z), z);
        euler.set(tilt, yaw, tilt * 0.6);
        quaternion.setFromEuler(euler);
        scale.setScalar(size);
        buckets[variant].push(new THREE.Matrix4().compose(position, quaternion, scale));
      }
    }

    const emit = (
      geometries: THREE.BufferGeometry[],
      buckets: THREE.Matrix4[][],
      material: THREE.Material,
      castShadow: boolean,
      name: string,
    ): void => {
      geometries.forEach((geometry, variant) => {
        const matrices = buckets[variant];
        if (matrices.length === 0) return;
        const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
        matrices.forEach((matrix, index) => mesh.setMatrixAt(index, matrix));
        mesh.instanceMatrix.needsUpdate = true;
        mesh.computeBoundingBox();
        mesh.computeBoundingSphere();
        mesh.castShadow = castShadow;
        mesh.receiveShadow = true;
        mesh.matrixAutoUpdate = false;
        mesh.name = `${name}-${variant}`;
        this.meshes.push(mesh);
        this.group.add(mesh);
        this.instanceCount += matrices.length;
        this.triangleCount += (geometry.getAttribute('position').count / 3) * matrices.length;
      });
    };
    emit(mushroomGeometries, mushroomBuckets, mushroomMaterial, true, 'mushroom');
    emit(tuftGeometries, tuftBuckets, tuftMaterial, false, 'tuft');
  }

  dispose(): void {
    for (const mesh of this.meshes) mesh.dispose();
    for (const geometry of this.geometries) geometry.dispose();
    for (const material of this.materials) material.dispose();
    this.meshes.length = 0;
    this.group.clear();
  }
}
