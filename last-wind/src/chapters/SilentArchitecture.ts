/**
 * Chapter III — The Silent Architecture.
 * No wind: the cloth falls. The explorer picks it up and wears it, and from then on they are two:
 * fountains of air fill the cloth, and the gathered wind carries him over the gaps, turns an old sail
 * and, at the last door, holds the second handle. Those who came alone are still here.
 * On the way: a floor where only the lit stones hold, a drop to swing across, a road made of banners.
 */
import * as THREE from 'three';
import type {
  AtmosphereProfile,
  ChapterFactory,
  ChapterInstance,
  Collider,
  GameContext,
  Interactable,
  ITerrain,
  StoryAction,
  StoryBeat,
  WindProfile,
} from '../core/types';
import { TAU, clamp01, createRng, easeInOutCubic } from '../core/math';
import { PALETTE } from '../core/palette';
import { ATMOSPHERE_PRESETS, sunDirection } from '../effects/AtmospherePresets';
import { chapterCard } from '../narrative/cards';
import { instanceModel, type ModelPlacement } from '../world/ModelLibrary';
import { BannerRoad } from '../world/BannerRoad';
import { HookSwing } from '../world/CapeFlight';
import { createScrap } from '../world/CapeHistory';
import { LitSlabs } from '../world/LitSlabs';
import { createLightWall } from '../world/props/LightWall';
import { bake, column, createWindFountain, deadCloth, hook, part, skeleton, stoneMaterial, tapered, type WindFountain } from '../world/props/TempleProps';

const P = PALETTE.silentArchitecture;
const NORTH = Math.PI;
const PIT = -42;

/** Walkable floors: x0, x1, z0 (south), z1 (north), height. Everything between them is a drop. */
const FLOORS: readonly (readonly [number, number, number, number, number])[] = [
  [-16, 16, 28, -30, 0],
  [-16, 16, -39, -70, 0],
  [-3.2, 3.2, -70, -81, 0],
  [20.5, 25, -51, -56, 1.6],
  [-14, 14, -100, -103, 1.6],
  [-14, 14, -103, -116, 3.2],
  [-14, 14, -116, -119, 4.8],
  [-14, 14, -119, -132, 6.4],
  [-5, 5, -184, -193, 6.4],
  [-5, 4, -245, -252, 6.4],
  [-16, 16, -262, -297, 6.4],
];
/** The hall after the causeway: loose stones, most of them waiting to fall. [row, column] of the good ones. */
const HALL = { x: -14, z: -81, columns: 7, rows: 5, width: 4, depth: 3.8 };
const LIT: readonly (readonly [number, number])[] = [[0, 3], [1, 3], [1, 2], [1, 1], [2, 1], [3, 1], [3, 2], [3, 3], [3, 4], [4, 4]];
/** Hooks over the long drop. */
const HOOKS = [new THREE.Vector3(0, 15.4, -141.5), new THREE.Vector3(1.6, 17.4, -154), new THREE.Vector3(-1.4, 17.8, -166.5), new THREE.Vector3(0.4, 16.8, -178)];
/** The banners: from the island to the next one. */
const ROAD = { z: -193, count: 8, length: 6.5, width: 4.6 };
const HORN = { x: 3.9, z: -190.4 };
/** He can pull himself up a step this high. */
const CLIMB = 1.75;
/** The west wall and its windows. */
const WALL_X = -18.2;
const BAY = 13;
const BAYS = 25;
/** Bays without a window: the hall of loose stones is lit another way. */
const BLIND = [8, 9];
const WINDOW = { half: 2.5 };
const wallBase = (z: number): number => (z < -112 ? 6.4 : z < -97 ? 3.2 : 0);
const FOUNTAINS: readonly (readonly [number, number])[] = [[-6, -21], [7, -46], [0, -76.5], [-7, -124], [-1.6, -188], [-1, -248.4], [0, -270]];
const SAIL = { x: -8.5, z: -62 };
const GATE_Z = -70.5;
const HANDLE = { x: -8.5, z: -288 };
const FAR_HANDLE = { x: 8.5, z: -288 };
const DOOR = { z: -296.4, half: 4 };
const MAX_CHARGES = 3;
/** Upward speed of one leap (about 4 m), and the fastest fall while gliding: still air holds him up less than wind. */
const LEAP = 11.6;
const GLIDE = 2.6;

const SAY = {
  still: 'No wind in here. Not a breath.',
  fell: 'It just... stopped.',
  wear: 'You are coming with me.',
  first: 'They made it this far. Their cloth did not.',
  fountain: 'Air, coming up from below. The cloth is drinking it.',
  leap: 'Space to leap. Hold it to glide.',
  empty: 'No wind left in it.',
  sail: 'An old sail. It wants wind.',
  hall: 'Most of this floor is waiting to fall. The light knows which part is not.',
  hook: 'Up there. The cape could catch that. Hold Space.',
  banners: 'Old banners, on a line. They only want wind.',
  run: 'Go. Before it runs out.',
  stir: 'It moved. Only a little. As if it knew us.',
  second: 'Tried to cross alone.',
  third: 'So close to the other side.',
  last: 'One hand on this handle. They could never reach the other.',
  door: 'Two handles, too far apart. Good thing there are two of us.',
} as const;

const STILL: WindProfile = { direction: NORTH, strength: 0, gustiness: 0, gustInterval: [60, 90], turbulence: 0 };
/** A low evening sun behind the west wall: it only enters through the windows, slanting the way he walks. */
const SUN = sunDirection(292, 30);
const ATMOSPHERE: AtmosphereProfile = {
  ...ATMOSPHERE_PRESETS['silent-architecture'],
  skyTop: 0x4d4668,
  skyHorizon: 0x9a839a,
  skyBottom: 0x6f6280,
  fogColor: 0x75678a,
  fogDensity: 0.0078,
  sunDirection: SUN,
  sunColor: 0xffd2a0,
  sunIntensity: 5.2,
  hemiSky: 0xa598b6,
  hemiGround: 0x8a7280,
  hemiIntensity: 2.3,
  exposure: 1.08,
  saturation: 0.92,
  contrast: 1.05,
  tint: 0xfff6ee,
  bloom: 0.3,
  vignette: 0.32,
  dustAmount: 0.45,
};

const line = (text: string, duration = 4.5): StoryAction => ({ type: 'card', subtitle: text, style: 'line', duration });

function floorAt(x: number, z: number): number {
  let y = PIT;
  for (const [x0, x1, z0, z1, h] of FLOORS) if (x >= x0 && x <= x1 && z <= z0 && z >= z1 && h > y) y = h;
  return y;
}

export const createSilentArchitecture: ChapterFactory = (ctx): ChapterInstance => {
  const group = new THREE.Group();
  const disposables: { dispose(): void }[] = [];
  const colliderIds: string[] = [];
  const collide = (collider: Collider): void => {
    colliderIds.push(collider.id);
    ctx.collision.add(collider);
  };
  const addCircle = (id: string, x: number, z: number, radius: number, top: number): void =>
    collide({ id: `ch3:${id}`, kind: 'circle', x, z, radius, top });
  const addBox = (id: string, x: number, z: number, halfX: number, halfZ: number, top: number): void =>
    collide({ id: `ch3:${id}`, kind: 'box', x, z, halfX, halfZ, rotation: 0, top });
  const at = (x: number, z: number, lift = 0): THREE.Vector3 => new THREE.Vector3(x, floorAt(x, z) + lift, z);
  const say = (text: string, duration = 4.5): void => ctx.events.emit('story:card', { subtitle: text, style: 'line', duration });

  // ------------------------------------------------------------ masonry
  const rng = createRng(3303);
  const still = new THREE.Group();
  /** Uses the Blender model for all of `places` at once; false = none was made, build it here instead. */
  const useModel = (id: string, places: readonly ModelPlacement[]): boolean => {
    const copies = instanceModel(id, places);
    if (!copies) return false;
    group.add(copies.group);
    disposables.push(copies);
    return true;
  };
  const stone = stoneMaterial(0x8b7f93);
  const stoneDark = stoneMaterial(0x6a5f78);
  const tiles = [stoneMaterial(0x94889a), stoneMaterial(0x8e8295), stoneMaterial(0x9b8f9f)];
  const bronze = new THREE.MeshStandardMaterial({ color: 0x8a6c3c, roughness: 0.62, flatShading: true });
  const bone = stoneMaterial(0xd9cfb8);
  const gear = stoneMaterial(0x2c2a35);

  for (const [x0, x1, z0, z1, h] of FLOORS) {
    const w = x1 - x0;
    const d = z0 - z1;
    still.add(part(tapered(w * 0.8, d * 0.8, w, d, h - PIT - 0.3), stoneDark, (x0 + x1) / 2, PIT, (z0 + z1) / 2));
    // Courses of uneven length, laid like real paving; a few stones have sunk, lifted or gone.
    for (let z = z0; z > z1 + 0.3; ) {
      const depth = Math.min(1.5 + rng() * 1.1, z - z1);
      for (let x = x0; x < x1 - 0.3; ) {
        const width = Math.min(1.7 + rng() * 2.1, x1 - x);
        const lip = z - depth < z1 + 0.5 || z > z0 - 0.5;
        const missing = lip ? rng() < 0.3 : rng() < 0.012;
        if (!missing) {
          const stone3 = part(new THREE.BoxGeometry(width - 0.045, 0.4, depth - 0.045), tiles[Math.floor(rng() * 3)]);
          stone3.position.set(x + width / 2, h - 0.2 - rng() * 0.025 + (rng() < 0.05 ? 0.035 : 0), z - depth / 2);
          stone3.rotation.set((rng() - 0.5) * 0.008, 0, (rng() - 0.5) * 0.008);
          still.add(stone3);
        }
        x += width;
      }
      z -= depth;
    }
    // Carved bands round the base of every floor, for the light to catch.
    for (const [drop, out] of [[0.55, 0.22], [2.4, 0.12]] as const) {
      still.add(part(new THREE.BoxGeometry(w + out * 2, 0.5, d + out * 2), stone, (x0 + x1) / 2, h - drop - 0.12, (z0 + z1) / 2));
    }
    const rubble = Math.round((w * d) / 60);
    for (let i = 0; i < rubble; i++) {
      const x = rng() < 0.6 ? x1 - 0.6 - rng() * 2.4 : x0 + 0.6 + rng() * 2;
      const size = 0.2 + rng() * rng() * 0.75;
      const rock = part(new THREE.DodecahedronGeometry(size, 0), stone, x, h + size * 0.35, z0 - rng() * d);
      rock.scale.set(1.2, 0.7 + rng() * 0.4, 0.9);
      rock.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      still.add(rock);
    }
  }
  // The west wall: one arched window after another, open to the evening.
  const windowAt = (i: number): number => 21 - i * BAY;
  for (let i = 0; i < BAYS; i++) {
    const base = wallBase(windowAt(i));
    const bay = new THREE.Shape();
    bay.moveTo(-BAY / 2, -30);
    bay.lineTo(BAY / 2, -30);
    bay.lineTo(BAY / 2, 34);
    bay.lineTo(-BAY / 2, 34);
    bay.closePath();
    const arch = new THREE.Path();
    const hw = WINDOW.half;
    arch.moveTo(-hw, 1.1);
    arch.lineTo(-hw, 10);
    arch.lineTo(-hw * 0.72, 12.2);
    arch.lineTo(0, 13.8);
    arch.lineTo(hw * 0.72, 12.2);
    arch.lineTo(hw, 10);
    arch.lineTo(hw, 1.1);
    arch.closePath();
    if (!BLIND.includes(i)) bay.holes.push(arch);
    const slab = part(new THREE.ExtrudeGeometry(bay, { depth: 2.2, bevelEnabled: false }), stone, WALL_X - 2.2, base, windowAt(i));
    slab.rotation.y = Math.PI / 2;
    still.add(slab);
    // sill, pilaster and cornice
    still.add(part(new THREE.BoxGeometry(1, 0.5, hw * 2 + 1.2), stone, WALL_X + 0.3, base + 0.85, windowAt(i)));
    still.add(part(tapered(1.5, 1.9, 1.1, 1.5, 19), stone, WALL_X + 0.5, base - 1, windowAt(i) - BAY / 2));
    still.add(part(new THREE.BoxGeometry(1.7, 0.9, BAY), stone, WALL_X + 0.55, base + 18.3, windowAt(i)), part(new THREE.BoxGeometry(1.1, 0.5, BAY), stone, WALL_X + 0.35, base + 19.2, windowAt(i)));
  }
  const columns: readonly (readonly [number, number, number, boolean])[] = [
    [-11.5, 14.5, 19, false], [-11.5, 1.5, 19, false], [-11.5, -11.5, 19, false], [-11.5, -24.5, 19, false],
    [12.5, 14.5, 5, true], [12.5, -11.5, 3.4, true],
    [-11.5, -50.5, 19, false], [-11.5, -63.5, 19, false], [12.5, -60, 4.4, true],
    [-11, -109, 16, false],
    [-12.5, -275.5, 19, false], [12.5, -278, 4.6, true],
  ];
  // What is left of the beams they carried.
  for (const [za, zb] of [[14.5, 1.5], [-11.5, -24.5], [-50.5, -63.5]]) {
    still.add(part(new THREE.BoxGeometry(2.4, 1.5, Math.abs(za - zb) + 3), stone, -11.5, 20.2, (za + zb) / 2));
  }
  // A fallen column across the first hall, and a drum of it further on.
  for (const [x, z, yaw, length] of [[7, 6, 0.5, 8], [9, -53, -0.7, 5]] as const) {
    const drum = part(new THREE.CylinderGeometry(0.95, 1.05, length, 8), stone, x, 0.85, z);
    drum.rotation.set(Math.PI / 2, 0, yaw);
    if (!useModel('ch3/drum', [{ position: at(x, z), rotation: -yaw, scale: new THREE.Vector3(1, 1, length / 8) }])) still.add(drum);
    for (let k = -1; k <= 1; k++) addCircle(`drum${x}${k}`, x - Math.sin(yaw) * k * length * 0.35, z + Math.cos(yaw) * k * length * 0.35, 1.1, 1.9);
  }
  /** The models are 19 m (whole) and 4.4 m (broken) tall; the broken ones are each turned to show another face. */
  const columnModels = (broken: boolean): boolean =>
    useModel(
      broken ? 'ch3/column-broken' : 'ch3/column',
      columns
        .filter((c) => c[3] === broken)
        .map(([x, z, h], i) => ({ position: at(x, z), rotation: broken ? i * Math.PI * 0.5 : 0, scale: new THREE.Vector3(1, h / (broken ? 4.4 : 19), 1) })),
    );
  const wholeColumns = columnModels(false);
  const brokenColumns = columnModels(true);
  columns.forEach(([x, z, h, broken], i) => {
    if (!(broken ? brokenColumns : wholeColumns)) {
      const c = column(h, stone, bronze, broken);
      c.position.set(x, floorAt(x, z), z);
      still.add(c);
    }
    addCircle(`column${i}`, x, z, 1.9, floorAt(x, z) + h);
  });
  // Broken columns rising out of the dark beside the floors.
  for (let i = 0; i < 21; i++) {
    const east = i % 2 === 1;
    const h = 30 + rng() * 16;
    still.add(part(new THREE.CylinderGeometry(1.5, 2.4, h, 8), stone, east ? 21 + rng() * 20 : 24 + rng() * 30, PIT + h / 2, 12 - i * 15));
  }
  // The gate on the causeway, and the last door.
  for (const s of [-1, 1]) {
    still.add(part(tapered(2, 2, 1.5, 1.6, 7), stone, s * 4.1, 0, GATE_Z));
    addCircle(`gatepost${s}`, s * 4.1, GATE_Z, 1.1, 7);
    still.add(part(tapered(14, 5, 13, 4.4, 34), stone, s * (DOOR.half + 7), 6.4, DOOR.z - 2.4));
    addBox(`doorwall${s}`, s * (DOOR.half + 7), DOOR.z - 2.4, 7, 2.5, 40);
  }
  still.add(part(new THREE.BoxGeometry(10.4, 1.3, 2), stone, 0, 7.5, GATE_Z), part(tapered(9, 5, 8.6, 4.4, 20), stone, 0, 20.6, DOOR.z - 2.4));
  addBox('westwall', WALL_X + 0.6, -135, 1.1, 178, 30);
  // Stone beams across the long drop, a chain from each, a hook on each chain.
  for (const h of HOOKS) {
    still.add(part(new THREE.BoxGeometry(46, 1.5, 1.7), stone, 4, 26.5, h.z), part(new THREE.BoxGeometry(46, 0.5, 2.2), stoneDark, 4, 27.4, h.z));
    still.add(part(new THREE.CylinderGeometry(0.05, 0.05, 26 - h.y, 5), bronze, h.x, (26 + h.y) / 2 + 0.3, h.z - 0.02), hook(bronze, h.x, h.y + 0.62, h.z - 0.85, 0.9));
    for (let k = 0; k < 9; k++) {
      const link = part(new THREE.TorusGeometry(0.13, 0.035, 4, 7), bronze, h.x, h.y + 0.9 + k * 1.15, h.z - 0.02);
      link.rotation.y = k % 2 ? Math.PI / 2 : 0;
      still.add(link);
    }
  }
  // The horn that feeds the banners.
  const horn = part(new THREE.CylinderGeometry(0.72, 0.2, 1.5, 10, 1, true).rotateX(1.15), bronze, HORN.x, 7.75, HORN.z + 0.35);
  (horn.material as THREE.Material).side = THREE.DoubleSide;
  still.add(horn, part(tapered(0.75, 0.75, 0.42, 0.42, 1.3), stoneDark, HORN.x, 6.4, HORN.z - 0.3));
  addCircle('horn', HORN.x, HORN.z - 0.1, 0.55, 8.4);
  for (const p of [HANDLE, FAR_HANDLE]) {
    still.add(part(tapered(0.9, 0.9, 0.55, 0.55, 2.3), stoneDark, p.x, 6.4, p.z), hook(bronze, p.x, 8.35, p.z, 0.62));
    addCircle(`handle${p.x}`, p.x, p.z, 0.6, 8.8);
  }

  // ---------------------------------------------------------- the fallen
  const bones = (pose: 'sitting' | 'reaching', x: number, z: number, heading: number): void => {
    if (useModel(`shared/skeleton-${pose}`, [{ position: at(x, z), rotation: heading }])) return;
    const s = skeleton(pose, bone, gear);
    s.position.copy(at(x, z));
    s.rotation.y = heading;
    still.add(s);
  };
  /** The cloths of the dead, and how far through its one small movement each of them is. */
  const stirring: { mesh: THREE.Mesh; rest: Float32Array; hanging: boolean; clock: number }[] = [];
  const cloth = (seed: number, color: number, x: number, y: number, z: number, yaw: number, hanging = false): void => {
    const c = deadCloth(seed, color, hanging);
    c.position.set(x, y, z);
    c.rotation.y = yaw;
    group.add(c);
    stirring.push({ mesh: c, rest: (c.geometry.getAttribute('position').array as Float32Array).slice(), hanging, clock: -1 });
    disposables.push({ dispose: () => (c.geometry.dispose(), (c.material as THREE.Material).dispose()) });
  };
  // One sat down before the first gap. The cloth is across it, where it blew without them.
  bones('sitting', -9.1, -12.4, 1.25);
  cloth(1, 0x9a7330, 5, 0, -41.5, 0.7);
  // One lies reaching over the next drop; one of their cloths hangs where no one could get it.
  bones('reaching', -4.5, -130.2, NORTH + 0.2);
  cloth(2, 0x2f6a6a, -11.5, 8.7, -49.55, 0, true);
  cloth(3, 0x2f6a6a, 3, 6.42, -122.5, 2.1);
  // One made it as far as the third island.
  bones('reaching', -3.2, -250.4, NORTH - 0.25);
  cloth(4, 0x6c4a86, 2, 6.42, -247.4, 0.4);
  // The last has a hand at the near handle and the other stretched toward the far one.
  bones('reaching', HANDLE.x + 0.9, HANDLE.z + 0.7, Math.PI / 2);
  bones('sitting', 10.4, -273, -0.9);
  cloth(5, 0x9c9a86, 3.2, 6.42, -282, 1.2);

  const baked = bake(still);
  group.add(baked.group);
  disposables.push(baked);

  // ------------------------------------------------------------- light
  const ivory = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffdcae).multiplyScalar(1.15), toneMapped: false, side: THREE.DoubleSide, fog: false });
  // The evening outside, seen through every window.
  const skyPlane = new THREE.Mesh(new THREE.PlaneGeometry(420, 60).rotateY(Math.PI / 2), ivory);
  skyPlane.position.set(WALL_X - 16, 14, -140);
  group.add(skyPlane);
  disposables.push({ dispose: () => (skyPlane.geometry.dispose(), ivory.dispose()) });
  // One travelling light serves whichever fountain is nearest.
  const airLight = new THREE.PointLight(0xbfe9e4, 60, 24, 1.6);
  const doorLight = new THREE.PointLight(0xffd9a6, 0, 60, 1.4);
  doorLight.position.set(0, 13, DOOR.z + 6);
  group.add(airLight, doorLight);
  // Beams: the shape of each window drawn out along the sun until it meets the floor.
  const beamPositions: number[] = [];
  const beamFade: number[] = [];
  const ray = SUN.clone().negate();
  for (let i = 0; i < BAYS; i++) {
    if (BLIND.includes(i)) continue;
    const z = 21 - i * BAY;
    const base = wallBase(z);
    const rim: THREE.Vector3[] = [[-1, 1.1], [-1, 10], [-0.72, 12.2], [0, 13.8], [0.72, 12.2], [1, 10], [1, 1.1]].map(
      ([u, y]) => new THREE.Vector3(WALL_X, base + y, z + u * WINDOW.half),
    );
    const foot = rim.map((v) => v.clone().addScaledVector(ray, (v.y - base + 0.4) / -ray.y));
    for (let k = 0; k < rim.length; k++) {
      const n = (k + 1) % rim.length;
      for (const [v, fade] of [[rim[k], 1], [foot[k], 0], [foot[n], 0], [rim[k], 1], [foot[n], 0], [rim[n], 1]] as const) {
        beamPositions.push(v.x, v.y, v.z);
        beamFade.push(fade);
      }
    }
  }
  const beamGeometry = new THREE.BufferGeometry();
  beamGeometry.setAttribute('position', new THREE.Float32BufferAttribute(beamPositions, 3));
  beamGeometry.setAttribute('fade', new THREE.Float32BufferAttribute(beamFade, 1));
  const beamMaterial = new THREE.ShaderMaterial({
    vertexShader: 'attribute float fade; varying float vFade; void main() { vFade = fade; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform vec3 uColor; varying float vFade; void main() { gl_FragColor = vec4(uColor, 0.008 + 0.07 * vFade * vFade); }',
    uniforms: { uColor: { value: new THREE.Color(0xffc98e) } },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
  const beams = new THREE.Mesh(beamGeometry, beamMaterial);
  beams.renderOrder = 6;
  beams.frustumCulled = false;
  group.add(beams);
  disposables.push({ dispose: () => (beamGeometry.dispose(), beamMaterial.dispose()) });

  // Mist in the depths, so the drop reads as height and not as black.
  const mistGeometry = new THREE.PlaneGeometry(260, 520).rotateX(-Math.PI / 2);
  const mistMaterial = new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 vXZ; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vXZ = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uTime; uniform vec3 uColor; varying vec2 vXZ;
      float h(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
      float n(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y); }
      void main() { vec2 p = vXZ * 0.06 + vec2(uTime * 0.03, uTime * 0.015); float a = 0.6 * n(p) + 0.4 * n(p * 2.3 + 4.0); gl_FragColor = vec4(uColor * (0.85 + 0.3 * a), 0.26 + 0.3 * a);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    uniforms: { uTime: ctx.wind.uniforms.uTime, uColor: { value: new THREE.Color(0xa48fa8) } },
    transparent: true,
    depthWrite: false,
  });
  for (let i = 0; i < 5; i++) {
    const mist = new THREE.Mesh(mistGeometry, mistMaterial);
    mist.position.set(20, -7 - i * 4.5, -140);
    mist.renderOrder = 1 + (4 - i) * 0.1;
    group.add(mist);
  }
  disposables.push({ dispose: () => (mistGeometry.dispose(), mistMaterial.dispose()) });

  // Leaves the last wind left behind, gathered in corners and round the columns.
  const leafGeometry = new THREE.CircleGeometry(0.17, 5).rotateX(-Math.PI / 2);
  const leafMaterial = new THREE.MeshStandardMaterial({ roughness: 1, side: THREE.DoubleSide, flatShading: true });
  const drifts: [number, number, number][] = [];
  for (const [x, z] of columns) drifts.push([x + 2.6, z + 1.4, 2.4], [x + 1.2, z - 2.8, 1.8]);
  for (const [x0, x1, z0, z1] of FLOORS) for (let i = 0; i < Math.ceil(((x1 - x0) * (z0 - z1)) / 170); i++) drifts.push([x0 + 1.5 + rng() * (x1 - x0 - 3), z1 + 1.5 + rng() * (z0 - z1 - 3), 1.6 + rng() * 2]);
  const LEAVES = 26;
  const leaves3 = new THREE.InstancedMesh(leafGeometry, leafMaterial, drifts.length * LEAVES);
  const leafTones = [0x5f7a68, 0x7d8a63, 0xa08a58, 0x4f6a63, 0x8a6f52].map((c) => new THREE.Color(c));
  const leaf = new THREE.Object3D();
  drifts.forEach(([x, z, reach], d) => {
    for (let k = 0; k < LEAVES; k++) {
      const a = rng() * TAU;
      const q = Math.pow(rng(), 0.75) * reach;
      const lx = x + Math.cos(a) * q;
      const lz = z + Math.sin(a) * q;
      const ground = floorAt(lx, lz);
      leaf.position.set(lx, ground + 0.03 + rng() * 0.05, lz);
      leaf.rotation.set((rng() - 0.5) * 0.7, rng() * TAU, (rng() - 0.5) * 0.7);
      leaf.scale.setScalar(ground === PIT ? 0 : 0.6 + rng() * 0.9);
      leaf.updateMatrix();
      leaves3.setMatrixAt(d * LEAVES + k, leaf.matrix);
      leaves3.setColorAt(d * LEAVES + k, leafTones[Math.floor(rng() * leafTones.length)]);
    }
  });
  leaves3.receiveShadow = true;
  leaves3.computeBoundingSphere();
  group.add(leaves3);
  disposables.push({ dispose: () => (leafGeometry.dispose(), leafMaterial.dispose(), leaves3.dispose()) });

  // ---------------------------------------------------------- mechanisms
  const fountains: { prop: WindFountain; x: number; z: number; flow: number }[] = FOUNTAINS.map(([x, z]) => {
    const prop = createWindFountain(ctx.wind.uniforms.uTime);
    prop.object.position.copy(at(x, z));
    group.add(prop.object);
    disposables.push(prop);
    return { prop, x, z, flow: 0 };
  });

  const slabs = new LitSlabs({ ...HALL, y: 0, safe: LIT, wallX: WALL_X, ray, colors: [0x7f748c, 0x776c85, 0x867b91], foot: PIT });
  const roadBronze = new THREE.MeshStandardMaterial({ color: 0x8a6c3c, roughness: 0.62, flatShading: true });
  const road = new BannerRoad(new THREE.Vector3(0, 6.4, ROAD.z), ROAD.count, ROAD.length, ROAD.width, [0x8f5a3c, 0x9a7a3c, 0x4d6a72, 0x7b4d63], roadBronze);
  const swing = new HookSwing(ctx, group, HOOKS);
  const scrap = createScrap(ctx, 3, new THREE.Vector3(22.8, 3.1, -53.6));
  group.add(slabs.group, road.group, scrap.object);
  disposables.push(slabs, road, swing, scrap, roadBronze);
  const groundAt = (x: number, z: number): number => Math.max(floorAt(x, z), slabs.topAt(x, z), road.topAt(x, z));

  const movingStone = stoneMaterial(0x8d84a8);
  const movingGeometry: THREE.BufferGeometry[] = [];
  const block = (g: THREE.BufferGeometry, x: number, y: number, z: number, parent: THREE.Object3D = group): THREE.Mesh => {
    movingGeometry.push(g);
    const m = part(g, movingStone, x, y, z);
    parent.add(m);
    return m;
  };
  disposables.push({ dispose: () => (movingGeometry.forEach((g) => g.dispose()), movingStone.dispose()) });
  // The sail: a wheel of vanes that lowers the causeway gate.
  const wheel = new THREE.Group();
  wheel.position.set(SAIL.x, 2.5, SAIL.z);
  for (let i = 0; i < 6; i++) {
    block(new THREE.BoxGeometry(0.55, 1.55, 0.07).translate(0, 1, 0), 0, 0, 0, wheel).rotation.z = (i / 6) * TAU;
  }
  block(new THREE.CylinderGeometry(0.28, 0.28, 0.5, 7).rotateX(Math.PI / 2), 0, 0, 0, wheel);
  group.add(wheel);
  block(tapered(0.8, 0.6, 0.4, 0.4, 2.4), SAIL.x, 0, SAIL.z - 0.5);
  addCircle('sail', SAIL.x, SAIL.z - 0.4, 0.8, 4);
  const gate = block(tapered(6.6, 0.7, 6.6, 0.7, 6.6), 0, 0, GATE_Z);
  addBox('gate', 0, GATE_Z, 3.4, 0.5, 6.6);
  const leaves = [-1, 1].map((s) => block(tapered(DOOR.half, 0.9, DOOR.half, 0.9, 14.3), s * DOOR.half * 0.5, 6.4, DOOR.z));
  addBox('door', 0, DOOR.z, DOOR.half, 0.7, 21);
  const light = createLightWall(P.ivory, ctx.wind.uniforms.uTime);
  light.object.position.set(0, 6.4, DOOR.z - 1.2);
  light.object.scale.set(4.4, 0.56, 1);
  group.add(light.object);
  disposables.push(light);

  // The gathered wind, seen: one bright curl circling him for each leap he has left.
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
  const spawnPosition = at(0, 19);
  const state = {
    charges: 0,
    fillIn: 0,
    fountainSaid: false,
    /** Seconds until the leap hint is shown; negative = not due. */
    hintIn: -1,
    hinted: false,
    emptySaid: false,
    gate: 0,
    door: 0,
    gateSolid: true,
    doorSolid: true,
    falling: false,
    started: false,
    /** The cloth is away holding the far handle. */
    lent: false,
    blown: false,
    stirred: false,
    stirSaid: 0,
  };
  /** Where a fall brings him back: the last fountain he stood in. */
  const checkpoint = spawnPosition.clone();
  const farHook = new THREE.Vector3(FAR_HANDLE.x, 8.3, FAR_HANDLE.z + 0.55);

  const spend = (c: GameContext, flag: string): void => {
    if (state.charges < 1) {
      say(SAY.empty, 3);
      return;
    }
    state.charges -= 1;
    c.story.setFlag(flag);
  };
  const clothInteract: Interactable = { id: 'ch3-cloth', position: at(0.6, 2, 0.2), radius: 2.6, enabled: false, once: true, onInteract: () => undefined };
  const sailInteract: Interactable = {
    id: 'ch3-sail',
    position: new THREE.Vector3(SAIL.x, 1.5, SAIL.z),
    radius: 2.8,
    enabled: false,
    once: false,
    onInteract: (c) => spend(c, 'ch3-gate-open'),
  };
  const handleInteract: Interactable = {
    id: 'ch3-handle',
    position: new THREE.Vector3(HANDLE.x, 7.8, HANDLE.z),
    radius: 2.6,
    enabled: false,
    once: false,
    onInteract: (c) => spend(c, 'ch3-door-open'),
  };
  const hornInteract: Interactable = {
    id: 'ch3-horn',
    position: new THREE.Vector3(HORN.x, 7.5, HORN.z),
    radius: 2.5,
    enabled: false,
    once: false,
    onInteract: (c) => {
      if (state.charges < 1) return say(SAY.empty, 3);
      state.charges -= 1;
      road.blow();
      c.audio.play('gust', { position: c.player.position, volume: 0.9 });
      c.audio.play('cloth-snap', { position: c.player.position, volume: 0.6 });
      if (!state.blown) say(SAY.run, 3);
      state.blown = true;
    },
  };

  const kneeling = new THREE.Vector3();
  const storyBeats: StoryBeat[] = [
    {
      id: 'ch3-intro',
      when: { type: 'start' },
      do: [
        { type: 'music', intensity: 0, blend: 3 },
        { type: 'player-confidence', value: 0.45 },
        { type: 'wait', seconds: 1.2 },
        { type: 'milestone', id: 'ch3-arrived' },
        chapterCard('silent-architecture'),
        { type: 'wait', seconds: 5.5 },
        line(SAY.still),
      ],
    },
    {
      id: 'ch3-fell',
      when: { type: 'cloth-beat', beatId: 'fallen', phase: 'arrived' },
      do: [{ type: 'flag', flag: 'ch3-cloth-down' }, { type: 'wait', seconds: 1 }, line(SAY.fell)],
    },
    {
      // He kneels, gathers it up and puts it on.
      id: 'ch3-wear',
      when: { type: 'interact', id: 'ch3-cloth' },
      do: [
        { type: 'player-control', enabled: false },
        {
          type: 'shot',
          wait: false,
          shot: {
            target: () => kneeling.copy(ctx.player.position).setY(ctx.player.position.y + 0.9),
            close: true,
            framing: { distance: 8, pitch: 0.3, fov: 34 },
            blendIn: 1.6,
            hold: 6.4,
            blendOut: 2,
          },
        },
        { type: 'player-action', action: 'kneel', wait: false },
        { type: 'wait', seconds: 2 },
        { type: 'sound', id: 'cloth-release' },
        { type: 'flag', flag: 'ch3-worn' },
        { type: 'wait', seconds: 2.2 },
        line(SAY.wear),
        { type: 'music', intensity: 0.2, blend: 5 },
        { type: 'wait', seconds: 2.4 },
        { type: 'milestone', id: 'ch3-robed' },
        { type: 'player-control', enabled: true },
      ],
    },
    { id: 'ch3-bones-1', when: { type: 'zone', id: 'ch3-first' }, do: [line(SAY.first, 5)] },
    { id: 'ch3-sail-near', when: { type: 'zone', id: 'ch3-sail' }, do: [line(SAY.sail, 4)] },
    {
      id: 'ch3-gate',
      when: { type: 'flag', flag: 'ch3-gate-open' },
      do: [
        { type: 'sound', id: 'stone-grind' },
        { type: 'shot', wait: true, shot: { target: new THREE.Vector3(0, 3, GATE_Z), framing: { distance: 26 }, blendIn: 1.4, hold: 2, blendOut: 1.4, keepPlayer: 0.35 } },
        { type: 'milestone', id: 'ch3-gate' },
        { type: 'music', intensity: 0.35, blend: 5 },
      ],
    },
    { id: 'ch3-hall', when: { type: 'zone', id: 'ch3-hall' }, do: [line(SAY.hall, 6)] },
    { id: 'ch3-hook', when: { type: 'zone', id: 'ch3-hook' }, do: [line(SAY.hook, 6)] },
    { id: 'ch3-banners', when: { type: 'zone', id: 'ch3-banners' }, do: [line(SAY.banners, 5)] },
    { id: 'ch3-bones-2', when: { type: 'zone', id: 'ch3-second' }, do: [line(SAY.second)] },
    { id: 'ch3-bones-3', when: { type: 'zone', id: 'ch3-third' }, do: [line(SAY.third)] },
    {
      id: 'ch3-bones-4',
      when: { type: 'zone', id: 'ch3-last' },
      do: [line(SAY.last, 5), { type: 'milestone', id: 'ch3-handles' }, { type: 'wait', seconds: 5.4 }, line(SAY.door, 5)],
    },
    {
      // He takes one handle; the cloth, full of wind, takes the other.
      id: 'ch3-door',
      when: { type: 'flag', flag: 'ch3-door-open' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'call', fn: () => void (state.lent = true) },
        { type: 'cloth-hold', anchor: farHook },
        { type: 'player-look', target: new THREE.Vector3(HANDLE.x, 8.2, HANDLE.z + 0.4) },
        {
          type: 'shot',
          wait: false,
          shot: { target: new THREE.Vector3(0, 10.5, DOOR.z + 5), framing: { distance: 36, pitch: 0.3, fov: 36 }, blendIn: 2.4, hold: 8.5, blendOut: 2.4 },
        },
        { type: 'wait', seconds: 2.6 },
        { type: 'player-action', action: 'reach', wait: false },
        { type: 'wait', seconds: 1 },
        { type: 'sound', id: 'door' },
        { type: 'flag', flag: 'ch3-door-moving' },
        { type: 'music', intensity: 0.75, blend: 4 },
        { type: 'wait', seconds: 5 },
        { type: 'cloth-hold', anchor: null },
        { type: 'call', fn: () => void (state.lent = false) },
        { type: 'player-look', target: null },
        { type: 'wait', seconds: 1.5 },
        { type: 'milestone', id: 'ch3-door' },
        { type: 'player-control', enabled: true },
      ],
    },
    {
      id: 'ch3-exit',
      when: { type: 'zone', id: 'ch3-exit' },
      requiresFlag: 'ch3-door-moving',
      do: [
        { type: 'player-control', enabled: false },
        { type: 'milestone', id: 'ch3-complete' },
        { type: 'player-walk', target: new THREE.Vector3(0, 6.4, DOOR.z + 0.4), wait: false },
        { type: 'wait', seconds: 1 },
        { type: 'complete-chapter', next: 'forgotten-city', through: 'light' },
      ],
    },
  ];

  const terrain: ITerrain = { heightAt: groundAt, normalAt: (_x, _z, out) => out.set(0, 1, 0), surfaceAt: () => 'stone' };
  ctx.player.ledges = true;

  /** Off the edge: a short dark, and back to the last fountain with the cloth full. */
  const fallen = async (): Promise<void> => {
    state.falling = true;
    ctx.player.controlEnabled = false;
    await ctx.ui.fadeTo(1, 0.35);
    ctx.player.teleport(checkpoint, NORTH);
    ctx.camera.snap();
    if (ctx.story.getFlag('ch3-worn')) state.charges = MAX_CHARGES;
    slabs.reset();
    ctx.player.controlEnabled = true;
    state.falling = false;
    await ctx.ui.fadeTo(0, 0.6);
  };

  const update = (dt: number, elapsed: number): void => {
    const story = ctx.story;
    const player = ctx.player;
    const p = player.position;
    const worn = story.getFlag('ch3-worn');
    if (worn && !state.started) {
      state.started = true;
      // Continue: the furthest fountain already behind him.
      for (const f of fountains) if (f.z > p.z - 2) checkpoint.copy(at(f.x, f.z));
      // a journey saved before the halls grew can point at thin air
      if (floorAt(p.x, p.z) === PIT) ctx.player.teleport(checkpoint, NORTH);
      if (story.hasMilestone('ch3-robed')) state.charges = MAX_CHARGES;
    }
    // read from the cloth itself: a save made while it was still falling never hears it land
    clothInteract.enabled = !worn && story.hasMilestone('ch3-arrived') && ctx.cloth.beatIndex >= 1 && ctx.cloth.position.y < 0.8;
    if (clothInteract.enabled) clothInteract.position.copy(ctx.cloth.position);
    ctx.cloth.worn = worn && !state.lent;
    ctx.cloth.charge = state.charges / MAX_CHARGES;

    // ---- fountains fill the cloth
    let nearest = fountains[0];
    let best = Infinity;
    for (const f of fountains) {
      const d = Math.hypot(f.x - p.x, f.z - p.z);
      if (d < best) {
        best = d;
        nearest = f;
      }
      const filling = worn && d < 1.7 && !player.airborne;
      f.flow += ((filling ? 1 : 0) - f.flow) * Math.min(1, dt * 4);
      f.prop.setFlow(f.flow);
      if (!filling) continue;
      checkpoint.set(f.x, floorAt(f.x, f.z), f.z);
      state.fillIn -= dt;
      if (state.charges < MAX_CHARGES && state.fillIn <= 0) {
        state.charges++;
        state.fillIn = 0.45;
        ctx.audio.play('pipe', { position: p, volume: 0.55, pitch: [0, 4, 7][state.charges - 1] });
        if (!state.fountainSaid) {
          state.fountainSaid = true;
          state.hintIn = 4.2;
          say(SAY.fountain, 4);
        }
      }
    }
    if (state.hintIn > 0) {
      state.hintIn -= dt;
      if (state.hintIn <= 0) say(SAY.leap, 6);
    }
    airLight.position.set(nearest.x, floorAt(nearest.x, nearest.z) + 2.2, nearest.z);
    airLight.intensity = 13 + 22 * nearest.flow;

    // ---- leap and glide
    const carried = worn && !state.lent;
    player.climb = worn ? CLIMB : 0;
    swing.update(dt, elapsed, carried);
    if (carried && player.controlEnabled && !swing.held && !player.climbing && ctx.input.jumpPressed) {
      if (state.charges > 0) {
        state.charges--;
        player.leap(LEAP);
        ctx.audio.play('gust', { position: p, volume: 0.6 });
      } else if (!state.emptySaid && !player.airborne) {
        state.emptySaid = true;
        say(SAY.empty, 3);
      }
    }
    player.fallLimit = carried && ctx.input.jumpHeld ? GLIDE : 40;
    if (!state.falling && p.y < checkpoint.y - 12) void fallen();

    wisps.forEach((w, i) => {
      w.visible = carried && i < state.charges;
      w.position.set(p.x, p.y + 0.55 + i * 0.42 + 0.06 * Math.sin(elapsed * 2 + i), p.z);
      w.rotation.y = elapsed * (2.1 + i * 0.3) + i * 2.1;
    });

    // ---- loose stones, banners, and what is left of the others
    slabs.update(dt, elapsed, p, !player.airborne);
    if (slabs.event === 1) ctx.audio.play('metal-creak', { position: slabs.where, volume: 0.5, pitch: -7 });
    if (slabs.event === 2) ctx.audio.play('stone-grind', { position: slabs.where, volume: 0.7 });
    road.update(dt, elapsed);
    hornInteract.enabled = worn;
    scrap.update(dt, elapsed);
    for (const s of stirring) {
      const at3 = s.mesh.position;
      if (s.clock < 0) {
        if (!worn || Math.hypot(at3.x - p.x, at3.z - p.z) > 4.6 || Math.abs(at3.y - p.y) > 5) continue;
        s.clock = 0;
        ctx.audio.play('cloth-release', { position: at3, volume: 0.3 });
        if (!state.stirred) {
          state.stirred = true;
          state.stirSaid = 1.6;
        }
      }
      if (s.clock > 4) continue;
      s.clock += dt;
      // one breath: it lifts, leans toward the living cloth, and lies down again
      const t = Math.min(1, s.clock / 3.6);
      const breath = Math.sin(Math.PI * Math.pow(t, 0.7)) ** 2;
      const turn = Math.atan2(p.x - at3.x, p.z - at3.z) - s.mesh.rotation.y;
      const lx = Math.sin(turn);
      const lz = Math.cos(turn);
      const pos = s.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < pos.count; i++) {
        const x = s.rest[i * 3];
        const y = s.rest[i * 3 + 1];
        const z = s.rest[i * 3 + 2];
        const free = s.hanging ? Math.min(1, -y / 2.2) : Math.min(1, z / 2 + 0.5);
        const wave = Math.sin(elapsed * 6 - free * 4 + x * 3);
        const lift = breath * free * free;
        pos.setXYZ(i, x + lift * (0.55 * lx + 0.06 * wave), y + lift * (s.hanging ? 0.3 : 0.7) + lift * 0.1 * wave, z + lift * (0.55 * lz));
      }
      pos.needsUpdate = true;
      s.mesh.geometry.computeVertexNormals();
    }
    if (state.stirSaid > 0) {
      state.stirSaid -= dt;
      if (state.stirSaid <= 0) say(SAY.stir, 5);
    }

    // ---- the causeway gate and the last door
    const open = story.getFlag('ch3-gate-open');
    sailInteract.enabled = worn && !open;
    if (open) state.gate = Math.min(1, state.gate + dt / 3.2);
    wheel.rotation.z += dt * (open ? 5 * (1 - state.gate) + 0.5 : 0);
    gate.position.y = -6.9 * easeInOutCubic(state.gate);
    if (state.gateSolid && state.gate > 0.8) {
      state.gateSolid = false;
      ctx.collision.remove('ch3:gate');
    }
    handleInteract.enabled = worn && !story.getFlag('ch3-door-open');
    if (story.getFlag('ch3-door-moving')) state.door = Math.min(1, state.door + dt / 4.5);
    const slide = easeInOutCubic(state.door) * (DOOR.half - 0.35);
    leaves[0].position.x = -DOOR.half * 0.5 - slide;
    leaves[1].position.x = DOOR.half * 0.5 + slide;
    light.setAmount(state.door > 0.01 ? 1 : 0);
    light.setGain(0.75);
    light.update(dt);
    doorLight.intensity = 420 * clamp01(state.door * 1.4);
    if (state.doorSolid && state.door > 0.7) {
      state.doorSolid = false;
      ctx.collision.remove('ch3:door');
    }
  };

  return {
    id: 'silent-architecture',
    title: 'The Silent Architecture',
    group,
    terrain,
    spawn: { position: spawnPosition, heading: NORTH },
    route: {
      beats: [
        { id: 'in-the-air', kind: 'wait', position: at(1, 12, 2.6), releaseRadius: 60, hold: 0.4 },
        { id: 'fallen', kind: 'rest', travel: 'drift', position: at(0.6, 2, 0.08), releaseRadius: 0.01, requiresFlag: 'ch3-never' },
      ],
    },
    windProfile: STILL,
    windZones: [],
    atmosphere: ATMOSPHERE,
    interactables: [clothInteract, sailInteract, handleInteract, hornInteract, scrap.interactable],
    zones: [
      { id: 'ch3-first', center: at(-10, -11), radius: 5 },
      { id: 'ch3-sail', center: at(SAIL.x, SAIL.z), radius: 5 },
      { id: 'ch3-second', center: at(-4.5, -129), radius: 4.5 },
      { id: 'ch3-hall', center: at(0, -78), radius: 4 },
      { id: 'ch3-hook', center: at(0, -130), radius: 7 },
      { id: 'ch3-banners', center: at(0, -188), radius: 5 },
      { id: 'ch3-third', center: at(-1.5, -249), radius: 4 },
      { id: 'ch3-last', center: at(HANDLE.x, HANDLE.z), radius: 5 },
      { id: 'ch3-exit', center: at(0, -293), radius: 3.2 },
    ],
    storyBeats,
    cameraFraming: { distance: 40, pitch: THREE.MathUtils.degToRad(27) },
    cameraInterests: [
      { id: 'ch3-hall', position: new THREE.Vector3(0, 0, -90), radius: 16, weight: 0, framing: { distance: 44, pitch: THREE.MathUtils.degToRad(42) } },
      { id: 'ch3-crossing', position: new THREE.Vector3(0, 9, -158), radius: 32, weight: 0, framing: { distance: 46, pitch: THREE.MathUtils.degToRad(24) } },
      { id: 'ch3-road', position: new THREE.Vector3(0, 7, -219), radius: 34, weight: 0, framing: { distance: 44, pitch: THREE.MathUtils.degToRad(34) } },
      { id: 'ch3-door', position: at(0, -289, 6), radius: 24, weight: 0.25, framing: { distance: 46, pitch: THREE.MathUtils.degToRad(22) } },
    ],
    bounds: { minX: -40, maxX: 40, minZ: -330, maxZ: 27 },
    update,
    dispose(): void {
      ctx.player.ledges = false;
      ctx.player.fallLimit = 60;
      ctx.player.climb = 0;
      ctx.cloth.worn = false;
      ctx.cloth.charge = 0;
      for (const id of colliderIds) ctx.collision.remove(id);
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
};
