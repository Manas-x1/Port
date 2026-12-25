/**
 * Chapter VII — The Way Out.
 * The machine has stopped and with it every wind there was. In the harbour stands a ship like a seed, its petals
 * bare. He gives it the cape; it is not enough, not for one alone, until everyone else's cloths come over the wall to help. Then the
 * long way round: over each place of the journey, where each place's cloths go home and take its wind with them,
 * until only the red one is left. At the edge of the air he lets it go.
 *
 * From the launch on, the ship stands still and the world is moved under it.
 */
import * as THREE from 'three';
import type { AtmosphereProfile, ChapterFactory, ChapterInstance, Collider, Interactable, ITerrain, StoryAction, StoryBeat, WindProfile } from '../core/types';
import { clamp, clamp01, createRng, damp, easeInOutCubic, easeOutCubic, smoothstep } from '../core/math';
import { PALETTE } from '../core/palette';
import { ATMOSPHERE_PRESETS, sunDirection } from '../effects/AtmospherePresets';
import { chapterCard, closingCard } from '../narrative/cards';
import { CapeFlight } from '../world/CapeFlight';
import { SCRAP_DYES, SCRAP_FLAGS, scrapCount } from '../world/CapeHistory';
import { groundBelow, PLACE_AT, WorldBelow } from '../world/WorldBelow';
import { DECK, FLOOR, homeHeight, LitHouse, Planet, SeedVessel } from '../world/props/HarbourProps';
import { createLightWall } from '../world/props/LightWall';
import { LostCloths, Rotor } from '../world/props/MachineProps';
import { bake, createWindFountain, part, stoneMaterial, tapered } from '../world/props/TempleProps';

const P = PALETTE.finalEscape;
const NORTH = Math.PI;
const EAST = Math.PI / 2;
const DISC = 46;
const TERRACE = { x0: -88, x1: -60, z: 8, y: 12 };
const STAIR_END = -40;
/** Up to the doorway in the seed's south side. */
const RAMP = { half: 1.45, foot: 16, top: 4.35 };
const TOWER = { x: -124, r: 36 };
const HELM = new THREE.Vector3(0, DECK, 2.3);
const MASTS = [-58, -30, 26, 58, 92, 128].map((a) => new THREE.Vector3(Math.sin((a * Math.PI) / 180) * 35, 0, -Math.cos((a * Math.PI) / 180) * 35));
const CRUISE = 64;
/** Columns of wind along the way: metres to the side, metres along. Flying through one gives a push and a note. */
const COLUMNS = [[-26, 200], [30, 285], [-34, 470], [20, 565], [44, 745], [-18, 830], [-46, 905], [26, 1075], [48, 1165], [-22, 1245], [14, 1400], [-36, 1490]] as const;
const NOTES = [0, 2, 4, 7, 9, 12, 9, 7, 4, 7, 9, 12];

const SAY = {
  start: 'No wind. Not even a little.',
  ship: 'A ship. Shut tight, like a seed. Somebody kept it ready.',
  sail: 'But its petals are bare. And there is no wind left to fill them.',
  only: 'Only what you are still holding.',
  berth: 'Six ships came here before. All six left. Somebody always gave something up.',
  carried: 'You carried me all the way here.',
  ask: 'I would not ask if there was another way.',
  notEnough: 'Not enough. Not for one alone.',
  look: 'Wait. Look.',
  came: 'They came. All of them.',
  round: 'The long way round. I steer, you pull.',
  over: [
    'It is moving again. The whole field.',
    'The fog is lifting. The lamps were on all along.',
    'This is where you first caught me.',
    'Listen. It still knows the song.',
    'And this is where you found me.',
  ],
  last: 'Everyone is home. Just the two of us again.',
  up: 'One more time. Up.',
  air: 'There is no air where I am going.',
  fly: 'Nothing for you to fly on.',
  home: 'Go home. It is yours now. All of it.',
  gift: 'You kept a piece of everyone. So it leaves me a piece of itself.',
  light: 'They left the light on.',
} as const;

const line = (text: string, duration = 4.5): StoryAction => ({ type: 'card', subtitle: text, style: 'line', duration });

const HARBOUR: AtmosphereProfile = {
  ...ATMOSPHERE_PRESETS['final-escape'],
  sunDirection: sunDirection(232, 24),
  sunColor: 0xffcfa2,
  sunIntensity: 4.2,
  hemiSky: 0x9db2d6,
  hemiGround: 0xcfa9a2,
  hemiIntensity: 1.6,
  skyTop: 0x6aa6b8,
  skyHorizon: 0xf7d6b0,
  skyBottom: 0xefcfb8,
  fogColor: 0xefcfb8,
  tint: 0xfff4ee,
  fogDensity: 0.0042,
  dustAmount: 0.12,
};
const LAUNCHED: Partial<AtmosphereProfile> = { fogDensity: 0.0021, bloom: 0.55, dustAmount: 0.8, hemiIntensity: 2.3, hemiGround: 0xe0c0a8 };
/** Each place keeps its own light. */
const SKIES: Partial<AtmosphereProfile>[] = [
  { skyTop: 0x79b4bd, skyHorizon: 0xf8e6bd, skyBottom: 0xefe0bd, fogColor: 0xefe0bd },
  { skyTop: 0x5f8fb0, skyHorizon: 0xd9d6cf, skyBottom: 0xb2bccd, fogColor: 0xb2bccd },
  { skyTop: 0x5f8f9d, skyHorizon: 0xeccfae, skyBottom: 0xcdb8ab, fogColor: 0xcdb8ab },
  { skyTop: 0x5a7f92, skyHorizon: 0xf2b483, skyBottom: 0xd98f66, fogColor: 0xd99a72 },
  { skyTop: 0x4b7693, skyHorizon: 0xf6cf9a, skyBottom: 0xe2bd8f, fogColor: 0xe2bd8f },
];
const SPACE: Partial<AtmosphereProfile> = { skyTop: 0x04050c, skyHorizon: 0x0a1020, skyBottom: 0x05070f, fogColor: 0x0a1020, fogDensity: 0.0001, sunDisc: 0, dustAmount: 0, bloom: 0.65, hemiIntensity: 1.15, hemiSky: 0x6f8fc0, hemiGround: 0x7fb4bc, vignette: 0.3 };
const NIGHT: Partial<AtmosphereProfile> = { skyTop: 0x0a1226, skyHorizon: 0x2c3a5c, skyBottom: 0x1a2440, fogColor: 0x1c2744, fogDensity: 0.011, sunColor: 0x9fb8e8, sunIntensity: 1.1, hemiSky: 0x6f86b8, hemiGround: 0x3c4a68, hemiIntensity: 1.25, dustAmount: 0 };
const STILL: WindProfile = { direction: NORTH, strength: 0, gustiness: 0, gustInterval: [90, 120], turbulence: 0 };
const SAILING: WindProfile = { direction: NORTH - 0.75, strength: 0.85, gustiness: 0.4, gustInterval: [6, 11], turbulence: 0.35 };
const THIN: WindProfile = { direction: NORTH, strength: 0.16, gustiness: 0, gustInterval: [90, 120], turbulence: 0.1 };
const VIEW = { distance: 46, pitch: 0.38, yaw: 0.3 };
const FLIGHT_VIEW = { distance: 62, pitch: 0.36, yaw: 0.12, fov: 40, lookAhead: 0 };
const DECK_VIEW = { distance: 32, pitch: 0.3, yaw: 0.42, fov: 40, lookAhead: 0 };

export const createFinalEscape: ChapterFactory = (ctx): ChapterInstance => {
  const group = new THREE.Group();
  const disposables: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(thing: T): T => (disposables.push(thing), thing);
  const colliderIds: string[] = [];
  const collide = (c: Collider): void => {
    colliderIds.push(c.id);
    ctx.collision.add(c);
  };
  const player = ctx.player;
  const time = ctx.wind.uniforms.uTime;
  const rng = createRng(7707);
  const say = (text: string, duration = 4.5): void => ctx.events.emit('story:card', { subtitle: text, style: 'line', duration });

  // ------------------------------------------------------------- the world
  const land = new THREE.Group();
  group.add(land);
  const world = keep(new WorldBelow(time));
  land.add(world.group);

  const still = new THREE.Group();
  const stone = stoneMaterial(0x8f8598);
  const dark = stoneMaterial(0x5f586c);
  const tiles = [stoneMaterial(0xb3a69e), stoneMaterial(0xa89b97), stoneMaterial(0xc0b2a4)];
  const bronze = keep(new THREE.MeshStandardMaterial({ color: 0xa07c42, roughness: 0.55, flatShading: true }));
  // the floor: rings of slabs round the cradle
  still.add(part(new THREE.CylinderGeometry(DISC, DISC + 3, 9, 72), dark, 0, -4.8, 0));
  for (let r = 1; r < DISC - 0.4; ) {
    const depth = Math.min(2.6 + rng() * 1.6, DISC - r);
    const count = Math.max(6, Math.round(((r + depth / 2) * Math.PI * 2) / (3 + rng() * 2)));
    for (let i = 0; i < count; i++) {
      const shape = new THREE.Shape();
      const a0 = (i / count) * Math.PI * 2;
      const a1 = ((i + 1) / count) * Math.PI * 2 - 0.05 / (r + depth);
      shape.absarc(0, 0, r + depth - 0.05, a0, a1, false);
      shape.absarc(0, 0, r + 0.02, a1, a0, true);
      still.add(part(new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false, curveSegments: 2 }).rotateX(-Math.PI / 2).translate(0, -0.31 - rng() * 0.03, 0), tiles[Math.floor(rng() * 3)]));
    }
    r += depth;
  }
  // a low rim, open where the stairs arrive
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const x = Math.sin(a) * (DISC - 0.7);
    if (x < -41) continue;
    const block = part(tapered(6.6, 1.5, 6.4, 1.1, 0.8 + 0.25 * rng()), stone, x, 0, Math.cos(a) * (DISC - 0.7));
    block.rotation.y = a;
    still.add(block);
  }
  // the terrace under the tower's door, and the stairs down
  still.add(part(new THREE.BoxGeometry(TERRACE.x1 - TERRACE.x0, 22, TERRACE.z * 2), dark, (TERRACE.x0 + TERRACE.x1) / 2, TERRACE.y - 11.3, 0));
  for (let x = TERRACE.x0; x < TERRACE.x1; x += 3.5) for (let z = -TERRACE.z; z < TERRACE.z; z += 4) still.add(part(new THREE.BoxGeometry(3.44, 0.34, 3.94), tiles[Math.floor(rng() * 3)], x + 1.75, TERRACE.y - 0.17, z + 2));
  const STEPS = 24;
  for (let i = 0; i < STEPS; i++) {
    const w = (STAIR_END - TERRACE.x1) / STEPS;
    const top = TERRACE.y * (1 - (i + 1) / STEPS) + 0.12;
    still.add(part(new THREE.BoxGeometry(w - 0.04, 8, 12), tiles[i % 3], TERRACE.x1 + (i + 0.5) * w, top - 4, 0));
  }
  for (const s of [-1, 1]) {
    for (const x of [-84, -72, -61]) still.add(part(tapered(1.6, 1.6, 1.2, 1.2, 1.5), stone, x, TERRACE.y, s * (TERRACE.z - 0.9)));
    still.add(part(tapered(2.6, 2.6, 2, 2, 9), stone, STAIR_END + 1, -0.1, s * 8.2));
    collide({ id: `ch7:gate${s}`, kind: 'circle', x: STAIR_END + 1, z: s * 8.2, radius: 1.6, top: 9 });
  }
  // the tower, silent now
  still.add(part(new THREE.CylinderGeometry(TOWER.r - 3, TOWER.r, 190, 32, 1, true), dark, TOWER.x, 80, 0));
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    if (Math.abs(a - EAST) < 0.2) continue;
    const rib = part(tapered(3, 2.2, 2.2, 1.6, 196), stone, TOWER.x + Math.sin(a) * (TOWER.r - 1), -14, Math.cos(a) * (TOWER.r - 1));
    rib.rotation.y = a;
    still.add(rib);
  }
  for (const y of [38, 84, 130, 174]) still.add(part(new THREE.CylinderGeometry(TOWER.r + 0.9, TOWER.r + 0.9, 2.4, 40), stone, TOWER.x, y, 0), part(new THREE.CylinderGeometry(TOWER.r + 1.1, TOWER.r + 1.1, 0.5, 40), bronze, TOWER.x, y - 1.6, 0));
  for (const s of [-1, 1]) still.add(part(tapered(2, 2.2, 1.7, 2, 9), stone, TERRACE.x0 + 0.6, TERRACE.y - 0.2, s * 3.6));
  still.add(part(new THREE.BoxGeometry(2.6, 1.6, 10), stone, TERRACE.x0 + 0.6, TERRACE.y + 9.3, 0));
  // six empty berths, each with a mast and an old knot
  const knots = MASTS.map((m, i) => {
    still.add(part(new THREE.CylinderGeometry(4.6, 4.9, 0.16, 20), dark, m.x * 0.86, 0.02, m.z * 0.86));
    still.add(part(tapered(1.4, 1.4, 1, 1, 0.9), stone, m.x, 0, m.z), part(new THREE.CylinderGeometry(0.14, 0.24, 9.5, 7), bronze, m.x, 5, m.z), part(new THREE.TorusGeometry(0.4, 0.07, 5, 14), bronze, m.x, 9.9, m.z));
    collide({ id: `ch7:mast${i}`, kind: 'circle', x: m.x, z: m.z, radius: 0.9, top: 9 });
    const material = keep(new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
    const knot = part(new THREE.TorusKnotGeometry(0.24, 0.09, 40, 5), material, m.x, 3.3, m.z + 0.18);
    keep(knot.geometry);
    land.add(knot);
    return { material, color: new THREE.Color(SCRAP_DYES[i]), glow: 0 };
  });
  // the cradle and the ramp
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI;
    if (i === 3) continue;
    const arm = part(tapered(1, 1.3, 0.7, 0.7, 2.3), bronze, Math.sin(a) * 4.6, -0.1, Math.cos(a) * 4.6);
    arm.rotation.order = 'YXZ';
    arm.rotation.set(-0.32, a, 0);
    still.add(arm);
  }
  still.add(part(new THREE.CylinderGeometry(2.1, 2.6, 0.5, 18), dark, 0, 0.2, 0));
  const baked = keep(bake(still));
  land.add(baked.group);
  const ramp = part(keep(new THREE.BoxGeometry(RAMP.half * 2, 0.2, Math.hypot(RAMP.foot - RAMP.top, DECK) + 0.2)), keep(new THREE.MeshStandardMaterial({ color: 0x5b5468, roughness: 0.8, flatShading: true })), 0, DECK / 2 - 0.1, (RAMP.foot + RAMP.top) / 2);
  ramp.rotation.x = Math.atan2(DECK, RAMP.foot - RAMP.top);
  land.add(ramp);
  const rotor = keep(new Rotor({ position: new THREE.Vector3(TOWER.x, 168, 0), blades: 9, hub: 5, radius: 44, width: 8, tilt: 0.5 }, dark, bronze));
  land.add(rotor.object);
  // the line in the floor that carries the light from the rim to the ship
  const channel: number[] = [];
  const channelIndex: number[] = [];
  const N = 360;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const a = -EAST + t * Math.PI * 2 * 2.6;
    const r = 43 - 34 * t;
    for (const s of [-1, 1]) channel.push(Math.sin(a) * (r + s * 0.32), 0.03, Math.cos(a) * (r + s * 0.32));
    if (i < N) channelIndex.push(i * 2, i * 2 + 2, i * 2 + 1, i * 2 + 1, i * 2 + 2, i * 2 + 3);
  }
  const channelGeometry = keep(new THREE.BufferGeometry());
  channelGeometry.setAttribute('position', new THREE.Float32BufferAttribute(channel, 3));
  channelGeometry.setIndex(channelIndex);
  const channelLight = new THREE.Mesh(channelGeometry, keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(P.gold).multiplyScalar(1.6), toneMapped: false, side: THREE.DoubleSide })));
  const channelDark = new THREE.Mesh(channelGeometry.clone().translate(0, -0.012, 0), keep(new THREE.MeshBasicMaterial({ color: 0x4a4250, side: THREE.DoubleSide })));
  keep(channelDark.geometry);
  land.add(channelLight, channelDark);
  const behind = keep(createLightWall(P.gold, time));
  behind.object.position.set(TERRACE.x0 + 0.2, TERRACE.y, 0);
  behind.object.rotation.y = EAST;
  behind.object.scale.set(2.2, 0.3, 1);
  land.add(behind.object);

  const columns = COLUMNS.map(([x, at], i) => {
    const prop = keep(createWindFountain(time));
    const foot = groundBelow(x, -at);
    prop.object.position.set(x, foot, -at);
    prop.object.scale.set(7, 16, 7);
    for (const ring of [...prop.object.children.slice(0, 3), ...prop.object.children.filter((c) => c.name.startsWith('model:'))]) ring.visible = false;
    prop.object.visible = false;
    land.add(prop.object);
    return { prop, x, at, note: NOTES[i], done: false };
  });

  // --------------------------------------------------- the ship, the cloths
  const ship = keep(new SeedVessel(bronze));
  group.add(ship.object);
  const cloths = keep(new LostCloths(ship.slots.length, 300));
  group.add(cloths.group);
  const flock = cloths.meshes.map((m, i) => {
    m.visible = false;
    const place = i % 5;
    return { place, spot: Math.floor(i / 5), turn: rng() * 6.28, side: rng() < 0.5 ? -1 : 1, late: i * 0.27 + rng() * 0.4, freed: -1, leave: rng() * 2.6, from: new THREE.Vector3(), scale: new THREE.Vector3() };
  });
  const planet = keep(new Planet());
  group.add(planet.mesh, planet.stars);
  const house = keep(new LitHouse());
  house.object.visible = false;
  group.add(house.object);
  const shipLight = new THREE.PointLight(0xffc67c, 0, 46, 1.4);
  shipLight.position.set(0, 6, 3);
  group.add(shipLight);

  // the ends a cape can be held by
  const hands = new THREE.Object3D();
  hands.position.set(0, 1.15, 0.42);
  player.object.add(hands);
  const halyard = new THREE.Object3D();
  const free = new THREE.Object3D();
  group.add(halyard, free);

  player.ledges = true;
  player.climb = 0;
  const spawn = new THREE.Vector3(-81, TERRACE.y, 0);
  const flight = keep(new CapeFlight(ctx, { group, start: spawn, heading: EAST, fallBelow: 16 }));
  flight.charges = 2;

  const state = {
    ready: false,
    aloft: false,
    home: false,
    holding: false,
    hoist: -1,
    come: -1,
    rung: 0,
    lift: -1,
    s: 0,
    speed: 0,
    x: 0,
    vx: 0,
    dive: 0,
    boost: 0,
    rise: -1,
    free: -1,
    go: -1,
    orbit: -1,
    stir: 0,
    breath: 0,
    lurch: -1,
  };
  const whole = (): boolean => scrapCount(ctx.story) === SCRAP_FLAGS.length;

  const live = new THREE.Vector3();
  const onPlayer = (lift: number) => (): THREE.Vector3 => live.copy(player.position).setY(player.position.y + lift);
  const give: Interactable = { id: 'ch7-give', position: ship.stemFoot.clone().setZ(0.2).setY(DECK + 1.2), radius: 2.6, enabled: true, once: true, onInteract: () => undefined };
  const letGo: Interactable = { id: 'ch7-let-go', position: ship.stemFoot.clone().setZ(0.2).setY(DECK + 1.2), radius: 3, enabled: false, once: true, onInteract: () => undefined };
  const berth: Interactable = { id: 'ch7-berth', position: MASTS[0].clone().setY(1.2), radius: 3, enabled: true, once: true, onInteract: () => say(SAY.berth, 6) };

  const atStem = new THREE.Vector3(0, DECK, 0.5);
  const storyBeats: StoryBeat[] = [
    {
      id: 'ch7-intro',
      when: { type: 'start' },
      do: [
        { type: 'music', intensity: 0.12, blend: 5 },
        { type: 'player-confidence', value: 1 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(-36, 14, 0), framing: { distance: 150, pitch: 0.17, yaw: 0.42, fov: 42 }, blendIn: 0, hold: 6, blendOut: 5 } },
        { type: 'wait', seconds: 1.2 },
        { type: 'milestone', id: 'ch7-arrived' },
        chapterCard('final-escape'),
        { type: 'wait', seconds: 6.4 },
        line(SAY.start),
      ],
    },
    {
      id: 'ch7-ship',
      when: { type: 'zone', id: 'ch7-ship' },
      do: [
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 9, 0), framing: { distance: 58, pitch: 0.16, yaw: 0.55 }, blendIn: 2.5, hold: 5, blendOut: 3, keepPlayer: 0.25 } },
        line(SAY.ship, 4.5),
        { type: 'wait', seconds: 5 },
        line(SAY.sail, 5),
        { type: 'wait', seconds: 5.6 },
        line(SAY.only, 5),
        { type: 'milestone', id: 'ch7-at-ship' },
      ],
    },
    {
      // His hands, the cape in them, and the bare stem.
      id: 'ch7-offer',
      when: { type: 'interact', id: 'ch7-give' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-walk', target: atStem, wait: true },
        { type: 'call', fn: () => void (state.holding = true) },
        { type: 'music', intensity: 0, blend: 3 },
        { type: 'sound', id: 'cloth-release' },
        { type: 'shot', wait: false, shot: { target: onPlayer(1.25), close: true, framing: { distance: 7.5, pitch: 0.1, yaw: 2.05, fov: 34 }, blendIn: 2.4, hold: 9.5, blendOut: 2.5 } },
        { type: 'wait', seconds: 2.4 },
        line(SAY.carried, 4.5),
        { type: 'wait', seconds: 5 },
        line(SAY.ask, 4.5),
        { type: 'wait', seconds: 3.6 },
        { type: 'player-action', action: 'raise-hand', wait: false },
        { type: 'wait', seconds: 0.7 },
        { type: 'call', fn: () => void (state.hoist = 0) },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'wait', seconds: 5 },
        { type: 'flag', flag: 'ch7-given' },
        { type: 'milestone', id: 'ch7-given' },
      ],
    },
    {
      // One is not enough. Then the others come.
      id: 'ch7-call',
      when: { type: 'flag', flag: 'ch7-given' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 9.5, 0), framing: { distance: 46, pitch: 0.1, yaw: 0.45, fov: 36 }, blendIn: 2, hold: 8.5, blendOut: 1.5 } },
        { type: 'wait', seconds: 2.2 },
        { type: 'gust', power: 0.35, duration: 3 },
        { type: 'sound', id: 'metal-creak' },
        { type: 'call', fn: () => void (state.lurch = 0) },
        { type: 'wait', seconds: 3.4 },
        { type: 'sound', id: 'stone-grind' },
        { type: 'wait', seconds: 0.8 },
        line(SAY.notEnough, 4.5),
        { type: 'wait', seconds: 6 },
        { type: 'sound', id: 'cloth-snap' },
        line(SAY.look, 3),
        { type: 'flag', flag: 'ch7-come' },
        { type: 'music', intensity: 0.45, blend: 9 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(-34, 34, 0), framing: { distance: 118, pitch: 0.1, yaw: 0.35, fov: 44 }, blendIn: 1.8, hold: 5.2, blendOut: 2.6 } },
        { type: 'wait', seconds: 6.6 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 10, 0), framing: { distance: 50, pitch: 0.14, yaw: 0.4, fov: 38 }, blendIn: 2.6, hold: 9, blendOut: 2 } },
        { type: 'wait', seconds: 3.4 },
        line(SAY.came, 5),
        { type: 'wait', seconds: 5.6 },
        { type: 'flag', flag: 'ch7-lift' },
        { type: 'milestone', id: 'ch7-lift' },
      ],
    },
    {
      id: 'ch7-launch',
      when: { type: 'flag', flag: 'ch7-lift' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-walk', target: HELM, wait: false },
        { type: 'sound', id: 'vessel-wake' },
        { type: 'wind-profile', profile: SAILING, blend: 4 },
        { type: 'gust', power: 1, duration: 9 },
        { type: 'music', intensity: 0.85, blend: 6 },
        { type: 'atmosphere', partial: LAUNCHED, blend: 9 },
        { type: 'wait', seconds: 3.2 },
        { type: 'sound', id: 'launch' },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 8, 0), framing: { distance: 74, pitch: 0.06, yaw: 0.5, fov: 44 }, blendIn: 1.6, hold: 5, blendOut: 4.5 } },
        { type: 'camera-framing', framing: FLIGHT_VIEW, blend: 5 },
        { type: 'wait', seconds: 7.5 },
        { type: 'milestone', id: 'ch7-aloft' },
        line(SAY.round, 5.5),
      ],
    },
    ...SAY.over.map((text, i): StoryBeat => ({
      id: `ch7-over-${i}`,
      when: { type: 'flag', flag: `ch7-over-${i}` },
      do: [
        { type: 'atmosphere', partial: SKIES[i], blend: 6 },
        { type: 'gust', power: 0.7, duration: 4 },
        { type: 'sound', id: 'resonate' },
        { type: 'wait', seconds: 0.8 },
        line(text, 5),
      ],
    })),
    {
      id: 'ch7-rise',
      when: { type: 'flag', flag: 'ch7-last' },
      do: [
        { type: 'player-control', enabled: false },
        line(SAY.last, 5),
        { type: 'music', intensity: 0.5, blend: 5 },
        { type: 'wait', seconds: 5.6 },
        line(SAY.up, 4),
        { type: 'sound', id: 'launch' },
        { type: 'gust', power: 1, duration: 8 },
        { type: 'call', fn: () => void (state.rise = 0) },
        { type: 'music', intensity: 0.9, blend: 5 },
        { type: 'atmosphere', partial: SPACE, blend: 13 },
        { type: 'wait', seconds: 11 },
        { type: 'wind-profile', profile: THIN, blend: 6 },
        { type: 'music', intensity: 0.18, blend: 7 },
        { type: 'camera-framing', framing: DECK_VIEW, blend: 6 },
        { type: 'wait', seconds: 6.5 },
        { type: 'flag', flag: 'ch7-high' },
        { type: 'milestone', id: 'ch7-high' },
        { type: 'player-control', enabled: true },
        line(SAY.air, 4.5),
        { type: 'wait', seconds: 5.4 },
        line(SAY.fly, 4.5),
      ],
    },
    {
      id: 'ch7-part',
      when: { type: 'interact', id: 'ch7-let-go' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-walk', target: atStem, wait: true },
        { type: 'player-action', action: 'reach', wait: false },
        { type: 'wait', seconds: 0.8 },
        { type: 'sound', id: 'cloth-release' },
        { type: 'call', fn: () => void (state.free = 0) },
        { type: 'shot', wait: false, shot: { target: onPlayer(1.7), close: true, framing: { distance: 11, pitch: 0.1, yaw: 0.6, fov: 38 }, blendIn: 2.2, hold: 40 } },
        { type: 'wait', seconds: 7 },
        { type: 'player-action', action: 'raise-hand', wait: false },
        { type: 'sound', id: 'chime' },
        { type: 'wait', seconds: 1.2 },
        { type: 'call', fn: () => (whole() ? say(SAY.gift, 6) : say(SAY.home, 5.5)) },
        { type: 'wait', seconds: 6.4 },
        { type: 'call', fn: () => (whole() ? say(SAY.home, 5.5) : undefined) },
        { type: 'call', fn: () => void (state.go = 0) },
        { type: 'player-action', action: 'raise-hand', wait: false },
        { type: 'sound', id: 'cloth-snap' },
        { type: 'music', intensity: 1, blend: 5 },
        { type: 'shot', wait: false, shot: { target: () => ctx.cloth.position, framing: { distance: 34, pitch: 0.22, yaw: 0.35, fov: 40 }, blendIn: 2.6, hold: 30, keepPlayer: 0.35 } },
        { type: 'wait', seconds: 7.6 },
        { type: 'flag', flag: 'ch7-parted' },
        { type: 'milestone', id: 'ch7-parted' },
      ],
    },
    {
      // The whole world, and a red thread running out over it.
      id: 'ch7-orbit',
      when: { type: 'flag', flag: 'ch7-parted' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'fade', opacity: 1, seconds: 1.8 },
        { type: 'player-visible', visible: false },
        { type: 'call', fn: () => void (state.orbit = 0) },
        { type: 'atmosphere', partial: SPACE, blend: 0 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 0, 0), framing: { distance: 262, pitch: 0.12, yaw: 0.02, fov: 40 }, blendIn: 0, hold: 200 } },
        { type: 'fade', opacity: 0, seconds: 3, wait: false },
        { type: 'wait', seconds: 8.5 },
        closingCard(),
        { type: 'wait', seconds: 8.5 },
        { type: 'music', intensity: 0.3, blend: 5 },
        { type: 'fade', opacity: 1, seconds: 2.4 },
        { type: 'flag', flag: 'ch7-home' },
      ],
    },
    {
      id: 'ch7-door',
      when: { type: 'flag', flag: 'ch7-home' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'fade', opacity: 1, seconds: 0.1 },
        { type: 'call', fn: (c) => ((state.home = true), c.player.teleport(new THREE.Vector3(1.4, 0, 25), NORTH), undefined) },
        { type: 'player-visible', visible: true },
        { type: 'wind-profile', profile: STILL, blend: 0 },
        { type: 'atmosphere', partial: NIGHT, blend: 0 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(0, 2.6, 6), framing: { distance: 48, pitch: 0.13, yaw: 0.3, fov: 34 }, blendIn: 0, hold: 200 } },
        { type: 'fade', opacity: 0, seconds: 3, wait: false },
        { type: 'wait', seconds: 1.6 },
        { type: 'player-walk', target: new THREE.Vector3(-1.25, 0, 4.15), stopDistance: 0.25, wait: false },
        { type: 'wait', seconds: 3 },
        line(SAY.light, 5),
        { type: 'wait', seconds: 5 },
        { type: 'shot', wait: false, shot: { target: new THREE.Vector3(-0.7, 1.9, 4), close: true, framing: { distance: 13, pitch: 0.1, yaw: 0.42, fov: 34 }, blendIn: 3.5, hold: 200 } },
        { type: 'wait', seconds: 2.2 },
        { type: 'player-action', action: 'reach', wait: false },
        { type: 'wait', seconds: 1 },
        // with all six pieces, one of them came home: it hangs by the door and stirs, though the night is still
        { type: 'call', fn: (c) => (whole() ? ((house.strip.visible = true), c.audio.play('cloth-release')) : undefined) },
        { type: 'wait', seconds: 2.6 },
        { type: 'call', fn: () => void (state.stir = 1) },
        { type: 'sound', id: 'chime' },
        { type: 'wait', seconds: 5 },
        { type: 'fade', opacity: 1, seconds: 3.5 },
        { type: 'milestone', id: 'ch7-complete' },
        { type: 'complete-chapter' },
      ],
    },
  ];

  const deckAt = (x: number, z: number): boolean => Math.hypot(x, z) < FLOOR || (Math.abs(x) < RAMP.half && z > 0 && z <= RAMP.top + 0.1);
  const heightAt = (x: number, z: number): number => {
    if (state.home) return homeHeight(x, z);
    if (deckAt(x, z)) return DECK;
    if (state.aloft) return -70;
    if (Math.abs(x) < RAMP.half && z > RAMP.top && z < RAMP.foot) return (DECK * (RAMP.foot - z)) / (RAMP.foot - RAMP.top);
    if (Math.abs(z) < TERRACE.z && x > TERRACE.x0 && x <= TERRACE.x1) return TERRACE.y;
    if (Math.abs(z) < 6 && x > TERRACE.x1 && x < STAIR_END) return TERRACE.y * (1 - (x - TERRACE.x1) / (STAIR_END - TERRACE.x1));
    if (Math.hypot(x, z) < DISC) return 0;
    return groundBelow(x, z);
  };
  const terrain: ITerrain = { heightAt, normalAt: (_x, _z, out) => out.set(0, 1, 0), surfaceAt: () => 'stone' };

  const slotAt = new THREE.Vector3();
  const target = new THREE.Vector3();
  const slotTurn = new THREE.Quaternion();
  const lean = new THREE.Quaternion();
  const sideways = new THREE.Vector3(1, 0, 0);
  const update = (dt: number, elapsed: number): void => {
    const story = ctx.story;
    const p = player.position;
    const given = story.getFlag('ch7-given');
    const lifted = story.getFlag('ch7-lift');
    const high = story.getFlag('ch7-high');
    if (!state.ready && story.hasMilestone('ch7-arrived')) {
      state.ready = true;
      if (given) state.hoist = 60;
      if (story.getFlag('ch7-come')) state.come = 60;
      if (lifted) {
        state.lift = 0;
        state.aloft = true;
        player.teleport(HELM, NORTH);
        ship.awake = ship.open = 1;
        ship.settle();
        ctx.camera.setFraming(FLIGHT_VIEW, 0);
        ctx.wind.setProfile(SAILING, 0);
        ctx.atmosphere.adjust(LAUNCHED, 0);
        // pick the flight up at the last place he had reached
        PLACE_AT.forEach((place, i) => story.getFlag(`ch7-over-${i}`) && (state.s = place - 170));
        if (story.getFlag('ch7-last')) state.s = PLACE_AT[4] + 90;
        if (high) {
          state.rise = 60;
          player.teleport(new THREE.Vector3(0, DECK, 2), NORTH);
          ctx.camera.setFraming(DECK_VIEW, 0);
          ctx.wind.setProfile(THIN, 0);
          ctx.atmosphere.adjust(SPACE, 0);
        }
        player.controlEnabled = high && !story.getFlag('ch7-parted');
        ctx.camera.snap();
      } else if (given || story.hasMilestone('ch7-at-ship')) {
        player.teleport(given ? atStem : new THREE.Vector3(-20, 0, 3), NORTH);
        ctx.camera.snap();
      }
    }

    // ---- the harbour
    const r = Math.hypot(p.x, p.z);
    if (!state.aloft && !state.home && p.y < 6 && p.x > STAIR_END + 1 && r > DISC - 2) {
      p.x *= (DISC - 2) / r;
      p.z *= (DISC - 2) / r;
    }
    if (!state.aloft && p.y < 0.4 && p.x > STAIR_END + 2) flight.checkpoint.set(-32, 0, 0);
    behind.setAmount(state.aloft ? 0 : 0.6);
    behind.setGain(0.5);
    behind.update(dt);
    if (story.getFlag('ch7-come')) state.come = Math.max(0, state.come) + dt;
    const found = Math.floor(clamp01((state.come - 5) / 7) * 6.001);
    knots.forEach((k, i) => {
      const on = story.getFlag(SCRAP_FLAGS[i]) && i < found;
      if (on && state.rung === i) ctx.audio.play('pipe', { volume: 0.7, pitch: NOTES[i] });
      k.glow = damp(k.glow, on ? 1 : 0, 2, dt);
      k.material.color.copy(k.color).multiplyScalar(0.5 + 2.4 * k.glow);
    });
    state.rung = found;
    const stream = clamp01((state.come - 6) / 7);
    channelGeometry.setDrawRange(0, Math.floor(N * stream) * 6);
    ship.awake = lifted ? 1 : stream > 0.98 ? 0.7 : 0;
    // it stirs for the cape alone, half opens for the others, flies as a flower, and shuts round him for the dark
    const stirred = state.lurch >= 0 && state.lurch < 4 ? 0.32 * Math.sin(Math.PI * clamp01(state.lurch / 3)) : 0;
    ship.open = state.go >= 1.5 || state.orbit >= 0 ? 0 : lifted ? 1 : Math.max(stirred, 0.42 * stream);
    ship.update(dt, elapsed);
    shipLight.intensity = damp(shipLight.intensity, ship.awake * 13, 1, dt);

    // ---- the launch, and the way over the world
    if (lifted && state.lift < 0) state.lift = 0;
    if (state.lift >= 0) state.lift += dt;
    let alt = 0;
    if (state.lurch >= 0 && state.lurch < 4) {
      state.lurch += dt;
      alt = 0.45 * Math.sin(Math.PI * clamp01(state.lurch / 3)) * smoothstep(0, 1, state.lurch);
    }
    if (state.lift > 3.4 && !state.aloft) {
      state.aloft = true;
      p.y = DECK;
    }
    const flying = state.aloft && state.rise < 0;
    // he stands at the tiller; the keys turn the ship
    if (state.aloft && !high) player.controlEnabled = false;
    if (state.aloft && !state.home) {
      const steer = flying && state.lift > 8 ? ctx.input.move : null;
      state.vx = damp(state.vx, clamp((steer?.x ?? 0) * 24, state.x < -72 ? 0 : -24, state.x > 72 ? 0 : 24) - (state.rise >= 0 ? state.x * 0.2 : 0), 1.6, dt);
      state.x += state.vx * dt;
      state.dive = damp(state.dive, (steer?.y ?? 0) * 13, 1, dt);
      state.boost = Math.max(0, state.boost - dt / 3);
      state.speed = damp(state.speed, state.lift > 6 ? 24 + 14 * Math.sin((Math.PI / 2) * state.boost) : 0, 0.5, dt);
      state.s += state.speed * dt;
      alt = CRUISE * easeInOutCubic(clamp01((state.lift - 3.4) / 10)) + state.dive * smoothstep(10, 16, state.lift) + 0.6 * Math.sin(elapsed * 0.8);
      if (state.rise >= 0) {
        state.rise += dt;
        alt += 1100 * clamp01(state.rise / 17) ** 2.2;
      }
      ship.object.rotation.set(0.012 * Math.sin(elapsed * 0.7) + (state.rise >= 0 ? 0.09 * Math.sin(Math.PI * clamp01(state.rise / 16)) : 0), -state.vx * 0.004, -state.vx * 0.0055 + 0.012 * Math.sin(elapsed * 0.9));
      world.awake.forEach((_, i) => {
        if (state.s > PLACE_AT[i] - 250) world.awake[i] = true;
        if (flying && state.s > PLACE_AT[i] - 175 && !story.getFlag(`ch7-over-${i}`)) story.setFlag(`ch7-over-${i}`);
      });
      if (flying && state.s > PLACE_AT[4] + 95 && !story.getFlag('ch7-last')) story.setFlag('ch7-last');
      for (const c of columns) {
        const ahead = c.at - state.s;
        c.prop.object.visible = flying && !c.done && ahead < 330 && ahead > -40;
        c.prop.setFlow(0.5);
        if (!c.done && ahead < 2 && ahead > -20 && Math.abs(state.x - c.x) < 14) {
          c.done = true;
          state.boost = 1;
          ctx.audio.play('chime', { volume: 0.8, pitch: c.note });
          ctx.audio.play('gust', { volume: 0.5 });
        }
      }
    }
    land.position.set(-state.x, -alt, state.s);
    land.visible = state.rise < 15 && state.orbit < 0 && !state.home;
    world.update(dt, elapsed, state.s);
    rotor.update(dt);
    ramp.visible = !state.aloft;

    // ---- the others' cloths
    const fill = lifted ? smoothstep(0, 4, state.lift) : 0.12 * stream;
    ship.object.updateMatrixWorld();
    flock.forEach((f, i) => {
      const m = cloths.meshes[i];
      const slot = ship.slots[i];
      const t = (state.come - f.late) / 7.5;
      m.visible = t > 0 && !state.home && state.orbit < 0 && (f.freed < 0 || land.visible);
      if (!m.visible) return;
      slot.anchor.getWorldPosition(slotAt);
      if (f.freed < 0 && state.aloft && state.s > PLACE_AT[f.place] - 165 + f.leave * 30) {
        f.freed = 0;
        f.from.copy(m.position).sub(land.position);
        f.scale.copy(m.scale);
        ctx.audio.play('cloth-snap', { volume: 0.35 });
      }
      if (f.freed >= 0) {
        // home: down to its place in a long turn, and there it goes on flying
        f.freed += dt;
        const k = clamp01(f.freed / 7);
        const e = easeInOutCubic(k);
        const spots = world.landings[f.place];
        target.copy(spots[f.spot % spots.length]);
        m.position.lerpVectors(f.from, target, e);
        const swing = Math.sin(Math.PI * k) * 16;
        m.position.x += Math.sin(k * 7 + f.turn) * swing;
        m.position.y += Math.sin(Math.PI * k) * 9;
        m.position.z += Math.cos(k * 7 + f.turn) * swing * 0.6;
        m.position.add(land.position);
        m.scale.lerpVectors(f.scale, target.setScalar(5), e);
        m.rotation.set(1.05, 0.4 * Math.sin(elapsed * 0.7 + i) + k * 6.28 * f.side, 0.3 * Math.sin(elapsed * 0.9 + i));
        cloths.wave(i, elapsed, 1);
        return;
      }
      const e = easeOutCubic(clamp01(t));
      const far = 1 - e;
      const turn = f.turn + far * 5.5 * f.side;
      m.position.set(slotAt.x + Math.sin(turn) * 34 * far * (1 - far * 0.4) - 118 * far * far, slotAt.y + 128 * far * far + 9 * Math.sin(Math.PI * clamp01(t)), slotAt.z + Math.cos(turn) * 34 * far * (1 - far * 0.4));
      const dock = smoothstep(0.7, 1, t);
      m.scale.set(1.9, 1.9, 1.9).lerp(slot.scale, dock);
      m.rotation.set(0.7 * far, turn, 0);
      if (dock > 0) {
        // the free end leans out with the wind
        slot.anchor.getWorldQuaternion(slotTurn).multiply(lean.setFromAxisAngle(sideways, (slot.tip ? -1 : 1) * (0.1 * fill + 0.02 * Math.sin(elapsed * 1.7 + i))));
        m.quaternion.slerp(slotTurn, dock);
      }
      cloths.wave(i, elapsed, (1 - dock) * 0.9 + dock * (0.12 + 0.28 * fill));
    });

    // ---- the cape
    if (given && state.hoist < 0) state.hoist = 60;
    if (state.hoist >= 0) state.hoist += dt;
    const hoisted = easeInOutCubic(clamp01(state.hoist / 4.5));
    // on the stem it opens like a sail; when the others are home it has to do all of it
    const size = state.home || state.orbit >= 0 ? 1 : state.free >= 0 ? 1 + 2.2 * (1 - smoothstep(0, 3.2, state.free)) : state.hoist < 0 ? 1 : story.getFlag('ch7-last') ? 3.6 : lifted ? 2.4 : 1.5;
    ctx.cloth.size = damp(ctx.cloth.size, size, state.free >= 0 ? 4 : 0.9, dt);
    hands.getWorldPosition(halyard.position);
    halyard.position.lerp(slotAt.copy(ship.stemTop).applyMatrix4(ship.object.matrixWorld), state.hoist >= 0 ? hoisted : 0);
    if (state.free >= 0) {
      state.free += dt;
      const t = state.free;
      slotAt.copy(ship.stemTop);
      // down to him, once round him, over his hand; and then away
      const a = 0.6 + t * 1.15;
      const ringR = 2.1 - 0.9 * smoothstep(6, 8, t);
      target.set(p.x + Math.sin(a) * ringR * (1 - smoothstep(6.4, 8, t) * 0.75), p.y + 1.9 + 1.3 * smoothstep(5, 8, t) + 0.2 * Math.sin(t * 1.3), p.z + Math.cos(a) * ringR * (1 - smoothstep(6.4, 8, t) * 0.75));
      free.position.lerpVectors(slotAt, target, easeInOutCubic(clamp01(t / 3.6)));
      if (state.go >= 0) {
        state.go += dt;
        const g = state.go;
        free.position.add(slotAt.set(2.2 * g + 1.1 * g * g, 1.6 * g - 0.62 * g * g, -1.8 * g - 1.5 * g * g));
      }
    }
    const gone = story.getFlag('ch7-parted') && state.orbit >= 0;
    ctx.cloth.object.visible = !gone && !state.home;
    if (state.free >= 0 || given || state.holding || state.hoist >= 0) {
      ctx.cloth.worn = false;
      ctx.cloth.holdAt(state.free >= 0 ? free : halyard);
    } else ctx.cloth.worn = true;
    flight.update(dt, elapsed, ctx.cloth.worn && !state.aloft);
    if (state.aloft || state.home) player.fallLimit = 0;

    // ---- on deck, between the air and the stars
    if (state.aloft && !state.home && state.lift > 4) {
      const out = Math.hypot(p.x, p.z);
      if (out > FLOOR - 0.7) {
        p.x *= (FLOOR - 0.7) / out;
        p.z *= (FLOOR - 0.7) / out;
      }
    }
    give.enabled = state.ready && !given && !state.holding;
    letGo.enabled = high && state.free < 0;
    berth.enabled = !lifted;
    const dome = smoothstep(7, 17, state.rise);
    if (state.orbit >= 0) state.orbit += dt;
    if (state.home) {
      planet.set(elapsed, 0, 0.85, 0);
      planet.stars.position.set(0, 0, 0);
    } else if (state.orbit >= 0) {
      planet.mesh.position.set(0, 0, 0);
      planet.mesh.scale.setScalar(74);
      planet.mesh.rotation.set(0.1, 0.05 + state.orbit * 0.006, 0);
      planet.set(elapsed, 1, 1, easeInOutCubic(clamp01((state.orbit - 3) / 12)));
    } else {
      planet.mesh.position.set(-260, -1010 - 40 * dome, -420);
      planet.mesh.scale.setScalar(930);
      planet.mesh.rotation.set(-1.15, 0.2 + elapsed * 0.0012, 0);
      planet.set(elapsed, dome, dome, 0);
    }
    ship.object.visible = state.orbit < 0 && !state.home;
    house.object.visible = state.home;
    if (state.home) {
      if (!whole()) house.strip.visible = false;
      state.breath = damp(state.breath, state.stir, 0.9, dt);
      house.update(elapsed, state.breath * (0.55 + 0.12 * Math.sin(elapsed * 1.3)));
    }
  };
  house.strip.visible = false;

  return {
    id: 'final-escape',
    title: 'The Way Out',
    group,
    terrain,
    spawn: { position: spawn, heading: EAST },
    route: { beats: [{ id: 'with-him', kind: 'companion', position: spawn.clone().setY(TERRACE.y + 2), releaseRadius: 0.01, requiresFlag: 'ch7-never' }] },
    windProfile: STILL,
    windZones: [],
    atmosphere: HARBOUR,
    interactables: [give, letGo, berth],
    zones: [{ id: 'ch7-ship', center: new THREE.Vector3(-20, 0, 0), radius: 13 }],
    storyBeats,
    cameraFraming: VIEW,
    cameraInterests: [],
    bounds: { minX: -86, maxX: 60, minZ: -60, maxZ: 60 },
    update,
    dispose(): void {
      player.ledges = false;
      player.climb = 0;
      player.fallLimit = 60;
      player.object.remove(hands);
      player.object.visible = true;
      ctx.cloth.object.visible = true;
      ctx.cloth.holdAt(null);
      ctx.cloth.worn = false;
      ctx.cloth.size = 1;
      for (const id of colliderIds) ctx.collision.remove(id);
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
};
