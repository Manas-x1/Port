/**
 * Chapter IV — The Forgotten City.
 * On foot there is no wind to lift him: he climbs with his hands and leans on what will move.
 * He crosses the tower tops on gathered wind, at his strongest; then, in mid-leap, the cape snags on a spire,
 * rips in two and he falls into the streets. Half a cape holds no wind. Lamps light by themselves and lead
 * him through the fog on foot: it was the wind, all along. At the well he ties the halves together, and the
 * wind throws him back up over the city.
 */
import * as THREE from 'three';
import type { AtmosphereProfile, ChapterFactory, ChapterInstance, Interactable, ITerrain, StoryAction, StoryBeat, WindProfile } from '../core/types';
import { TAU, createRng } from '../core/math';
import { PALETTE } from '../core/palette';
import { ATMOSPHERE_PRESETS } from '../effects/AtmospherePresets';
import { chapterCard } from '../narrative/cards';
import { HookSwing } from '../world/CapeFlight';
import { createScrap } from '../world/CapeHistory';
import { instanceModel, model, type ModelPlacement } from '../world/ModelLibrary';
import { PushBlock } from '../world/PushBlock';
import { CrumblingBridge, FailingBeam, LitWindow, Rubble } from '../world/props/CityProps';
import { bake, createWindFountain, deadCloth, hook, part, skeleton, stoneMaterial, tapered } from '../world/props/TempleProps';

const P = PALETTE.forgottenCity;
const NORTH = Math.PI;
const PIT = -46;

/** Floors: x0, x1, z0 (south), z1 (north), height. First the roofs, then the streets, then the last tower. */
const FLOORS: readonly (readonly [number, number, number, number, number])[] = [
  [-13, 13, 24, -14, 30],
  [-6, 6, -23, -36, 30],
  [2, 14, -45, -57, 31],
  [-8, 5, -66, -79, 32.5],
  [-9, 9, -89, -111, 32.5],
  [-22, 22, -148, -268, 0],
  [-11, 11, -340, -364, 34],
];
/** Walls across the streets: one he can climb, one he cannot, and one he needs something to stand on for. */
const WALLS: readonly (readonly [number, number, number, number, number])[] = [
  [6, 22, -181, -183, 1.7],
  [-22, -6, -178, -180, 3.7],
  [-15, 22, -233, -235, 3.4],
];
/** The block that stands him up to the last wall: from, to, half width, height. */
const BLOCK = { x: -7, from: -225.5, to: -231.9, half: 1.05, height: 1.7 };
/** Where the people are, or were: x, z, which way the window looks. */
const WINDOWS = [
  [-19.6, -166, 1.35, 'one'],
  [-0.5, -176.3, 0.16, 'wave'],
  [-20, -199, 1.3, 'child'],
  [-18.4, -222.2, 0.55, 'pair'],
  [-13, -249.6, 0.7, 'one'],
] as const;
/** Bridges over two of the gaps between the roofs. */
const BRIDGES = [
  [3.6, 30, -36, 3.6, 31, -45, 2.3],
  [-2, 32.5, -79, -2, 32.5, -89, 2.3],
] as const;
/** The fall: how far down he gets a hand to something, and for how long it holds. */
const GRABS = [
  { y: 24.6, hold: 1.15 },
  { y: 14.4, hold: 0.85 },
] as const;
/** Something to swing from on the last flight. */
const HOOKS = [new THREE.Vector3(1, 51.5, -301.5), new THREE.Vector3(-2.5, 51, -327)];
const CLIMB = 1.9;
const STREET = FLOORS[5];
const FOUNTAINS: readonly (readonly [number, number])[] = [[0, -6], [0, -30], [8, -51], [-2, -73], [0, -100]];
/** The spire that takes the cape. */
const SPIRE = new THREE.Vector3(1.5, 37.2, -120);
/** Where he hangs, on the open side of the spire. */
const HANG = { x: SPIRE.x, z: SPIRE.z + 0.62 };
const LANDING = { x: 0, z: -156 };
/** The lamps that light by themselves, in the order they do. */
const TRAIL: readonly (readonly [number, number])[] = [[4, -165], [12, -175], [11, -189], [0, -197], [-11, -205], [-12, -219], [-2, -229], [7, -239], [2, -250]];
const WELL = { x: 0, z: -259 };
/** Rising air for the last flight: x, z, and how high it carries. */
const DRAUGHTS: readonly (readonly [number, number, number])[] = [[WELL.x, WELL.z, 47], [5, -288, 49], [-4, -315, 50]];
const DRAUGHT_RADIUS = 4.6;
const MAX_CHARGES = 3;
const LEAP = 11.6;
const GLIDE = 1.7;

const SAY = {
  arrive: 'A whole city. Nobody home.',
  lamps: 'They light when we pass.',
  bridge: 'Do not stop. Do not stop.',
  slip: 'Hold. Please hold.',
  window: 'Someone is home.',
  nobody: 'No. Nobody.',
  hands: 'No wind to lift me. Hands, then.',
  block: 'Too high. But this one has been moved before.',
  fallen: 'It tore. Half of it is gone.',
  alone: 'Nothing left to hold the wind.',
  lamp: 'That one lit by itself.',
  wind: 'It was never the cloth. It was the wind.',
  bones: 'This one stopped following.',
  half: 'The other half.',
  tied: 'There. It will hold.',
  rise: 'Step into the wind. Hold Space to ride it.',
  over: 'I walked all of that.',
} as const;

const AIR: WindProfile = { direction: NORTH, strength: 0.3, gustiness: 0.35, gustInterval: [8, 15], turbulence: 0.35 };
const ATMOSPHERE: AtmosphereProfile = { ...ATMOSPHERE_PRESETS['forgotten-city'], fogDensity: 0.0046, contrast: 1.12, bloom: 0.5, hemiIntensity: 1.5 };
/** Down in the streets: closer, darker, so every lamp matters. */
const STREETS: Partial<AtmosphereProfile> = { fogDensity: 0.0118, exposure: 0.9, hemiIntensity: 1.15, vignette: 0.46, fogColor: 0x8d8494, skyHorizon: 0x8d8494, skyBottom: 0x8d8494 };
const ABOVE: Partial<AtmosphereProfile> = { fogDensity: 0.0038, exposure: 1.08, hemiIntensity: 1.6, vignette: 0.28, sunDisc: 0.5, fogColor: P.fog, skyHorizon: 0xe6cfc0, skyBottom: P.fog };

const line = (text: string, duration = 4.5): StoryAction => ({ type: 'card', subtitle: text, style: 'line', duration });

function floorAt(x: number, z: number): number {
  let y = PIT;
  for (const [x0, x1, z0, z1, h] of FLOORS) if (x >= x0 && x <= x1 && z <= z0 && z >= z1 && h > y) y = h;
  for (const [x0, x1, z0, z1, h] of WALLS) if (x >= x0 && x <= x1 && z <= z0 && z >= z1 && h > y) y = h;
  return y;
}

export const createForgottenCity: ChapterFactory = (ctx): ChapterInstance => {
  const group = new THREE.Group();
  const disposables: { dispose(): void }[] = [];
  const colliderIds: string[] = [];
  const addBox = (id: string, x: number, z: number, halfX: number, halfZ: number, top: number, rotation = 0): void => {
    colliderIds.push(`ch4:${id}`);
    ctx.collision.add({ id: `ch4:${id}`, kind: 'box', x, z, halfX, halfZ, rotation, top });
  };
  const at = (x: number, z: number, lift = 0): THREE.Vector3 => new THREE.Vector3(x, floorAt(x, z) + lift, z);
  const say = (text: string, duration = 4.5): void => ctx.events.emit('story:card', { subtitle: text, style: 'line', duration });

  // --------------------------------------------------------------- city
  const rng = createRng(4404);
  const still = new THREE.Group();
  const walls = [0x4a4953, 0x55545f, 0x5f5d69, 0x514b59].map(stoneMaterial);
  const roof = stoneMaterial(0x77737f);
  const paving = [0x6c6874, 0x726e7a, 0x66626d].map(stoneMaterial);
  const pale = stoneMaterial(0x9a94a0);
  const bronze = new THREE.MeshStandardMaterial({ color: 0x7c6846, roughness: 0.65, flatShading: true });
  const bone = stoneMaterial(0xcfc7b6);
  const gear = stoneMaterial(0x26252c);
  const lit: [number, number, number, number][] = [];
  const towerModels = ['ch4/tower-a', 'ch4/tower-b', 'ch4/tower-c', 'ch4/tower-d'].filter((id) => model(id));
  const towerPlaces = new Map<string, ModelPlacement[]>();
  /** Shows a Blender model at each place; false = there is none, build it here instead. */
  const useModel = (id: string, places: readonly ModelPlacement[], shadows = true): boolean => {
    const copies = instanceModel(id, places, shadows);
    if (!copies) return false;
    group.add(copies.group);
    disposables.push(copies);
    return true;
  };
  let towers = 0;

  /** A windowless tower: set back once or twice, notched, with a few lights left on. */
  const tower = (x: number, z: number, w: number, d: number, top: number, foot = PIT, lights = 3): void => {
    const h = top - foot;
    const wall = walls[Math.floor(rng() * walls.length)];
    const step = 0.62 + rng() * 0.2;
    const lean = rng() - 0.5;
    const cap = rng() < 0.5 ? 4 + rng() * 9 : 0;
    if (towerModels.length > 0) {
      // The models are 16 x 100 x 16; quarter turns keep the same few from looking alike.
      const id = towerModels[(towers * 7 + (towers >> 2)) % towerModels.length];
      const quarter = towers++ % 4;
      const [sx, sz] = quarter % 2 ? [d, w] : [w, d];
      const list = towerPlaces.get(id) ?? [];
      list.push({ position: new THREE.Vector3(x, foot, z), rotation: quarter * Math.PI * 0.5, scale: new THREE.Vector3(sx / 16, h / 100, sz / 16) });
      towerPlaces.set(id, list);
    } else {
      still.add(part(tapered(w, d, w * 0.96, d * 0.96, h * step), wall, x, foot, z));
      still.add(part(tapered(w * 0.86, d * 0.86, w * 0.8, d * 0.8, h * (1 - step)), wall, x + lean * w * 0.08, foot + h * step, z));
      if (cap) still.add(part(tapered(w * 0.3, d * 0.3, w * 0.22, d * 0.22, cap), wall, x + w * 0.16, top, z - d * 0.1));
    }
    for (let i = 0; i < lights; i++) if (rng() < 0.55) lit.push([x + w * 0.5 + 0.06, foot + h * (0.45 + rng() * 0.5) * step, z + (rng() - 0.5) * d * 0.7, 0.16]);
  };

  FLOORS.forEach(([x0, x1, z0, z1, h], index) => {
    const w = x1 - x0;
    const d = z0 - z1;
    const street = FLOORS[index] === STREET;
    const under = { position: new THREE.Vector3((x0 + x1) / 2, PIT, (z0 + z1) / 2), scale: new THREE.Vector3(w / 16, (h - PIT - 0.35) / 100, d / 16) };
    if (street || !useModel('ch4/base', [under], false)) still.add(part(tapered(w * 0.94, d * 0.94, w, d, h - PIT - 0.35), walls[index % 4], (x0 + x1) / 2, PIT, (z0 + z1) / 2));
    for (let z = z0; z > z1 + 0.3; ) {
      const depth = Math.min((street ? 2.4 : 1.9) + rng() * 1.2, z - z1);
      for (let x = x0; x < x1 - 0.3; ) {
        const width = Math.min(2 + rng() * 2.4, x1 - x);
        const lip = !street && (z - depth < z1 + 0.5 || z > z0 - 0.5);
        if (rng() > (lip ? 0.3 : 0.012)) {
          still.add(part(new THREE.BoxGeometry(width - 0.05, 0.4, depth - 0.05), street ? paving[Math.floor(rng() * 3)] : roof, x + width / 2, h - 0.2 - rng() * 0.03, z - depth / 2));
        }
        x += width;
      }
      z -= depth;
    }
    if (!street) still.add(part(new THREE.BoxGeometry(w + 0.6, 0.9, d + 0.6), walls[(index + 1) % 4], (x0 + x1) / 2, h - 0.95, (z0 + z1) / 2));
  });

  // Towers standing in the fog: tall to the west and north, low on the camera's side.
  for (let i = 0; i < 30; i++) {
    const z = 30 - i * 13.5;
    const w = 13 + rng() * 9;
    tower(-34 - rng() * 6, z, w, w * 0.9, 34 + rng() * rng() * 60, PIT, 4);
    const far = 14 + rng() * 12;
    tower(-64 - rng() * 14, z + 5, far, far, 40 + rng() * 70, PIT, 2);
    const low = 12 + rng() * 10;
    if (i % 2) tower(40 + rng() * 10, z, low, low, (z < -130 ? -14 : 2) + rng() * 10, PIT, 2);
    if (i % 3 === 0) tower(74 + rng() * 20, z - 3, low + 4, low + 4, 6 + rng() * 16, PIT, 2);
  }
  for (let i = 0; i < 9; i++) tower(-44 + i * 12 + rng() * 5, -392 - rng() * 30, 14 + rng() * 8, 14, 44 + rng() * 70, PIT, 3);

  // The slab that hangs over everything, held by cables.
  const slabs = [[12, 66, -300, 64, 108, 10], [-78, 74, -250, 13, 42, 13], [92, 58, -270, 10, 26, 10]] as const;
  const slabPlaces = slabs.map(([x, y, z, w, h, d]) => ({ position: new THREE.Vector3(x, y, z), scale: new THREE.Vector3(w / 64, h / 108, d / 10) }));
  if (!useModel('ch4/slab', slabPlaces, false)) for (const [x, y, z, w, h, d] of slabs) still.add(part(tapered(w, d, w, d, h), pale, x, y, z));
  for (const [id, places] of towerPlaces) useModel(id, places, false);
  for (const [ax, ay, bx, by, bz] of [[-20, 70, -66, 46, -210], [44, 70, 80, 10, -205], [-20, 110, -74, 60, -290], [44, 110, 90, 14, -300]] as const) {
    const a = new THREE.Vector3(ax, ay, -299);
    const b = new THREE.Vector3(bx, by, bz);
    const sag = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, -7, 0));
    still.add(part(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, sag, b), 24, 0.14, 4), walls[3]));
  }

  // The spire.
  const spire = part(new THREE.CylinderGeometry(0.16, 2.2, 88, 6), walls[0], SPIRE.x - 0.4, SPIRE.y - 43, SPIRE.z - 0.6);
  still.add(spire, hook(bronze, SPIRE.x - 0.4, SPIRE.y + 0.2, SPIRE.z - 0.5, 1));

  // The walls across the streets, course by course, with a few stones gone from the top.
  for (const [x0, x1, z0, z1, h] of WALLS) {
    const rows = Math.round(h / 0.57);
    for (let row = 0; row < rows; row++) {
      for (let x = x0 - (row % 2) * 0.6; x < x1 - 0.2; ) {
        const w = Math.min(1 + rng() * 0.9, x1 - x);
        const start = Math.max(x, x0);
        const out = rng() * 0.12;
        const width = x + w - start;
        if (width > 0.15) still.add(part(new THREE.BoxGeometry(width - 0.035, h / rows - 0.02, z0 - z1 + out), walls[Math.floor(rng() * 4)], start + width / 2, (row + 0.5) * (h / rows), (z0 + z1) / 2));
        x += w;
      }
    }
  }
  // Worn into the paving in front of the last one: the groove the block runs in.
  still.add(part(new THREE.BoxGeometry(1.5, 0.05, 8.4), walls[0], BLOCK.x, 0.01, (BLOCK.from + BLOCK.to) / 2));
  // Cables for the last flight to swing from.
  for (const h of HOOKS) {
    const a = new THREE.Vector3(h.x - 34, h.y + 9, h.z - 5);
    const b = new THREE.Vector3(h.x + 36, h.y + 7, h.z + 3);
    // the control point that makes the cable pass through the hook at its lowest
    const sag = h.clone().add(new THREE.Vector3(0, 0.75, -0.85)).multiplyScalar(2).sub(a.clone().add(b).multiplyScalar(0.5));
    still.add(part(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(a, sag, b), 24, 0.1, 4), walls[3]));
    still.add(hook(bronze, h.x, h.y + 0.7, h.z - 0.85, 0.9));
  }

  // The streets: low broken houses that bend the way he has to go.
  const blocks: readonly (readonly [number, number, number, number, number])[] = [
    [-9, -168, 18, 6, 4.2], [0, -181, 12, 8, 3.2], [-15, -187, 9, 12, 5.5], [17, -204, 12, 10, 2.6], [4, -211, 13, 9, 3],
    [-19, -232, 8, 18, 6], [13, -224, 12, 8, 2.8], [-6, -241, 9, 8, 3.4], [17, -250, 9, 12, 2.6], [-16, -258, 11, 10, 5],
  ];
  const houses = useModel(
    'ch4/house',
    blocks.map(([x, z, w, d, h], i) => ({ position: new THREE.Vector3(x, 0, z), rotation: (i % 2) * Math.PI, scale: new THREE.Vector3(w / 10, h / 3.4, d / 8) })),
  );
  blocks.forEach(([x, z, w, d, h], i) => {
    if (!houses) still.add(part(tapered(w, d, w * 0.95, d * 0.93, h), walls[i % 4], x, 0, z), part(tapered(w * 0.5, d * 0.6, w * 0.4, d * 0.5, h * 0.45), walls[(i + 1) % 4], x - w * 0.18, h, z));
    addBox(`block${i}`, x, z, w / 2, d / 2, h);
  });
  for (let i = 0; i < 46; i++) {
    const size = 0.2 + rng() * rng() * 0.9;
    const rock = part(new THREE.DodecahedronGeometry(size, 0), roof, -20 + rng() * 40, size * 0.35, -150 - rng() * 112);
    rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
    still.add(rock);
  }
  // Someone who sat down where the lamps were still dark.
  const bonesModel = model('shared/skeleton-sitting');
  const bones = bonesModel ?? skeleton('sitting', bone, gear);
  bones.position.set(15.2, 0, -184.5);
  bones.rotation.y = -1.1;
  (bonesModel ? group : still).add(bones);

  // Where the scrap hangs: an empty lamp hook in the dark west end, off the way the lamps go.
  still.add(part(tapered(0.5, 0.5, 0.24, 0.24, 2.6), walls[0], -19.6, 0, -211.5), hook(bronze, -19.6, 2.5, -211.5, 0.55));

  const baked = bake(still);
  group.add(baked.group);
  disposables.push(baked);

  // ----------------------------------------------------- what moves, breaks or was never there
  const loose = stoneMaterial(0x6d6875);
  const rubble = new Rubble(0x6d6875);
  group.add(rubble.mesh);
  const bridges = BRIDGES.map(([ax, ay, az, bx, by, bz, w], i) => new CrumblingBridge(new THREE.Vector3(ax, ay, az), new THREE.Vector3(bx, by, bz), w, loose, 440 + i));
  const beams = GRABS.map((g, i) => new FailingBeam(loose, new THREE.Vector3(SPIRE.x - 0.3 + i * 0.25, g.y + 2.02, SPIRE.z - 2.3), i * -0.09));
  const windows = WINDOWS.map(([x, z, yaw, who], i) => {
    const w = new LitWindow(walls[(i + 1) % 4], who, 460 + i);
    w.object.position.set(x, 0, z);
    w.object.rotation.y = yaw;
    addBox(`window${i}`, x, z, 3, 0.45, 6, yaw);
    return { w, x, z };
  });
  const stand = new THREE.Group();
  const courses = part(tapered(BLOCK.half * 2, BLOCK.half * 2, BLOCK.half * 1.94, BLOCK.half * 1.94, BLOCK.height), loose);
  const band = part(new THREE.BoxGeometry(BLOCK.half * 2 + 0.08, 0.2, BLOCK.half * 2 + 0.08), walls[1], 0, BLOCK.height * 0.72, 0);
  stand.add(courses, band);
  const block = new PushBlock(ctx, { id: 'ch4-block', object: stand, from: new THREE.Vector3(BLOCK.x, 0, BLOCK.from), to: new THREE.Vector3(BLOCK.x, 0, BLOCK.to), half: BLOCK.half, height: BLOCK.height });
  const scrap = createScrap(ctx, 4, new THREE.Vector3(-19.6, 2.15, -210.9));
  const swing = new HookSwing(ctx, group, HOOKS);
  group.add(stand, scrap.object, ...bridges.map((b) => b.object), ...beams.map((b) => b.object), ...windows.map((w) => w.w.object));
  disposables.push(rubble, scrap, swing, ...bridges, ...beams, ...windows.map((w) => w.w), { dispose: () => (loose.dispose(), courses.geometry.dispose(), band.geometry.dispose()) });
  /** The floor as it is right now, broken bridges and moved block included. */
  const groundAt = (x: number, z: number): number => {
    let y = Math.max(floorAt(x, z), block.topAt(x, z));
    for (const b of bridges) y = Math.max(y, b.topAt(x, z));
    return y;
  };

  // -------------------------------------------------------------- lights
  const warm = new THREE.Color(P.light);
  const speckMaterial = new THREE.MeshBasicMaterial({ color: warm.clone().multiplyScalar(2.4), toneMapped: false });
  const speckGeometry = new THREE.BoxGeometry(1, 1.7, 1);
  for (let i = 0; i < 46; i++) lit.push([-21 + rng() * 60, PIT + 14 + rng() * 14, 10 - rng() * 140, 0.35]);
  const specks = new THREE.InstancedMesh(speckGeometry, speckMaterial, lit.length);
  lit.forEach(([x, y, z, size], i) => specks.setMatrixAt(i, new THREE.Matrix4().makeScale(size, size, size).setPosition(x, y, z)));
  specks.computeBoundingSphere();
  group.add(specks);
  disposables.push({ dispose: () => (speckGeometry.dispose(), speckMaterial.dispose(), specks.dispose()) });

  interface Lamp {
    x: number;
    z: number;
    /** Position on the trail, or -1 for the lamps on the roofs. */
    order: number;
    glow: number;
    on: boolean;
    flame: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  }
  const postGeometry = tapered(0.6, 0.6, 0.3, 0.3, 4.4);
  const flameGeometry = new THREE.IcosahedronGeometry(0.4, 1);
  const postMaterial = stoneMaterial(0x3c3a44);
  disposables.push({ dispose: () => (postGeometry.dispose(), flameGeometry.dispose(), postMaterial.dispose()) });
  const lamp = (x: number, z: number, order: number): Lamp => {
    const post = model('ch4/lamp') ?? part(postGeometry, postMaterial);
    post.position.copy(at(x, z));
    const material = new THREE.MeshBasicMaterial({ color: 0x2c2a30, toneMapped: false });
    const flame = new THREE.Mesh(flameGeometry, material);
    flame.position.copy(at(x, z, 4.85));
    group.add(post, flame);
    disposables.push(material);
    addBox(`lamp${x}${z}`, x, z, 0.35, 0.35, 5);
    return { x, z, order, glow: 0, on: false, flame };
  };
  const lamps: Lamp[] = [
    ...([[-9, 8], [9, -10], [-4.6, -25], [4.6, -34], [12.6, -47], [3.4, -55], [-6.6, -68], [3.6, -77], [-7.5, -92], [7.5, -108]] as const).map(([x, z]) => lamp(x, z, -1)),
    ...TRAIL.map(([x, z], i) => lamp(x, z, i)),
  ];
  // Three travelling lights stand in for all of them.
  const lampLights = [0, 1, 2].map(() => {
    const l = new THREE.PointLight(P.light, 0, 30, 1.5);
    group.add(l);
    return l;
  });

  // ------------------------------------------------------------ the air
  const time = ctx.wind.uniforms.uTime;
  const fountains = FOUNTAINS.map(([x, z]) => {
    const prop = createWindFountain(time);
    prop.object.position.copy(at(x, z));
    group.add(prop.object);
    disposables.push(prop);
    return { prop, x, z, flow: 0 };
  });
  const draughts = DRAUGHTS.map(([x, z, top]) => {
    const prop = createWindFountain(time);
    const foot = z === WELL.z ? 0 : 4;
    prop.object.position.set(x, foot, z);
    prop.object.scale.set(DRAUGHT_RADIUS / 1.5, (top - foot) / 6.2, DRAUGHT_RADIUS / 1.5);
    // only the air is tall: the ring in the ground keeps its thickness
    for (const ring of [...prop.object.children.slice(0, 3), ...prop.object.children.filter((c) => c.name.startsWith('model:'))]) {
      ring.scale.y = 6.2 / (top - foot);
      ring.position.y *= ring.scale.y;
    }
    prop.object.visible = false;
    group.add(prop.object);
    disposables.push(prop);
    return { prop, x, z, top };
  });

  const mistGeometry = new THREE.PlaneGeometry(300, 480).rotateX(-Math.PI / 2);
  const mistMaterial = new THREE.MeshBasicMaterial({ color: 0xa79eac, transparent: true, opacity: 0.3, depthWrite: false, fog: true });
  for (let i = 0; i < 5; i++) {
    const mist = new THREE.Mesh(mistGeometry, mistMaterial);
    mist.position.set(0, 11 - i * 6, -170);
    mist.renderOrder = 1 + (4 - i) * 0.1;
    group.add(mist);
    if (i < 2) mist.position.z = 104; // only under the roofs: the streets keep their own fog
  }
  disposables.push({ dispose: () => (mistGeometry.dispose(), mistMaterial.dispose()) });

  // The half that stayed on the spire, and later lies by the well.
  const halfCape = deadCloth(44, 0xc2261c, true);
  halfCape.material = new THREE.MeshStandardMaterial({ color: 0xc2261c, emissive: 0x5a0f0a, roughness: 1, side: THREE.DoubleSide, flatShading: true });
  halfCape.scale.set(1.1, 0.62, 1);
  halfCape.visible = false;
  group.add(halfCape);
  const halfOnGround = deadCloth(45, 0xc2261c, false);
  (halfOnGround.material as THREE.MeshStandardMaterial).emissive.set(0x5a0f0a);
  halfOnGround.position.copy(at(WELL.x + 3.6, WELL.z + 4.6));
  halfOnGround.scale.set(1.15, 1, 0.75);
  halfOnGround.rotation.y = 0.8;
  halfOnGround.visible = false;
  group.add(halfOnGround);
  disposables.push({
    dispose: () => {
      for (const m of [halfCape, halfOnGround]) {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      }
    },
  });

  const wispMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xd8f4f0).multiplyScalar(1.7), toneMapped: false });
  const wispGeometry = new THREE.TorusGeometry(0.62, 0.016, 4, 22, 1.5).rotateX(Math.PI / 2);
  const wisps = Array.from({ length: MAX_CHARGES }, () => {
    const m = new THREE.Mesh(wispGeometry, wispMaterial);
    m.visible = false;
    group.add(m);
    return m;
  });
  disposables.push({ dispose: () => (wispGeometry.dispose(), wispMaterial.dispose()) });

  // --------------------------------------------------------------- state
  const spawnPosition = at(0, 15);
  const checkpoint = spawnPosition.clone();
  const state = { started: false, charges: 0, fillIn: 0, trail: 0, resting: false, falling: false, hanging: false, dropping: false, roofLamps: 0, carried: false, rip: 0, ripTo: 0, dropClock: 0, dropped: 0, seen: 0, said: new Set<string>() };
  const player = ctx.player;
  player.ledges = true;

  const half: Interactable = { id: 'ch4-half', position: at(WELL.x + 3.6, WELL.z + 4.6, 0.3), radius: 2.6, enabled: false, once: true, onInteract: () => undefined };

  const once = (text: string, duration = 4): void => {
    if (state.said.has(text)) return;
    state.said.add(text);
    say(text, duration);
  };
  /** Into the streets, however he gets there. */
  const land = (): void => {
    state.dropping = false;
    player.carriage = 'none';
    checkpoint.copy(at(LANDING.x, LANDING.z));
    player.teleport(checkpoint, NORTH);
    ctx.camera.snap();
  };
  /** Falls, gets a hand to a beam, loses it, twice; then nothing until the dark. */
  const drop = (dt: number): void => {
    state.dropClock += dt;
    player.leap(0);
    const p = player.position;
    let t = state.dropClock;
    let from = SPIRE.y - 3.05;
    player.carriage = 'fall';
    let y = from;
    for (let i = 0; i <= GRABS.length; i++) {
      const g = GRABS[i];
      const depth = g ? from - g.y : 60;
      const seconds = Math.sqrt((2 * depth) / 17);
      if (t < seconds || !g) {
        y = from - 8.5 * t * t;
        break;
      }
      t -= seconds;
      from = g.y;
      y = g.y;
      if (state.dropped === i * 2) {
        state.dropped++;
        ctx.audio.play('cloth-snap', { position: p, volume: 0.8 });
        rubble.burst(beams[i].object.position.clone().add(new THREE.Vector3(0, 0, 2.6)), 6, 0.8);
      }
      if (t < g.hold) {
        player.carriage = 'hang';
        beams[i].strain(t / g.hold);
        y -= 0.45 * (t / g.hold) ** 2 + 0.06 * Math.exp(-t * 6) * Math.sin(t * 30);
        break;
      }
      t -= g.hold;
      from = g.y - 0.45;
      if (state.dropped === i * 2 + 1) {
        state.dropped++;
        beams[i].snap();
        ctx.audio.play('stone-grind', { position: p, volume: 0.6 });
        rubble.burst(beams[i].object.position.clone().add(new THREE.Vector3(0, 0, 1.4)), 14, 1.6);
      }
    }
    p.set(HANG.x + 0.1 * Math.sin(state.dropClock * 5), Math.max(y, 0.5), HANG.z);
  };

  const behind = new THREE.Vector3();
  const hangAt = new THREE.Vector3();
  const onPlayer = (lift: number) => (): THREE.Vector3 => behind.copy(player.position).setY(player.position.y + lift);

  const storyBeats: StoryBeat[] = [
    {
      id: 'ch4-intro',
      when: { type: 'start' },
      do: [
        { type: 'music', intensity: 0.2, blend: 3 },
        { type: 'player-confidence', value: 0.75 },
        // The avenue of towers, and the slab that hangs over all of it.
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(4, 50, -80), framing: { distance: 118, pitch: 0.03, yaw: 0.05, fov: 44 }, blendIn: 0, hold: 6, blendOut: 4 } },
        { type: 'wait', seconds: 1.2 },
        { type: 'milestone', id: 'ch4-arrived' },
        chapterCard('forgotten-city'),
        { type: 'wait', seconds: 5.5 },
        line(SAY.arrive),
        { type: 'music', intensity: 0.45, blend: 8 },
      ],
    },
    { id: 'ch4-lamps', when: { type: 'flag', flag: 'ch4-roof-lamp' }, do: [line(SAY.lamps, 4)] },
    {
      // Caught in mid-air. A breath. Then it gives.
      id: 'ch4-rip',
      when: { type: 'flag', flag: 'ch4-caught' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'music', intensity: 0, blend: 0.6 },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'shot', wait: false, shot: { target: onPlayer(1.7), close: true, framing: { distance: 9, pitch: 0.05, fov: 40 }, blendIn: 0.8, hold: 30 } },
        // it goes thread by thread
        { type: 'wait', seconds: 1.5 },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'call', fn: () => void (state.ripTo = 0.36) },
        line(SAY.slip, 3),
        { type: 'wait', seconds: 1.7 },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'sound', id: 'metal-creak' },
        { type: 'call', fn: () => void (state.ripTo = 0.74) },
        { type: 'wait', seconds: 1.3 },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'flag', flag: 'ch4-ripped' },
        { type: 'call', fn: () => void ((state.hanging = false), (state.dropping = true), (state.dropClock = 0), (state.dropped = 0)) },
        // the camera goes down with him, looking past him into the fog
        { type: 'shot', wait: false, shot: { target: onPlayer(0.4), close: true, framing: { distance: 11.5, pitch: 0.72, fov: 46 }, blendIn: 1.1, hold: 30 } },
        { type: 'wait', seconds: 4.95 },
        { type: 'fade', opacity: 1, seconds: 0.4 },
        { type: 'wait', seconds: 1.2 },
        { type: 'call', fn: (c) => (land(), c.player.setLying()) },
        { type: 'atmosphere', partial: STREETS, blend: 0 },
        { type: 'camera-framing', framing: { distance: 27, pitch: THREE.MathUtils.degToRad(35) }, blend: 0 },
        { type: 'player-confidence', value: 0.1 },
        { type: 'wait', seconds: 1 },
        { type: 'fade', opacity: 0, seconds: 2.6, wait: false },
        { type: 'wait', seconds: 1.6 },
        { type: 'player-action', action: 'wake', wait: true },
        { type: 'milestone', id: 'ch4-fallen' },
        { type: 'player-control', enabled: true },
        line(SAY.fallen, 5),
        { type: 'wait', seconds: 5.5 },
        line(SAY.alone, 4),
      ],
    },
    { id: 'ch4-first-lamp', when: { type: 'flag', flag: 'ch4-lamp-1' }, do: [{ type: 'wait', seconds: 1.2 }, line(SAY.lamp, 4)] },
    { id: 'ch4-bones', when: { type: 'zone', id: 'ch4-bones' }, requiresFlag: 'ch4-ripped', do: [line(SAY.bones)] },
    { id: 'ch4-wind', when: { type: 'flag', flag: 'ch4-lamp-5' }, do: [{ type: 'wait', seconds: 1 }, line(SAY.wind, 6), { type: 'milestone', id: 'ch4-wind' }, { type: 'music', intensity: 0.3, blend: 8 }] },
    { id: 'ch4-see-half', when: { type: 'zone', id: 'ch4-well' }, requiresFlag: 'ch4-ripped', do: [line(SAY.half, 4)] },
    {
      id: 'ch4-mend',
      when: { type: 'interact', id: 'ch4-half' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'shot', wait: false, shot: { target: onPlayer(0.9), close: true, framing: { distance: 7.5, pitch: 0.26, fov: 34 }, blendIn: 1.6, hold: 6, blendOut: 2.2 } },
        { type: 'player-action', action: 'kneel', wait: false },
        { type: 'wait', seconds: 2.6 },
        { type: 'sound', id: 'cloth-release' },
        { type: 'flag', flag: 'ch4-mended' },
      ],
    },
    {
      // Hangs on the flag, not on the touch, so a game left in the middle of it picks up from here.
      id: 'ch4-rise',
      when: { type: 'flag', flag: 'ch4-mended' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'wait', seconds: 1.8 },
        line(SAY.tied, 4),
        { type: 'wait', seconds: 2.6 },
        { type: 'sound', id: 'reveal' },
        { type: 'gust', power: 0.9, duration: 5 },
        { type: 'flag', flag: 'ch4-draught' },
        { type: 'music', intensity: 0.8, blend: 3 },
        { type: 'atmosphere', partial: ABOVE, blend: 7 },
        { type: 'player-confidence', value: 0.9 },
        { type: 'wait', seconds: 1.4 },
        { type: 'milestone', id: 'ch4-mended' },
        { type: 'camera-framing', framing: { distance: 46, pitch: THREE.MathUtils.degToRad(26) }, blend: 5 },
        { type: 'player-control', enabled: true },
        line(SAY.rise, 7),
      ],
    },
    { id: 'ch4-over', when: { type: 'flag', flag: 'ch4-aloft' }, do: [{ type: 'wait', seconds: 1.5 }, line(SAY.over, 5)] },
    {
      id: 'ch4-exit',
      when: { type: 'zone', id: 'ch4-exit' },
      requiresFlag: 'ch4-mended',
      do: [
        { type: 'player-control', enabled: false },
        { type: 'milestone', id: 'ch4-complete' },
        { type: 'player-walk', target: at(0, -361), wait: false },
        { type: 'wait', seconds: 2 },
        { type: 'complete-chapter', next: 'white-fields', through: 'light' },
      ],
    },
  ];

  storyBeats.push(
    { id: 'ch4-wall', when: { type: 'zone', id: 'ch4-wall' }, requiresFlag: 'ch4-ripped', do: [line(SAY.hands, 4)] },
    { id: 'ch4-block', when: { type: 'zone', id: 'ch4-block' }, requiresFlag: 'ch4-ripped', do: [line(SAY.block, 5)] },
  );

  const terrain: ITerrain = { heightAt: groundAt, normalAt: (_x, _z, out) => out.set(0, 1, 0), surfaceAt: () => 'stone' };

  const fallen = async (): Promise<void> => {
    state.falling = true;
    player.controlEnabled = false;
    await ctx.ui.fadeTo(1, 0.35);
    player.teleport(checkpoint, NORTH);
    ctx.camera.snap();
    state.charges = MAX_CHARGES;
    for (const b of bridges) b.reset();
    player.controlEnabled = true;
    state.falling = false;
    await ctx.ui.fadeTo(0, 0.6);
  };

  const update = (dt: number, elapsed: number): void => {
    const story = ctx.story;
    const p = player.position;
    const ripped = story.getFlag('ch4-ripped');
    const mended = story.getFlag('ch4-mended');
    // The menu runs this chapter as a backdrop before any save is restored, so wait for the story itself.
    if (!state.started && story.hasMilestone('ch4-arrived')) {
      state.started = true;
      if (ripped && !mended && !story.hasMilestone('ch4-fallen')) {
        // left in the middle of the fall
        land();
        ctx.atmosphere.adjust(STREETS, 0);
        ctx.camera.setFraming({ distance: 27, pitch: THREE.MathUtils.degToRad(35) }, 0);
        story.addMilestone('ch4-fallen');
        player.controlEnabled = true;
      }
      while (state.trail < TRAIL.length - 1 && story.getFlag(`ch4-lamp-${state.trail + 2}`)) state.trail++;
      if (mended) {
        checkpoint.copy(at(WELL.x, WELL.z + 7));
        if (floorAt(p.x, p.z) === PIT) player.teleport(checkpoint, NORTH);
      } else if (story.hasMilestone('ch4-fallen')) {
        checkpoint.copy(at(LANDING.x, LANDING.z));
      } else if (p.z > -114) {
        for (const f of fountains) if (f.z > p.z - 2 && p.z < 6) checkpoint.copy(at(f.x, f.z));
        if (!story.getFlag('ch4-caught') && floorAt(p.x, p.z) === PIT) player.teleport(checkpoint, NORTH);
        state.charges = MAX_CHARGES;
      }
    }
    if (story.getFlag('ch4-caught') && !ripped) state.hanging = true;
    ctx.cloth.worn = true;
    if (!swing.held) ctx.cloth.snag = state.hanging ? SPIRE : null;
    state.rip += (state.ripTo - state.rip) * Math.min(1, dt * 7);
    ctx.cloth.torn = mended ? 0 : ripped ? 1 : state.rip;
    // without the cape he has only his hands; with it, they catch the ledges he just misses
    player.climb = state.hanging || state.dropping ? 0 : CLIMB;
    const whole = !ripped || mended;
    ctx.cloth.charge = whole ? state.charges / MAX_CHARGES : 0;
    halfCape.visible = ripped && !mended;
    halfCape.position.set(SPIRE.x, SPIRE.y + 0.1, SPIRE.z + 0.4);
    halfOnGround.visible = ripped && !mended;
    half.enabled = halfOnGround.visible;
    if (mended && checkpoint.z > WELL.z + 8) checkpoint.copy(at(WELL.x, WELL.z + 7));

    // ---- fountains on the roofs
    for (const f of fountains) {
      const filling = !ripped && !player.airborne && Math.hypot(f.x - p.x, f.z - p.z) < 1.7;
      f.flow += ((filling ? 1 : 0) - f.flow) * Math.min(1, dt * 4);
      f.prop.setFlow(f.flow);
      if (!filling) continue;
      checkpoint.copy(at(f.x, f.z));
      state.fillIn -= dt;
      if (state.charges < MAX_CHARGES && state.fillIn <= 0) {
        state.charges++;
        state.fillIn = 0.4;
        ctx.audio.play('pipe', { position: p, volume: 0.5, pitch: [0, 4, 7][state.charges - 1] });
      }
    }

    // ---- flight
    swing.update(dt, elapsed, mended);
    if (whole && player.controlEnabled && !swing.held && !player.climbing && ctx.input.jumpPressed && state.charges > 0) {
      state.charges--;
      player.leap(LEAP);
      ctx.audio.play('gust', { position: p, volume: 0.6 });
    }
    player.fallLimit = state.hanging ? 0 : whole && ctx.input.jumpHeld ? GLIDE : 42;
    if (!ripped && !story.getFlag('ch4-caught') && player.airborne && p.z < -115 && p.y > 24) {
      player.leap(0);
      state.hanging = true;
      story.setFlag('ch4-caught');
    }
    if (state.hanging) {
      // swung in under the hook, his weight on the cape
      player.leap(0);
      player.carriage = 'hang';
      hangAt.set(HANG.x + 0.12 * Math.sin(elapsed * 3.1), SPIRE.y - 3.05 - 0.35 * state.rip, HANG.z);
      p.lerp(hangAt, 1 - Math.exp(-9 * dt));
    }
    if (state.dropping) drop(dt);

    // ---- bridges, windows, the block, the loose ends
    for (const b of bridges) {
      const near = Math.hypot(b.start.x - p.x, b.start.z - p.z);
      b.update(dt, p, !player.airborne, rubble);
      if (b.touched) once(SAY.bridge, 3);
      if (b.broke) ctx.audio.play('stone-grind', { position: b.start, volume: 0.4 });
      // seen from far off it is whole again: nobody is ever left without a way
      if (near > 34 && b.touched) b.reset();
    }
    for (const beam of beams) beam.update(dt);
    rubble.update(dt, elapsed);
    const inStreets = ripped && !mended;
    for (const { w, x, z } of windows) {
      const near = Math.hypot(x - p.x, z - p.z);
      if (inStreets && near < 21) once(SAY.window);
      w.update(dt, elapsed, inStreets && story.hasMilestone('ch4-fallen') ? near : 99);
      if (w.went) {
        ctx.audio.play('cloth-release', { position: w.object.position, volume: 0.35 });
        if (state.seen++ === 0) once(SAY.nobody);
      }
    }
    if (inStreets) block.update(dt);
    scrap.update(dt, elapsed);

    const open = story.getFlag('ch4-draught');
    for (const d of draughts) {
      d.prop.object.visible = open;
      if (!open) continue;
      const inside = Math.hypot(d.x - p.x, d.z - p.z) < DRAUGHT_RADIUS;
      d.prop.setFlow(inside ? 0.8 : 0.3);
      if (inside && player.controlEnabled && !swing.held && p.y < d.top - 2) {
        player.leap(Math.min(17, 5 + (d.top - p.y) * 0.8));
        state.charges = MAX_CHARGES;
        if (!state.carried) {
          state.carried = true;
          ctx.audio.play('gust', { position: p, volume: 0.8 });
        }
      }
      if (inside && p.y > 30) story.setFlag('ch4-aloft');
    }
    if (state.started && !state.falling && !state.dropping && !state.hanging && p.y < checkpoint.y - 14 && p.y < 26) void fallen();
    // in the last flight the streets are a floor: no harm in landing there, the well will lift him again

    // ---- lamps: on the roofs the cape wakes them; in the streets they wake themselves
    for (const l of lamps) {
      const near = Math.hypot(l.x - p.x, l.z - p.z);
      if (l.order < 0) {
        if (!l.on && !ripped && near < 6.5) {
          l.on = true;
          state.roofLamps++;
          ctx.audio.play('lamp', { position: l.flame.position, pitch: [0, 2, 4, 7, 9, 12][state.roofLamps % 6] });
          if (state.roofLamps === 2) story.setFlag('ch4-roof-lamp');
        }
      } else if (ripped && !l.on && l.order <= state.trail && story.hasMilestone('ch4-fallen')) {
        l.on = true;
        ctx.audio.play('lamp', { position: l.flame.position, pitch: [0, 2, 4, 7, 9, 12, 14, 16, 19][l.order] });
        story.setFlag(`ch4-lamp-${l.order + 1}`);
      }
      if (l.order >= 0 && l.on && l.order === state.trail && near < 5.5) state.trail++;
      l.glow += ((l.on ? 1 : 0) - l.glow) * Math.min(1, dt * 2.2);
      l.flame.material.color.copy(warm).multiplyScalar(0.12 + 2.6 * l.glow * (0.93 + 0.07 * Math.sin(elapsed * 5 + l.x)));
    }
    const bright = lamps.filter((l) => l.glow > 0.05).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
    lampLights.forEach((light, i) => {
      const l = bright[i];
      light.intensity = l ? 120 * l.glow : 0;
      if (l) light.position.set(l.flame.position.x, l.flame.position.y - 0.2, l.flame.position.z);
    });

    wisps.forEach((w, i) => {
      w.visible = whole && !state.hanging && !swing.held && i < state.charges;
      w.position.set(p.x, p.y + 0.55 + i * 0.42 + 0.06 * Math.sin(elapsed * 2 + i), p.z);
      w.rotation.y = elapsed * (2.1 + i * 0.3) + i * 2.1 + TAU;
    });
  };

  return {
    id: 'forgotten-city',
    title: 'The Forgotten City',
    group,
    terrain,
    spawn: { position: spawnPosition, heading: NORTH },
    route: { beats: [{ id: 'on-his-back', kind: 'rest', position: at(0.8, 16, 0.1), releaseRadius: 0.01, requiresFlag: 'ch4-never' }] },
    windProfile: AIR,
    windZones: [],
    atmosphere: ATMOSPHERE,
    interactables: [half, scrap.interactable],
    zones: [
      { id: 'ch4-bones', center: at(13, -184), radius: 4.5 },
      { id: 'ch4-wall', center: at(13, -178), radius: 4 },
      { id: 'ch4-block', center: at(-7, -224), radius: 6 },
      { id: 'ch4-well', center: at(WELL.x, WELL.z), radius: 10 },
      { id: 'ch4-exit', center: at(0, -352), radius: 7 },
    ],
    storyBeats,
    cameraInterests: [],
    cameraFraming: { distance: 44, pitch: THREE.MathUtils.degToRad(24) },
    bounds: { minX: -44, maxX: 44, minZ: -400, maxZ: 23 },
    update,
    dispose(): void {
      player.ledges = false;
      player.fallLimit = 60;
      player.climb = 0;
      player.carriage = 'none';
      ctx.cloth.worn = false;
      ctx.cloth.charge = 0;
      ctx.cloth.torn = 0;
      ctx.cloth.snag = null;
      for (const id of colliderIds) ctx.collision.remove(id);
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
};
