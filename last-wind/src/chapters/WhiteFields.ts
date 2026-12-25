/**
 * Chapter V — The White Fields.
 * Warm light, high grass and a wind that never stops. Nothing here can hurt him: the mended cape carries him
 * from hill to hill, the stones sing as he goes by, and when he raises a hand the whole field answers.
 */
import * as THREE from 'three';
import type {
  AtmosphereProfile,
  ChapterFactory,
  ChapterInstance,
  Collider,
  Interactable,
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
import { createGrassGround } from '../world/GrassGround';
import { PlumeField } from '../world/PlumeField';
import { generateTerrain } from '../world/TerrainGenerator';
import { WindCreatures } from '../world/WindCreatures';
import {
  createCairn,
  createDais,
  createFluteStone,
  createGreatStructureImpostor,
  createMountainRange,
  createNorthGate,
  createThreadRibbon,
} from '../world/props/WhiteFieldsProps';

const P = PALETTE.whiteFields;
const NORTH = Math.PI;

/** Hills to fly between: x, z, height. A column of rising air stands on the top of each. */
const HILLS: readonly (readonly [number, number, number])[] = [
  [-24, -96, 17],
  [44, -212, 22],
  [-42, -330, 20],
  [98, -334, 25],
];
const RISE = 18;
const BOWL = { x: 0, z: -462, radius: 24, depth: 5 };
const THREAD: readonly (readonly [number, number])[] = [[0, -490], [16, -570], [-10, -650], [0, -722]];
const EDGE = -716;
const CAIRN = { x: 98, z: -334 };
/** Tall stones in the valleys between: x, z, size, note. */
const STONES: readonly (readonly [number, number, number, number])[] = [
  [6, -140, 2, 0],
  [30, -164, 1.7, 2],
  [10, -258, 2.1, 4],
  [-22, -290, 1.8, 7],
  [-20, -398, 2.2, 9],
];
/** How near he has to pass, and how much faster the wind takes him when he glides. */
const EARSHOT = 15;
const TAILWIND = 5.5;

const SAY = {
  arrive: 'Warm. I had forgotten warm.',
  wind: 'The wind never stops here. The cape is always full.',
  crest: 'Air, going up. I could cross this whole valley.',
  first: 'It sang when we went by.',
  all: 'Five stones, five notes. I think it is one song.',
  bowl: 'The same spiral again. It wants a hand raised.',
  answer: 'It heard me.',
  there: 'There. All the wind on this world goes there.',
  rest: 'No storm. No wall. We could stay here.',
  cairn: 'Somebody did stay.',
  edge: 'One more jump. Together.',
} as const;

const line = (text: string, duration = 4.5): StoryAction => ({ type: 'card', subtitle: text, style: 'line', duration });

const SUN = sunDirection(262, 40);
const ATMOSPHERE: AtmosphereProfile = {
  ...ATMOSPHERE_PRESETS['white-fields'],
  skyTop: 0x5fa0c4,
  skyHorizon: 0xf2ecdb,
  fogColor: 0xe9e9e0,
  fogDensity: 0.0036,
  sunDirection: SUN,
  sunColor: 0xffe9c4,
  sunIntensity: 3.9,
  hemiSky: 0xbfdcee,
  hemiGround: 0xe2e2cc,
  hemiIntensity: 1.9,
  bloom: 0.36,
};
const MEADOW: WindProfile = { direction: NORTH, strength: 0.5, gustiness: 0.5, gustInterval: [6, 12], turbulence: 0.16 };
const CALLED: WindProfile = { direction: NORTH, strength: 0.9, gustiness: 0.2, gustInterval: [20, 30], turbulence: 0.4 };
const ONWARD: WindProfile = { direction: NORTH, strength: 0.7, gustiness: 0.3, gustInterval: [7, 13], turbulence: 0.06 };

const WALK_VIEW = { distance: 32, pitch: THREE.MathUtils.degToRad(29), yaw: 0.3 };
/** On the mown road: low, so the tower stands at the end of it. */
const ROAD_VIEW = { distance: 29, pitch: THREE.MathUtils.degToRad(11), yaw: 0.1 };
const FLY_VIEW = { distance: 34, pitch: THREE.MathUtils.degToRad(13), yaw: 0.3 };

export const createWhiteFields: ChapterFactory = (ctx): ChapterInstance => {
  const group = new THREE.Group();
  const disposables: { dispose(): void }[] = [];
  const colliderIds: string[] = [];
  const collide = (c: Collider): void => {
    colliderIds.push(c.id);
    ctx.collision.add(c);
  };
  const keep = <T extends { dispose(): void }>(thing: T): T => (disposables.push(thing), thing);
  const say = (text: string, duration = 4.5): void => ctx.events.emit('story:card', { subtitle: text, style: 'line', duration });
  const player = ctx.player;

  // --------------------------------------------------------------- the land
  const outside = (x: number, z: number): number => Math.max(Math.abs(x) - 150, z - 30, -z - 745, 0);
  const pale = new THREE.Color(0xe4dfcc);
  const green = new THREE.Color(0xb3bba4);
  const straw = new THREE.Color(0xf3e6c6);
  const ground = createGrassGround(ctx.wind.uniforms, 0xfffaee, 0x8f9f8c);
  keep(ground.material);
  const cliff = new THREE.Color(0xa79f8e);
  const terrain = keep(
    generateTerrain({
      seed: 505,
      levels: [
        { minX: -168, maxX: 168, minZ: -792, maxZ: 48, cell: 3, chunkCells: 40 },
        { minX: -480, maxX: 480, minZ: -1104, maxZ: 336, cell: 12, chunkCells: 40 },
        { minX: -1056, maxX: 1056, minZ: -1680, maxZ: 912, cell: 48, chunkCells: 27 },
      ],
      layers: [
        { kind: 'fbm', amplitude: 2.6, wavelength: 130, octaves: 2 },
        { kind: 'fbm', amplitude: 20, wavelength: 260, octaves: 2, mask: (x, z) => smoothstep(20, 190, outside(x, z)) },
      ],
      features: [
        ...HILLS.map(([x, z, h]) => ({ type: 'raise' as const, x, z, radius: 5, falloff: h * 3.3, amount: h })),
        { type: 'flatten', x: BOWL.x, z: BOWL.z, radius: BOWL.radius + 10, falloff: 44, height: 0.6, strength: 0.94 },
        { type: 'raise', x: BOWL.x, z: BOWL.z, radius: 9, falloff: BOWL.radius, amount: -BOWL.depth },
        { type: 'flatten', x: BOWL.x, z: BOWL.z, radius: 3.4, falloff: 3, height: 0.6 - BOWL.depth },
        { type: 'raise', x: BOWL.x, z: BOWL.z, radius: 2.6, falloff: 1.4, amount: 0.25 },
        { type: 'flatten', x: 0, z: 26, radius: 14, falloff: 24, height: 0 },
        // where the fields end
        { type: 'custom', apply: (x, z, h) => h - 110 * smoothstep(EDGE - 13, EDGE - 40, z + 5 * Math.sin(x * 0.05) + 3 * Math.sin(x * 0.17)) },
      ],
      paint: (s, out) => {
        const crest = clamp01(0.5 - s.hollow * 0.45);
        out.copy(green).lerp(pale, 0.35 + 0.5 * crest).lerp(straw, 0.25 * crest);
        out.lerp(cliff, smoothstep(0.32, 0.6, s.slope));
      },
      surface: (_x, _z, _h, slope) => (slope > 0.5 ? 'stone' : 'grass'),
      facetSoftness: 0.9,
      material: ground.material,
    }),
  );
  group.add(terrain.group);
  const at = (x: number, z: number, lift = 0): THREE.Vector3 => new THREE.Vector3(x, terrain.heightAt(x, z) + lift, z);
  const spawn = at(0, 19);

  // -------------------------------------------------------------- the stones
  const time = ctx.wind.uniforms;
  interface Singer {
    x: number;
    z: number;
    note: number;
    top: number;
    glow: number;
    sung: boolean;
    pulse: number;
    prop: ReturnType<typeof createFluteStone>;
    rings: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[];
  }
  const ringGeometry = keep(new THREE.TorusGeometry(1, 0.035, 5, 44).rotateX(Math.PI / 2));
  const stone = (x: number, z: number, size: number, note: number, seed: number, faceX: number, faceZ: number): Singer => {
    const prop = keep(createFluteStone({ seed, height: 5 + (seed % 3) * 0.5, lean: 0.06, windUniforms: time }));
    prop.object.position.copy(at(x, z, -0.2 * size));
    prop.object.scale.setScalar(size);
    prop.object.rotation.y = Math.atan2(faceX - x, faceZ - z);
    group.add(prop.object);
    collide({ id: `ch5:stone${seed}`, kind: 'circle', x, z, radius: 0.85 * size, top: prop.object.position.y + prop.anchors.top.y * size });
    const rings = [0, 1, 2].map(() => {
      const m = new THREE.Mesh(ringGeometry, keep(new THREE.MeshBasicMaterial({ color: 0xffe3a8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })));
      m.visible = false;
      group.add(m);
      return m;
    });
    return { x, z, note, top: prop.object.position.y + prop.anchors.top.y * size, glow: 0, sung: false, pulse: -1, prop, rings };
  };
  const singers = STONES.map(([x, z, size, note], i) => stone(x, z, size, note, 61 + i, x + 6, z + 20));
  const voices = [0, 1, 2, 3, 4].map((i) => {
    const a = -0.95 + (i / 5) * TAU;
    const x = BOWL.x + Math.sin(a) * 27;
    const z = BOWL.z + Math.cos(a) * 27;
    return stone(x, z, 1.15, STONES[i][3], 81 + i, BOWL.x, BOWL.z);
  });

  const dais = keep(createDais(12));
  dais.object.position.copy(at(BOWL.x, BOWL.z, 0.04));
  const cairn = keep(createCairn(7, time));
  cairn.object.position.copy(at(CAIRN.x + 7, CAIRN.z - 5));
  const gate = keep(createNorthGate(3));
  gate.object.position.copy(at(0, 35));
  const marker = keep(createFluteStone({ seed: 31, height: 2.6, lean: 0.12, windUniforms: time }));
  marker.object.position.copy(at(-13, -652, -0.1));
  group.add(dais.object, cairn.object, gate.object, marker.object);
  for (const c of [...gate.colliders, ...cairn.colliders]) collide({ ...c, id: `ch5:${c.id}` });
  // the city is shut behind him
  collide({ id: 'ch5:gate', kind: 'box', x: 0, z: 36, halfX: 60, halfZ: 1.5, rotation: 0, top: 30 });
  const scrap = keep(createScrap(ctx, 5, at(CAIRN.x - 5, CAIRN.z - 6, 1.7)));
  group.add(scrap.object);

  // --------------------------------------------------------------- far away
  const mountains = keep(
    createMountainRange(SUN, [
      { seed: 4, from: [-1150, 200], to: [-1250, -1700], height: 330, baseY: -60, depth: 210 },
      { seed: 9, from: [1200, 100], to: [1150, -1700], height: 280, baseY: -60, depth: 200 },
    ]),
  );
  mountains.setReveal(1, 0.28);
  const tower = keep(createGreatStructureImpostor(SUN, -40, 70));
  tower.object.position.set(0, -70, -1720);
  group.add(mountains.object, tower.object);

  // -------------------------------------------------------------- the grass
  const bare = [
    { x: BOWL.x, z: BOWL.z, r: 3.6 },
    { x: CAIRN.x + 7, z: CAIRN.z - 5, r: 2.6 },
    ...[...singers, ...voices].map((s) => ({ x: s.x, z: s.z, r: 2 })),
  ];
  const rng = createRng(515);
  const plumes = keep(
    new PlumeField(ctx, {
      terrain,
      bounds: { minX: -164, maxX: 164, minZ: EDGE - 10, maxZ: 27 },
      density: (x, z) => {
        for (const b of bare) if (Math.hypot(x - b.x, z - b.z) < b.r) return 0;
        const drift = 0.5 + 0.5 * Math.sin(x * 0.043 + 1.3 * Math.sin(z * 0.031)) * Math.sin(z * 0.052 + x * 0.017);
        return (0.45 + 0.55 * drift) * smoothstep(EDGE - 8, EDGE + 16, z) * smoothstep(28, 6, z);
      },
      heightScale: (x, z) => 0.75 + 0.35 * Math.sin(x * 0.03 + z * 0.021) * Math.sin(z * 0.04),
      seed: 77,
      focus: { x: spawn.x, z: spawn.z },
      flowers: [...singers, ...voices].map((s) => ({ x: s.x, z: s.z, radius: 9, count: 34 })).concat([{ x: 0, z: 6, radius: 14, count: 60 }, { x: -13, z: -650, radius: 10, count: 50 }]),
      planted: Array.from({ length: 60 }, (_, i) => {
        const a = i * 0.36;
        const r = 2.4 + i * 0.085;
        return { x: CAIRN.x + 7 + Math.cos(a) * r, z: CAIRN.z - 5 + Math.sin(a) * r, height: 1.5 + rng() * 0.9 };
      }),
    }),
  );
  plumes.setThread(THREAD, 4.2, 1.8);
  group.add(plumes.group);
  const ribbon = keep(createThreadRibbon(21, THREAD, terrain, { halfWidth: 4.4, feather: 2 }));
  group.add(ribbon.mesh);

  const skitters = new WindCreatures(ctx, terrain, {
    clusters: [[-10, -34, 6, 9], [22, -130, 6, 8], [-6, -238, 7, 10], [-18, -366, 6, 9], [6, -604, 8, 10]],
    seed: 909,
    body: 0xf0e6cf,
    sail: 0xd98a5a,
    shy: 7.5,
  });
  group.add(skitters.mesh);

  // -------------------------------------------------------------- the flying
  player.ledges = true;
  const flight = keep(
    new CapeFlight(ctx, {
      group,
      draughts: HILLS.map(([x, z]) => ({ x, z, foot: terrain.heightAt(x, z), top: terrain.heightAt(x, z) + RISE, radius: 4.4 })),
      start: spawn,
      heading: NORTH,
      fallBelow: Infinity,
    }),
  );
  const chorusLight = new THREE.PointLight(0xffdf9e, 0, 60, 1.3);
  group.add(chorusLight);

  // --------------------------------------------------------------- state
  const state = {
    ready: false,
    high: 0,
    flying: false,
    road: false,
    sung: 0,
    heading: NORTH,
    push: 0,
    /** Seconds since the field began to answer; -1 = not yet. */
    answer: -1,
    mow: -1,
    reveal: 0,
    wanted: 0,
    leaving: false,
    crestSaid: false,
    found: false,
  };
  const dancer = new THREE.Object3D();
  group.add(dancer);

  const sing = (s: Singer, volume = 0.9): void => {
    s.sung = true;
    s.pulse = 0;
    ctx.audio.play('pipe', { position: new THREE.Vector3(s.x, s.top, s.z), volume, pitch: s.note - 5 });
    ctx.audio.play('chime', { position: new THREE.Vector3(s.x, s.top, s.z), volume: volume * 0.35, pitch: s.note });
    plumes.ring(s.x, s.z, { strength: 0.75, speed: 13, to: 44, width: 3.4 });
  };

  const daisInteract: Interactable = {
    id: 'ch5-dais',
    position: at(BOWL.x, BOWL.z, 1),
    radius: 3.4,
    enabled: false,
    once: true,
    setHighlight: (amount) => dais.setHighlight(amount),
    onInteract: () => undefined,
  };
  const cairnInteract: Interactable = {
    id: 'ch5-cairn',
    position: at(CAIRN.x + 7, CAIRN.z - 5, 0.8),
    radius: 3,
    enabled: true,
    once: true,
    setHighlight: (amount) => cairn.setHighlight(amount),
    onInteract: () => undefined,
  };

  const live = new THREE.Vector3();
  const onPlayer = (lift: number, ahead = 0) => (): THREE.Vector3 => live.copy(player.position).setY(player.position.y + lift).setZ(player.position.z + ahead);

  const storyBeats: StoryBeat[] = [
    {
      id: 'ch5-intro',
      when: { type: 'start' },
      do: [
        { type: 'music', intensity: 0.4, blend: 8 },
        { type: 'player-confidence', value: 0.9 },
        { type: 'cloth-temperament', value: 0.8 },
        { type: 'shot', wait: false, shot: { target: at(0, -30, 13), framing: { distance: 64, pitch: 0.12, yaw: 0.22, fov: 40 }, blendIn: 0, hold: 5.5, blendOut: 4.5, keepPlayer: 0.35 } },
        { type: 'wait', seconds: 1.2 },
        { type: 'milestone', id: 'ch5-arrived' },
        chapterCard('white-fields'),
        { type: 'wait', seconds: 5.6 },
        line(SAY.arrive),
        { type: 'wait', seconds: 6 },
        line(SAY.wind, 5),
      ],
    },
    { id: 'ch5-one', when: { type: 'flag', flag: 'ch5-sung-1' }, do: [{ type: 'wait', seconds: 1 }, line(SAY.first, 4)] },
    { id: 'ch5-five', when: { type: 'flag', flag: 'ch5-sung-5' }, do: [{ type: 'wait', seconds: 1.4 }, line(SAY.all, 5), { type: 'music', intensity: 0.6, blend: 6 }] },
    { id: 'ch5-bowl', when: { type: 'zone', id: 'ch5-bowl' }, do: [{ type: 'music', intensity: 0.2, blend: 5 }, line(SAY.bowl, 5)] },
    {
      id: 'ch5-cairn',
      when: { type: 'interact', id: 'ch5-cairn' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-action', action: 'kneel', wait: false },
        { type: 'wait', seconds: 1.4 },
        { type: 'sound', id: 'resonate' },
        { type: 'call', fn: () => (cairn.setFound(), plumes.ring(CAIRN.x + 7, CAIRN.z - 5, { from: 26, to: 1, speed: -6, strength: -0.6, width: 3 })) },
        line(SAY.cairn, 4),
        { type: 'flag', flag: 'ch5-found-cairn' },
        { type: 'wait', seconds: 2.6 },
        { type: 'player-control', enabled: true },
      ],
    },
    {
      // He raises a hand. The cape goes up, the stones answer one by one, and the field turns round him.
      id: 'ch5-answer',
      when: { type: 'interact', id: 'ch5-dais' },
      do: [
        { type: 'player-control', enabled: false },
        { type: 'player-walk', target: at(BOWL.x, BOWL.z), wait: true },
        { type: 'shot', wait: false, shot: { target: onPlayer(1.3), close: true, framing: { distance: 8.5, pitch: 0.12, fov: 36 }, blendIn: 1.8, hold: 2.4 } },
        { type: 'wait', seconds: 0.8 },
        { type: 'player-action', action: 'raise-hand', wait: false },
        { type: 'music', intensity: 0.05, blend: 1 },
        { type: 'wait', seconds: 1.8 },
        { type: 'gust', power: 1, duration: 9 },
        { type: 'wind-profile', profile: CALLED, blend: 3 },
        { type: 'sound', id: 'cloth-release' },
        { type: 'flag', flag: 'ch5-answering' },
        { type: 'sound', id: 'resonate' },
        { type: 'music', intensity: 0.95, blend: 4 },
        { type: 'shot', wait: true, shot: { target: at(BOWL.x, BOWL.z, 2), framing: { distance: 92, pitch: 1.12, yaw: 0.5, fov: 36 }, blendIn: 3.6, hold: 6.6, blendOut: 1.6, keepPlayer: 0 } },
        { type: 'flag', flag: 'ch5-answered' },
        { type: 'wind-profile', profile: ONWARD, blend: 5 },
        { type: 'sound', id: 'reveal' },
        { type: 'shot', wait: true, shot: { target: new THREE.Vector3(0, 46, -900), framing: { distance: 470, pitch: 0.075, yaw: 0.02, fov: 30 }, blendIn: 2.6, hold: 5.4, blendOut: 3.4 } },
        line(SAY.there, 5.5),
        { type: 'player-confidence', value: 1 },
        { type: 'milestone', id: 'ch5-answered' },
        { type: 'player-control', enabled: true },
        { type: 'music', intensity: 0.6, blend: 8 },
      ],
    },
    { id: 'ch5-rest', when: { type: 'zone', id: 'ch5-marker' }, requiresFlag: 'ch5-answered', do: [line(SAY.rest, 6)] },
    {
      // Off the edge of the fields, toward the place all the wind goes.
      id: 'ch5-exit',
      when: { type: 'flag', flag: 'ch5-edge' },
      do: [
        { type: 'player-control', enabled: false },
        line(SAY.edge, 4),
        { type: 'music', intensity: 0.9, blend: 3 },
        { type: 'call', fn: () => void (state.leaving = true) },
        { type: 'gust', power: 1, duration: 7 },
        { type: 'shot', wait: false, shot: { target: onPlayer(4, -14), framing: { distance: 40, pitch: 0.03, yaw: 0.02, fov: 44 }, blendIn: 2.2, hold: 14 } },
        { type: 'wait', seconds: 6.2 },
        { type: 'milestone', id: 'ch5-complete' },
        { type: 'complete-chapter', next: 'great-structure', through: 'light' },
      ],
    },
  ];

  const haze = new THREE.Color();
  const update = (dt: number, elapsed: number): void => {
    const story = ctx.story;
    const p = player.position;
    // the opening looks over his shoulder from behind the gate he came through: it must not stand in the way
    gate.object.visible = ctx.camera.camera.position.z < 33;
    const answered = story.getFlag('ch5-answered');
    if (!state.ready && story.hasMilestone('ch5-arrived')) {
      state.ready = true;
      for (let i = 0; i < singers.length; i++) if (story.getFlag(`ch5-stone-${i}`)) (singers[i].sung = true), state.sung++;
      if (answered) {
        state.answer = 40;
        state.mow = 60;
        state.reveal = 1;
        ctx.wind.setProfile(ONWARD, 0);
      } else if (story.getFlag('ch5-answering')) {
        // left in the middle of the answer: he raises his hand again, or the road would never open
        story.setFlag('ch5-answering', false);
      }
      if (story.getFlag('ch5-found-cairn')) cairn.setFound();
    }

    // ---- the cape: on his back, or dancing over the field
    const dancing = state.answer >= 0 && state.answer < 11.5;
    if (story.getFlag('ch5-answering') && state.answer < 0) state.answer = 0;
    if (dancing) {
      const t = state.answer;
      const a = 1.2 + t * 1.15;
      const r = 1.5 + 15 * easeInOutCubic(clamp01(t / 7)) * (1 - easeInOutCubic(clamp01((t - 8.4) / 3)));
      dancer.position.set(BOWL.x + Math.sin(a) * r, dais.object.position.y + 3 + 6 * smoothstep(0, 5, t) - 6 * smoothstep(8.5, 11.5, t), BOWL.z + Math.cos(a) * r);
      ctx.cloth.worn = false;
      ctx.cloth.holdAt(dancer);
    } else {
      if (!ctx.cloth.worn) ctx.cloth.holdAt(null);
      ctx.cloth.worn = true;
    }

    // ---- the wind never runs out, and it is always behind him
    const floor = terrain.heightAt(p.x, p.z);
    if (!player.airborne) flight.fill(dt);
    flight.update(dt, elapsed, !dancing);
    if (flight.lifted && !state.crestSaid) {
      state.crestSaid = true;
      say(SAY.crest, 5);
    }
    const gliding = player.airborne && (ctx.input.jumpHeld || state.leaving) && player.velocity.y < 6;
    state.push = damp(state.push, gliding ? 1 : 0, gliding ? 1.6 : 4, dt);
    const heading = state.leaving ? NORTH : player.heading;
    state.heading += Math.atan2(Math.sin(heading - state.heading), Math.cos(heading - state.heading)) * Math.min(1, dt * 2.4);
    const speed = state.push * (state.leaving ? 13 : TAILWIND);
    player.push.set(Math.sin(state.heading) * speed, 0, Math.cos(state.heading) * speed);
    if (state.push < 0.02) player.push.set(0, 0, 0);
    if (state.leaving) {
      if (!player.airborne && p.z > EDGE - 12) player.leap(12.5);
      player.fallLimit = 1.1;
    }

    // up high the camera drops behind him and the whole country opens
    state.high = damp(state.high, player.airborne && p.y - floor > 5.5 ? 1 : 0, 3, dt);
    const onRoad = answered && !dancing && p.z < BOWL.z - 6 && player.controlEnabled;
    if ((state.high > 0.7 !== state.flying && (state.high > 0.7 || state.high < 0.25)) || (onRoad && !state.road)) {
      state.flying = state.high > 0.7;
      state.road ||= onRoad;
      ctx.camera.setFraming(state.road ? ROAD_VIEW : state.flying ? FLY_VIEW : WALK_VIEW, 3.2);
    }

    // ---- stones that sing as he goes by
    singers.forEach((s, i) => {
      if (s.sung || !state.ready || Math.hypot(s.x - p.x, s.z - p.z) > EARSHOT) return;
      sing(s);
      state.sung++;
      flight.charges = 3;
      story.setFlag(`ch5-stone-${i}`);
      story.setFlag(`ch5-sung-${state.sung}`);
    });
    if (state.answer >= 0) {
      const before = state.answer;
      state.answer += dt;
      voices.forEach((v, i) => {
        const due = 0.9 + i * 1.15;
        if (before < due && state.answer >= due) sing(v, 1);
      });
      if (before < 0.2 && state.answer >= 0.2) say(SAY.answer, 3.5);
    }
    let nearest = singers[0];
    let best = Infinity;
    for (const s of [...singers, ...voices]) {
      const awake = s.sung ? 0.55 + 0.3 * ctx.wind.gust + 0.1 * Math.sin(elapsed * 1.7 + s.note) : 0.06;
      if (s.pulse >= 0) s.pulse += dt;
      const flash = s.pulse >= 0 ? Math.exp(-s.pulse * 0.9) : 0;
      s.glow = damp(s.glow, Math.min(1, awake + flash), 5, dt);
      s.prop.setGlow(s.glow);
      s.rings.forEach((r, k) => {
        const t = (s.pulse - k * 0.32) / 2.6;
        r.visible = s.pulse >= 0 && t > 0 && t < 1;
        if (!r.visible) return;
        const q = 1 - (1 - t) ** 2;
        r.position.set(s.x, s.top - 1 + k * 1.1 + q * 2, s.z);
        r.scale.setScalar(1 + q * (13 - k * 2));
        r.material.opacity = 0.75 * (1 - t) ** 1.6;
      });
      const d = Math.hypot(s.x - p.x, s.z - p.z) - (s.sung ? 20 : 0);
      if (d < best) {
        best = d;
        nearest = s;
      }
    }
    chorusLight.position.set(nearest.x, nearest.top + 1, nearest.z + 1.5);
    chorusLight.intensity = 260 * Math.max(0, nearest.glow - 0.1);

    // ---- the spiral, the road and the far tower
    const drawn = state.answer < 0 ? 0 : clamp01((state.answer - 0.3) / 7.5);
    const turn = state.answer < 0 ? 0 : 0.42 * (1 - Math.exp(-state.answer * 0.22));
    plumes.setSpiral(BOWL.x, BOWL.z, 46, easeInOutCubic(drawn), turn);
    ground.setSpiral(BOWL.x, BOWL.z, 46, easeInOutCubic(drawn), turn);
    dais.setAnswer(clamp01(state.answer / 3));
    if (answered && state.mow < 0) state.mow = 0;
    if (state.mow >= 0) {
      state.mow += dt;
      const metres = Math.min(plumes.threadLength + 6, Math.max(0, state.mow - 1.2) * 42);
      plumes.setMow(metres, metres < plumes.threadLength ? 1 : 0);
      ribbon.setMown(metres);
      state.reveal = Math.min(1, state.reveal + dt / 6);
    } else ribbon.setMown(0);
    haze.set(ctx.atmosphere.current.skyHorizon);
    mountains.haze.copy(haze);
    tower.haze.copy(haze);
    tower.setReveal(p.z < -330 || state.reveal > 0 ? 0.1 + 0.9 * easeInOutCubic(state.reveal) : 0, 0.05 + 0.4 * state.reveal);

    daisInteract.enabled = !story.getFlag('ch5-answering') && !player.airborne;
    plumes.update(dt, elapsed);
    skitters.update(dt, elapsed);
    scrap.update(dt, elapsed);
    if (!story.getFlag('ch5-edge') && state.ready && p.z < EDGE) {
      if (answered) story.setFlag('ch5-edge');
    }
  };

  return {
    id: 'white-fields',
    title: 'The White Fields',
    group,
    terrain,
    spawn: { position: spawn, heading: NORTH },
    route: { beats: [{ id: 'with-him', kind: 'companion', position: at(0, 12, 2), releaseRadius: 0.01, requiresFlag: 'ch5-never' }] },
    windProfile: MEADOW,
    windZones: HILLS.map(([x, z], i) => ({ id: `ch5-crest-${i}`, center: at(x, z), radius: 18, kind: 'boost' as const, strength: 1.3 })),
    atmosphere: ATMOSPHERE,
    interactables: [daisInteract, cairnInteract, scrap.interactable],
    zones: [
      { id: 'ch5-bowl', center: at(BOWL.x, BOWL.z), radius: 17 },
      { id: 'ch5-marker', center: at(-10, -650), radius: 11 },
    ],
    storyBeats,
    cameraFraming: WALK_VIEW,
    cameraInterests: [],
    bounds: { minX: -150, maxX: 150, minZ: -1040, maxZ: 31 },
    update,
    dispose(): void {
      player.ledges = false;
      player.fallLimit = 60;
      player.push.set(0, 0, 0);
      ctx.cloth.holdAt(null);
      ctx.cloth.worn = false;
      for (const id of colliderIds) ctx.collision.remove(id);
      skitters.dispose();
      for (const d of disposables) d.dispose();
      group.clear();
    },
  };
};
