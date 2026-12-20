/**
 * CHAPTER 01 — THE CRASH. OWNER: World.
 *
 * Layout, cloth route, flags and milestones follow TECHNICAL_ARCHITECTURE.md §6.
 *
 * Composition (south → north, the journey runs toward −Z and toward the sun):
 *   the scorched skid trench and the wreck · a lonely rock · the torn wing ·
 *   the dead thorn tree · nothing · the dune ridge · then, earned, the
 *   Listening Stones in their bowl and the Wind Gate back-lit in the haze.
 * Emptiness is the design: props sit in a handful of deliberate clusters.
 */
import * as THREE from 'three';
import type {
  AtmosphereProfile,
  CameraInterest,
  ChapterFactory,
  ChapterInstance,
  ClothRoute,
  Collider,
  Disposable,
  GameContext,
  Interactable,
  Prop,
  StoryBeat,
  SurfaceType,
  TriggerZone,
  WindProfile,
  WindZone,
} from '../core/types';
import { QUALITY } from '../core/defaults';
import { TAU, clamp, clamp01, createNoise2D, createRng, easeOutCubic, fbm, randRange, smoothstep } from '../core/math';
import { PALETTE } from '../core/palette';
import { chapterCard } from '../narrative/cards';
import { createSupplyCrate, createTetherSpar, createTornFabric } from '../world/CrashSiteDressing';
import {
  Formations,
  InstancedScatter,
  RockField,
  createFacetedMaterial,
  createGroundRibbon,
  createPebbleGeometries,
  createRockProp,
  createThornTree,
  placeProp,
  type FormationOptions,
  type PlacedProp,
  type RockOptions,
  type RockPalette,
  type RockPlacement,
  type ScatterInstance,
} from '../world/ProceduralAssets';
import { createStreakNoise, distToSegment, falloff, generateTerrain, type Terrain, type TerrainSample } from '../world/TerrainGenerator';
import { Vegetation, type VegetationCluster } from '../world/Vegetation';
import {
  createListeningStones,
  createMarkStone,
  createPylon,
  createStandingStone,
  createWindGate,
  type PylonProp,
} from '../world/props/AncientStones';
import {
  createAntennaMast,
  createDebrisGeometries,
  createEngineBell,
  createFlightRecorder,
  createHullMaterial,
  createWingFragment,
  createWreck,
} from '../world/props/Wreckage';

const C = PALETTE.crashSite;
const SEED = 0x1a57;

// ------------------------------------------------------------------ layout

const BOUNDS = { minX: -110, maxX: 110, minZ: -260, maxZ: 60 };

const WRECK = { x: 0, z: 0 };
const TRENCH_FROM: readonly [number, number] = [6, 55];
const TRENCH_TO: readonly [number, number] = [0.7, 7];
/**
 * The craft came in travelling north, slewed broadside at the end of its skid and broke in three.
 * Nose (prop +Z) ends up pointing west; the torn-open flank and hatch (prop +X) face south —
 * toward the furrow, the spawn and the camera.
 */
const WRECK_YAW = -1.72;
const SPAWN = { x: -4, z: 3, heading: THREE.MathUtils.degToRad(200) };
const MAST = { x: 3, z: -5 };
const RECORDER = { x: 7, z: 6 };
const ENGINE = { x: 10.5, z: 26 };
const REST_ROCK = { x: -6, z: -30 };
const WING = { x: 10, z: -62 };
const MARK = { x: -55, z: -80 };
const THORN = { x: -14, z: -100 };
const CREST = { x: 4, z: -145 };
const RING = { x: 0, z: -200 };
const GATE = { x: -20, z: -245 };

/** Heading from the ring to the gate — the direction the woken wind blows, and where the sun sits. */
const GATE_HEADING = Math.atan2(GATE.x - RING.x, GATE.z - RING.z) + TAU;
const GATE_DIR = { x: Math.sin(GATE_HEADING), z: Math.cos(GATE_HEADING) };
const RING_TO_GATE = Math.hypot(GATE.x - RING.x, GATE.z - RING.z);
const NORTH = Math.PI; // heading toward −Z

/** A sinuous dune crest, west → east. It runs well past the bounds so it cannot be walked around. */
const RIDGE_POINTS: ReadonlyArray<readonly [number, number]> = [
  [-340, -128],
  [-250, -152],
  [-170, -136],
  [-105, -151],
  [-48, -141],
  [CREST.x, CREST.z],
  [52, -153],
  [112, -139],
  [185, -155],
  [260, -137],
  [340, -150],
];

// ----------------------------------------------------------------- weather

const WIND_STILL: WindProfile = { direction: NORTH, strength: 0.03, gustiness: 0.05, gustInterval: [16, 28], turbulence: 0.1 };
const WIND_BREEZE: WindProfile = { direction: NORTH, strength: 0.22, gustiness: 0.25, gustInterval: [9, 18], turbulence: 0.3 };
const WIND_WOKEN: WindProfile = { direction: GATE_HEADING, strength: 0.45, gustiness: 0.4, gustInterval: [6, 12], turbulence: 0.35 };

/**
 * Pale, hazy, slightly cool morning. The sun is low and sits exactly behind the
 * Wind Gate as seen from the Listening Stones: the whole walk is toward the
 * light, shadows reach back toward the camera (front-left on screen), and the
 * gate is a back-lit silhouette whose gap throws a lane of light at the ring.
 */
const SUN_ELEVATION = THREE.MathUtils.degToRad(24);
const ATMOSPHERE: AtmosphereProfile = {
  skyTop: C.skyTop,
  skyHorizon: C.skyHorizon,
  skyBottom: C.fog,
  fogColor: C.fog,
  fogDensity: 0.0065,
  sunColor: 0xfff1de,
  sunIntensity: 3.3,
  sunDirection: new THREE.Vector3(
    GATE_DIR.x * Math.cos(SUN_ELEVATION),
    Math.sin(SUN_ELEVATION),
    GATE_DIR.z * Math.cos(SUN_ELEVATION),
  ).normalize(),
  hemiSky: 0xb6c6d6, // cool fill: shadows read blue-lilac against the warm sand
  hemiGround: 0xcbb898,
  hemiIntensity: 1.45,
  exposure: 1.16,
  sunDisc: 0.6,
  saturation: 0.93,
  contrast: 1.04,
  tint: 0xf8f9fb,
  vignette: 0.28,
  bloom: 0.26,
  dustColor: 0xe6dcc8,
  dustAmount: 0.28,
};

/** After the stones wake: a touch more gold, a touch more glow. */
const ATMOSPHERE_WOKEN: Partial<AtmosphereProfile> = {
  sunColor: 0xffe2b6,
  sunIntensity: 3.7,
  tint: 0xfff5e6,
  saturation: 1.0,
  bloom: 0.4,
  sunDisc: 0.75,
  dustAmount: 0.4,
};

// ----------------------------------------------------------------- terrain

function outsideBounds(x: number, z: number): number {
  const dx = Math.max(BOUNDS.minX - x, 0, x - BOUNDS.maxX);
  const dz = Math.max(BOUNDS.minZ - z, 0, z - BOUNDS.maxZ);
  return Math.hypot(dx, dz);
}

const seg = { distance: 0, t: 0, side: 1 };

/** 0 in the pass that leads on beyond the gate, 1 away from it. */
function offCorridor(x: number, z: number): number {
  distToSegment(x, z, GATE.x, GATE.z, GATE.x + GATE_DIR.x * 700, GATE.z + GATE_DIR.z * 700, seg);
  return smoothstep(16, 70, seg.distance);
}

/** Where the land breaks up into rock: north of the gate and far out to the sides. */
function brokenGround(x: number, z: number): number {
  const north = smoothstep(-266, -360, z) * (0.12 + 0.88 * offCorridor(x, z));
  const sides = smoothstep(230, 430, Math.abs(x)) * 0.55;
  const south = smoothstep(260, 520, z) * 0.35;
  return Math.max(north, sides, south);
}

function buildTerrain(): Terrain {
  const fieldNoise = createNoise2D(SEED + 11);
  const breakNoise = createNoise2D(SEED + 23);
  // Two systems of long wind bands, both running with the prevailing wind.
  const streak = createStreakNoise(SEED + 37, THREE.MathUtils.degToRad(196), 340, 24);
  const streakBroad = createStreakNoise(SEED + 41, THREE.MathUtils.degToRad(202), 520, 62);

  const sandLight = new THREE.Color(C.sandLight);
  const sand = new THREE.Color(C.sand);
  const sandShadow = new THREE.Color(C.sandShadow);
  const warmSand = new THREE.Color(C.sand).lerp(new THREE.Color(C.rust), 0.07);
  const coolHollow = new THREE.Color(C.sandShadow).lerp(new THREE.Color(C.skyTop), 0.3);
  const rock = new THREE.Color(C.rock);
  const rockDark = new THREE.Color(C.rockDark);
  const scorch = new THREE.Color(C.scorch);
  const ancientSand = new THREE.Color(C.sandShadow).lerp(new THREE.Color(C.ancient), 0.32);
  const rockTone = new THREE.Color();

  const paint = (s: TerrainSample, out: THREE.Color): void => {
    const { x, z } = s;
    // Large soft colour fields + long wind streaks (faded where the mesh is too coarse to carry them).
    const field = fbm(fieldNoise, x / 210, z / 210, 2);
    const streakFade = s.cell <= 2 ? 1 : s.cell <= 10 ? 0.45 : 0;
    let light = 0.5 + 0.18 * field + (0.15 * streak(x, z) + 0.12 * streakBroad(x, z)) * streakFade;
    // The wind comes from the south: south-facing dune slopes are scoured pale, lee slopes sit darker.
    light += 0.3 * clamp(s.nz * 3.4, -1, 1);
    const hollow = clamp(s.hollow / 0.9, -1, 1);
    light -= 0.22 * hollow;
    light = clamp01(light);
    if (light < 0.5) out.copy(sandShadow).lerp(sand, light * 2);
    else out.copy(sand).lerp(sandLight, (light - 0.5) * 2);
    if (hollow > 0) out.lerp(coolHollow, 0.38 * hollow);
    // A faint warm drift in some fields — the first rumour of the red country beyond the gate.
    const warm = fbm(fieldNoise, x / 330 + 40, z / 330 - 17, 2);
    if (warm > 0) out.lerp(warmSand, 0.6 * warm);

    // Broken ground: rock shows through on steep, high faces, in strata.
    const rocky = clamp01(
      smoothstep(0.1, 0.3, s.slope) * smoothstep(3, 9, s.height) + 0.55 * smoothstep(16, 34, s.height),
    );
    if (rocky > 0) {
      const strata = Math.sin(s.height * 0.5 + field * 2.4) > 0 ? 0.25 : 0.7;
      rockTone.copy(rock).lerp(rockDark, strata);
      out.lerp(rockTone, rocky * 0.9);
    }

    // The scorched skid: darkest at the bottom of the furrow and toward the wreck, broken by noise.
    distToSegment(x, z, TRENCH_FROM[0], TRENCH_FROM[1], WRECK.x, WRECK.z, seg);
    if (seg.distance < 6.5) {
      const breakup = 0.62 + 0.38 * breakNoise(x / 4.5, z / 4.5);
      const reach = 4.2 + 1.6 * breakNoise(z / 9, 3.3);
      const burn = falloff(seg.distance, 0.8, reach) * (0.3 + 0.7 * seg.t) * breakup;
      out.lerp(scorch, 0.8 * clamp01(burn));
    }
    const wreckDistance = Math.hypot(x - WRECK.x, z - (WRECK.z + 1));
    if (wreckDistance < 13) {
      out.lerp(scorch, 0.42 * falloff(wreckDistance, 4, 13) * (0.7 + 0.3 * breakNoise(x / 3.1 + 9, z / 3.1)));
    }
    const engineDistance = Math.hypot(x - ENGINE.x, z - ENGINE.z);
    if (engineDistance < 6) out.lerp(scorch, 0.5 * falloff(engineDistance, 1, 6));

    // The bowl of the Listening Stones and the gate apron: the sand turns cooler, faintly violet.
    const ringDistance = Math.hypot(x - RING.x, z - RING.z);
    if (ringDistance < 32) out.lerp(ancientSand, 0.5 * falloff(ringDistance, 11, 32));
    const gateDistance = Math.hypot(x - GATE.x, z - GATE.z);
    if (gateDistance < 24) out.lerp(ancientSand, 0.4 * falloff(gateDistance, 7, 24));
    // Sand lies a shade paler over the buried causeway from the ring to the gate.
    distToSegment(x, z, RING.x, RING.z, GATE.x, GATE.z, seg);
    if (seg.distance < 4.5 && ringDistance > 13) out.lerp(sandLight, 0.3 * falloff(seg.distance, 1.2, 4.5));
  };

  const surface = (x: number, z: number, height: number, slope: number): SurfaceType => {
    if (Math.hypot(x - RING.x, z - RING.z) < 2.6) return 'stone';
    if (slope > 0.12 && height > 4 && brokenGround(x, z) > 0.2) return 'stone';
    if (height > 20) return 'stone';
    return 'sand';
  };

  return generateTerrain({
    seed: SEED,
    levels: [
      { minX: -160, maxX: 160, minZ: -330, maxZ: 110, cell: 2, chunkCells: 55 },
      { minX: -440, maxX: 440, minZ: -640, maxZ: 360, cell: 10, chunkCells: 30 },
      { minX: -1000, maxX: 1000, minZ: -1240, maxZ: 760, cell: 40, chunkCells: 25 },
    ],
    layers: [
      // Slow swell of the plain.
      { kind: 'fbm', amplitude: 1.1, wavelength: 150, octaves: 3 },
      // Low transverse dunes; calmer inside the playable corridor.
      {
        kind: 'ridged',
        amplitude: 1.5,
        wavelength: 62,
        stretch: 3.2,
        rotation: 0.2,
        warp: 14,
        octaves: 2,
        power: 1.6,
        // …and gone before the coarse far-field grid, which could not carry them without aliasing.
        mask: (x, z) => {
          const out = outsideBounds(x, z);
          return (0.5 + 0.5 * smoothstep(0, 30, out)) * (1 - smoothstep(30, 48, out));
        },
      },
      // Bigger dunes beyond the bounds.
      {
        kind: 'ridged',
        amplitude: 5.5,
        wavelength: 150,
        stretch: 2.5,
        rotation: 0.35,
        warp: 30,
        octaves: 1,
        power: 1.5,
        mask: (x, z) => smoothstep(20, 170, outsideBounds(x, z)),
      },
      // Rising broken ground north of the gate and on the far flanks.
      { kind: 'ridged', amplitude: 44, wavelength: 220, warp: 40, octaves: 3, gain: 0.5, power: 1.4, mask: brokenGround },
    ],
    features: [
      // The dune ridge. Travelling west → east, + (left) is the northern lee side.
      { type: 'ridge', points: RIDGE_POINTS, height: 7.4, widthLeft: 23, widthRight: 31, variation: 0.16, variationPhase: 0.8, taper: 70 },
      // First strike, the skid, a secondary pit where the engine tore off.
      { type: 'crater', x: TRENCH_FROM[0] + 0.8, z: TRENCH_FROM[1] + 3, radius: 4, depth: 0.55, rim: 0.35 },
      { type: 'trench', from: TRENCH_FROM, to: TRENCH_TO, width: 6.5, depthStart: 0.25, depthEnd: 1.0, berm: 0.45 },
      { type: 'crater', x: ENGINE.x, z: ENGINE.z, radius: 3.2, depth: 0.5, rim: 0.3 },
      // The wreck beds level; sand is bulldozed up along its far flank.
      { type: 'flatten', x: WRECK.x, z: WRECK.z, radius: 6, falloff: 5, strength: 0.8 },
      { type: 'raise', x: WRECK.x - 0.5, z: WRECK.z - 3.8, radius: 2.5, falloff: 4.5, amount: 0.55 },
      // Small scours and drifts under the solitary things.
      { type: 'raise', x: MARK.x, z: MARK.z, radius: 1.5, falloff: 5, amount: -0.45 },
      { type: 'raise', x: THORN.x, z: THORN.z, radius: 1.2, falloff: 5, amount: 0.45 },
      { type: 'raise', x: WING.x + 1.5, z: WING.z - 2, radius: 2, falloff: 6, amount: 0.4 },
      // The Listening Stones: a level floor sunk into a shallow bowl, with faint concentric ripples
      // in the sand — the ground itself has been combed by the ring.
      { type: 'flatten', x: RING.x, z: RING.z, radius: 16, falloff: 18, strength: 0.92 },
      { type: 'raise', x: RING.x, z: RING.z, radius: 13, falloff: 19, amount: -1.7 },
      {
        type: 'custom',
        apply: (x, z, h) => {
          const r = Math.hypot(x - RING.x, z - RING.z);
          // Only outside the ring: the floor inside carries the conduit slabs and must stay level.
          if (r > 31 || r < 12.5) return h;
          return h + 0.11 * Math.cos((r * TAU) / 8) * falloff(r, 22, 31) * smoothstep(12.5, 16, r);
        },
      },
      // The Wind Gate stands on a slight rise.
      { type: 'flatten', x: GATE.x, z: GATE.z, radius: 9, falloff: 12, strength: 0.9 },
      { type: 'raise', x: GATE.x, z: GATE.z, radius: 6, falloff: 22, amount: 1.4 },
    ],
    paint,
    surface,
    facetJitter: 0.012,
    facetSoftness: 0.82,
  });
}

// ----------------------------------------------------------------- scatter

const ROCK_PALETTE: RockPalette = { base: C.rock, dark: C.rockDark, band: C.rust, dust: C.sand };

const ROCK_VARIANTS: RockOptions[] = [
  { seed: SEED + 101, kind: 'boulder', radius: 1, height: 0.95, palette: ROCK_PALETTE, bandStrength: 0.25 },
  { seed: SEED + 102, kind: 'boulder', radius: 1.1, height: 0.7, palette: ROCK_PALETTE, bandStrength: 0 },
  { seed: SEED + 103, kind: 'slab', radius: 1.2, height: 0.45, palette: ROCK_PALETTE, bandStrength: 0.2 },
  { seed: SEED + 104, kind: 'spire', radius: 0.55, height: 2.6, lean: 0.27, leanHeading: 0.9, palette: ROCK_PALETTE, bandStrength: 0.55 },
  { seed: SEED + 105, kind: 'shard', radius: 0.5, height: 1.6, lean: 0.3, leanHeading: 2.4, palette: ROCK_PALETTE, bandStrength: 0.4 },
];
const BOULDER_A = 0;
const BOULDER_B = 1;
const SLAB = 2;
const SPIRE = 3;
const SHARD = 4;

const ROCKS: RockPlacement[] = [
  // Company for the lonely rock.
  { variant: BOULDER_B, x: -4.3, z: -29.1, scale: 0.36, yaw: 1.1 },
  { variant: SLAB, x: -7.7, z: -31.5, scale: 0.5, yaw: 0.4 },
  // The leaning pillars: an off-route landmark east of the wreck.
  { variant: SPIRE, x: 58, z: -22, scale: 2.6, yaw: 0.2 },
  { variant: SPIRE, x: 61.6, z: -25.2, scale: 1.9, yaw: 2.3, pitch: 0.06 },
  { variant: SPIRE, x: 55.4, z: -26.6, scale: 1.25, yaw: 4.1 },
  { variant: SHARD, x: 63.2, z: -20.1, scale: 1.2, yaw: 1.4 },
  { variant: BOULDER_A, x: 56.8, z: -18.4, scale: 0.8, yaw: 3.0 },
  // Beside the buried mark stone.
  { variant: SLAB, x: -58.6, z: -82.6, scale: 1.1, yaw: 2.0 },
  { variant: SHARD, x: -52.1, z: -83.5, scale: 0.9, yaw: 5.2 },
  // At the foot of the thorn tree.
  { variant: BOULDER_A, x: -12.3, z: -101.7, scale: 0.5, yaw: 0.7 },
  // Outcrops breaking the ridge crest, well clear of the crossing.
  { variant: SPIRE, x: -62, z: -146.5, scale: 1.6, yaw: 1.0 },
  { variant: BOULDER_A, x: -58.4, z: -145.2, scale: 1.3, yaw: 2.2 },
  { variant: BOULDER_A, x: 78, z: -146.2, scale: 1.6, yaw: 4.0 },
  { variant: BOULDER_B, x: 81.2, z: -143.6, scale: 1.0, yaw: 0.3 },
  // Fallen markers around the bowl.
  { variant: SLAB, x: 28, z: -183, scale: 1.3, yaw: 0.9 },
  { variant: BOULDER_A, x: -30, z: -215, scale: 1.2, yaw: 3.3 },
  { variant: SHARD, x: 25, z: -223, scale: 1.4, yaw: 0.2 },
  // Broken ground around the gate (its own fallen blocks lie within ~14 m; these stay outside that).
  { variant: BOULDER_A, x: -43, z: -235, scale: 2.2, yaw: 1.9 },
  { variant: BOULDER_B, x: 3, z: -258, scale: 1.8, yaw: 0.5 },
  { variant: SPIRE, x: -41, z: -257, scale: 2.0, yaw: 3.6 },
  { variant: SLAB, x: 4, z: -235, scale: 1.5, yaw: 2.7 },
  // One stone behind the spawn, so the south is not a void.
  { variant: BOULDER_A, x: -26, z: 37, scale: 1.1, yaw: 5.0 },
  // Beyond the bounds: larger, lonelier.
  { variant: SPIRE, x: -142, z: -42, scale: 4.2, yaw: 0.6 },
  { variant: BOULDER_A, x: 136, z: -96, scale: 4.0, yaw: 2.1 },
  { variant: SPIRE, x: -130, z: -178, scale: 5.0, yaw: 3.9 },
  { variant: BOULDER_B, x: 131, z: -207, scale: 5.0, yaw: 1.2 },
  { variant: BOULDER_A, x: 142, z: 22, scale: 3.5, yaw: 4.4 },
  { variant: SLAB, x: -136, z: 46, scale: 4.0, yaw: 0.1 },
  { variant: SPIRE, x: 62, z: -291, scale: 6.0, yaw: 2.9 },
  { variant: BOULDER_A, x: -80, z: -289, scale: 6.0, yaw: 5.6 },
  { variant: BOULDER_B, x: 4, z: 96, scale: 3.0, yaw: 1.7 },
];

/** Far silhouettes. Everything of note stands north, flanking the pass beyond the gate. */
const FORMATIONS: FormationOptions[] = [
  // Leaning pillars north-east of the gate.
  { seed: 1, x: 40, z: -300, radius: 6.5, height: 34, tiers: 3, sides: 6, lean: 0.2, leanHeading: 4.2, step: 0.08 },
  { seed: 2, x: 52, z: -313, radius: 5, height: 24, tiers: 2, sides: 6, lean: 0.27, leanHeading: 4.0, step: 0.06 },
  { seed: 3, x: 31, z: -318, radius: 4, height: 16, tiers: 2, sides: 5, lean: 0.14, leanHeading: 4.6, step: 0.06 },
  // The walls of the pass.
  { seed: 4, x: -112, z: -312, radius: 27, height: 38, tiers: 3, elongation: 1.3, yaw: 0.5 },
  { seed: 5, x: -10, z: -372, radius: 31, height: 46, tiers: 4, elongation: 1.6, yaw: 2.0 },
  { seed: 6, x: -150, z: -385, radius: 34, height: 58, tiers: 4, elongation: 1.4, yaw: 0.9 },
  { seed: 7, x: -45, z: -470, radius: 42, height: 66, tiers: 5, elongation: 1.5, yaw: 2.2 },
  { seed: 8, x: -200, z: -470, radius: 46, height: 74, tiers: 5, elongation: 1.3, yaw: 0.4 },
  { seed: 9, x: 75, z: -405, radius: 34, height: 50, tiers: 4, elongation: 1.8, yaw: 1.2 },
  { seed: 10, x: 150, z: -338, radius: 24, height: 30, tiers: 3, elongation: 1.5, yaw: 2.6 },
  // East, west and south horizons: low, long, far apart.
  { seed: 11, x: 232, z: -120, radius: 30, height: 26, tiers: 3, elongation: 1.9, yaw: 1.5 },
  { seed: 12, x: -244, z: -62, radius: 34, height: 30, tiers: 3, elongation: 1.6, yaw: 1.8 },
  { seed: 13, x: -214, z: -252, radius: 26, height: 36, tiers: 3 },
  { seed: 14, x: 214, z: -262, radius: 9, height: 38, tiers: 3, sides: 6, lean: 0.16, leanHeading: 5.0, step: 0.07 },
  { seed: 15, x: 252, z: 58, radius: 28, height: 22, tiers: 2, elongation: 2.0, yaw: 0.7 },
  { seed: 16, x: -192, z: 152, radius: 30, height: 20, tiers: 2, elongation: 1.7, yaw: 2.4 },
  { seed: 17, x: 118, z: 214, radius: 36, height: 24, tiers: 3, elongation: 1.6, yaw: 0.2 },
  { seed: 18, x: -42, z: 252, radius: 30, height: 18, tiers: 2, elongation: 2.1, yaw: 1.4 },
];

const VEGETATION: VegetationCluster[] = [
  { kind: 'mushroom', x: -6.9, z: -28.3, count: 7, radius: 1.3 },
  { kind: 'mushroom', x: 11.6, z: -60.4, count: 6, radius: 1.5 },
  { kind: 'mushroom', x: -13.1, z: -98.9, count: 8, radius: 1.6 },
  { kind: 'mushroom', x: -54.2, z: -79.0, count: 9, radius: 1.5, scale: 1.2 },
  { kind: 'mushroom', x: 59.4, z: -23.6, count: 9, radius: 2.2, scale: 1.3 },
  { kind: 'mushroom', x: -60.2, z: -144.6, count: 5, radius: 1.4 },
  { kind: 'mushroom', x: 9.5, z: -186.5, count: 6, radius: 1.6 },
  { kind: 'mushroom', x: -13, z: -210, count: 5, radius: 1.4 },
  { kind: 'tuft', x: -18, z: -52, count: 4, radius: 2.5 },
  { kind: 'tuft', x: -3.4, z: -33.2, count: 3, radius: 1.2 },
  { kind: 'tuft', x: 16, z: -84, count: 5, radius: 3 },
  { kind: 'tuft', x: -40, z: -70, count: 3, radius: 2.4 },
  { kind: 'tuft', x: -9.4, z: -97.2, count: 3, radius: 1.5 },
  { kind: 'tuft', x: -22, z: -118, count: 5, radius: 3 },
  { kind: 'tuft', x: 10, z: -126, count: 4, radius: 2.6 },
  { kind: 'tuft', x: 48, z: -30, count: 4, radius: 2.5 },
  { kind: 'tuft', x: 30, z: -170, count: 4, radius: 2.5 },
  { kind: 'tuft', x: -25, z: -232, count: 4, radius: 2.5 },
];

/** Where pebbles gather (centre x, z, radius, count). */
const PEBBLES: ReadonlyArray<readonly [number, number, number, number]> = [
  [REST_ROCK.x, REST_ROCK.z, 3.2, 12],
  [WRECK.x - 2, WRECK.z - 9, 6, 16],
  [WING.x, WING.z, 5, 10],
  [THORN.x, THORN.z, 3.5, 10],
  [MARK.x, MARK.z, 3.5, 9],
  [59, -23, 7, 16],
  [-60, -146, 5, 10],
  [79.5, -145, 5, 10],
  [27, -184, 4, 8],
  [-22, -246, 16, 22],
];

// ------------------------------------------------------------------ chapter

export const createCrashSite: ChapterFactory = (ctx: GameContext): ChapterInstance => {
  const group = new THREE.Group();
  group.name = 'chapter:crash-site';
  const disposables: Disposable[] = [];
  const colliderIds: string[] = [];
  const animated: Prop[] = [];
  const rng = createRng(SEED + 7);

  const addColliders = (colliders: Collider[]): void => {
    for (const collider of colliders) {
      ctx.collision.add(collider);
      colliderIds.push(collider.id);
    }
  };

  // ---------------------------------------------------------------- ground
  const terrain = buildTerrain();
  group.add(terrain.group);
  disposables.push(terrain);
  const groundAt = (x: number, z: number, lift = 0): THREE.Vector3 => new THREE.Vector3(x, terrain.heightAt(x, z) + lift, z);

  /** Places a hero prop, adds it to the scene, registers its colliders, tracks it for update/dispose. */
  const place = <T extends Prop>(
    prop: T,
    id: string,
    x: number,
    z: number,
    rotation = 0,
    options: { footprint?: number; yOffset?: number; collide?: boolean } = {},
  ): PlacedProp<T> => {
    const placed = placeProp(prop, terrain, { id: `ch1:${id}`, x, z, rotation, footprint: options.footprint, yOffset: options.yOffset });
    group.add(prop.object);
    if (options.collide !== false) addColliders(placed.colliders);
    if (prop.update) animated.push(prop);
    disposables.push(prop);
    return placed;
  };

  /** Nudges a point out of anything solid (used for things whose exact spot depends on a prop's shape). */
  const freeSpot = (x: number, z: number, radius: number): { x: number; z: number } => {
    const p = new THREE.Vector3(x, 0, z);
    ctx.collision.resolve(p, radius);
    return { x: p.x, z: p.z };
  };

  // ----------------------------------------------------- the wreck cluster
  const wreck = place(createWreck(SEED + 1), 'wreck', WRECK.x, WRECK.z, WRECK_YAW, { footprint: 5 });
  const mast = place(createAntennaMast(SEED + 2), 'mast', MAST.x, MAST.z, 0.7);
  place(createEngineBell(SEED + 3), 'engine', ENGINE.x, ENGINE.z, 2.1, { yOffset: -0.15 });

  const recorderSpot = freeSpot(RECORDER.x, RECORDER.z, 0.7);
  const recorder = place(createFlightRecorder(SEED + 4), 'recorder', recorderSpot.x, recorderSpot.z, 0.9);

  const crateSpot = freeSpot(-7.6, 6.4, 0.9);
  place(createSupplyCrate(SEED + 5), 'crate', crateSpot.x, crateSpot.z, 0.55);

  // The rest of the drogue chute, still knotted to a stanchion between the hull and the mast —
  // the cloth's origin. (The wreck prop itself carries the one instrument light still blinking.)
  const sparSpot = freeSpot(MAST.x - 2.1, MAST.z + 0.5, 0.5);
  const spar = place(createTetherSpar(SEED + 8), 'spar', sparSpot.x, sparSpot.z, 2.6);
  const fabric = createTornFabric(ctx.wind.uniforms, SEED + 9);
  fabric.mesh.position.copy(spar.anchor('tie'));
  group.add(fabric.mesh);
  disposables.push(fabric);

  // The spawn sits in the lee of the hull; make sure it is on open sand whatever the hull's exact shape.
  const spawnSpot = freeSpot(SPAWN.x, SPAWN.z, 0.9);
  const spawnPosition = groundAt(spawnSpot.x, spawnSpot.z);

  // Crawl marks from the hatch to where the explorer collapsed.
  const hatch = wreck.anchor('hatch');
  const dragMaterial = createFacetedMaterial({ roughness: 1 });
  dragMaterial.polygonOffset = true;
  dragMaterial.polygonOffsetFactor = -2;
  dragMaterial.polygonOffsetUnits = -2;
  const dragTone = new THREE.Color(C.sandShadow).lerp(new THREE.Color(C.scorch), 0.38);
  const dragGeometry = createGroundRibbon(
    [
      [hatch.x, hatch.z],
      [(hatch.x + spawnSpot.x) * 0.5 + 0.5, (hatch.z + spawnSpot.z) * 0.5 - 0.4],
      [spawnSpot.x + 0.25, spawnSpot.z - 0.2],
    ],
    terrain,
    {
      width: (t) => 0.55 - 0.2 * t + 0.08 * Math.sin(t * 19),
      color: (t, out) => out.copy(dragTone).multiplyScalar(1 + 0.06 * Math.sin(t * 31)),
      step: 0.35,
      lift: 0.035,
    },
  );
  const dragMarks = new THREE.Mesh(dragGeometry, dragMaterial);
  dragMarks.name = 'drag-marks';
  dragMarks.receiveShadow = true;
  group.add(dragMarks);
  disposables.push({ dispose: () => (dragGeometry.dispose(), dragMaterial.dispose()) });

  // Debris: thick along the skid and around the hull, a few pieces flung ahead, then nothing.
  const debrisGeometries = createDebrisGeometries(SEED + 10);
  const hullMaterial = createHullMaterial();
  const debris: ScatterInstance[] = [];
  const addDebris = (x: number, z: number, scale: number): void => {
    if (ctx.collision.blocked(x, z, 0.3)) return;
    debris.push({
      variant: Math.floor(rng() * debrisGeometries.length),
      x,
      y: terrain.heightAt(x, z) - 0.04 * scale,
      z,
      yaw: rng() * TAU,
      pitch: randRange(rng, -0.35, 0.35),
      roll: randRange(rng, -0.35, 0.35),
      scale,
    });
  };
  for (let i = 0; i < 22; i++) {
    // Thrown out to both lips of the trench.
    const t = Math.pow(rng(), 0.8);
    const side = (rng() < 0.5 ? -1 : 1) * randRange(rng, 2.6, 7.5);
    addDebris(
      TRENCH_FROM[0] + (TRENCH_TO[0] - TRENCH_FROM[0]) * t + side,
      TRENCH_FROM[1] + (TRENCH_TO[1] - TRENCH_FROM[1]) * t + randRange(rng, -1.5, 1.5),
      randRange(rng, 0.6, 1.25),
    );
  }
  for (let i = 0; i < 14; i++) {
    const angle = rng() * TAU;
    const reach = randRange(rng, 6.5, 14);
    addDebris(WRECK.x + Math.cos(angle) * reach, WRECK.z + Math.sin(angle) * reach, randRange(rng, 0.6, 1.3));
  }
  for (let i = 0; i < 6; i++) addDebris(randRange(rng, -7, 9), randRange(rng, -24, -13), randRange(rng, 0.5, 1.0));
  for (let i = 0; i < 4; i++) addDebris(ENGINE.x + randRange(rng, -4, 4), ENGINE.z + randRange(rng, -4, 4), randRange(rng, 0.7, 1.2));
  for (let i = 0; i < 5; i++) addDebris(WING.x + randRange(rng, -6, 6), WING.z + randRange(rng, -5, 5), randRange(rng, 0.6, 1.1));
  const debrisScatter = new InstancedScatter(debrisGeometries, hullMaterial, debris, { name: 'debris' });
  group.add(debrisScatter.group);
  disposables.push(debrisScatter, {
    dispose: () => {
      for (const geometry of debrisGeometries) geometry.dispose();
      hullMaterial.dispose();
    },
  });

  // ------------------------------------------------- the lonely things
  const restRock = place(
    createRockProp({ seed: SEED + 20, kind: 'boulder', radius: 1.15, height: 1.2, palette: ROCK_PALETTE, bandStrength: 0.35 }),
    'rest-rock',
    REST_ROCK.x,
    REST_ROCK.z,
    0.6,
  );
  // Span across the view, torn root (the perch) high on screen-right.
  const wing = place(createWingFragment(SEED + 21), 'wing', WING.x, WING.z, 0.7);
  const markStone = place(createMarkStone(SEED + 22), 'mark', MARK.x, MARK.z, 0.5, { yOffset: -0.1 });
  // Yawed so the hooked snag branch reaches toward the camera side (+X/+Z).
  const thornTree = place(
    createThornTree(SEED + 23, { bark: C.rockDark, barkDark: C.scorch, bone: C.sandShadow, thorn: C.rust }),
    'thorn',
    THORN.x,
    THORN.z,
    -1.3,
  );

  // A single small sentinel on the crest: the first ancient thing the explorer sees, and a reason to climb.
  const sentinel = place(createStandingStone({ seed: SEED + 24, height: 4.2, lean: 0.12, hook: true }), 'sentinel', -9.5, -146.2, 2.2);

  // ----------------------------------------------- the earned spectacle
  const ring = place(createListeningStones(SEED + 30), 'ring', RING.x, RING.z, 0, { footprint: 11 });
  // The gate's approach face is its local +Z: turn that toward the ring, so the passage leads on north.
  const gate = place(createWindGate(SEED + 31), 'gate', GATE.x, GATE.z, GATE_HEADING - Math.PI, { footprint: 6 });

  // Buried pylons along the causeway from the ring to the gate; they rise when the stones wake.
  interface Pylon {
    placed: PlacedProp<PylonProp>;
    rise: number;
    solid: boolean;
    chimed: boolean;
  }
  const pylons: Pylon[] = [];
  const PYLON_COUNT = 6;
  for (let i = 0; i < PYLON_COUNT; i++) {
    const along = 15.5 + i * ((RING_TO_GATE - 11 - 15.5) / (PYLON_COUNT - 1));
    const lateral = (i % 2 === 0 ? 1 : -1) * 1.7;
    const x = RING.x + GATE_DIR.x * along + GATE_DIR.z * lateral;
    const z = RING.z + GATE_DIR.z * along - GATE_DIR.x * lateral;
    const placed = place(createPylon(SEED + 40 + i), `pylon${i}`, x, z, GATE_HEADING + i * 0.4, { collide: false });
    placed.prop.setRise(0);
    placed.prop.setGlow(0);
    pylons.push({ placed, rise: 0, solid: false, chimed: false });
  }

  // ------------------------------------------------ rocks, far silhouettes
  const rocks = new RockField(ROCK_VARIANTS, ROCKS, terrain, 'ch1:rock');
  group.add(rocks.group);
  addColliders(rocks.colliders);
  disposables.push(rocks);

  const formations = new Formations(FORMATIONS, terrain, { ...ROCK_PALETTE, dust: C.sandShadow });
  group.add(formations.mesh);
  disposables.push(formations);

  const pebbleGeometries = createPebbleGeometries(SEED + 50, { ...ROCK_PALETTE, band: C.rock });
  const pebbleMaterial = createFacetedMaterial();
  const pebbles: ScatterInstance[] = [];
  for (const [cx, cz, radius, count] of PEBBLES) {
    for (let i = 0; i < count; i++) {
      const angle = rng() * TAU;
      const reach = Math.pow(rng(), 0.6) * radius;
      const x = cx + Math.cos(angle) * reach;
      const z = cz + Math.sin(angle) * reach;
      const scale = randRange(rng, 0.5, 2.3);
      pebbles.push({
        variant: Math.floor(rng() * pebbleGeometries.length),
        x,
        y: terrain.heightAt(x, z) - 0.01,
        z,
        yaw: rng() * TAU,
        pitch: randRange(rng, -0.3, 0.3),
        scale,
      });
    }
  }
  const pebbleScatter = new InstancedScatter(pebbleGeometries, pebbleMaterial, pebbles, { name: 'pebbles', castShadow: false });
  group.add(pebbleScatter.group);
  disposables.push(pebbleScatter, {
    dispose: () => {
      for (const geometry of pebbleGeometries) geometry.dispose();
      pebbleMaterial.dispose();
    },
  });

  const vegetation = new Vegetation({
    seed: SEED + 60,
    clusters: VEGETATION,
    terrain,
    windUniforms: ctx.wind.uniforms,
    density: QUALITY[ctx.settings.quality].vegetation,
    colors: {
      cap: C.rockDark,
      capDark: C.scorch,
      stalk: C.sandShadow,
      blade: C.plant,
      bladeDark: C.rockDark,
      bladeTip: C.sand,
    },
  });
  group.add(vegetation.group);
  disposables.push(vegetation);

  // -------------------------------------------------------- cloth route
  const crestPosition = groundAt(CREST.x, CREST.z, 1.7);
  const heartPosition = ring.anchor('heart');
  const gateCentre = gate.anchor('centre');
  const gateThreshold = gate.anchor('threshold');

  const route: ClothRoute = {
    beats: [
      { id: 'snag-mast', kind: 'caught', position: mast.anchor('tip'), releaseRadius: 5, hold: 2, requiresFlag: 'awake' },
      {
        id: 'first-rest',
        kind: 'rest',
        travel: 'drift',
        position: restRock.anchor('top').add(new THREE.Vector3(0, 0.1, 0)),
        releaseRadius: 5,
        hold: 2,
      },
      {
        id: 'debris-wait',
        kind: 'wait',
        travel: 'lead',
        position: wing.anchor('perch').add(new THREE.Vector3(0, 0.15, 0)),
        releaseRadius: 7,
      },
      { id: 'thorn-snag', kind: 'caught', travel: 'lead', position: thornTree.anchor('snag'), releaseRadius: 5, hold: 2.5 },
      { id: 'ridge-crest', kind: 'wait', travel: 'rush', position: crestPosition, releaseRadius: 9 },
      {
        id: 'stones-circle',
        kind: 'circle',
        travel: 'lead',
        position: ring.anchor('above'),
        circleRadius: 5,
        requiresFlag: 'stones-awake',
      },
      { id: 'gate-reveal', kind: 'reveal', travel: 'lead', position: gateCentre.clone(), releaseRadius: 10 },
    ],
  };

  // ------------------------------------------------- zones, wind, camera
  const zones: TriggerZone[] = [
    { id: 'ridge-crest', center: groundAt(CREST.x, CREST.z), radius: 14 },
    { id: 'stones-approach', center: groundAt(RING.x, RING.z), radius: 30 },
    { id: 'wind-gate', center: gateThreshold.clone(), radius: 9 },
  ];

  const windZones: WindZone[] = [
    // Dead air in the lee of the hull, where the explorer wakes.
    { id: 'ch1-hull-lee', kind: 'calm', center: spawnPosition.clone(), radius: 6, strength: 0.65 },
    // The ring turns the air over the heart stone.
    { id: 'ch1-ring-vortex', kind: 'vortex', center: ring.anchor('above'), radius: 15, strength: 0.35 },
    // The gate gathers the wind and throws it through the gap.
    { id: 'ch1-gate-funnel', kind: 'funnel', center: gateCentre.clone(), radius: 17, strength: 0.8, direction: GATE_HEADING },
  ];

  const cameraInterests: CameraInterest[] = [
    {
      id: 'listening-stones',
      position: groundAt(RING.x, RING.z, 4.5),
      radius: 36,
      weight: 0.55,
      framing: { distance: 44, pitch: THREE.MathUtils.degToRad(29) },
    },
    {
      id: 'wind-gate',
      position: gateCentre.clone().add(new THREE.Vector3(0, 8, 0)),
      radius: 30,
      weight: 0.6,
      framing: { distance: 64, pitch: THREE.MathUtils.degToRad(17), fov: 34 },
    },
  ];

  // ---------------------------------------------------------- interact
  const heartStone: Interactable = {
    id: 'heart-stone',
    position: heartPosition.clone(),
    radius: 3.4,
    enabled: true,
    once: true,
    setHighlight: (amount) => ring.prop.setHeartHighlight(amount),
    onInteract: () => undefined, // the story beat below does the work
  };
  const recorderInteract: Interactable = {
    id: 'flight-recorder',
    position: recorder.anchor('light'),
    radius: 2.4,
    enabled: true,
    once: true,
    setHighlight: (amount) => recorder.prop.setHighlight(amount),
    onInteract: () => undefined,
  };
  const markInteract: Interactable = {
    id: 'mark-stone',
    position: markStone.anchor('glyph'),
    radius: 2.4,
    enabled: true,
    once: true,
    setHighlight: (amount) => markStone.prop.setHighlight(amount),
    onInteract: () => undefined,
  };

  // ------------------------------------------------------- live state
  const state = {
    /** The wake sequence was started (by the beat this session, or by a restore). */
    wakeStarted: false,
    /** Seconds since the wake began; drives the pylons. */
    wakeClock: 0,
    pylonsDone: false,
    recorderFound: false,
    markFound: false,
  };
  const PYLON_DELAY = 2.4;
  const PYLON_STAGGER = 0.6;
  const PYLON_RISE_TIME = 2.6;

  const beginWake = (): void => {
    if (state.wakeStarted) return;
    state.wakeStarted = true;
    state.wakeClock = 0;
    ring.prop.wake();
  };

  /** Save restore: land directly in the woken state. */
  const restoreWoken = (): void => {
    state.wakeStarted = true;
    state.wakeClock = PYLON_DELAY + PYLON_STAGGER * PYLON_COUNT + PYLON_RISE_TIME + 1;
    ring.prop.setAwake();
    for (const pylon of pylons) pylon.chimed = true;
    // Harmless if the story manager has already re-applied them.
    ctx.wind.setProfile(WIND_WOKEN, 0.5);
    ctx.atmosphere.adjust(ATMOSPHERE_WOKEN, 0.5);
  };

  // ------------------------------------------------------------- story
  const ridgeShotTarget = new THREE.Vector3(
    RING.x + GATE_DIR.x * 14,
    terrain.heightAt(RING.x, RING.z) + 7,
    RING.z + GATE_DIR.z * 14,
  );
  const gateShotTarget = gateCentre.clone().add(new THREE.Vector3(0, 6, 0));

  const storyBeats: StoryBeat[] = [
    {
      id: 'ch1-start',
      when: { type: 'start' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'call', fn: (c) => c.player.setLying() },
        { type: 'music', intensity: 0, blend: 0.5 },
        { type: 'wait', seconds: 2.5 },
        { type: 'player-action', action: 'wake', wait: true },
        { type: 'flag', flag: 'awake' },
        { type: 'milestone', id: 'ch1-awake' },
        { type: 'player-control', enabled: true },
        { type: 'wait', seconds: 2 },
        // The first breath of wind.
        { type: 'wind-profile', profile: WIND_BREEZE, blend: 8 },
        { type: 'gust', power: 0.25, duration: 3, heading: NORTH },
        chapterCard('crash-site'),
      ],
    },
    {
      id: 'ch1-first-follow',
      when: { type: 'cloth-beat', beatId: 'first-rest', phase: 'released' },
      do: [
        { type: 'milestone', id: 'ch1-first-follow' },
        { type: 'player-confidence', value: 0.15 },
        { type: 'music', intensity: 0.2, blend: 6 },
      ],
    },
    {
      id: 'ch1-ridge',
      when: { type: 'zone', id: 'ridge-crest' },
      do: [
        { type: 'milestone', id: 'ch1-ridge' },
        { type: 'gust', power: 0.6, duration: 3.5, heading: NORTH },
        { type: 'music', intensity: 0.45, blend: 4 },
        {
          // Rise over the crest and hold on the ring, the gate a pale giant beyond it.
          type: 'shot',
          wait: true,
          shot: {
            target: ridgeShotTarget,
            framing: { distance: 108, pitch: THREE.MathUtils.degToRad(11), yaw: THREE.MathUtils.degToRad(9), fov: 30 },
            blendIn: 3,
            hold: 4,
            blendOut: 2.5,
            keepPlayer: 0.3,
          },
        },
      ],
    },
    {
      id: 'ch1-stones-approach',
      when: { type: 'zone', id: 'stones-approach' },
      do: [
        { type: 'cloth-react', kind: 'attend' },
        { type: 'music', intensity: 0.55, blend: 5 },
      ],
    },
    {
      id: 'ch1-heart-stone',
      when: { type: 'interact', id: 'heart-stone' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'sound', id: 'resonate' },
        { type: 'call', fn: () => beginWake() },
        { type: 'cloth-react', kind: 'still' },
        { type: 'flag', flag: 'stones-awake' },
        { type: 'milestone', id: 'ch1-stones-awake' },
        { type: 'wait', seconds: 2.2 },
        { type: 'atmosphere', partial: ATMOSPHERE_WOKEN, blend: 7 },
        { type: 'wind-profile', profile: WIND_WOKEN, blend: 6 },
        { type: 'gust', power: 0.55, duration: 4, heading: GATE_HEADING },
        {
          // Look past the lit stones, down the rising pylons, to the gate.
          type: 'shot',
          wait: true,
          shot: {
            target: gateShotTarget,
            framing: { distance: 72, pitch: THREE.MathUtils.degToRad(9), yaw: GATE_HEADING - Math.PI, fov: 32 },
            blendIn: 2.5,
            hold: 3.5,
            blendOut: 2.5,
            keepPlayer: 0.35,
          },
        },
        { type: 'player-control', enabled: true },
        { type: 'player-confidence', value: 0.4 },
        { type: 'music', intensity: 0.7, blend: 4 },
      ],
    },
    {
      id: 'ch1-recorder',
      when: { type: 'interact', id: 'flight-recorder' },
      do: [
        { type: 'flag', flag: 'found-recorder' },
        { type: 'sound', id: 'chime' },
      ],
    },
    {
      id: 'ch1-mark',
      when: { type: 'interact', id: 'mark-stone' },
      do: [
        { type: 'flag', flag: 'found-mark' },
        { type: 'sound', id: 'chime' },
        { type: 'cloth-react', kind: 'attend' },
      ],
    },
    {
      // The gate only answers once the stones are awake; walking up to it early does nothing.
      id: 'ch1-gate-threshold',
      when: { type: 'zone', id: 'wind-gate' },
      once: false,
      do: [
        {
          type: 'call',
          fn: (c) => {
            if (c.story.getFlag('stones-awake') && !c.story.getFlag('ch1-gate-passed')) c.story.setFlag('ch1-gate-passed');
          },
        },
      ],
    },
    {
      id: 'ch1-complete',
      when: { type: 'flag', flag: 'ch1-gate-passed' },
      do: [
        { type: 'milestone', id: 'ch1-complete' },
        { type: 'gust', power: 0.8, duration: 4, heading: GATE_HEADING },
        { type: 'complete-chapter', next: 'red-canyons' },
      ],
    },
  ];

  // ------------------------------------------------------------ update
  const update = (dt: number, elapsed: number): void => {
    for (let i = 0; i < animated.length; i++) animated[i].update?.(dt, elapsed);

    // Visuals follow the story flags idempotently, so a restored save looks right.
    const story = ctx.story;
    const stonesAwake = story.getFlag('stones-awake');
    if (stonesAwake && !state.wakeStarted) restoreWoken();
    if (stonesAwake && heartStone.enabled) heartStone.enabled = false;
    if (!state.recorderFound && story.getFlag('found-recorder')) {
      state.recorderFound = true;
      recorder.prop.setFound();
      recorderInteract.enabled = false;
    }
    if (!state.markFound && story.getFlag('found-mark')) {
      state.markFound = true;
      markStone.prop.setFound();
      markInteract.enabled = false;
    }

    if (state.wakeStarted && !state.pylonsDone) {
      state.wakeClock += dt;
      const ringAwake = ring.prop.awake;
      let finished = true;
      for (let i = 0; i < pylons.length; i++) {
        const pylon = pylons[i];
        const t = clamp01((state.wakeClock - PYLON_DELAY - i * PYLON_STAGGER) / PYLON_RISE_TIME);
        if (t > 0 && !pylon.chimed) {
          pylon.chimed = true;
          ctx.audio.play('chime', { position: pylon.placed.prop.object.position, volume: 0.3 });
        }
        const rise = easeOutCubic(t);
        if (rise !== pylon.rise) {
          pylon.rise = rise;
          pylon.placed.prop.setRise(rise);
          pylon.placed.prop.setGlow(rise * (0.55 + 0.45 * ringAwake));
        }
        if (!pylon.solid && rise > 0.5) {
          pylon.solid = true;
          addColliders(pylon.placed.colliders);
        }
        if (t < 1) finished = false;
      }
      // The gate and the crest sentinel answer the ring.
      const answer = smoothstep(0.55, 1, ringAwake);
      gate.prop.setGlow(answer * 0.85);
      sentinel.prop.setGlow(answer * 0.6);
      if (finished && ringAwake >= 1) state.pylonsDone = true;
    }
  };

  const dispose = (): void => {
    for (const id of colliderIds) ctx.collision.remove(id);
    colliderIds.length = 0;
    for (const zone of windZones) ctx.wind.removeZone(zone.id);
    for (const item of disposables) item.dispose();
    disposables.length = 0;
    animated.length = 0;
    group.clear();
  };

  const chapter: ChapterInstance & { readonly stats: { terrainTriangles: number; terrainChunks: number } } = {
    id: 'crash-site',
    title: 'The Crash',
    group,
    terrain,
    spawn: { position: spawnPosition, heading: SPAWN.heading },
    route,
    windProfile: WIND_STILL,
    windZones,
    atmosphere: ATMOSPHERE,
    interactables: [heartStone, recorderInteract, markInteract],
    zones,
    storyBeats,
    cameraInterests,
    bounds: BOUNDS,
    update,
    dispose,
    stats: { terrainTriangles: terrain.triangleCount, terrainChunks: terrain.chunkCount },
  };
  return chapter;
};
