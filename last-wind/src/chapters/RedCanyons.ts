/**
 * CHAPTER 02 — THE RED CANYONS. OWNER: Chapter 2 builder (World & Level Design).
 *
 * Layout, cloth route, flags and milestones follow GAME_DESIGN_DOCUMENT.md §10.
 *
 * Composition (south → north, the journey runs toward −Z, the low sun stands WSW):
 *   the back of the Wind Gate on a pale plateau · the land falling away 14 m into
 *   red mesa country · the Sentinels and their long shadows · the bare Long Flat ·
 *   the slot canyon ("the Reed") · the Choke, dead air, the Vane · the carved
 *   Throat · then, earned, the Amphitheatre and the Organ Cliff.
 *
 * The dollhouse rule shapes every rock here: the camera sits to the +X/+Z of the
 * explorer, so cliffs are sheer where they face the camera (south and east
 * faces) and fall away in staircases where they would stand between the lens
 * and the path. The canyon's west wall is 32 m of sheer strata; its east flank
 * is a flight of stepped benches that never rises above the sight line.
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
  StoryAction,
  StoryBeat,
  SurfaceType,
  TriggerZone,
  WindProfile,
  WindZone,
} from '../core/types';
import { QUALITY } from '../core/defaults';
import { TAU, clamp, clamp01, createNoise2D, createRng, easeInOutCubic, fbm, lerp, randRange, smoothstep } from '../core/math';
import { PALETTE } from '../core/palette';
import { ATMOSPHERE_PRESETS } from '../effects/AtmospherePresets';
import { LightShaft } from '../effects/LightShaft';
import { CHAPTER_CARDS } from '../narrative/cards';
import {
  InstancedScatter,
  createFacetedMaterial,
  createPebbleGeometries,
  createRockProp,
  createThornTree,
  placeProp,
  type PlacedProp,
  type RockPalette,
  type ScatterInstance,
} from '../world/ProceduralAssets';
import { createStreakNoise, distToSegment, falloff, generateTerrain, type Terrain, type TerrainSample } from '../world/TerrainGenerator';
import { Vegetation, type VegetationCluster } from '../world/Vegetation';
import { createScrap } from '../world/CapeHistory';
import { applyModel } from '../world/ModelLibrary';
import { OrganPuzzle } from '../world/OrganPuzzle';
import { SandSlide, type Slope } from '../world/SandSlide';
import { WindCreatures } from '../world/WindCreatures';
import { WindJet } from '../world/WindJet';
import { tapered } from '../world/props/TempleProps';
import { createWindGate } from '../world/props/AncientStones';
import { createLightWall } from '../world/props/LightWall';
import {
  DustStreamers,
  PILLAR_PROFILES,
  RC,
  RockMass,
  createBalancedRock,
  createNicheMural,
  createOrganCliff,
  createRockHorn,
  createSandPlug,
  createThroatLiner,
  createVane,
  createVoice,
  polygonFootprint,
  strataColor,
  type BenchTable,
  type SolidInfo,
  type VoiceProp,
} from '../world/props/RedCanyonsProps';

const C = PALETTE.redCanyons;
const SEED = 0x2c4e;

// ------------------------------------------------------------------ layout

const BOUNDS = { minX: -130, maxX: 130, minZ: -470, maxZ: 50 };

/** The start stands this far above the desert floor (y ≈ 0). */
const PLATEAU = 20;
const GATE = { x: 0, z: 46 };
const SPAWN = { x: 0, z: 22, heading: Math.PI };
const OVERLOOK = { x: 0, z: -8 };
/** The pillar stands south-west of the beat: the cloth lies at its foot in view of the lens, in a strip of sun beside its shadow. */
const FIRST_SENTINEL = { x: 3, z: -33 };
const LEE = { x: 10, z: -40 };
const BALANCED = { x: -22, z: -84 };
const SINGING = { x: -70, z: -108 };
const TREE = { x: 14, z: -128 };
const NICHE = { x: 64, z: -152 };
const MOUTH = { x: -6, z: -205 };
const MOUTH_BOULDER = { x: -6, z: -204 };
const REED: ReadonlyArray<readonly [number, number]> = [
  [-6, -205],
  [-18, -236],
  [4, -264],
  [-10, -292],
  [-2, -316],
];
const BEND = { x: -18, z: -237 };
const HORN = { x: 5, z: -263 };
const CHOKE = { x: -2, z: -318, r: 9 };
const VANE = { x: -5, z: -315 };
const SLOT = { x: -2, z: -327 };
const THROAT_END = { x: 0, z: -354 };
const THROAT_EXIT = { x: 0, z: -358 };
const AMPHITHEATRE_ZONE = { x: 0, z: -362 };
const BOWL = { x: 0, z: -400, r: 46 };
const DOOR = { x: 0, z: -440 };
const DOOR_ZONE = { x: 0, z: -438 };
const SHADOW_BUTTE = { x: -104, z: -96 };
/** The great dune across the Long Flat: a slow climb, and then a long way down to the canyon. */
const DUNE = { foot: -133, crest: -153, bottom: -192, height: 11 };
/** The two slopes he goes down on his heels. */
const SLOPES: readonly Slope[] = [
  { minX: -11, maxX: 15, top: 8, bottom: -33 },
  { minX: -13, maxX: 38, top: -151, bottom: -194 },
];
/** Gaps in the canyon's west wall that blow: z along the canyon, and where in its breath each one starts. */
const JETS: readonly (readonly [z: number, phase: number])[] = [[-216, 0], [-249, 1.6], [-277, 0.6], [-287, 2.9], [-304, 1.4]];
/** The five stone pipes, in front of the door. */
const PIPES: readonly (readonly [number, number])[] = [[-10.5, -419.5], [-5.6, -422.6], [0, -423.8], [5.6, -422.6], [10.5, -419.5]];
/** Which of the cliff's 23 pipes answers each of them. */
const GREAT = [7, 9, 11, 13, 15] as const;

/** What he says here. */
const SAY = {
  gusts: 'It blows, and then it rests. I go when it rests.',
  creatures: 'So something does live here.',
  song: 'Four notes. Over and over. As if it is waiting for an answer.',
  open: 'It wanted to hear it back.',
} as const;
const line = (text: string, duration = 4.5): StoryAction => ({ type: 'card', subtitle: text, style: 'line', duration });

const NORTH = Math.PI;
const DESERT_WIND = THREE.MathUtils.degToRad(200);
const WIND_X = Math.sin(DESERT_WIND);
const WIND_Z = Math.cos(DESERT_WIND);
/** Unit vector from the explorer toward the default camera (orbit yaw 40°). */
const CAMERA_X = Math.sin(THREE.MathUtils.degToRad(40));
const CAMERA_Z = Math.cos(THREE.MathUtils.degToRad(40));

interface Sentinel {
  id: string;
  x: number;
  z: number;
  radius: number;
  height: number;
  profile: keyof typeof PILLAR_PROFILES;
  lean: readonly [number, number];
}

/** The nine free-standing pillars of the open desert. 4–7 stand in a line that points at the canyon mouth. */
const SENTINELS: Sentinel[] = [
  { id: 'first', x: FIRST_SENTINEL.x, z: FIRST_SENTINEL.z, radius: 4.4, height: 34, profile: 'column', lean: [0.02, -0.03] },
  { id: 'needle-a', x: 34, z: -112, radius: 3.5, height: 36, profile: 'needle', lean: [-0.03, 0.02] },
  { id: 'needle-b', x: 41, z: -121, radius: 3.0, height: 28, profile: 'needle', lean: [0.035, 0.01] },
  { id: 'singing', x: SINGING.x, z: SINGING.z, radius: 4.2, height: 26, profile: 'hoodoo', lean: [0.01, 0.01] },
  { id: 'answer-1', x: -58, z: -127, radius: 3.9, height: 30, profile: 'column', lean: [-0.02, -0.02] },
  { id: 'answer-2', x: -46, z: -145, radius: 4.3, height: 34, profile: 'stepped', lean: [0.015, -0.01] },
  { id: 'answer-3', x: -34, z: -163, radius: 3.6, height: 24, profile: 'hoodoo', lean: [0.02, 0.02] },
  { id: 'tall', x: -44, z: -52, radius: 5.0, height: 40, profile: 'stepped', lean: [-0.015, 0.02] },
  { id: 'lonely', x: 56, z: -66, radius: 4.0, height: 22, profile: 'hoodoo', lean: [0.03, -0.01] },
];
const SINGING_INDEX = 3;
const ANSWER_INDICES = [4, 5, 6];

/** Giants beyond the playable ground: [x, z, radius, height, sides, elongation, yaw]. */
const FAR_MESAS: ReadonlyArray<readonly [number, number, number, number, number, number, number]> = [
  [-204, -58, 46, 84, 9, 1.3, 0.4],
  [-222, -168, 54, 98, 10, 1.4, 1.2],
  [-176, 2, 30, 52, 8, 1.2, 2.2],
  [-196, -302, 50, 78, 9, 1.5, 0.2],
  [-132, -446, 42, 88, 9, 1.2, 1.0],
  [-178, -396, 36, 66, 8, 1.3, 2.6],
  [202, -92, 44, 72, 9, 1.4, 0.9],
  [204, -204, 50, 88, 10, 1.3, 2.0],
  [178, -20, 28, 48, 8, 1.2, 0.3],
  [128, -458, 40, 76, 9, 1.2, 1.7],
  [166, -392, 34, 60, 8, 1.3, 0.6],
  [198, -318, 45, 80, 9, 1.4, 2.4],
  [-64, -528, 50, 106, 10, 1.3, 0.5],
  [72, -536, 55, 98, 10, 1.2, 1.9],
  [0, -596, 70, 120, 11, 1.5, 0.1],
  [-262, -420, 60, 110, 10, 1.3, 1.4],
];

// ------------------------------------------------------- the canyon's plan

/** Centreline of the Reed as x(z): the GDD polyline with its corners eased. */
function reedRaw(z: number): number {
  if (z >= REED[0][1]) return REED[0][0];
  for (let i = 0; i < REED.length - 1; i++) {
    const a = REED[i];
    const b = REED[i + 1];
    if (z <= a[1] && z >= b[1]) return lerp(a[0], b[0], (a[1] - z) / (a[1] - b[1]));
  }
  return REED[REED.length - 1][0];
}
function reedX(z: number): number {
  return (reedRaw(z - 4) + reedRaw(z - 2) + reedRaw(z) + reedRaw(z + 2) + reedRaw(z + 4)) / 5;
}
function throatX(z: number): number {
  return lerp(SLOT.x, THROAT_END.x, clamp01((SLOT.z - z) / (SLOT.z - THROAT_END.z)));
}
const halfWest = (z: number): number => 3.6 + 0.6 * Math.sin(z * 0.13 + 1);
const halfEast = (z: number): number => 3.7 + 0.7 * Math.sin(z * 0.09 + 2.2);
function discHalf(z: number, centreZ: number, radius: number): number {
  const d = z - centreZ;
  return Math.abs(d) < radius ? Math.sqrt(radius * radius - d * d) : 0;
}
/** West edge of the walkable floor, from the canyon mouth to the foot of the Organ Cliff. */
function floorWest(z: number): number {
  if (z < THROAT_END.z) return -Math.max(2, discHalf(z, BOWL.z, BOWL.r));
  if (z < SLOT.z) return throatX(z) - 2;
  if (z < CHOKE.z) return CHOKE.x - Math.max(2, discHalf(z, CHOKE.z, CHOKE.r));
  const canyon = reedX(z) - halfWest(z);
  return z < CHOKE.z + CHOKE.r ? Math.min(canyon, CHOKE.x - discHalf(z, CHOKE.z, CHOKE.r)) : canyon;
}
/** East edge of the walkable floor. */
function floorEast(z: number): number {
  if (z < THROAT_END.z) return Math.max(2, discHalf(z, BOWL.z, BOWL.r));
  if (z < SLOT.z) return throatX(z) + 2;
  if (z < CHOKE.z) return CHOKE.x + Math.max(2, discHalf(z, CHOKE.z, CHOKE.r));
  const canyon = reedX(z) + halfEast(z);
  return z < CHOKE.z + CHOKE.r ? Math.max(canyon, CHOKE.x + discHalf(z, CHOKE.z, CHOKE.r)) : canyon;
}
/** Samples an edge function north from zFrom to zTo, refining where it swings sideways. */
function sampleEdge(edge: (z: number) => number, zFrom: number, zTo: number, step: number, tolerance: number): Array<[number, number]> {
  const out: Array<[number, number]> = [[edge(zFrom), zFrom]];
  const refine = (z0: number, z1: number, depth: number): void => {
    if (depth < 5 && Math.abs(edge(z1) - edge(z0)) > tolerance) {
      const mid = (z0 + z1) / 2;
      refine(z0, mid, depth + 1);
      refine(mid, z1, depth + 1);
    } else out.push([edge(z1), z1]);
  };
  for (let z = zFrom; z > zTo + 1e-6; z -= step) refine(z, Math.max(zTo, z - step), 0);
  return out;
}

/** Number of benches on the east flank: tall by the mouth, low where the reveal looks over them, lowest round the bowl. */
function shoulderLevels(z: number): number {
  if (z > -262) return 11.5;
  if (z > -290) return lerp(11.5, 7.5, (-262 - z) / 28);
  if (z > -352) return 7.5;
  if (z > -366) return lerp(7.5, 3.5, (-352 - z) / 14);
  return 3.5;
}
const shoulderTread = (z: number): number => lerp(4, 5.5, smoothstep(-350, -362, z));
const SHOULDER_FIRST = 1.1;
const SHOULDER_RISE = 2;
const SHOULDER_SOUTH = -201.5;

/**
 * The level field of the east benches: the distance from the walkable floor,
 * counted in treads. Benches are its contour lines, so whichever way the canyon
 * turns, the rock on the camera side climbs no faster than one riser per tread.
 */
function createShoulderLevel(): (x: number, z: number) => number {
  const edge = sampleEdge(floorEast, -196, -447, 0.75, 0.75);
  const noise = createNoise2D(SEED + 3);
  return (x: number, z: number): number => {
    let best = Infinity;
    for (let i = 0; i < edge.length; i++) {
      const dx = x - edge[i][0];
      const dz = z - edge[i][1];
      const d2 = dx * dx + dz * dz;
      if (d2 < best) best = d2;
    }
    const inside = z < -196 && z > -447 && x < floorEast(z);
    const distance = inside ? -Math.sqrt(best) : Math.sqrt(best);
    const wobble = 0.14 * noise(x * 0.07, z * 0.07) * smoothstep(1, 5, distance);
    const level = distance / shoulderTread(z) + wobble;
    // the flank ends in a steep stepped face above the Long Flat
    return Math.min(level, shoulderLevels(z), (SHOULDER_SOUTH - z) / 0.4);
  };
}

// ---------------------------------------------------------------- plateau

function lipZ(x: number): number {
  const ax = Math.abs(x);
  return 10 + 4 * Math.sin(x / 41 + 0.6) * smoothstep(18, 60, ax) + 2.2 * Math.sin(x / 17) * smoothstep(18, 40, ax);
}
/** Depth of the escarpment: a long sand ramp at the Gate, a steep scarp everywhere else. */
const scarpDepth = (x: number): number => lerp(40, 25, smoothstep(12, 34, Math.abs(x - 2)));
/** Metres of dune at a point; it fades out before the standing stones on either side. */
function duneHeight(x: number, z: number): number {
  if (z > DUNE.foot || z < DUNE.bottom) return 0;
  const along = z > DUNE.crest ? smoothstep(DUNE.foot, DUNE.crest, z) : smoothstep(DUNE.bottom, DUNE.crest, z);
  return DUNE.height * along * smoothstep(-27, -11, x) * (1 - smoothstep(37, 56, x));
}
/** 1 on the plateau, 0 on the desert floor. */
function plateauFactor(x: number, z: number): number {
  const t = (lipZ(x) - z) / scarpDepth(x);
  if (t <= 0) return 1;
  if (t >= 1) return 0;
  return 1 - t * t * (3 - 2 * t);
}

// ----------------------------------------------------------------- weather

const WIND_DESERT: WindProfile = { direction: DESERT_WIND, strength: 0.38, gustiness: 0.5, gustInterval: [7, 14], turbulence: 0.3 };
const WIND_REED: WindProfile = { direction: NORTH, strength: 0.55, gustiness: 0.7, gustInterval: [4, 9], turbulence: 0.2 };
const WIND_CHOKE: WindProfile = { direction: NORTH, strength: 0.05, gustiness: 0, gustInterval: [30, 40], turbulence: 0 };
const WIND_AMPHITHEATRE: WindProfile = { direction: NORTH, strength: 0.3, gustiness: 0.35, gustInterval: [6, 11], turbulence: 0.6 };

/**
 * Late afternoon in the mesas (ATMOSPHERE_PRESETS['red-canyons']): low amber sun from
 * the WSW, teal-green sky in the shadows. The haze is a touch thinner than the
 * reference so the giants across the desert still read from the Gate.
 */
const ATMOSPHERE: AtmosphereProfile = { ...ATMOSPHERE_PRESETS['red-canyons'], fogDensity: 0.0046 };
/**
 * In the slot: deeper haze, lifted exposure, heavier dust. No sun reaches the floor, so the fill turns warm —
 * light bounced down off the sunlit rims — and the shadows stay crimson instead of going green.
 */
const ATMOSPHERE_CANYON: Partial<AtmosphereProfile> = {
  fogDensity: 0.012,
  exposure: 1.12,
  vignette: 0.42,
  dustAmount: 0.7,
  hemiSky: C.sandstone,
  hemiIntensity: 1.3,
};
/** At the cliff: the air clears and the sun stands on the pipes. */
const ATMOSPHERE_REVEAL: Partial<AtmosphereProfile> = {
  fogDensity: 0.004,
  bloom: 0.45,
  sunDisc: 0.8,
  exposure: 1.0,
  vignette: 0.3,
  hemiSky: ATMOSPHERE_PRESETS['red-canyons'].hemiSky,
  hemiIntensity: ATMOSPHERE_PRESETS['red-canyons'].hemiIntensity,
};

// ----------------------------------------------------------------- terrain

const seg = { distance: 0, t: 0, side: 1 };

function outsideBounds(x: number, z: number): number {
  const dx = Math.max(BOUNDS.minX - x, 0, x - BOUNDS.maxX);
  const dz = Math.max(BOUNDS.minZ - z, 0, z - BOUNDS.maxZ);
  return Math.hypot(dx, dz);
}

/** 1 in the canyon country north of the Long Flat (where the ground is authored), 0 in the open desert. */
const canyonMask = (z: number): number => smoothstep(-196, -203, z);

/** Height of the authored floor: level in the canyon, a shallow bowl in the Amphitheatre, a low porch at the door. */
function floorHeight(x: number, z: number): number {
  let h = 0;
  const r = Math.hypot(x - BOWL.x, z - BOWL.z);
  if (r < BOWL.r) h = -3.2 * Math.pow(1 - (r / BOWL.r) * (r / BOWL.r), 1.3);
  const porch = Math.hypot(x - DOOR.x, z - (DOOR.z - 1.5));
  if (porch < 13) h = lerp(h, 0.55, falloff(porch, 4.5, 13));
  return h;
}

function buildTerrain(shoulder: BenchTable): Terrain {
  const fieldNoise = createNoise2D(SEED + 11);
  const streak = createStreakNoise(SEED + 37, DESERT_WIND, 420, 15);
  const streakBroad = createStreakNoise(SEED + 41, DESERT_WIND + 0.06, 640, 48);
  const reedStreak = createStreakNoise(SEED + 43, NORTH, 160, 2.4);

  const redDust = RC.dust.clone().lerp(RC.terracotta, 0.3);
  const sand = RC.sand.clone();
  const pale = RC.sandstone.clone().lerp(new THREE.Color(PALETTE.crashSite.sandLight), 0.25);
  const shade = RC.terracotta.clone().lerp(RC.crimson, 0.35);
  const plateauSand = new THREE.Color(PALETTE.crashSite.sand);
  const plateauLight = new THREE.Color(PALETTE.crashSite.sandLight);
  const tone = new THREE.Color();

  /** Ground under the east benches: just below the lowest bench within reach, so the mesh always covers it. */
  const shoulderGround = (x: number, z: number): number => {
    let lowest = Infinity;
    for (let dz = -2; dz <= 2; dz += 2) {
      for (let dx = -2; dx <= 2; dx += 2) lowest = Math.min(lowest, shoulder.heightAt(x + dx, z + dz));
    }
    return lowest - 0.3;
  };

  const paint = (s: TerrainSample, out: THREE.Color): void => {
    const { x, z } = s;
    const field = fbm(fieldNoise, x / 190, z / 190, 2);
    const streakFade = s.cell <= 4 ? 1 : s.cell <= 16 ? 0.4 : 0;
    const inCanyon = canyonMask(z);
    // long pale bands combed out along the wind, darker red ground between them
    let light = 0.47 + 0.13 * field + (0.34 * streak(x, z) + 0.18 * streakBroad(x, z)) * streakFade * (1 - inCanyon);
    light += 0.2 * clamp(s.nz * 3.2, -1, 1);
    light -= 0.2 * clamp(s.hollow / 0.9, -1, 1);
    // the canyon floor is red dust, combed along its length
    light += inCanyon * (0.16 * reedStreak(x, z) - 0.1) * (1 - falloff(Math.hypot(x - BOWL.x, z - BOWL.z), BOWL.r - 6, BOWL.r + 4));
    // the Long Flat is bare red ground
    distToSegment(x, z, TREE.x, TREE.z, MOUTH.x, MOUTH.z + 5, seg);
    light -= 0.13 * falloff(seg.distance, 16, 46) * (1 - inCanyon);
    // the bowl is combed in rings, like the sand round the Listening Stones
    const r = Math.hypot(x - BOWL.x, z - BOWL.z);
    if (r < BOWL.r - 2 && r > 7) light += 0.09 * Math.cos((r * TAU) / 7) * falloff(r, 30, BOWL.r - 2);
    light = clamp01(light);
    if (light < 0.5) out.copy(redDust).lerp(sand, light * 2);
    else out.copy(sand).lerp(pale, (light - 0.5) * 2);

    // rock shows through wherever the ground stands up: the same strata as the mesas
    const rocky = smoothstep(0.14, 0.32, s.slope) * (1 - 0.6 * smoothstep(0.55, 1, plateauFactor(x, z)) * smoothstep(-14, 14, x) * smoothstep(18, -14, x)) * (1 - Math.max(clamp01(duneHeight(x, z)), smoothstep(-15, -10, x) * (1 - smoothstep(14, 19, x)) * smoothstep(-36, -31, z)));
    if (rocky > 0) {
      strataColor(s.height + 0.8 * field, tone);
      out.lerp(tone, rocky * 0.9);
    }
    // the feet of shadowed walls sit in a darker red
    if (inCanyon > 0 && x < floorWest(z) + 1.5 && x > floorWest(z) - 3) out.lerp(shade, 0.35);

    // the plateau is the pale country of Chapter 1, running out into red sand down the ramp
    const high = smoothstep(4.5, 12.5, s.height) * smoothstep(-40, -6, z);
    if (high > 0) {
      tone.copy(plateauSand).lerp(plateauLight, clamp01(0.45 + 0.9 * streak(x, z) * streakFade + 0.3 * field));
      out.lerp(tone, high * 0.92 * (1 - 0.8 * rocky));
    }
  };

  const surface = (x: number, z: number, _height: number, slope: number): SurfaceType => {
    if (slope > 0.3) return 'stone';
    if (z < SLOT.z + 1 && z > THROAT_END.z - 1 && Math.abs(x - throatX(z)) < 2.6) return 'stone';
    if (Math.hypot(x - DOOR.x, z - DOOR.z) < 7) return 'stone';
    return 'sand';
  };

  return generateTerrain({
    seed: SEED,
    levels: [
      { minX: -92, maxX: 92, minZ: -462, maxZ: 60, cell: 2, chunkCells: 52 },
      { minX: -164, maxX: 164, minZ: -524, maxZ: 104, cell: 4, chunkCells: 44 },
      { minX: -528, maxX: 528, minZ: -864, maxZ: 432, cell: 16, chunkCells: 34 },
      { minX: -1104, maxX: 1104, minZ: -1440, maxZ: 1008, cell: 48, chunkCells: 24 },
    ],
    layers: [
      // slow swell of the desert floor
      { kind: 'fbm', amplitude: 0.7, wavelength: 130, octaves: 3, mask: (_x, z) => 1 - canyonMask(z) },
      // low dunes lying across the wind; almost none on the Long Flat
      {
        kind: 'ridged',
        amplitude: 1.0,
        wavelength: 44,
        stretch: 3.4,
        rotation: 0.35,
        warp: 12,
        octaves: 2,
        power: 1.6,
        mask: (x, z) => {
          distToSegment(x, z, TREE.x, TREE.z, MOUTH.x, MOUTH.z, seg);
          const flat = 1 - 0.85 * falloff(seg.distance, 22, 50);
          return flat * (1 - canyonMask(z)) * (1 - smoothstep(30, 48, outsideBounds(x, z)));
        },
      },
      // bigger dunes beyond the bounds
      {
        kind: 'ridged',
        amplitude: 5,
        wavelength: 170,
        stretch: 2.6,
        rotation: 0.35,
        warp: 30,
        octaves: 1,
        power: 1.5,
        mask: (x, z) => smoothstep(40, 190, outsideBounds(x, z)),
      },
      // broken country on the far horizons
      {
        kind: 'ridged',
        amplitude: 34,
        wavelength: 260,
        warp: 40,
        octaves: 3,
        power: 1.4,
        mask: (x, z) => smoothstep(240, 520, outsideBounds(x, z)),
      },
    ],
    features: [
      // the escarpment: everything south of the lip stands 14 m higher
      { type: 'custom', apply: (x, z, h) => h + PLATEAU * plateauFactor(x, z) },
      { type: 'custom', apply: (x, z, h) => h + duneHeight(x, z) },
      // level beds for the solitary things
      { type: 'flatten', x: GATE.x, z: GATE.z, radius: 10, falloff: 12, height: PLATEAU + 0.3, strength: 0.9 },
      { type: 'raise', x: LEE.x + 0.5, z: LEE.z - 1, radius: 2, falloff: 5, amount: -0.35 },
      { type: 'raise', x: TREE.x, z: TREE.z, radius: 1.2, falloff: 5, amount: 0.4 },
      // the canyon country: authored floor, benches rising to the east
      {
        type: 'custom',
        apply: (x, z, h) => {
          const mask = canyonMask(z) * smoothstep(-178, -160, x) * (1 - smoothstep(150, 230, x));
          if (mask <= 0) return h;
          let target = floorHeight(x, z);
          if (z < -200 && z > -444 && x > floorEast(z) + 0.5) target = Math.max(target, shoulderGround(x, z));
          return lerp(h, target, mask);
        },
      },
    ],
    paint,
    surface,
    facetJitter: 0.014,
    facetSoftness: 0.8,
  });
}

// ------------------------------------------------------------------ chapter

export const createRedCanyons: ChapterFactory = (ctx: GameContext): ChapterInstance => {
  const group = new THREE.Group();
  group.name = 'chapter:red-canyons';
  const disposables: Disposable[] = [];
  const colliderIds: string[] = [];
  const animated: Prop[] = [];
  const rng = createRng(SEED + 7);

  const addCollider = (collider: Collider): void => {
    ctx.collision.add(collider);
    colliderIds.push(collider.id);
  };
  const addMesh = (mesh: THREE.Mesh): void => {
    group.add(mesh);
    disposables.push({
      dispose: () => {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      },
    });
  };

  // ------------------------------------------------------- canyon benches
  // Built first: the terrain is laid under them.
  const canyon = new RockMass(SEED + 1);
  const shoulder = canyon.addBenches({
    minX: -24,
    maxX: 171,
    minZ: -444,
    maxZ: -198,
    cell: 3,
    level: createShoulderLevel(),
    first: SHOULDER_FIRST,
    rise: SHOULDER_RISE,
    floorY: 0,
  });

  // ---------------------------------------------------------------- ground
  const terrain = buildTerrain(shoulder);
  group.add(terrain.group);
  disposables.push(terrain);
  const groundAt = (x: number, z: number, lift = 0): THREE.Vector3 => new THREE.Vector3(x, terrain.heightAt(x, z) + lift, z);

  const place = <T extends Prop>(
    prop: T,
    id: string,
    x: number,
    z: number,
    rotation = 0,
    options: { footprint?: number; yOffset?: number; collide?: boolean } = {},
  ): PlacedProp<T> => {
    applyModel(prop, `ch2/${id}`);
    const placed = placeProp(prop, terrain, { id: `ch2:${id}`, x, z, rotation, footprint: options.footprint, yOffset: options.yOffset });
    group.add(prop.object);
    if (options.collide !== false) for (const collider of placed.colliders) addCollider(collider);
    if (prop.update) animated.push(prop);
    disposables.push(prop);
    return placed;
  };

  // ------------------------------------------------- the open desert's rock
  const desert = new RockMass(SEED + 2);
  const sentinelInfo: SolidInfo[] = SENTINELS.map((s, index) => {
    const info = desert.addSolid(polygonFootprint(SEED + 100 + index, s.x, s.z, s.radius, 9, { irregularity: 0.16 }), {
      seed: SEED + 120 + index,
      topY: s.height,
      mode: 'radial',
      profile: PILLAR_PROFILES[s.profile],
      lean: s.lean,
      run: () => 0.03,
      ledge: 0.34,
      rough: 0.34,
    });
    addCollider({ id: `ch2:sentinel-${s.id}`, kind: 'circle', x: s.x, z: s.z, radius: s.radius * 1.02, top: s.height });
    return info;
  });

  /** Sheer toward the lens, a staircase away from it: a butte the camera can never lose the explorer behind. */
  const cuestaRun = (nx: number, nz: number): number => 0.07 + 1.9 * smoothstep(0.1, 0.6, -(nx * CAMERA_X + nz * CAMERA_Z));

  // The Shadow Butte: its 150 m shadow lies across the middle of the desert.
  desert.addSolid(polygonFootprint(SEED + 130, SHADOW_BUTTE.x, SHADOW_BUTTE.z, 28, 10, { elongation: 1.25, yaw: 0.3, irregularity: 0.16 }), {
    seed: SEED + 131,
    topY: 52,
    mode: 'radial',
    centre: [SHADOW_BUTTE.x + 7, SHADOW_BUTTE.z + 8],
    run: cuestaRun,
    rough: 0.5,
    ledge: 1.1,
    minFraction: 0.1,
  });
  addCollider({ id: 'ch2:shadow-butte', kind: 'circle', x: SHADOW_BUTTE.x, z: SHADOW_BUTTE.z, radius: 37, top: 52 });

  // The mesa of the Weaver's Niche: a straight south face for the alcove, benches falling away north-west.
  const nicheMesa: Array<[number, number]> = [
    [40, -158],
    [60, -154.5],
    [68, -154.5],
    [93, -158.5],
    [101, -180],
    [89, -201],
    [52, -201],
    [38, -184],
  ];
  desert.addSolid(nicheMesa, {
    seed: SEED + 140,
    topY: 30,
    mode: 'radial',
    centre: [74, -170],
    run: cuestaRun,
    rough: 0.18,
    ledge: 0.9,
  });
  addCollider({ id: 'ch2:niche-mesa-a', kind: 'box', x: 67.5, z: -167.6, halfX: 29, halfZ: 13, rotation: 0, top: 30 });
  addCollider({ id: 'ch2:niche-mesa-b', kind: 'box', x: 69, z: -190, halfX: 31.5, halfZ: 11.5, rotation: 0, top: 30 });
  addMesh(desert.build('desert-rock', true));

  // Giants on the horizons.
  const far = new RockMass(SEED + 4);
  FAR_MESAS.forEach(([x, z, radius, height, sides, elongation, yaw], index) => {
    far.addSolid(polygonFootprint(SEED + 200 + index, x, z, radius, sides, { elongation, yaw, irregularity: 0.2 }), {
      seed: SEED + 230 + index,
      topY: height,
      baseY: -8,
      mode: 'radial',
      run: () => 0.1,
      rough: 0.7,
      ledge: 1.6,
    });
  });
  addMesh(far.build('far-mesas', false));

  // ------------------------------------------------------- the canyon's rock
  // West Mesa: the 32 m wall of the Reed, the Choke and the Throat. Near the Throat's
  // exit it steps down so that it never hides the south-west of the Amphitheatre.
  const westWall = (zFrom: number, zTo: number): Array<[number, number]> =>
    sampleEdge(floorWest, zFrom, zTo, 3, 3.2).map(([x, z]) => [x - 0.2, z] as [number, number]);
  const sheerEast = (nx: number): number => (nx > 0.3 ? 0.05 : 0.11);
  canyon.addSolid(
    [
      ...westWall(-202, -337.5),
      [-22, -338.5],
      [-40, -339.5],
      [-41.5, -349],
      [-44, -357],
      [-68, -355.5],
      [-98, -358],
      [-132, -354],
      [-152, -338],
      [-158, -298],
      [-151, -256],
      [-159, -216],
      [-150, -199],
      [-121, -204.5],
      [-96, -201],
      [-71, -205],
      [-49, -202],
      [-29, -204.5],
      [-17, -202.5],
    ],
    { seed: SEED + 20, topY: 32, run: sheerEast, rough: 0.4, ledge: 0.8 },
  );
  canyon.addSolid([...westWall(-337.5, -343.5), [-40.5, -344.4], [-40, -338.8]], { seed: SEED + 21, topY: 11, run: sheerEast, rough: 0.3, ledge: 0.6 });
  canyon.addSolid([...westWall(-343.5, -349.5), [-42, -350.3], [-40.5, -343.4]], { seed: SEED + 22, topY: 5, run: sheerEast, rough: 0.3, ledge: 0.5 });
  canyon.addSolid([...westWall(-349.5, -355), [-30, -358.6], [-43.5, -357.2], [-42, -349.3]], { seed: SEED + 23, topY: 1.3, run: sheerEast, rough: 0.2, ledge: 0.4 });

  // The rib at the first bend: the only place the cloth could have gone to ground.
  canyon.addSolid(
    [
      [-20.8, -227.2],
      [-16.4, -229.2],
      [-15.5, -231.2],
      [-17.0, -232.8],
      [-20.8, -232.6],
    ],
    { seed: SEED + 24, topY: 6.6, run: () => 0.06, rough: 0.2, ledge: 0.3 },
  );
  addCollider({ id: 'ch2:bend-rib', kind: 'circle', x: -17.9, z: -230.4, radius: 2.5, top: 6.6 });

  // The bowl's west rim, and the colossi standing behind it: their shadows bar the floor.
  const rim: Array<[number, number]> = [];
  const rimInner = 13;
  for (let i = 0; i <= rimInner; i++) {
    const phi = THREE.MathUtils.degToRad(lerp(14, 162, i / rimInner));
    rim.push([BOWL.x - Math.sin(phi) * (BOWL.r + 0.5), BOWL.z + Math.cos(phi) * (BOWL.r + 0.5)]);
  }
  for (let i = rimInner; i >= 0; i--) {
    const phi = THREE.MathUtils.degToRad(lerp(10, 166, i / rimInner));
    const r = BOWL.r + 17 + 5 * Math.sin(i * 1.7);
    rim.push([BOWL.x - Math.sin(phi) * r, BOWL.z + Math.cos(phi) * r]);
  }
  canyon.addSolid(rim, { seed: SEED + 25, topY: 8.6, run: (_nx, _nz, index) => (index <= rimInner ? 0.06 : 0.5), rough: 0.35, ledge: 0.7 });
  const colossi: Array<[number, number, number, number, keyof typeof PILLAR_PROFILES]> = [
    [-66, -384, 7, 58, 'column'],
    [-75, -415, 8, 70, 'stepped'],
    [-60, -359, 6, 44, 'hoodoo'],
    [80, -420, 7, 50, 'hoodoo'],
    [92, -392, 6.5, 40, 'column'],
  ];
  colossi.forEach(([x, z, radius, height, profile], index) => {
    canyon.addSolid(polygonFootprint(SEED + 300 + index, x, z, radius, 8), {
      seed: SEED + 310 + index,
      topY: height,
      baseY: -4,
      mode: 'radial',
      profile: PILLAR_PROFILES[profile],
      run: () => 0.03,
      ledge: 0.45,
      rough: 0.35,
      lean: [0.02 * Math.sin(index * 2.1), 0.02 * Math.cos(index * 1.3)],
    });
  });
  addMesh(canyon.build('canyon-rock', true));

  // Canyon colliders: thick boxes behind both edges of the floor. The east ones are low, so the cloth sails over them.
  const edgeBoxes = (
    edge: (z: number) => number,
    side: -1 | 1,
    zFrom: number,
    zTo: number,
    step: number,
    id: string,
    thickness: number,
    top: number,
    tolerance = 2.4,
  ): void => {
    const points = sampleEdge(edge, zFrom, zTo, step, tolerance);
    for (let i = 0; i < points.length - 1; i++) {
      const [x0, z0] = points[i];
      const [x1, z1] = points[i + 1];
      const length = Math.hypot(x1 - x0, z1 - z0);
      if (length < 1e-3) continue;
      const dx = (x1 - x0) / length;
      const dz = (z1 - z0) / length;
      // outward normal (away from the floor)
      let nx = -dz;
      let nz = dx;
      if (nx * side < 0) {
        nx = -nx;
        nz = -nz;
      }
      addCollider({
        id: `ch2:${id}-${i}`,
        kind: 'box',
        x: (x0 + x1) / 2 + nx * thickness,
        z: (z0 + z1) / 2 + nz * thickness,
        halfX: length / 2 + 0.6,
        halfZ: thickness,
        rotation: Math.atan2(-dz, dx),
        top,
      });
    }
  };
  edgeBoxes(floorWest, -1, -200, -327, 9, 'reed-west', 3, 32);
  edgeBoxes(floorEast, 1, -200, -327, 9, 'reed-east', 2, 2.6);
  edgeBoxes(floorWest, -1, -327, -354, 27, 'throat-west', 3, 30);
  // the Throat's east wall keeps the explorer a step away from its foot, so the low wall never hides them
  edgeBoxes((z) => floorEast(z) - 0.6, 1, -327, -354, 27, 'throat-east', 2, 2.6);
  // the Amphitheatre's rim (the Organ Cliff's own colliders close it in the north)
  edgeBoxes(floorWest, -1, -354, DOOR.z - 0.5, 12, 'bowl-west', 3, 8.6, 5);
  edgeBoxes(floorEast, 1, -354, DOOR.z - 0.5, 12, 'bowl-east', 3, 1.4, 5);
  // the south faces of both mesas, either side of the canyon mouth
  addCollider({ id: 'ch2:west-mesa-south', kind: 'box', x: -84.6, z: -206, halfX: 73.9, halfZ: 3.5, rotation: 0, top: 32 });
  addCollider({ id: 'ch2:shoulder-south', kind: 'box', x: 69.3, z: -206.3, halfX: 71.5, halfZ: 4.6, rotation: 0, top: 2.6 });

  const crackMaterial = new THREE.MeshBasicMaterial({ color: 0x1d0c10 });
  const crackGeometries: THREE.BufferGeometry[] = [];

  // ---------------------------------------------------------- hero props
  // The back of the Wind Gate: the stones are awake behind us.
  const gate = place(createWindGate(SEED + 31), 'gate', GATE.x, GATE.z, 0, { footprint: 6 });
  gate.prop.setGlow(0.7);

  const lowBoulder: RockPalette = { base: C.terracotta, dark: C.crimson, band: C.burnt, dust: C.sand };
  // A fallen slab upwind of the first beat: with the pillar's foot it makes the pocket of dead air the cloth lies in.
  place(
    createRockProp({ seed: SEED + 32, kind: 'slab', radius: 1.5, height: 0.95, palette: lowBoulder, bandStrength: 0.4 }),
    'lee-slab',
    LEE.x + 1.3,
    LEE.z + 3.1,
    0.5,
  );
  const balanced = place(createBalancedRock(SEED + 33), 'balanced', BALANCED.x, BALANCED.z, 0.4);
  // Yawed so the hooked snag branch reaches toward the camera side.
  const tree = place(
    createThornTree(SEED + 34, { bark: C.crimson, barkDark: C.shadow, bone: C.sandstone, thorn: C.terracotta }),
    'tree',
    TREE.x,
    TREE.z,
    -1.3,
  );
  const mouthBoulder = place(
    createRockProp({ seed: SEED + 35, kind: 'boulder', radius: 1.35, height: 1.5, palette: lowBoulder, bandStrength: 0.5 }),
    'mouth-boulder',
    MOUTH_BOULDER.x,
    MOUTH_BOULDER.z,
    1.2,
  );
  // The horn grows from the east bench and curls west over the path; its tip is the beat.
  const horn = place(createRockHorn(SEED + 36), 'horn', HORN.x + 1.95, HORN.z + 0.8, 2.76);
  const vane = place(createVane(SEED + 37), 'vane', VANE.x, VANE.z, 0.1);
  const throatYaw = -Math.atan2(THROAT_END.x - SLOT.x, SLOT.z - THROAT_END.z);
  const plug = place(createSandPlug(SEED + 38), 'plug', SLOT.x, SLOT.z, throatYaw);
  const PLUG_COLLIDER: Collider = { id: 'ch2-plug', kind: 'box', x: SLOT.x + 0.1, z: SLOT.z - 1.6, halfX: 2.4, halfZ: 2.6, rotation: throatYaw, top: 8 };
  addCollider(PLUG_COLLIDER);

  const cliff = place(createOrganCliff(SEED + 39), 'organ', DOOR.x, DOOR.z, 0);
  cliff.prop.setDoorGlow(0.5);
  const mural = place(createNicheMural(SEED + 40), 'niche', NICHE.x, -154.1, 0);

  // The Throat's carved lining.
  const linerWest: THREE.Vector3[] = [];
  const linerEast: THREE.Vector3[] = [];
  for (let i = 0; i <= 8; i++) {
    const z = lerp(SLOT.z - 1.6, THROAT_END.z, i / 8);
    linerWest.push(new THREE.Vector3(floorWest(z) + 0.1, 0, z));
    linerEast.push(new THREE.Vector3(floorEast(z) - 0.12, 0, z));
  }
  const liner = createThroatLiner(SEED + 41, linerWest, linerEast, 3.4, 2.2);
  group.add(liner.mesh);
  disposables.push(liner);

  // Voices: the bored holes that make four "natural" pillars part of one instrument.
  const voiceHeading = THREE.MathUtils.degToRad(32); // facing the wind, and the lens
  const voices: VoiceProp[] = [SINGING_INDEX, ...ANSWER_INDICES].map((index, order) => {
    const info = sentinelInfo[index];
    const holes = (order === 0 ? [1.35, 3.0] : [3.4 + order * 0.5]).map((y, k) => {
      const face = info.faceAt(voiceHeading, y);
      return { position: face.position, normal: face.normal, radius: order === 0 ? (k === 0 ? 0.3 : 0.42) : 0.5 };
    });
    const voice = createVoice(holes);
    group.add(voice.object);
    disposables.push(voice);
    return voice;
  });
  const singingFace = sentinelInfo[SINGING_INDEX].faceAt(voiceHeading, 1.35);
  const voicePositions = [SINGING_INDEX, ...ANSWER_INDICES].map((index) => new THREE.Vector3(SENTINELS[index].x, 4, SENTINELS[index].z));

  // Warm light spilling out of the Low Door.
  const doorShaft = new LightShaft({ color: PALETTE.crashSite.glow, intensity: 0.35, length: 15, startWidth: 3.4, startHeight: 5.2, endScale: 2.3, dust: 0.6 });
  doorShaft.object.position.copy(cliff.anchor('inside')).add(new THREE.Vector3(0, 0.6, 0.6));
  doorShaft.pointAlong(new THREE.Vector3(0, -0.14, 1));
  group.add(doorShaft.object);
  disposables.push(doorShaft);

  // Dust running along the canyon floor: it points round the bend, and stops where the air is dead.
  const streamPath: THREE.Vector3[] = [];
  for (let z = -197; z > CHOKE.z; z -= 6) streamPath.push(new THREE.Vector3(reedX(z), 0.05, z));
  const chokeLength = streamPath.length;
  streamPath.push(new THREE.Vector3(CHOKE.x, 0.05, CHOKE.z), new THREE.Vector3(SLOT.x, 0.05, SLOT.z + 2));
  for (let z = SLOT.z - 4; z > THROAT_END.z; z -= 6) streamPath.push(new THREE.Vector3(throatX(z), 0.05, z));
  streamPath.push(new THREE.Vector3(0, 0, -360), new THREE.Vector3(1, -0.8, -376));
  let chokeReach = 0;
  for (let i = 1; i <= chokeLength; i++) chokeReach += streamPath[i].distanceTo(streamPath[i - 1]);
  const streamers = new DustStreamers(streamPath, Math.round(90 * QUALITY[ctx.settings.quality].particles), SEED + 50, 2.5);
  streamers.reach = chokeReach;
  group.add(streamers.mesh);
  disposables.push(streamers);

  // ------------------------------------------------------- small scatter
  const pebbleGeometries = createPebbleGeometries(SEED + 60, { base: C.terracotta, dark: C.crimson, band: C.burnt, dust: C.sand });
  const pebbleMaterial = createFacetedMaterial();
  const pebbles: ScatterInstance[] = [];
  const pebbleSpots: ReadonlyArray<readonly [number, number, number, number]> = [
    [FIRST_SENTINEL.x + 4, FIRST_SENTINEL.z + 3, 6, 16],
    [BALANCED.x + 1, BALANCED.z + 2, 5, 14],
    [TREE.x, TREE.z, 3.5, 9],
    [MOUTH.x, MOUTH.z + 3, 6, 16],
    [SINGING.x + 3, SINGING.z + 3, 5, 10],
    [NICHE.x, NICHE.z + 3, 5, 10],
    [-12, -222, 3, 8],
    [3, -262, 3, 8],
    [CHOKE.x + 3, CHOKE.z + 3, 4, 10],
    [-20, -372, 6, 10],
  ];
  for (const [cx, cz, radius, count] of pebbleSpots) {
    for (let i = 0; i < count; i++) {
      const angle = rng() * TAU;
      const reach = Math.pow(rng(), 0.6) * radius;
      const x = cx + Math.cos(angle) * reach;
      const z = cz + Math.sin(angle) * reach;
      if (ctx.collision.blocked(x, z, 0.2)) continue;
      pebbles.push({
        variant: Math.floor(rng() * pebbleGeometries.length),
        x,
        y: terrain.heightAt(x, z) - 0.01,
        z,
        yaw: rng() * TAU,
        pitch: randRange(rng, -0.3, 0.3),
        scale: randRange(rng, 0.6, 2.6),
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

  const vegetationClusters: VegetationCluster[] = [
    { kind: 'tuft', x: LEE.x - 2.5, z: LEE.z + 4, count: 4, radius: 2 },
    { kind: 'tuft', x: BALANCED.x + 4, z: BALANCED.z + 3, count: 4, radius: 2.4 },
    { kind: 'tuft', x: TREE.x + 1.5, z: TREE.z + 1.2, count: 5, radius: 2 },
    { kind: 'tuft', x: 22, z: -100, count: 3, radius: 2.5 },
    { kind: 'tuft', x: SINGING.x + 5, z: SINGING.z + 4, count: 4, radius: 2.4 },
    { kind: 'tuft', x: NICHE.x - 5, z: NICHE.z + 4, count: 4, radius: 2.4 },
    { kind: 'tuft', x: MOUTH.x + 5, z: MOUTH.z + 8, count: 4, radius: 2.2 },
    { kind: 'tuft', x: 16, z: -372, count: 4, radius: 3 },
    { kind: 'mushroom', x: TREE.x - 1, z: TREE.z + 1.6, count: 6, radius: 1.4 },
    { kind: 'mushroom', x: NICHE.x + 2.5, z: NICHE.z + 1.5, count: 6, radius: 1.3 },
  ];
  const vegetation = new Vegetation({
    seed: SEED + 61,
    clusters: vegetationClusters,
    terrain,
    windUniforms: ctx.wind.uniforms,
    density: QUALITY[ctx.settings.quality].vegetation,
    colors: { cap: C.crimson, capDark: C.shadow, stalk: C.sandstone, blade: C.plant, bladeDark: C.shadow, bladeTip: C.sand },
  });
  group.add(vegetation.group);
  disposables.push(vegetation);

  // -------------------------------------------------------- cloth route
  const spawnPosition = groundAt(SPAWN.x, SPAWN.z);
  const leePosition = groundAt(LEE.x, LEE.z, 0.25);
  const chokeAnchor = groundAt(VANE.x, VANE.z, 2);
  const throatExit = groundAt(THROAT_EXIT.x, THROAT_EXIT.z, 2);
  const doorAbove = cliff.anchor('above');
  const hornTip = horn.anchor('tip');

  const route: ClothRoute = {
    beats: [
      { id: 'sentinel-lee', kind: 'rest', position: leePosition, releaseRadius: 6, hold: 2 },
      {
        id: 'balanced-rock',
        kind: 'wait',
        travel: 'lead',
        position: balanced.anchor('top').add(new THREE.Vector3(0, 0.15, 0)),
        releaseRadius: 8,
      },
      { id: 'dry-tree', kind: 'caught', travel: 'lead', position: tree.anchor('snag'), releaseRadius: 5, hold: 2.5 },
      {
        id: 'canyon-mouth',
        kind: 'wait',
        travel: 'drift',
        position: mouthBoulder.anchor('top').add(new THREE.Vector3(0, 0.1, 0)),
        releaseRadius: 9,
      },
      { id: 'first-bend', kind: 'hide', travel: 'rush', position: groundAt(BEND.x, BEND.z, 0.5), releaseRadius: 7 },
      { id: 'rock-horn', kind: 'caught', travel: 'lead', position: hornTip.clone(), releaseRadius: 6, hold: 2 },
      {
        id: 'choke',
        kind: 'investigate',
        travel: 'lead',
        position: chokeAnchor,
        circleRadius: 2.5,
        requiresFlag: 'ch2-passage-open',
      },
      { id: 'throat-exit', kind: 'wait', travel: 'rush', position: throatExit, releaseRadius: 10 },
      { id: 'organ-door', kind: 'reveal', travel: 'lead', position: doorAbove.clone(), releaseRadius: 10 },
    ],
  };

  // ------------------------------------------------- zones, wind, camera
  const zones: TriggerZone[] = [
    { id: 'ch2-overlook', center: groundAt(OVERLOOK.x, OVERLOOK.z), radius: 12 },
    { id: 'ch2-first-sentinel', center: groundAt(LEE.x, LEE.z), radius: 15 },
    { id: 'ch2-canyon-mouth', center: groundAt(MOUTH.x, MOUTH.z), radius: 10 },
    { id: 'ch2-choke', center: groundAt(CHOKE.x, CHOKE.z), radius: CHOKE.r },
    { id: 'ch2-amphitheatre', center: groundAt(AMPHITHEATRE_ZONE.x, AMPHITHEATRE_ZONE.z), radius: 9 },
  ];

  /** Dead air behind a pillar, on the side the wind cannot reach. */
  const lee = (id: string, x: number, z: number, reach: number): WindZone => ({
    id: `ch2-lee-${id}`,
    kind: 'calm',
    center: groundAt(x + WIND_X * reach, z + WIND_Z * reach),
    radius: 7,
    strength: 0.8,
  });
  const windZones: WindZone[] = [
    { id: 'ch2-lee-first', kind: 'calm', center: groundAt(LEE.x, LEE.z), radius: 7, strength: 0.8 },
    lee('balanced', BALANCED.x, BALANCED.z, 4),
    lee('needle-a', SENTINELS[1].x, SENTINELS[1].z, 6),
    lee('needle-b', SENTINELS[2].x, SENTINELS[2].z, 6),
    lee('singing', SINGING.x, SINGING.z, 6),
    { id: 'ch2-choke-calm', kind: 'calm', center: groundAt(CHOKE.x, CHOKE.z), radius: 12, strength: 0.9 },
    { id: 'ch2-amphitheatre-vortex', kind: 'vortex', center: groundAt(BOWL.x, BOWL.z, 2), radius: 40, strength: 0.35 },
  ];
  // The Reed funnels the wind along its own centreline.
  for (let i = 0; i < REED.length - 1; i++) {
    const [ax, az] = REED[i];
    const [bx, bz] = REED[i + 1];
    const heading = Math.atan2(bx - ax, bz - az);
    for (const t of [0.22, 0.72]) {
      windZones.push({
        id: `ch2-reed-${i}-${t < 0.5 ? 'a' : 'b'}`,
        kind: 'funnel',
        center: groundAt(lerp(ax, bx, t), lerp(az, bz, t), 1),
        radius: 12,
        strength: 0.7,
        direction: heading,
      });
    }
  }
  const CHOKE_CALM = 'ch2-choke-calm';
  const chokeFunnel: WindZone = { id: 'ch2-choke-funnel', kind: 'funnel', center: groundAt(CHOKE.x, CHOKE.z, 1), radius: 12, strength: 0.9, direction: NORTH };
  const throatFunnel: WindZone = { id: 'ch2-throat-funnel', kind: 'funnel', center: groundAt(-1, -341, 1), radius: 14, strength: 0.9, direction: NORTH };

  const slotFraming = { distance: 24, pitch: THREE.MathUtils.degToRad(52) };
  const cameraInterests: CameraInterest[] = [
    {
      // The first sight of the canyon country, from the Gate: the lens sinks until the sky comes into the frame.
      id: 'ch2-vista',
      position: groundAt(SPAWN.x, SPAWN.z + 2, 2),
      radius: 20,
      weight: 0.1,
      framing: { distance: 56, pitch: THREE.MathUtils.degToRad(7.5), fov: 36 },
    },
    {
      id: 'ch2-first-sentinel',
      position: groundAt(FIRST_SENTINEL.x, FIRST_SENTINEL.z, 9),
      radius: 24,
      weight: 0.25,
      framing: { distance: 40, pitch: THREE.MathUtils.degToRad(32) },
    },
    { id: 'ch2-balanced-rock', position: groundAt(BALANCED.x, BALANCED.z, 5), radius: 20, weight: 0.3, framing: { distance: 36 } },
    // In the slot the lens climbs: 24 m out, 52° down, so the benches on the camera side never reach the sight line.
    { id: 'ch2-reed-0', position: groundAt(-11, -219), radius: 30, weight: 0, framing: slotFraming },
    { id: 'ch2-reed-1', position: groundAt(-8, -249), radius: 30, weight: 0, framing: slotFraming },
    { id: 'ch2-reed-2', position: groundAt(-2, -279), radius: 30, weight: 0, framing: slotFraming },
    { id: 'ch2-reed-3', position: groundAt(-5, -306), radius: 30, weight: 0, framing: slotFraming },
    { id: 'ch2-throat', position: groundAt(-1, -340), radius: 24, weight: 0, framing: { distance: 22, pitch: THREE.MathUtils.degToRad(62) } },
    {
      id: 'ch2-organ-cliff',
      position: cliff.anchor('door').add(new THREE.Vector3(0, 16, 0)),
      radius: 72,
      weight: 0.3,
      framing: { distance: 46, pitch: THREE.MathUtils.degToRad(31), fov: 32 },
    },
  ];

  // ---------------------------------------------------------- interact
  const vaneInteract: Interactable = {
    id: 'ch2-vane',
    position: vane.anchor('pivot'),
    radius: 2.6,
    enabled: true,
    once: true,
    setHighlight: (amount) => vane.prop.setHighlight(amount),
    onInteract: () => undefined, // the story beat does the work
  };
  const nicheInteract: Interactable = {
    id: 'ch2-niche',
    position: mural.anchor('centre'),
    radius: 3,
    enabled: true,
    once: true,
    setHighlight: (amount) => mural.prop.setHighlight(amount),
    onInteract: () => undefined,
  };
  const scrap = createScrap(ctx, 2, groundAt(60.4, -61, 1.55));
  group.add(scrap.object);

  // ------------------------------------------------- slides, gaps, small animals, the song
  const push = ctx.player.push;
  const slide = new SandSlide(ctx, terrain, SLOPES, C.sand, { distance: 32 });
  group.add(slide.spray);
  const jets = JETS.map(([z, phase]) => {
    const x = floorWest(z) - 1.4;
    // a crack in the wall, darker than anything round it
    const crack = new THREE.Mesh(tapered(1.5, 1.7, 0.7, 0.12, 6.4), crackMaterial);
    crack.position.set(floorWest(z) - 0.45, terrain.heightAt(floorWest(z) + 1.5, z) - 0.2, z);
    crack.rotation.set(0, Math.atan2(floorWest(z + 1.5) - floorWest(z - 1.5), 3), 0.09);
    group.add(crack);
    crackGeometries.push(crack.geometry);
    const jet = new WindJet(ctx, { from: new THREE.Vector3(x, terrain.heightAt(x + 3, z), z), heading: 0.72, length: 12.5, width: 4.6, power: 9.5, blow: 2, rest: 2.3, phase, color: C.sand });
    group.add(jet.group);
    return jet;
  });
  const creatures = new WindCreatures(ctx, terrain, {
    clusters: [[4, -62, 9, 5], [-8, -100, 8, 5], [26, -138, 7, 4], [8, -196, 6, 3], [-14, -378, 9, 6], [17, -396, 8, 5]],
    seed: SEED + 70, body: C.crimson, sail: C.sandstone,
  });
  group.add(creatures.mesh);
  const greatGlow = new Float32Array(GREAT.length);
  const organ = new OrganPuzzle(ctx, {
    feet: PIPES.map(([x, z]) => groundAt(x, z)),
    facing: 0.3,
    door: new THREE.Vector3(DOOR.x, cliff.prop.object.position.y, DOOR.z),
    stone: C.terracotta, stoneDark: C.crimson, bronze: 0x7a5a34, glow: PALETTE.crashSite.glow,
    answer: (i, glow) => void (greatGlow[i] = glow),
    voice: cliff.anchor('door').add(new THREE.Vector3(0, 12, 0)),
  });
  group.add(organ.group);
  PIPES.forEach(([x, z], i) => addCollider({ id: `ch2-pipe-${i}`, kind: 'circle', x, z, radius: 0.95, top: 5 }));
  const DOOR_COLLIDER: Collider = { id: 'ch2-door-slab', kind: 'box', x: DOOR.x, z: DOOR.z - 1.9, halfX: 2.1, halfZ: 0.55, rotation: 0, top: 8 };
  addCollider(DOOR_COLLIDER);
  let doorSolid = true;
  let gustSaid = false;
  let creatureSaid = false;
  const say = (text: string, duration = 4.5): void => ctx.events.emit('story:card', { subtitle: text, style: 'line', duration });
  disposables.push(scrap, slide, creatures, organ, ...jets, { dispose: () => (crackMaterial.dispose(), crackGeometries.forEach((g) => g.dispose())) });

  const pillarHighlight = { value: 0 };
  const pillarInteract: Interactable = {
    id: 'ch2-singing-pillar',
    position: singingFace.position.clone().addScaledVector(singingFace.normal, 0.6),
    radius: 2.5,
    enabled: true,
    once: true,
    setHighlight: (amount) => {
      pillarHighlight.value = amount;
    },
    onInteract: () => undefined,
  };

  // ------------------------------------------------------- live state
  const VANE_TIME = 3.2;
  const PLUG_DELAY = 0.8;
  const PLUG_TIME = 3.2;
  const ORGAN_DELAY = 3.4;
  const ORGAN_STEP = 0.32;
  const ORGAN_REST = 0.32;
  const VOICE_REST = 0.4;
  const VOICE_TIMES = [0, 1.5, 2.4, 3.3];
  const VOICE_PITCH = [-5, -7, -9, -12];
  /** Outside in: the short pipes at the wings speak first and highest, the great ones in the middle last and lowest. */
  const ORGAN_PITCH = [7, 5, 2, 0, -2, -5, -7, -10, -12, -14, -17, -19];
  const pipeCount = cliff.prop.pipeCount;
  const pipeGlow = new Float32Array(pipeCount);
  const voiceGlow = new Float32Array(voices.length);
  const scratch = new THREE.Vector3();

  const state = {
    vaneStarted: false,
    vaneClock: 0,
    vaneDone: false,
    zonesSwapped: false,
    plugStarted: false,
    plugClock: 0,
    plugDone: false,
    plugSolid: true,
    organStarted: false,
    organClock: 0,
    organSpoken: 0,
    organDone: false,
    singStarted: false,
    singClock: 0,
    singSpoken: 0,
    singDone: false,
    muralFound: false,
    whistle: 0,
  };

  const swapChokeZones = (): void => {
    if (state.zonesSwapped) return;
    state.zonesSwapped = true;
    ctx.wind.removeZone(CHOKE_CALM);
    ctx.wind.addZone(chokeFunnel);
    ctx.wind.addZone(throatFunnel);
  };
  const openPassage = (): void => {
    if (!state.plugSolid) return;
    state.plugSolid = false;
    ctx.collision.remove(PLUG_COLLIDER.id);
    streamers.reach = Infinity;
  };

  /** The story beat: the fin grinds round, the dead air becomes a jet, the sand begins to go. */
  const beginVane = (): void => {
    if (!state.vaneStarted) {
      state.vaneStarted = true;
      state.vaneClock = 0;
      ctx.audio.play('stone-grind', { position: vaneInteract.position, volume: 0.9 });
    }
    swapChokeZones();
    if (!state.plugStarted) {
      state.plugStarted = true;
      state.plugClock = 0;
    }
  };
  const restoreVane = (): void => {
    state.vaneStarted = true;
    state.vaneDone = true;
    vane.prop.setAngle(1);
    vane.prop.setLit(1);
    swapChokeZones();
  };
  const restorePassage = (): void => {
    state.plugStarted = true;
    state.plugDone = true;
    plug.prop.setCleared(1);
    openPassage();
  };

  const beginOrgan = (): void => {
    if (state.organStarted) return;
    state.organStarted = true;
    state.organClock = 0;
  };
  const restoreOrgan = (): void => {
    state.organStarted = true;
    state.organDone = true;
    for (let i = 0; i < pipeCount; i++) cliff.prop.setPipeGlow(i, ORGAN_REST);
  };

  const beginSinging = (): void => {
    if (state.singStarted) return;
    state.singStarted = true;
    state.singClock = 0;
  };
  const restoreSinging = (): void => {
    state.singStarted = true;
    state.singDone = true;
    for (const voice of voices) voice.setGlow(VOICE_REST);
  };

  // Until it is found, the Singing Pillar whistles when a gust crosses it.
  const stopListening = ctx.events.on('wind:gust', ({ power }) => {
    if (state.singStarted || power < 0.3) return;
    const p = ctx.player.position;
    if (Math.hypot(p.x - SINGING.x, p.z - SINGING.z) > 70) return;
    state.whistle = 1;
    ctx.audio.play('pipe', { position: voicePositions[0], volume: 0.22 + 0.2 * power, pitch: 0 });
  });

  // ------------------------------------------------------------- story
  const organShotTarget = cliff.anchor('door').add(new THREE.Vector3(0, 37, -6));

  const behind = new THREE.Vector3();
  const behindPlayer = (): THREE.Vector3 => behind.copy(ctx.player.position).setY(ctx.player.position.y + 1.5);
  const lightWall = createLightWall(PALETTE.crashSite.glow, ctx.wind.uniforms.uTime);
  lightWall.object.position.copy(gate.prop.object.position);
  lightWall.object.rotation.y = Math.PI;
  group.add(lightWall.object);
  disposables.push(lightWall);
  let gateLight = -1;

  const storyBeats: StoryBeat[] = [
    {
      id: 'ch2-intro',
      when: { type: 'start' },
      do: [
        { type: 'player-confidence', value: 0.3 },
        { type: 'cloth-temperament', value: 0.15 },
        { type: 'music', intensity: 0, blend: 2 },
        { type: 'player-control', enabled: false },
        // Out of the light: he walks from the gate with the camera at his back, still inside it.
        {
          type: 'call',
          fn: (c) => {
            c.player.teleport(groundAt(GATE.x, GATE.z - 2), SPAWN.heading);
            c.camera.snap();
          },
        },
        { type: 'shot', wait: false, shot: { target: behindPlayer, framing: { distance: 7, pitch: 0.1, yaw: 0, fov: 46 }, blendIn: 0, hold: 20 } },
        { type: 'player-walk', target: groundAt(SPAWN.x, SPAWN.z - 10), wait: false },
        { type: 'wait', seconds: 3.6 },
        // Then it lifts past him and the canyon country opens.
        { type: 'sound', id: 'reveal' },
        { type: 'music', intensity: 0.35, blend: 4 },
        {
          type: 'shot',
          wait: true,
          shot: { target: groundAt(6, -90, 12), framing: { distance: 66, pitch: 0.2, yaw: 0.1, fov: 42 }, blendIn: 4.6, hold: 2.4, blendOut: 3.4, keepPlayer: 0.62 },
        },
        { type: 'player-control', enabled: true },
        { type: 'milestone', id: 'ch2-arrived' },
      ],
    },
    {
      id: 'ch2-card',
      when: { type: 'zone', id: 'ch2-overlook' },
      do: [{ type: 'card', ...CHAPTER_CARDS['red-canyons'] }],
    },
    {
      // The gust that reaches round the First Sentinel and finds the cloth.
      id: 'ch2-sentinel-gust',
      when: { type: 'zone', id: 'ch2-first-sentinel' },
      do: [
        { type: 'gust', power: 0.5, duration: 3.5, heading: DESERT_WIND },
        { type: 'cloth-react', kind: 'attend' },
      ],
    },
    {
      id: 'ch2-enter-canyon',
      when: { type: 'zone', id: 'ch2-canyon-mouth' },
      do: [
        { type: 'wind-profile', profile: WIND_REED, blend: 4 },
        { type: 'atmosphere', partial: ATMOSPHERE_CANYON, blend: 5 },
        { type: 'music', intensity: 0.25, blend: 6 },
        { type: 'milestone', id: 'ch2-canyon' },
      ],
    },
    {
      id: 'ch2-dead-end',
      when: { type: 'zone', id: 'ch2-choke' },
      do: [
        { type: 'wind-profile', profile: WIND_CHOKE, blend: 3 },
        { type: 'music', intensity: 0, blend: 3 },
        { type: 'player-action', action: 'look-around', wait: false },
      ],
    },
    {
      id: 'ch2-vane',
      when: { type: 'interact', id: 'ch2-vane' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-action', action: 'inspect', wait: true },
        { type: 'sound', id: 'metal-creak' },
        { type: 'call', fn: () => beginVane() },
        { type: 'flag', flag: 'ch2-vane-turned' },
        { type: 'gust', power: 0.9, duration: 4, heading: NORTH },
        { type: 'wait', seconds: 1.5 },
        { type: 'cloth-react', kind: 'startle', target: groundAt(SLOT.x, SLOT.z, 2) },
        { type: 'player-control', enabled: true },
        { type: 'wait', seconds: 2.5 },
        { type: 'flag', flag: 'ch2-passage-open' },
        { type: 'wind-profile', profile: WIND_REED, blend: 2 },
        { type: 'player-confidence', value: 0.35 },
        { type: 'cloth-temperament', value: 0.3 },
        { type: 'milestone', id: 'ch2-vane-turned' },
      ],
    },
    {
      id: 'ch2-reveal',
      when: { type: 'zone', id: 'ch2-amphitheatre' },
      do: [
        { type: 'atmosphere', partial: ATMOSPHERE_REVEAL, blend: 4 },
        { type: 'wind-profile', profile: WIND_AMPHITHEATRE, blend: 4 },
        { type: 'music', intensity: 0.8, blend: 3 },
        { type: 'sound', id: 'reveal' },
        { type: 'call', fn: () => beginOrgan() },
        { type: 'flag', flag: 'ch2-organ-awake' },
        { type: 'gust', power: 0.55, duration: 5, heading: NORTH },
        {
          // From high over the benches: the whole cliff, the bowl, and a speck of an explorer at the Throat.
          type: 'shot',
          wait: true,
          shot: {
            target: organShotTarget,
            framing: { distance: 195, pitch: THREE.MathUtils.degToRad(2.6), yaw: THREE.MathUtils.degToRad(20), fov: 36 },
            blendIn: 3.5,
            hold: 4.5,
            blendOut: 3,
            keepPlayer: 0.15,
          },
        },
        { type: 'sound', id: 'resonate' },
        { type: 'player-confidence', value: 0.4 },
        { type: 'milestone', id: 'ch2-amphitheatre' },
        { type: 'wait', seconds: 5 },
        line(SAY.song, 5),
      ],
    },
    {
      id: 'ch2-found-mural',
      when: { type: 'interact', id: 'ch2-niche' },
      do: [
        { type: 'player-action', action: 'inspect', wait: true },
        { type: 'sound', id: 'resonate' },
        { type: 'call', fn: () => mural.prop.play() },
        { type: 'flag', flag: 'ch2-found-mural' },
      ],
    },
    {
      id: 'ch2-found-pillar',
      when: { type: 'interact', id: 'ch2-singing-pillar' },
      do: [
        { type: 'player-action', action: 'inspect', wait: true },
        { type: 'sound', id: 'resonate' },
        { type: 'call', fn: () => beginSinging() },
        { type: 'flag', flag: 'ch2-found-pillar' },
        { type: 'cloth-react', kind: 'attend', target: groundAt(MOUTH.x, MOUTH.z, 2) },
      ],
    },
    {
      id: 'ch2-song',
      when: { type: 'flag', flag: 'ch2-door-open' },
      do: [
        { type: 'music', intensity: 0.9, blend: 3 },
        { type: 'shot', wait: false, shot: { target: cliff.anchor('door').add(new THREE.Vector3(0, 6, 0)), framing: { distance: 36, pitch: 0.16, yaw: 0.35, fov: 40 }, blendIn: 1.8, hold: 5.4, blendOut: 2.6, keepPlayer: 0.2 } },
        { type: 'wait', seconds: 2.4 },
        { type: 'gust', power: 0.8, duration: 5, heading: NORTH },
        { type: 'sound', id: 'reveal' },
        { type: 'wait', seconds: 4 },
        line(SAY.open),
      ],
    },
    {
      id: 'ch2-exit',
      when: { type: 'flag', flag: 'ch2-through-door' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'milestone', id: 'ch2-complete' },
        { type: 'complete-chapter', next: 'silent-architecture' },
      ],
    },
  ];

  // ------------------------------------------------------------ update
  const update = (dt: number, elapsed: number): void => {
    // The light he came through dies away once he has walked clear of it.
    const arrived = ctx.story.hasMilestone('ch2-arrived');
    if (gateLight < 0) gateLight = arrived ? 0 : 1;
    if (arrived) gateLight = Math.max(0, gateLight - dt / 6);
    lightWall.setAmount(gateLight);
    for (let i = 0; i < animated.length; i++) animated[i].update?.(dt, elapsed);
    doorShaft.update(dt, elapsed);
    streamers.update(dt, ctx.wind.uniforms.uWindStrength.value);

    // --- the slopes, the gaps, the small animals
    push.set(0, 0, 0);
    slide.update(dt, elapsed, push);
    let caught = 0;
    for (const jet of jets) {
      jet.update(dt, push);
      caught = Math.max(caught, jet.onPlayer);
    }
    ctx.player.stormExposure += (caught - ctx.player.stormExposure) * Math.min(1, dt * 7);
    if (caught > 0.5 && !gustSaid) {
      gustSaid = true;
      say(SAY.gusts, 5);
    }
    creatures.update(dt, elapsed);
    if (creatures.startled > 0) {
      ctx.audio.play('cloth-release', { position: creatures.where, volume: 0.35 });
      if (!creatureSaid) {
        creatureSaid = true;
        say(SAY.creatures);
      }
    }
    scrap.update(dt, elapsed);

    // Visible state follows the story flags idempotently, so a restored save looks right.
    const story = ctx.story;

    // --- the song and the door
    const p = ctx.player.position;
    if (story.getFlag('ch2-door-open') && !organ.solved) organ.setOpen();
    if (state.organDone) organ.wake();
    organ.update(dt, elapsed, p.z < -372 && !ctx.camera.inShot);
    if (organ.solved && !story.getFlag('ch2-door-open')) story.setFlag('ch2-door-open');
    if (state.organDone) {
      GREAT.forEach((pipe, i) => {
        greatGlow[i] = Math.max(ORGAN_REST, greatGlow[i] - dt * 0.7);
        cliff.prop.setPipeGlow(pipe, greatGlow[i]);
      });
      cliff.prop.setDoorGlow(0.25 + 0.9 * organ.open);
      doorShaft.intensity = 0.95 * organ.open;
    }
    if (doorSolid && organ.open > 0.75) {
      doorSolid = false;
      ctx.collision.remove(DOOR_COLLIDER.id);
    }
    if (organ.open > 0.75 && Math.hypot(p.x - DOOR_ZONE.x, p.z - DOOR_ZONE.z) < 5) story.setFlag('ch2-through-door');
    const vaneTurned = story.getFlag('ch2-vane-turned');
    const passageOpen = story.getFlag('ch2-passage-open');
    if (vaneTurned && !state.vaneStarted) restoreVane();
    if (passageOpen && !state.plugStarted) restorePassage();
    if (passageOpen && vaneInteract.enabled) vaneInteract.enabled = false;
    if (story.getFlag('ch2-organ-awake') && !state.organStarted) restoreOrgan();
    if (story.getFlag('ch2-found-pillar')) {
      if (!state.singStarted) restoreSinging();
      if (pillarInteract.enabled) pillarInteract.enabled = false;
    }
    if (!state.muralFound && story.getFlag('ch2-found-mural')) {
      state.muralFound = true;
      mural.prop.setFound();
      nicheInteract.enabled = false;
    }

    // --- the Vane grinds round, a little past its stop and back
    if (state.vaneStarted && !state.vaneDone) {
      state.vaneClock += dt;
      const t = clamp01(state.vaneClock / VANE_TIME);
      vane.prop.setAngle(easeInOutCubic(t) + 0.05 * Math.sin(Math.PI * clamp01((t - 0.75) / 0.25)));
      vane.prop.setLit(smoothstep(0.25, 1, t));
      if (t >= 1) {
        state.vaneDone = true;
        vane.prop.setAngle(1);
        vane.prop.setLit(1);
      }
    }
    // --- the plug blasts out north; the way opens when most of it has gone
    if (state.plugStarted && !state.plugDone) {
      state.plugClock += dt;
      const t = clamp01((state.plugClock - PLUG_DELAY) / PLUG_TIME);
      plug.prop.setCleared(t);
      if (t > 0.85) openPassage();
      if (t >= 1) state.plugDone = true;
    }

    // --- the Organ Cliff speaks, from the wings to the middle
    if (state.organStarted && !state.organDone) {
      state.organClock += dt;
      const pairs = Math.ceil(pipeCount / 2);
      const due = Math.min(pairs, Math.floor((state.organClock - ORGAN_DELAY) / ORGAN_STEP) + 1);
      while (state.organSpoken < due) {
        const k = state.organSpoken++;
        const mirror = pipeCount - 1 - k;
        pipeGlow[k] = 1.35;
        pipeGlow[mirror] = 1.35;
        const mouth = cliff.toWorld(cliff.prop.mouths[k], scratch);
        ctx.audio.play('pipe', { position: mouth, volume: 0.42, pitch: ORGAN_PITCH[Math.min(k, ORGAN_PITCH.length - 1)] });
      }
      let settled = state.organSpoken >= pairs;
      for (let i = 0; i < pipeCount; i++) {
        const spoken = Math.min(i, pipeCount - 1 - i) < state.organSpoken;
        if (!spoken) continue;
        pipeGlow[i] = Math.max(ORGAN_REST, pipeGlow[i] - dt * 0.42);
        if (pipeGlow[i] > ORGAN_REST + 0.01) settled = false;
        cliff.prop.setPipeGlow(i, pipeGlow[i]);
      }
      const swell = smoothstep(0, pairs, state.organSpoken);
      cliff.prop.setDoorGlow(0.5 - 0.25 * swell);
      doorShaft.intensity = 0;
      if (settled) restoreOrgan();
    }

    // --- the Singing Pillar and its three answers
    if (state.singStarted && !state.singDone) {
      state.singClock += dt;
      while (state.singSpoken < voices.length && state.singClock >= VOICE_TIMES[state.singSpoken]) {
        const k = state.singSpoken++;
        voiceGlow[k] = 1.35;
        ctx.audio.play('pipe', { position: voicePositions[k], volume: 0.55, pitch: VOICE_PITCH[k] });
      }
      let settled = state.singSpoken >= voices.length;
      for (let i = 0; i < state.singSpoken; i++) {
        voiceGlow[i] = Math.max(VOICE_REST, voiceGlow[i] - dt * 0.4);
        if (voiceGlow[i] > VOICE_REST + 0.01) settled = false;
        voices[i].setGlow(voiceGlow[i]);
      }
      if (settled) state.singDone = true;
    } else if (!state.singStarted) {
      // proximity glow and the gust-whistle on the bores of the Singing Pillar
      state.whistle = Math.max(0, state.whistle - dt * 0.9);
      voices[0].setGlow(Math.max(pillarHighlight.value * 0.7, state.whistle * 0.5));
    }
  };

  const dispose = (): void => {
    stopListening();
    ctx.player.stormExposure = 0;
    push.set(0, 0, 0);
    for (const id of colliderIds) ctx.collision.remove(id);
    colliderIds.length = 0;
    for (const zone of windZones) ctx.wind.removeZone(zone.id);
    ctx.wind.removeZone(chokeFunnel.id);
    ctx.wind.removeZone(throatFunnel.id);
    for (const item of disposables) item.dispose();
    disposables.length = 0;
    animated.length = 0;
    group.clear();
  };

  const chapter: ChapterInstance & { readonly stats: { terrainTriangles: number; terrainChunks: number; rockTriangles: number } } = {
    id: 'red-canyons',
    title: 'The Red Canyons',
    group,
    terrain,
    spawn: { position: spawnPosition, heading: SPAWN.heading },
    route,
    windProfile: WIND_DESERT,
    windZones,
    atmosphere: ATMOSPHERE,
    interactables: [vaneInteract, nicheInteract, pillarInteract, scrap.interactable, ...organ.interactables],
    zones,
    storyBeats,
    cameraInterests,
    cameraFraming: { distance: 32 },
    bounds: BOUNDS,
    update,
    dispose,
    stats: {
      terrainTriangles: terrain.triangleCount,
      terrainChunks: terrain.chunkCount,
      rockTriangles: desert.triangleCount + far.triangleCount + canyon.triangleCount,
    },
  };
  return chapter;
};
