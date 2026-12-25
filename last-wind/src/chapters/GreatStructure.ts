/**
 * Chapter VI — The Great Structure.
 * The thing that pulled him down: a tower that swallows every wind of the planet. He and the cape turn its fans
 * together and ride the air they raise, floor after floor, until the machine takes the cape off his back. The last
 * part he climbs alone, to a single handle. Then, for the first time, nothing blows anywhere.
 *
 * Directions inside the tower are given as degrees from north, east positive; south stays open for the camera.
 */
import * as THREE from 'three';
import type {
  AtmosphereProfile,
  ChapterFactory,
  ChapterInstance,
  Collider,
  Interactable,
  ITerrain,
  StoryAction,
  StoryBeat,
  WindProfile,
} from '../core/types';
import { TAU, clamp01, createRng, damp, easeInOutCubic, smoothstep } from '../core/math';
import { PALETTE } from '../core/palette';
import { ATMOSPHERE_PRESETS, sunDirection } from '../effects/AtmospherePresets';
import { chapterCard } from '../narrative/cards';
import { CapeFlight } from '../world/CapeFlight';
import { createScrap } from '../world/CapeHistory';
import { WindJet } from '../world/WindJet';
import { createLightWall } from '../world/props/LightWall';
import { Capstan, LostCloths, Rotor, WindMap } from '../world/props/MachineProps';
import { bake, part, skeleton, stoneMaterial, tapered } from '../world/props/TempleProps';

const P = PALETTE.greatStructure;
const NORTH = Math.PI;
const RAD = Math.PI / 180;
const PIT = -70;
const WALL = 33;
const CLIMB = 1.8;

/** Curved floors: inner and outer radius, from and to (degrees from north), height. */
type Arc = readonly [r0: number, r1: number, from: number, to: number, y: number];
const GROUND = 0;
const FIRST = 30;
const LEDGE = 46;
const SECOND = 62;
const GALLERY = 84;
const STEPS = 8;
const RISE = 1.55;
const ARCS: Arc[] = [
  [13, 31, -122, 122, FIRST],
  [17, 31, 72, 112, LEDGE],
  [14, 31, -122, 54, SECOND],
  [21, 31, -106, -72, GALLERY],
  ...Array.from({ length: STEPS }, (_, i): Arc => [21.5, 31, -72 + i * 17, -55 + i * 17, GALLERY + RISE * (i + 1)]),
];
const TOP = GALLERY + RISE * STEPS;
const END: Arc = [21, 31, 64, 104, TOP];
ARCS.push(END);
const DISC = 31;
const WELL = 8.6;
const CAUSEWAY = { half: 4.6, z0: 78, z1: 28 };
const FAN = { y: 44, radius: 16.5, hub: 4.2, width: 5.4, speed: 0.2 };
const INTAKE = { y: 116, radius: 29 };

const polar = (degrees: number, r: number, y: number): THREE.Vector3 => new THREE.Vector3(Math.sin(degrees * RAD) * r, y, -Math.cos(degrees * RAD) * r);
const CAPSTANS = [polar(-52, 18.5, GROUND), polar(-46, 23, SECOND)] as const;
/** The way the red line runs over the map; the last place is the harbour, which he has not seen. */
const PLACES = [
  { x: 0.14, z: 0.84 },
  { x: -0.44, z: 0.66 },
  { x: -0.74, z: 0.16 },
  { x: -0.52, z: -0.38 },
  { x: 0.02, z: -0.58 },
  { x: 0.4, z: -0.28 },
  { x: 0.3, z: 0.14 },
] as const;

const SAY = {
  arrive: 'It breathes. The whole tower breathes.',
  source: 'This is what pulled my ship out of the sky.',
  map: 'A map. Every wind on this world, and they all end here.',
  red: 'And the red line. That is us.',
  capstan: 'Too heavy for one. You take the other end.',
  ride: 'Air. Up we go.',
  breathe: 'This one stops for breath. So I wait for it.',
  fan: 'The fan is a road. It only keeps moving.',
  theirs: 'Up there. It took all of theirs.',
  strain: 'Now it is pulling at you.',
  taken: 'No. No. Give it back.',
  alone: 'I am coming up.',
  gusts: 'It does not want me here.',
  brake: 'One handle. This was always for one person.',
  quiet: 'Quiet. The whole planet just went quiet.',
  back: 'There you are.',
  door: 'And there is the way out.',
} as const;

const line = (text: string, duration = 4.5): StoryAction => ({ type: 'card', subtitle: text, style: 'line', duration });

const ATMOSPHERE: AtmosphereProfile = {
  ...ATMOSPHERE_PRESETS['great-structure'],
  skyTop: 0x2b3448,
  skyHorizon: 0x6e7488,
  skyBottom: 0x3d4458,
  fogColor: 0x4a5268,
  fogDensity: 0.0068,
  sunDirection: sunDirection(322, 38),
  sunColor: 0xffd9a4,
  sunIntensity: 3,
  hemiSky: 0x9fb2d4,
  hemiGround: 0x6a6480,
  hemiIntensity: 2.1,
  exposure: 1.08,
  bloom: 0.5,
  vignette: 0.36,
  dustAmount: 0.9,
};
/** After the handle: the lid opens and an ordinary evening comes in. */
const STILLED: Partial<AtmosphereProfile> = { skyTop: 0x5c93a0, skyHorizon: 0xf3d2a2, skyBottom: 0xb59a86, fogColor: 0xc0a898, fogDensity: 0.0048, sunIntensity: 5, hemiIntensity: 2.2, hemiSky: 0xa9c6cc, hemiGround: 0x9a7f74, dustAmount: 0.25 };
const DRAWN_IN: WindProfile = { direction: NORTH, strength: 0.62, gustiness: 0.5, gustInterval: [5, 9], turbulence: 0.4 };
const NOTHING: WindProfile = { direction: NORTH, strength: 0, gustiness: 0, gustInterval: [90, 120], turbulence: 0 };
const VIEW = { distance: 42, pitch: THREE.MathUtils.degToRad(21), yaw: 0.24 };
const EAST_YAW = -0.72;
const ALONE_VIEW = { distance: 33, pitch: THREE.MathUtils.degToRad(24), yaw: 0.24 };

function arcAt(x: number, z: number, limit: number): number {
  let y = PIT;
  const r = Math.hypot(x, z);
  if (GROUND <= limit && (r < DISC || (Math.abs(x) < CAUSEWAY.half && z < CAUSEWAY.z0 && z > 0))) y = GROUND;
  const a = Math.atan2(x, -z) / RAD;
  for (const [r0, r1, from, to, h] of ARCS) if (h <= limit && h > y && r >= r0 && r <= r1 && a >= from && a <= to) y = h;
  return y;
}

/** A curved slab, `thick` metres deep under `y`. */
function arcSlab(r0: number, r1: number, from: number, to: number, y: number, thick: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const steps = Math.max(1, Math.ceil((to - from) / 9));
  const point = (r: number, i: number): [number, number] => {
    const a = (from + ((to - from) * i) / steps) * RAD;
    return [Math.sin(a) * r, Math.cos(a) * r];
  };
  shape.moveTo(...point(r1, 0));
  for (let i = 1; i <= steps; i++) shape.lineTo(...point(r1, i));
  for (let i = steps; i >= 0; i--) shape.lineTo(...point(r0, i));
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y - thick, 0);
}

export const createGreatStructure: ChapterFactory = (ctx): ChapterInstance => {
  const group = new THREE.Group();
  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(thing: T): T => (disposables.push(thing), thing);
  const colliderIds: string[] = [];
  const collide = (c: Collider): void => {
    colliderIds.push(c.id);
    ctx.collision.add(c);
  };
  const say = (text: string, duration = 4.5): void => ctx.events.emit('story:card', { subtitle: text, style: 'line', duration });
  const player = ctx.player;
  const time = ctx.wind.uniforms.uTime;
  const rng = createRng(6601);

  // -------------------------------------------------------------- masonry
  const still = new THREE.Group();
  const stone = stoneMaterial(0x6d6a80);
  const dark = stoneMaterial(0x4a485a);
  const deep = stoneMaterial(0x35343f);
  const tiles = [stoneMaterial(0x7a778d), stoneMaterial(0x716e84), stoneMaterial(0x85819a)];
  const bronze = keep(new THREE.MeshStandardMaterial({ color: 0x96753f, roughness: 0.55, flatShading: true }));
  const glow = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(P.turquoise).multiplyScalar(1.25), toneMapped: false }));
  const warm = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(P.light).multiplyScalar(1.2), toneMapped: false, fog: false }));

  const pave = (r0: number, r1: number, from: number, to: number, y: number): void => {
    for (let r = r0; r < r1 - 0.3; ) {
      const deepness = Math.min(2.2 + rng() * 1.3, r1 - r);
      const mid = r + deepness / 2;
      for (let a = from; a < to - 0.2; ) {
        const span = Math.min(((2.4 + rng() * 2.4) / mid) / RAD, to - a);
        const gap = 0.05 / mid / RAD;
        still.add(part(arcSlab(r + 0.04, r + deepness - 0.04, a + gap, a + span - gap, y - rng() * 0.03, 0.3), tiles[Math.floor(rng() * 3)]));
        a += span;
      }
      r += deepness;
    }
  };
  for (const [r0, r1, from, to, y] of ARCS) {
    still.add(part(arcSlab(r0, r1, from, to, y - 0.26, 1.5), dark));
    still.add(part(arcSlab(r0 - 0.25, r0 + 0.4, from, to, y - 0.55, 0.7), stone));
    // the rim the air glows along
    still.add(part(arcSlab(r0 - 0.29, r0 - 0.2, from, to, y - 0.8, 0.12), glow));
    pave(r0, r1, from, to, y);
    // brackets under it
    for (let a = from + 6; a < to - 3; a += 15) {
      const b = part(tapered(1.1, 1, 1.6, 9, 5.5), stone);
      b.position.copy(polar(a, WALL - 4.8, y - 7.2));
      b.rotation.y = -a * RAD;
      still.add(b);
    }
  }
  // the ground floor: a polished ring for the map, paving round it, a grate over the well
  still.add(part(arcSlab(WELL, 26.2, -180, 179.99, GROUND - 0.02, 0.5), deep), part(arcSlab(WELL - 0.7, DISC, -180, 179.99, GROUND - 0.5, 7), dark));
  pave(26.2, DISC, -180, 180, GROUND);
  still.add(part(new THREE.TorusGeometry(WELL, 0.34, 6, 60).rotateX(Math.PI / 2), bronze, 0, -0.06, 0));
  for (let i = -5; i <= 5; i++) {
    const x = i * 1.55;
    const half = Math.sqrt(WELL * WELL - x * x);
    still.add(part(new THREE.BoxGeometry(0.16, 0.22, half * 2), bronze, x, -0.13, 0), part(new THREE.BoxGeometry(half * 2, 0.16, 0.12), bronze, 0, -0.18, x));
  }
  // the causeway he lands on
  const { half, z0, z1 } = CAUSEWAY;
  still.add(part(tapered(half * 1.5, z0 - z1 - 6, half * 2, z0 - z1, 46), dark, 0, -46.3, (z0 + z1) / 2));
  for (let z = z0; z > z1; z -= 2.6) {
    for (let k = 0; k < 3; k++) {
      still.add(part(new THREE.BoxGeometry((half * 2) / 3 - 0.06, 0.34, 2.54), tiles[Math.floor(rng() * 3)], -half + ((k + 0.5) * half * 2) / 3, -0.17 - rng() * 0.03, z - 1.3));
    }
  }
  for (const s of [-1, 1]) {
    for (const z of [70, 58, 46]) {
      const vane = part(tapered(0.8, 0.5, 0.45, 0.3, 5 + rng() * 2), stone, s * (half - 0.5), 0, z);
      vane.rotation.z = -s * 0.05;
      still.add(vane);
      collide({ id: `ch6:vane${s}${z}`, kind: 'circle', x: s * (half - 0.5), z, radius: 0.6, top: 6 });
    }
    // the great door: only its foot, or it would stand in front of everything
    still.add(part(tapered(5, 4, 4, 3.2, 9), stone, s * 8.2, -0.2, 32.4), part(tapered(4.4, 3.4, 4.2, 3.2, 0.7), bronze, s * 8.2, 8.8, 32.4));
    collide({ id: `ch6:door${s}`, kind: 'box', x: s * 8.2, z: 32.4, halfX: 2.6, halfZ: 2.1, rotation: 0, top: 9 });
  }
  // the wall, open to the south
  const OPEN = 128;
  const shell = new THREE.CylinderGeometry(WALL, WALL + 1.5, 190, 44, 1, true, Math.PI - OPEN * RAD, OPEN * 2 * RAD);
  const shellStone = stoneMaterial(0x5d5a70);
  shellStone.side = THREE.BackSide;
  still.add(part(shell, shellStone, 0, 40, 0));
  for (let a = -OPEN; a <= OPEN; a += 16) {
    const p = polar(a, WALL - 0.6, 0);
    const rib = part(tapered(2.2, 1.8, 1.5, 1.2, 190), stone, p.x, -55, p.z);
    rib.rotation.y = -a * RAD;
    still.add(rib);
  }
  for (const y of [FIRST - 8, FIRST + 14, SECOND - 5, SECOND + 15, 106]) still.add(part(arcSlab(WALL - 1.5, WALL + 0.5, -OPEN, OPEN, y, 1.1), stone), part(arcSlab(WALL - 1.62, WALL - 1.5, -OPEN, OPEN, y - 0.45, 0.2), bronze));
  // slits, each with a little of the evening in it
  for (let a = -OPEN + 8; a < OPEN; a += 16) {
    for (const y of [8, 19, 50, 74]) {
      if (Math.abs(a - 92) < 14 && y === 50) continue;
      const p = polar(a, WALL - 0.35, y);
      const slit = part(new THREE.BoxGeometry(0.62, 5.4, 0.2), warm, p.x, p.y, p.z);
      slit.rotation.y = -a * RAD;
      slit.castShadow = false;
      still.add(slit);
      const frame = part(new THREE.BoxGeometry(1.5, 6.6, 0.28), dark);
      frame.position.copy(polar(a, WALL - 0.2, y));
      frame.rotation.y = -a * RAD;
      still.add(frame);
    }
  }
  // somebody got this far, too
  const bones = skeleton('reaching', stoneMaterial(0xd9cfb8), stoneMaterial(0x2c2a35));
  bones.position.copy(polar(-20, 23, SECOND));
  bones.rotation.y = NORTH;
  still.add(bones);
  // the door out, high up: a frame in the wall
  const EXIT = polar(94, 30.6, TOP);
  for (const s of [-1, 1]) {
    const post = part(tapered(0.8, 1.2, 0.7, 1, 6.2), stone);
    post.position.copy(polar(94 + s * 5.2, 30.4, TOP));
    post.rotation.y = -94 * RAD;
    still.add(post);
  }
  const lintel = part(new THREE.BoxGeometry(7.4, 1.1, 1.4), stone);
  lintel.position.copy(polar(94, 30.4, TOP + 6.6));
  lintel.rotation.y = -94 * RAD;
  still.add(lintel);

  // -------------------------------------------------------------- the machine
  const lower = keep(new Rotor({ position: new THREE.Vector3(0, -5, 0), blades: 6, hub: 1.8, radius: 8, width: 3, tilt: 0.42 }, stone, bronze));
  const fan = keep(new Rotor({ position: new THREE.Vector3(0, FAN.y, 0), blades: 4, hub: FAN.hub, radius: FAN.radius, width: FAN.width, thickness: 1 }, tiles[2], bronze));
  const intake = keep(new Rotor({ position: new THREE.Vector3(0, INTAKE.y, 0), blades: 9, hub: 4.5, radius: INTAKE.radius, width: 7, thickness: 0.9, tilt: 0.5 }, dark, bronze));
  group.add(lower.object, fan.object, intake.object);
  const capstans = CAPSTANS.map((p, i) => keep(new Capstan(ctx, p, i ? 1.25 : 1.05, stone, bronze, still)));
  capstans.forEach((c) => group.add(c.object));
  const baked = keep(bake(still));
  group.add(baked.group);

  const lid = new THREE.Mesh(keep(new THREE.CircleGeometry(WALL, 40).rotateX(Math.PI / 2)), keep(new THREE.MeshBasicMaterial({ color: 0xc9d6e2, toneMapped: false, fog: false })));
  lid.position.y = 133;
  group.add(lid);
  const map = keep(new WindMap(WELL + 0.5, 26, PLACES, time));
  map.mesh.position.y = 0.012;
  group.add(map.mesh);

  // The handle: one lever, at the end of the last platform.
  const LEVER = polar(82, 24.5, TOP);
  const lever = new THREE.Group();
  const arm = part(new THREE.CylinderGeometry(0.09, 0.13, 2.5, 7).translate(0, 1.25, 0), bronze);
  const grip = part(new THREE.CylinderGeometry(0.15, 0.15, 0.7, 7).rotateZ(Math.PI / 2), bronze, 0, 2.5, 0);
  const swingArm = new THREE.Group();
  swingArm.add(arm, grip);
  swingArm.position.y = 0.5;
  swingArm.rotation.x = -0.55;
  lever.add(part(tapered(1.5, 1.2, 1, 0.8, 0.9), stone), swingArm);
  lever.position.copy(LEVER);
  lever.rotation.y = -82 * RAD + Math.PI;
  group.add(lever);
  collide({ id: 'ch6:lever', kind: 'circle', x: LEVER.x, z: LEVER.z, radius: 0.8, top: TOP + 1.2 });
  const wayOut = keep(createLightWall(P.light, time));
  wayOut.object.position.copy(EXIT);
  wayOut.object.rotation.y = -94 * RAD;
  wayOut.object.scale.set(2.9, 0.24, 1);
  group.add(wayOut.object);

  // What it took from the others, still streaming from the blades.
  const lost = keep(new LostCloths(22, 300));
  group.add(lost.group);
  const caught = lost.meshes.map((m, i) => {
    m.scale.setScalar(1.7 + rng() * 0.9);
    return { angle: (i / 22) * TAU + rng() * 0.2, r: 6 + rng() * 21, drop: rng() * 1.6, loose: 0.8 + rng() * 3.4, from: new THREE.Vector3(), spin: (rng() - 0.5) * 2 };
  });

  // Mist, so there is a below.
  const mistGeometry = keep(new THREE.PlaneGeometry(420, 420).rotateX(-Math.PI / 2));
  const mistMaterial = keep(new THREE.MeshBasicMaterial({ color: 0x5b647c, transparent: true, opacity: 0.34, depthWrite: false }));
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(mistGeometry, mistMaterial);
    m.position.y = -13 - i * 8;
    m.renderOrder = 1 + (3 - i) * 0.1;
    group.add(m);
  }

  const wellLight = new THREE.PointLight(0x7fdcd4, 0, 60, 1.4);
  wellLight.position.set(0, -2.6, 0);
  const airLight = new THREE.PointLight(0xa9e8e2, 60, 46, 1.4);
  const doorLight = new THREE.PointLight(0xffd6a0, 0, 60, 1.3);
  doorLight.position.copy(polar(94, 27, TOP + 3.5));
  group.add(wellLight, airLight, doorLight);

  // ------------------------------------------------------------ the climb
  const jets = [-22, 28].map((a, i) => {
    const step = Math.floor((a + 72) / 17);
    const from = polar(a, 31.4, GALLERY + RISE * (step + 1) + 0.1);
    return keep(new WindJet(ctx, { from, heading: Math.atan2(-from.x, -from.z), length: 13, width: 5.4, power: 8.5, blow: 2, rest: 2.6, phase: i * 1.7, color: 0xcfe0ea }));
  });
  for (const j of jets) group.add(j.group);

  player.ledges = true;
  const spawn = new THREE.Vector3(0, 0, 70);
  const COLUMN = polar(-96, 22, FIRST);
  const COLUMN_2 = polar(96, 25, LEDGE);
  const flight = keep(
    new CapeFlight(ctx, {
      group,
      start: spawn,
      heading: NORTH,
      fountains: [[...xz(polar(-28, 24, 0)), FIRST], [...xz(polar(80, 24.5, 0)), LEDGE], [...xz(polar(14, 23, 0)), SECOND]],
      draughts: [
        { x: 0, z: 0, foot: 0, top: 38, radius: 6.4, bare: true },
        { x: COLUMN.x, z: COLUMN.z, foot: FIRST, top: 54, radius: 3.6 },
        { x: COLUMN_2.x, z: COLUMN_2.z, foot: LEDGE, top: 70, radius: 3.6 },
        { x: 0, z: 0, foot: FAN.y + 1, top: 103, radius: 8, bare: true },
      ],
    }),
  );
  const scrap = keep(createScrap(ctx, 6, polar(116, 27, FIRST + 1.6)));
  group.add(scrap.object);

  // --------------------------------------------------------------- state
  const state = {
    ready: false,
    wake: 0,
    journey: 0,
    pull: 1,
    /** Seconds since the machine got hold of the cape; -1 = it has not. */
    taking: -1,
    flung: -1,
    stopped: -1,
    /** The camera stands inside the ring when he is on its east side, or the wall would be in front of him. */
    east: false,
    said: new Set<string>(),
    level: 0,
  };
  const once = (text: string, duration = 4.5): void => {
    if (state.said.has(text)) return;
    state.said.add(text);
    say(text, duration);
  };
  const LANDING = polar(-90, 26, GALLERY);
  const from = new THREE.Vector3();
  const taken = new THREE.Object3D();
  group.add(taken);
  const snagPoint = new THREE.Vector3();

  const crank = (i: number): Interactable => ({
    id: `ch6-capstan-${i + 1}`,
    position: CAPSTANS[i].clone().setY(CAPSTANS[i].y + 1.2),
    radius: 4.6,
    enabled: false,
    once: false,
    onInteract: () => capstans[i].grab(),
  });
  const cranks = [crank(0), crank(1)];
  const brake: Interactable = { id: 'ch6-brake', position: LEVER.clone().setY(TOP + 1.8), radius: 2.6, enabled: false, once: true, onInteract: () => undefined };

  const live = new THREE.Vector3();
  const onPlayer = (lift: number) => (): THREE.Vector3 => live.copy(player.position).setY(player.position.y + lift);
  const storyBeats: StoryBeat[] = [
    {
      id: 'ch6-intro',
      when: { type: 'start' },
      do: [
        { type: 'music', intensity: 0.15, blend: 4 },
        { type: 'player-confidence', value: 0.85 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 34, 0), framing: { distance: 150, pitch: 0.05, yaw: 0.16, fov: 40 }, blendIn: 0, hold: 6, blendOut: 4.5 } },
        { type: 'wait', seconds: 1.2 },
        { type: 'milestone', id: 'ch6-arrived' },
        chapterCard('great-structure'),
        { type: 'wait', seconds: 5.8 },
        line(SAY.arrive),
        { type: 'wait', seconds: 5.4 },
        line(SAY.source),
      ],
    },
    {
      // The floor lights up from the door to the well; then the one red line in it.
      id: 'ch6-map',
      when: { type: 'zone', id: 'ch6-map' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'sound', id: 'resonate' },
        { type: 'flag', flag: 'ch6-map-lit' },
        { type: 'music', intensity: 0.45, blend: 6 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 0, 0), framing: { distance: 74, pitch: 1.06, yaw: 0.1, fov: 44 }, blendIn: 3, hold: 8.4, blendOut: 3 } },
        { type: 'wait', seconds: 2.4 },
        line(SAY.map, 5),
        { type: 'wait', seconds: 4.6 },
        { type: 'sound', id: 'chime' },
        { type: 'flag', flag: 'ch6-map-red' },
        line(SAY.red, 5),
        { type: 'wait', seconds: 4.6 },
        { type: 'player-control', enabled: true },
      ],
    },
    { id: 'ch6-capstan', when: { type: 'zone', id: 'ch6-capstan' }, do: [line(SAY.capstan, 5)] },
    {
      id: 'ch6-first-fan',
      when: { type: 'flag', flag: 'ch6-fan-1' },
      do: [
        { type: 'sound', id: 'vessel-wake' },
        { type: 'gust', power: 0.8, duration: 5 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 9, 0), framing: { distance: 48, pitch: 0.3 }, blendIn: 1.6, hold: 2.2, blendOut: 1.8, keepPlayer: 0.25 } },
        { type: 'wait', seconds: 1.8 },
        line(SAY.ride, 4),
        { type: 'music', intensity: 0.6, blend: 6 },
        { type: 'milestone', id: 'ch6-fan-1' },
      ],
    },
    {
      id: 'ch6-second-fan',
      when: { type: 'flag', flag: 'ch6-fan-2' },
      do: [
        { type: 'sound', id: 'vessel-wake' },
        { type: 'gust', power: 1, duration: 8 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 96, 0), framing: { distance: 74, pitch: -0.1 }, blendIn: 2.2, hold: 3.4, blendOut: 2.4, keepPlayer: 0.2 } },
        { type: 'wait', seconds: 3 },
        line(SAY.strain, 4.5),
        { type: 'milestone', id: 'ch6-fan-2' },
      ],
    },
    {
      // Halfway up the last column the machine finds what it has been missing.
      id: 'ch6-taken',
      when: { type: 'flag', flag: 'ch6-taken' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'music', intensity: 0.05, blend: 1 },
        { type: 'shot', wait: false, shot: { target: onPlayer(2.2), close: true, framing: { distance: 10, pitch: -0.12, fov: 42 }, blendIn: 1, hold: 30 } },
        { type: 'wait', seconds: 1 },
        line(SAY.taken, 3.5),
        { type: 'wait', seconds: 1.2 },
        { type: 'sound', id: 'metal-creak' },
        { type: 'wait', seconds: 1 },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'sound', id: 'cloth-release' },
        { type: 'flag', flag: 'ch6-lost' },
        { type: 'shot', wait: false, shot: { target: onPlayer(5), framing: { distance: 26, pitch: -0.05, fov: 44 }, blendIn: 1, hold: 30 } },
        { type: 'wait', seconds: 1.75 },
        { type: 'fade', opacity: 1, seconds: 0.3 },
        { type: 'call', fn: (c) => (c.player.teleport(LANDING, NORTH), (state.flung = -1), flight.checkpoint.copy(LANDING), c.player.setLying()) },
        { type: 'camera-framing', framing: ALONE_VIEW, blend: 0 },
        { type: 'shot', wait: false, shot: { target: onPlayer(1), framing: ALONE_VIEW, blendIn: 0, hold: 0.1, blendOut: 0.2 } },
        { type: 'player-confidence', value: 0.35 },
        { type: 'wait', seconds: 1.4 },
        { type: 'fade', opacity: 0, seconds: 2.2, wait: false },
        { type: 'wait', seconds: 1.2 },
        { type: 'player-action', action: 'wake', wait: true },
        { type: 'shot', wait: true, shot: { target: new THREE.Vector3(0, INTAKE.y - 4, 0), framing: { distance: 56, pitch: -0.32, fov: 42 }, blendIn: 1.8, hold: 2.4, blendOut: 2, keepPlayer: 0.12 } },
        { type: 'milestone', id: 'ch6-alone' },
        line(SAY.alone, 4),
        { type: 'player-control', enabled: true },
      ],
    },
    { id: 'ch6-gusts', when: { type: 'zone', id: 'ch6-gusts' }, requiresFlag: 'ch6-lost', do: [line(SAY.gusts, 4)] },
    { id: 'ch6-handle', when: { type: 'zone', id: 'ch6-handle' }, requiresFlag: 'ch6-lost', do: [line(SAY.brake, 5)] },
    {
      id: 'ch6-stop',
      when: { type: 'interact', id: 'ch6-brake' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-action', action: 'reach', wait: false },
        { type: 'wait', seconds: 0.9 },
        { type: 'sound', id: 'metal-creak' },
        { type: 'sound', id: 'stone-grind' },
        { type: 'flag', flag: 'ch6-stopped' },
        { type: 'music', intensity: 0, blend: 5 },
        { type: 'wind-profile', profile: NOTHING, blend: 6 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, INTAKE.y - 8, 0), framing: { distance: 72, pitch: -0.16, fov: 44 }, blendIn: 2, hold: 5.4, blendOut: 2.4 } },
        { type: 'wait', seconds: 3 },
        { type: 'atmosphere', partial: STILLED, blend: 8 },
        { type: 'wait', seconds: 4.6 },
        line(SAY.quiet, 5),
        { type: 'wait', seconds: 5.6 },
        // it comes down by itself, slowly, with nothing left to carry it but him
        { type: 'flag', flag: 'ch6-returned' },
        { type: 'shot', wait: false, shot: { target: onPlayer(1.4), close: true, framing: { distance: 8.5, pitch: 0.2, fov: 36 }, blendIn: 2, hold: 4.2, blendOut: 2.4 } },
        { type: 'wait', seconds: 2.6 },
        line(SAY.back, 4),
        { type: 'player-confidence', value: 1 },
        { type: 'music', intensity: 0.35, blend: 8 },
        { type: 'wait', seconds: 3 },
        { type: 'sound', id: 'door' },
        { type: 'flag', flag: 'ch6-way-out' },
        { type: 'milestone', id: 'ch6-stopped' },
        { type: 'player-control', enabled: true },
        { type: 'wait', seconds: 1.5 },
        line(SAY.door, 4),
      ],
    },
    {
      id: 'ch6-exit',
      when: { type: 'zone', id: 'ch6-exit' },
      requiresFlag: 'ch6-way-out',
      do: [
        { type: 'player-control', enabled: false },
        { type: 'milestone', id: 'ch6-complete' },
        { type: 'player-walk', target: polar(94, 30, TOP), wait: false },
        { type: 'wait', seconds: 1 },
        { type: 'complete-chapter', next: 'final-escape', through: 'light' },
      ],
    },
  ];

  const groundAt = (x: number, z: number): number => {
    const limit = player.position.y + 2.1;
    const onFan = fan.topAt(x, z);
    return Math.max(arcAt(x, z, limit), onFan <= limit ? onFan : PIT);
  };
  const terrain: ITerrain = { heightAt: groundAt, normalAt: (_x, _z, out) => out.set(0, 1, 0), surfaceAt: () => 'stone' };

  const update = (dt: number, elapsed: number): void => {
    const story = ctx.story;
    const p = player.position;
    const lostIt = story.getFlag('ch6-lost');
    const back = story.getFlag('ch6-returned');
    const stopped = story.getFlag('ch6-stopped');
    if (!state.ready && story.hasMilestone('ch6-arrived')) {
      state.ready = true;
      if (story.getFlag('ch6-map-lit')) state.wake = 1;
      if (story.getFlag('ch6-map-red')) state.journey = 0.8;
      capstans.forEach((c, i) => void (story.getFlag(`ch6-fan-${i + 1}`) && c.finish()));
      // pick the climb up from the highest place he had reached
      const places: [string, THREE.Vector3][] = [['ch6-taken', LANDING], ['ch6-level-3', flightPoint(2)], ['ch6-level-2', flightPoint(1)], ['ch6-level-1', flightPoint(0)]];
      const reached = stopped ? polar(82, 27.5, TOP) : places.find(([flag]) => story.getFlag(flag))?.[1];
      if (reached) {
        player.teleport(reached, NORTH);
        flight.checkpoint.copy(reached);
        ctx.camera.snap();
      }
      if (story.getFlag('ch6-taken')) {
        if (!lostIt) story.setFlag('ch6-lost');
        state.flung = -1;
        player.controlEnabled = true;
        ctx.camera.setFraming(ALONE_VIEW, 0);
      }
      if (stopped) {
        state.stopped = 30;
        story.setFlag('ch6-returned');
        story.setFlag('ch6-way-out');
        ctx.wind.setProfile(NOTHING, 0);
        ctx.atmosphere.adjust(STILLED, 0);
      }
    }

    const east = state.east ? p.x > 9 : p.x > 14;
    if (east !== state.east && p.y > 20) {
      state.east = east;
      ctx.camera.setFraming({ yaw: east ? EAST_YAW : VIEW.yaw }, 3.5);
    }

    // ---- the machine
    const f1 = story.getFlag('ch6-fan-1');
    const f2 = story.getFlag('ch6-fan-2');
    if (stopped) state.stopped = Math.max(0, state.stopped) + dt;
    const power = stopped ? Math.max(0, 1 - state.stopped / 6.5) ** 1.5 : 1;
    lower.speed = damp(lower.speed, (f1 ? 2.6 : 0.1) * power, 0.8, dt);
    fan.speed = FAN.speed * power;
    intake.speed = damp(intake.speed, (f2 ? 1.5 : 0.7) * power, 0.9, dt);
    for (const r of [lower, fan, intake]) r.update(dt);
    if (!player.airborne && Math.abs(p.y - FAN.y) < 0.4 && fan.topAt(p.x, p.z) > PIT) {
      fan.carry(p);
      once(SAY.fan, 5);
    }
    capstans.forEach((c, i) => {
      const enabled = state.ready && !lostIt && c.amount < 1 && !c.held;
      cranks[i].enabled = enabled;
      c.update(dt);
      if (c.done) story.setFlag(`ch6-fan-${i + 1}`);
    });
    const pushing = capstans.find((c) => c.held);

    // ---- the map
    if (story.getFlag('ch6-map-lit')) state.wake = Math.min(1, state.wake + dt / 4.2);
    if (story.getFlag('ch6-map-red')) state.journey = Math.min(stopped ? 1 : 0.8, state.journey + dt / 5);
    state.pull = damp(state.pull, power, 1.5, dt);
    map.set(state.wake, state.journey, state.pull);
    wellLight.intensity = 40 + 260 * clamp01(lower.speed / 2.6);

    // ---- columns of air
    const [centre, breathing, second, last] = flight.draughts;
    centre.open = f1 && !stopped;
    const cycle = (elapsed % 6.4) / 6.4;
    breathing.open = f1 && !stopped && cycle < 0.62;
    second.open = f1 && !stopped;
    last.open = f2 && !stopped;
    if (f1 && Math.abs(p.y - FIRST) < 2 && Math.hypot(p.x - COLUMN.x, p.z - COLUMN.z) < 9 && !player.airborne) once(SAY.breathe, 5);
    airLight.position.set(p.x * 0.6, p.y + 5, p.z * 0.6 + 2);

    // ---- the cape
    const held = !lostIt || back;
    if (!story.getFlag('ch6-taken') && f2 && p.y > 88 && player.airborne) {
      story.setFlag('ch6-taken');
      state.taking = 0;
    }
    if (state.taking >= 0 && !lostIt) {
      // it has him by the cape, and pulls
      state.taking += dt;
      player.leap(0);
      player.carriage = 'hang';
      p.x = damp(p.x, 0.25 * Math.sin(elapsed * 9), 3, dt);
      p.z = damp(p.z, 0.2 * Math.cos(elapsed * 7), 3, dt);
      p.y = damp(p.y, 91.5 + 0.12 * Math.sin(elapsed * 13), 2.4, dt);
      snagPoint.set(p.x + 0.4 * Math.sin(elapsed * 5), p.y + 4.3, p.z);
    }
    ctx.cloth.snag = state.taking >= 0 && !lostIt ? snagPoint : null;
    if (lostIt && state.taking >= 0) {
      state.taking = -1;
      state.flung = 0;
      from.copy(p);
      player.carriage = 'fall';
    }
    if (state.flung >= 0) {
      state.flung += dt;
      const t = clamp01(state.flung / 2);
      p.lerpVectors(from, LANDING, t);
      p.y += 5 * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - t);
      player.leap(0);
      player.carriage = 'fall';
      if (t >= 1) {
        state.flung = -1;
        player.carriage = 'none';
      }
    }
    if (lostIt && !back) {
      // streaming from the hub like all the others, but red
      const a = intake.angle * 1 + 0.6;
      const sink = stopped ? smoothstep(4.5, 13, state.stopped) : 0;
      taken.position.set(Math.sin(a) * 5.6 * (1 - sink), INTAKE.y - 1.4, Math.cos(a) * 5.6 * (1 - sink));
      if (sink > 0) taken.position.lerp(live.copy(p).setY(p.y + 4.5), easeInOutCubic(sink));
      ctx.cloth.worn = false;
      ctx.cloth.holdAt(taken);
    } else if (pushing) {
      ctx.cloth.worn = false;
      ctx.cloth.holdAt(pushing.far);
    } else {
      if (!ctx.cloth.worn) ctx.cloth.holdAt(null);
      ctx.cloth.worn = true;
    }

    // ---- flight, or only his hands
    const whole = held && !pushing && state.taking < 0 && !stopped;
    player.climb = state.taking >= 0 || state.flung >= 0 || pushing ? 0 : CLIMB;
    const down = flight.charges;
    flight.update(dt, elapsed, whole);
    if (flight.charges < down && player.airborne === false) state.level = 0;
    if (state.taking >= 0 || state.flung >= 0) player.fallLimit = 0;
    [FIRST, LEDGE, SECOND].forEach((y, i) => {
      if (!player.airborne && Math.abs(p.y - y) < 0.3 && !lostIt) {
        const flag = `ch6-level-${i + 1}`;
        if (!story.getFlag(flag)) story.setFlag(flag);
      }
    });
    if (!player.airborne && Math.abs(p.y - SECOND) < 0.3) once(SAY.theirs, 5);

    // ---- the last climb
    player.push.set(0, 0, 0);
    let storm = 0;
    if (lostIt && !stopped) {
      for (const j of jets) {
        j.update(dt, player.push);
        storm = Math.max(storm, j.onPlayer);
      }
    } else for (const j of jets) j.group.visible = false;
    player.stormExposure = damp(player.stormExposure, storm, 6, dt);
    brake.enabled = lostIt && !stopped && !player.airborne;
    const thrown = easeInOutCubic(clamp01(stopped ? state.stopped / 1.6 : 0));
    swingArm.rotation.x = -0.55 + 1.15 * thrown;
    const out = story.getFlag('ch6-way-out') ? 1 : 0;
    wayOut.setAmount(out);
    wayOut.setGain(0.8);
    wayOut.update(dt);
    doorLight.intensity = damp(doorLight.intensity, 85 * out, 2, dt);
    (lid.material as THREE.MeshBasicMaterial).color.setHex(0x8d9cb4).lerp(live2.setHex(0xffe2b4), smoothstep(3, 10, state.stopped));

    // ---- the others' cloths
    if (Math.abs(p.y - INTAKE.y) < 75) {
      caught.forEach((c, i) => {
        const m = lost.meshes[i];
        const a = c.angle + intake.angle;
        const free = stopped ? Math.max(0, state.stopped - 5.5 - c.loose) : 0;
        if (free <= 0) {
          m.position.set(Math.sin(a) * c.r, INTAKE.y - 0.8, Math.cos(a) * c.r);
          m.rotation.set(0, a + Math.PI / 2, 0);
          // trailing behind the blade
          m.rotation.z = 0.95 * Math.min(1, intake.speed);
          c.from.copy(m.position);
          lost.wave(i, elapsed, 0.3 + 0.7 * Math.min(1, intake.speed));
        } else {
          // let go: they come down like leaves, and drift out of the open door
          const t = clamp01(free / 15);
          const e = t * t * (3 - 2 * t);
          m.position.lerpVectors(c.from, EXIT, e);
          m.position.y += 5 * Math.sin(Math.PI * t);
          m.position.x += 3 * Math.sin(free * 0.9 + i) * (1 - t);
          m.position.z += 3 * Math.cos(free * 0.7 + i * 2) * (1 - t);
          m.rotation.z = 0.5 * Math.sin(free * 1.3 + i);
          m.rotation.y += c.spin * dt * 0.6;
          m.visible = t < 0.995;
          lost.wave(i, elapsed, 0.6);
        }
      });
    }
    scrap.update(dt, elapsed);
  };
  const live2 = new THREE.Color();
  function flightPoint(i: number): THREE.Vector3 {
    const f = flight.fountains[i];
    return new THREE.Vector3(f.x, f.y ?? 0, f.z);
  }

  return {
    id: 'great-structure',
    title: 'The Great Structure',
    group,
    terrain,
    spawn: { position: spawn, heading: NORTH },
    route: { beats: [{ id: 'with-him', kind: 'companion', position: spawn.clone().setY(2), releaseRadius: 0.01, requiresFlag: 'ch6-never' }] },
    windProfile: DRAWN_IN,
    windZones: [],
    atmosphere: ATMOSPHERE,
    interactables: [...cranks, brake, scrap.interactable],
    zones: [
      { id: 'ch6-map', center: new THREE.Vector3(0, 0, 21), radius: 7, reach: 4 },
      { id: 'ch6-capstan', center: CAPSTANS[0].clone(), radius: 7, reach: 4 },
      { id: 'ch6-gusts', center: polar(-46, 26, GALLERY), radius: 6, reach: 6 },
      { id: 'ch6-handle', center: polar(72, 26, TOP), radius: 6, reach: 4 },
      { id: 'ch6-exit', center: polar(94, 28.6, TOP), radius: 2.4, reach: 4 },
    ],
    storyBeats,
    cameraFraming: VIEW,
    cameraInterests: [],
    bounds: { minX: -60, maxX: 60, minZ: -60, maxZ: 77 },
    update,
    dispose(): void {
      player.ledges = false;
      player.climb = 0;
      player.guide = null;
      player.fallLimit = 60;
      player.stormExposure = 0;
      player.push.set(0, 0, 0);
      ctx.cloth.snag = null;
      ctx.cloth.holdAt(null);
      ctx.cloth.worn = false;
      for (const id of colliderIds) ctx.collision.remove(id);
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
};

function xz(v: THREE.Vector3): [number, number] {
  return [v.x, v.z];
}
