/**
 * CHAPTER 05 — THE WHITE FIELDS: hero props. OWNER: World (Chapter 5).
 *
 * - Flute-stones: the builders' standing stones (AncientStones.ts) whose hooks the plume-grass
 *   has grown through — a living banner — so these, alone in the game, still sing by themselves.
 * - The dais at the centre of the Wind Bowl, with the spiral glyph inlaid in its top.
 * - The Keeper's Cairn: a low pile of stones, a hook-post, a weaver's shuttle.
 * - The North Gate of the city (the previous chapter's exit, seen from outside, shut, in its fog).
 * - Haze impostors: the Great Structure on the horizon and the distant pale mountains. They are
 *   far beyond the fog distance, so they carry their own haze control instead of scene fog.
 * - The Thread ribbon: the laid-grass ground of the mown road, revealed south → north.
 *
 * Conventions as for every Prop: built at the origin, y = 0 is the ground, local colliders
 * and anchors, deterministic for a seed.
 */
import * as THREE from 'three';
import { TAU, clamp, clamp01, createNoise2D, createRng, lerp } from '../../core/math';
import { PALETTE } from '../../core/palette';
import type { Collider, Disposable, ITerrain, Prop, WindUniforms } from '../../core/types';
import { GeoBuilder as SwayBuilder } from '../ProceduralAssets';
import { applyWindSway } from '../Vegetation';
import { createStandingStone } from './AncientStones';
import { GeoBuilder, GlowMesh, V, col, createSpiralGlyphStrip, disposeObject, flat, hash1, mixHex, rr, solidMesh, transformStrip } from './propKit';
import type { Paint, Rng } from './propKit';

const W = PALETTE.whiteFields;
const ANCIENT = PALETTE.crashSite.ancient;

const GLOW = col(PALETTE.crashSite.glow);
const GROOVE = col(ANCIENT).multiplyScalar(0.42);
/** Loom stone that has stood in grass and sun: the builders' purple-grey, bleached and lichened. */
const STONE = mixHex(ANCIENT, W.grey, 0.38);
const STONE_DARK = mixHex(ANCIENT, W.grey, 0.2, 0.74);
const STONE_LIGHT = mixHex(ANCIENT, W.grey, 0.62);
const LICHEN = mixHex(W.grey, W.green, 0.4);
const BRONZE = mixHex(PALETTE.silentArchitecture.gold, ANCIENT, 0.5, 0.85);
const WOOD = mixHex(W.grey, PALETTE.crashSite.sandShadow, 0.6, 0.8);

function stoneMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.96, metalness: 0 });
}

const fieldStone =
  (salt: number): Paint =>
  (p, _n, out) => {
    const k = hash1(Math.floor(p.y * 3.1) + Math.floor(p.x * 2.3) * 7 + Math.floor(p.z * 2.9) * 13, salt);
    out.copy(STONE);
    if (k > 0.66) out.lerp(STONE_LIGHT, 0.6);
    else if (k < 0.28) out.lerp(STONE_DARK, 0.7);
  };

// ------------------------------------------------------------ living banner

/**
 * Plume-grass grown through a banner hook: a handful of long fronds hanging from one point,
 * each ending in a soft ivory tuft. Built around the origin (the hook); swayed by the shared
 * wind uniforms, so it streams the way every other thing in the chapter streams.
 */
function createLivingBanner(seed: number, windUniforms: WindUniforms, scale: number): THREE.Mesh {
  const rng = createRng(seed);
  const b = new SwayBuilder();
  const stem = new THREE.Color(W.stem);
  const husk = new THREE.Color(W.stem).lerp(new THREE.Color(W.ivory), 0.5);
  const ivory = new THREE.Color(W.ivory).multiplyScalar(0.92);
  const white = new THREE.Color(W.ivory).lerp(new THREE.Color(0xffffff), 0.5);
  const tint = new THREE.Color();

  const fronds = 7;
  for (let i = 0; i < fronds; i++) {
    const heading = (i / fronds) * TAU + rr(rng, -0.35, 0.35);
    const dx = Math.sin(heading);
    const dz = Math.cos(heading);
    const length = rr(rng, 0.9, 1.55) * scale;
    const splay = rr(rng, 0.1, 0.32) * scale;
    // hook → knee (stalk) → tuft belly → tip, hanging and curling outward
    const root = V(dx * 0.03, 0.02, dz * 0.03);
    const knee = V(dx * splay, -length * 0.42, dz * splay);
    const belly = V(dx * splay * 1.6, -length * 0.72, dz * splay * 1.6);
    const tip = V(dx * splay * 2.3, -length, dz * splay * 2.3);
    const sideX = dz;
    const sideZ = -dx;
    const stalkW = 0.018 * scale;
    const tuftW = rr(rng, 0.07, 0.1) * scale;
    const sKnee = 0.25 * length;
    const sBelly = 0.6 * length;
    const sTip = 1.0 * length;

    // stalk (a thin double triangle)
    const rootL = V(root.x - sideX * stalkW, root.y, root.z - sideZ * stalkW);
    const rootR = V(root.x + sideX * stalkW, root.y, root.z + sideZ * stalkW);
    b.tri(rootL, rootR, knee, tint.copy(stem).lerp(husk, 0.3), 0, 0, sKnee);

    // tuft: two crossed diamonds so it reads from every side
    for (let c = 0; c < 2; c++) {
      const ax = c === 0 ? sideX : dx * 0.6;
      const ay = c === 0 ? 0 : 0.8;
      const az = c === 0 ? sideZ : dz * 0.6;
      const bellyL = V(belly.x - ax * tuftW, belly.y - ay * tuftW, belly.z - az * tuftW);
      const bellyR = V(belly.x + ax * tuftW, belly.y + ay * tuftW, belly.z + az * tuftW);
      b.tri(knee, bellyL, bellyR, tint.copy(husk).lerp(ivory, 0.5 + 0.3 * c), sKnee, sBelly, sBelly);
      b.tri(bellyL, tip, bellyR, tint.copy(ivory).lerp(white, 0.4 + 0.5 * rng()), sBelly, sTip, sBelly);
    }
  }

  const material = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1, side: THREE.DoubleSide });
  applyWindSway(material, windUniforms, { amount: 0.85, speed: 1.25 });
  const mesh = new THREE.Mesh(b.build('aSway'), material);
  mesh.name = 'living-banner';
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  return mesh;
}

// -------------------------------------------------------------- flute-stone

export interface FluteStoneProp extends Prop {
  /** 0..1 seam glow — these stones are alive: the chapter keeps them breathing with the wind. */
  setGlow(amount: number): void;
}

/**
 * A standing stone with a living banner: plume-grass through its hook. Carved face and hook
 * look toward local +Z. Anchors: 'top', 'hook'.
 */
export function createFluteStone(opts: { seed: number; height: number; lean?: number; windUniforms: WindUniforms }): FluteStoneProp {
  const stone = createStandingStone({ seed: opts.seed, height: opts.height, lean: opts.lean ?? 0.08, hook: true });
  const banner = createLivingBanner(opts.seed + 17, opts.windUniforms, clamp(opts.height / 5, 0.7, 1.25));
  banner.position.copy(stone.anchors.hook);
  stone.object.add(banner);
  stone.object.name = 'flute-stone';
  return {
    object: stone.object,
    colliders: stone.colliders,
    anchors: stone.anchors,
    setGlow: (amount) => stone.setGlow(amount),
    dispose: () => stone.dispose(), // disposeObject walks the whole group, banner included
  };
}

// --------------------------------------------------------------------- dais

export interface DaisProp extends Prop {
  /** 0..1 proximity glow on the inlaid glyph (interaction indicator). */
  setHighlight(amount: number): void;
  /** 0 = asleep … 1 = the glyph fully lit, flooding from its centre outward. Instant; call with 1 on restore. */
  setAnswer(amount: number): void;
}

/**
 * The dais of the Wind Bowl: a low round stone, worn level with the ground, the spiral wind
 * glyph inlaid in its top. Local y = 0 is its TOP surface (the chapter raises a small level mound
 * of terrain under it and seats the top a finger above that, so the explorer can step up).
 * No collider. Anchors: 'centre', 'above' (3 m up).
 */
export function createDais(seed: number): DaisProp {
  const rng = createRng(seed);
  const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.05 });
  const paint = fieldStone((seed % 31) + 0.7);
  const topPaint: Paint = (p, _n, out) => {
    out.copy(STONE_LIGHT).lerp(STONE, 0.35 + 0.3 * hash1(Math.floor(p.x * 1.7) + Math.floor(p.z * 1.7) * 9, 2.2));
  };

  const sides = 11;
  const ring = (radius: number, y: number, wobble: number): THREE.Vector3[] => {
    const out: THREE.Vector3[] = [];
    for (let j = 0; j < sides; j++) {
      const a = (j / sides) * TAU + 0.2;
      const r = radius * (1 + wobble * (hash1(j, seed % 13) - 0.5));
      out.push(V(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    return out;
  };
  // skirt sunk in the ground → worn rim → level top
  const rings = [ring(2.62, -0.75, 0.05), ring(2.5, -0.16, 0.05), ring(2.3, 0, 0.03)];
  b.loft(rings, paint);
  b.cap(rings[2], V(0, 0.012, 0), V(0, -1, 0), topPaint);
  const glyph = transformStrip(
    createSpiralGlyphStrip({ radius: 2.02, turns: 3, width: 0.15, tail: 0.1, segmentsPerTurn: 22 }),
    new THREE.Matrix4().makeTranslation(0, 0.022, 0),
  );

  const object = new THREE.Group();
  object.name = 'wind-bowl-dais';
  const stone = solidMesh(b.build(), stoneMaterial(), 'stone');
  stone.castShadow = false; // level with the ground: nothing to cast
  object.add(stone);
  const glow = new GlowMesh([glyph], { glow: GLOW, dark: GROOVE, feather: 0.12 });
  object.add(glow.mesh);

  let highlight = 0;
  let answer = 0;
  const refresh = (): void => {
    // asleep: only the proximity breath. Answered: lit from the centre outward, for good.
    if (answer <= 0) glow.setSection(0, 1, highlight * 0.8);
    else glow.setSection(0, answer, 0.9 + 0.5 * (1 - answer), highlight * 0.5 * (1 - answer));
  };

  return {
    object,
    colliders: [],
    anchors: { centre: V(0, 0.02, 0), above: V(0, 3, 0) },
    setHighlight(amount: number): void {
      const next = clamp01(amount);
      if (Math.abs(next - highlight) < 0.01 && next !== 0 && next !== 1) return;
      highlight = next;
      refresh();
    },
    setAnswer(amount: number): void {
      answer = clamp01(amount);
      refresh();
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// -------------------------------------------------------------------- cairn

export interface CairnProp extends Prop {
  setHighlight(amount: number): void;
  /** The shuttle's thread keeps a faint steady light once the cairn has been visited. Instant. */
  setFound(): void;
}

function buildHookPost(b: GeoBuilder, rng: Rng, x: number, z: number, height: number): THREE.Vector3 {
  const lean = V(rr(rng, -0.12, 0.12), 0, rr(rng, -0.1, 0.1));
  const foot = V(x, -0.6, z);
  const head = V(x + lean.x, height, z + lean.z);
  const postPaint: Paint = (p, _n, out) => {
    out.copy(WOOD).multiplyScalar(0.82 + 0.3 * hash1(Math.floor(p.y * 6), 4.1));
  };
  b.strut(foot, head, 0.105, 0.07, 5, postPaint, 0.4);
  // bronze bracket and upturned nib, toward +Z
  const bronze: Paint = (p, _n, out) => {
    out.copy(BRONZE).multiplyScalar(0.8 + 0.3 * hash1(Math.floor(p.z * 20), 1.3));
  };
  const at = V(head.x, height - 0.22, head.z);
  const arm = V(at.x, at.y + 0.02, at.z + 0.3);
  b.strut(at, arm, 0.035, 0.028, 4, bronze, 0.3);
  b.strut(arm, V(arm.x, arm.y + 0.13, arm.z + 0.03), 0.028, 0.012, 4, bronze, 0.3);
  return V(arm.x, arm.y - 0.02, arm.z - 0.04);
}

/**
 * The Keeper's Cairn: a low pile of field stones with a weaver's shuttle laid on top, and beside
 * it a single hook-post flying a living banner. Anchors: 'shuttle', 'hook', 'top'.
 */
export function createCairn(seed: number, windUniforms: WindUniforms): CairnProp {
  const rng = createRng(seed);
  const b = new GeoBuilder({ rng, skyShade: 0.2, faceJitter: 0.07, dust: { color: LICHEN, height: 0.5, amount: 0.35 } });
  const source = new THREE.IcosahedronGeometry(1, 0);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const euler = new THREE.Euler();

  // three courses: five, three, one
  const courses: Array<{ count: number; radius: number; y: number; size: number }> = [
    { count: 6, radius: 0.82, y: 0.1, size: 0.5 },
    { count: 4, radius: 0.44, y: 0.52, size: 0.42 },
    { count: 1, radius: 0, y: 0.92, size: 0.4 },
  ];
  let stoneIndex = 0;
  for (const course of courses) {
    for (let i = 0; i < course.count; i++) {
      const angle = (i / course.count) * TAU + rr(rng, -0.25, 0.25) + stoneIndex;
      const r = course.radius * rr(rng, 0.88, 1.1);
      const size = course.size * rr(rng, 0.85, 1.15);
      euler.set(rr(rng, -0.5, 0.5), rr(rng, 0, TAU), rr(rng, -0.5, 0.5));
      quaternion.setFromEuler(euler);
      matrix.compose(V(Math.cos(angle) * r, course.y, Math.sin(angle) * r), quaternion, V(size * rr(rng, 0.95, 1.25), size * rr(rng, 0.6, 0.8), size));
      b.addGeometry(source, matrix, fieldStone(stoneIndex * 3.3 + 0.4));
      stoneIndex++;
    }
  }
  source.dispose();
  const topY = 1.2;

  // the shuttle: a slim boat of pale wood with a wound bobbin of thread
  const shuttleY = topY + 0.03;
  const shuttlePaint: Paint = (p, _n, out) => {
    out.copy(WOOD).lerp(col(W.ivory), 0.35).multiplyScalar(0.9 + 0.2 * hash1(Math.floor(p.x * 30), 7.7));
  };
  const shuttleYaw = 0.6;
  const sx = Math.cos(shuttleYaw);
  const sz = Math.sin(shuttleYaw);
  const along = (t: number, y = 0): THREE.Vector3 => V(sx * t, shuttleY + y, sz * t);
  const diamond = (t: number, w: number, h: number): THREE.Vector3[] => [
    V(sx * t - sz * w, shuttleY + h * 0.5, sz * t + sx * w),
    V(sx * t, shuttleY + h, sz * t),
    V(sx * t + sz * w, shuttleY + h * 0.5, sz * t - sx * w),
    V(sx * t, shuttleY, sz * t),
  ];
  b.loft([[along(-0.3, 0.05)].concat([along(-0.3, 0.051), along(-0.3, 0.052), along(-0.3, 0.053)]), diamond(-0.12, 0.05, 0.09), diamond(0.12, 0.05, 0.09), [along(0.3, 0.05), along(0.3, 0.051), along(0.3, 0.052), along(0.3, 0.053)]], shuttlePaint);
  const threadPaint = flat(col(W.ivory).multiplyScalar(0.85));
  b.strut(along(-0.09, 0.05), along(0.09, 0.05), 0.058, 0.058, 5, threadPaint, 0.2);

  // the hook-post, a little apart
  const hook = buildHookPost(b, rng, -1.75, -0.35, 2.55);

  const object = new THREE.Group();
  object.name = 'keepers-cairn';
  object.add(solidMesh(b.build(), stoneMaterial(), 'cairn'));
  const banner = createLivingBanner(seed + 5, windUniforms, 0.8);
  banner.position.copy(hook);
  object.add(banner);

  // indicator: one bright turn of thread on the bobbin
  const loop: THREE.Vector3[] = [];
  const sides: THREE.Vector3[] = [];
  const axis = V(sx, 0, sz);
  const up = V(0, 1, 0);
  const lateral = new THREE.Vector3().crossVectors(up, axis).normalize();
  for (let k = 0; k <= 10; k++) {
    const a = (k / 10) * TAU;
    loop.push(along(0, 0.05).addScaledVector(up, Math.cos(a) * 0.064).addScaledVector(lateral, Math.sin(a) * 0.064));
    sides.push(axis);
  }
  const strip = stripFromLoop(loop, sides, 0.035);
  const glow = new GlowMesh([strip], { glow: GLOW, dark: col(W.ivory).multiplyScalar(0.6), gain: 2.6 });
  object.add(glow.mesh);

  let highlight = 0;
  let found = false;
  let last = 0;
  const refresh = (elapsed: number): void => {
    const steady = found ? 0.4 + 0.07 * Math.sin(elapsed * 0.9) : 0;
    glow.setSection(0, 1, Math.max(steady, highlight * 0.9));
  };

  return {
    object,
    colliders: [
      { id: 'cairn', kind: 'circle', x: 0, z: 0, radius: 1.3, top: topY },
      { id: 'post', kind: 'circle', x: -1.75, z: -0.35, radius: 0.28, top: 2.55 },
    ],
    anchors: { shuttle: V(0, shuttleY + 0.08, 0), hook, top: V(0, topY + 0.2, 0) },
    setHighlight(amount: number): void {
      highlight = clamp01(amount);
      refresh(last);
    },
    setFound(): void {
      found = true;
      refresh(last);
    },
    update(_dt: number, elapsed: number): void {
      last = elapsed;
      if (found) refresh(elapsed);
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

/** A closed band of glow geometry round a loop of points (`sides[i]` = across-direction). */
function stripFromLoop(points: THREE.Vector3[], sides: THREE.Vector3[], halfWidth: number): { positions: number[]; along: number[]; length: number } {
  const positions: number[] = [];
  const along: number[] = [];
  let length = 0;
  const put = (p: THREE.Vector3, side: THREE.Vector3, sign: number, u: number): void => {
    positions.push(p.x + side.x * halfWidth * sign, p.y + side.y * halfWidth * sign, p.z + side.z * halfWidth * sign);
    along.push(u);
  };
  for (let i = 0; i < points.length - 1; i++) {
    const u0 = i / (points.length - 1);
    const u1 = (i + 1) / (points.length - 1);
    length += points[i].distanceTo(points[i + 1]);
    put(points[i], sides[i], 1, u0);
    put(points[i], sides[i], -1, u0);
    put(points[i + 1], sides[i + 1], -1, u1);
    put(points[i], sides[i], 1, u0);
    put(points[i + 1], sides[i + 1], -1, u1);
    put(points[i + 1], sides[i + 1], 1, u1);
  }
  return { positions, along, length: length || 1 };
}

// --------------------------------------------------------------- north gate

/**
 * The North Gate of the Forgotten City, from outside: two charcoal pylons, a lintel, the door
 * shut behind the explorer, a tall wall running off screen-left and a low broken one toward the
 * camera (dollhouse rule), one small warm lamp, and the city's fog still clinging to the stone.
 * The gateway looks toward local −Z (the fields). Anchors: 'threshold', 'lamp'.
 */
export function createNorthGate(seed: number): Prop {
  const rng = createRng(seed);
  const F = PALETTE.forgottenCity;
  const charcoal = col(F.charcoal);
  const blueGrey = mixHex(F.charcoal, F.blueGrey, 0.5);
  const purple = mixHex(F.charcoal, F.purple, 0.55);
  const b = new GeoBuilder({ rng, skyShade: 0.22, faceJitter: 0.06, dust: { color: mixHex(F.fog, W.grey, 0.5, 0.8), height: 2.4, amount: 0.4 } });
  const wallPaint: Paint = (p, _n, out) => {
    const k = hash1(Math.floor(p.y * 0.9) * 5 + Math.floor(p.x * 0.5), 3.9);
    out.copy(charcoal).lerp(k > 0.6 ? blueGrey : purple, 0.25 + 0.45 * k);
  };
  const rect = (cx: number, y: number, cz: number, hx: number, hz: number): THREE.Vector3[] => [
    V(cx - hx, y, cz - hz),
    V(cx + hx, y, cz - hz),
    V(cx + hx, y, cz + hz),
    V(cx - hx, y, cz + hz),
  ];

  // pylons: tapered, leaning a breath toward each other
  const pylonTop = 12.5;
  for (const side of [-1, 1]) {
    const x = side * 5.1;
    b.loft(
      [rect(x, -0.6, 0, 1.7, 1.45), rect(x - side * 0.1, 5, 0, 1.5, 1.3), rect(x - side * 0.28, pylonTop + (side < 0 ? 0.9 : 0), 0, 1.15, 1.05)],
      wallPaint,
      { capEnd: true },
    );
  }
  // lintel and the shut door (two leaves, a hair apart)
  b.beam(V(-6.4, 10.2, 0), V(6.4, 10.2, 0.1), 1.9, 1.3, wallPaint, V(0, 1, 0));
  const doorPaint: Paint = (p, _n, out) => {
    out.copy(purple).lerp(charcoal, 0.3 + 0.3 * hash1(Math.floor(p.y * 0.7), 8.2));
  };
  b.loft([rect(-1.86, -0.4, 0.5, 1.8, 0.28), rect(-1.86, 9.6, 0.5, 1.8, 0.28)], doorPaint, { capEnd: true });
  b.loft([rect(1.86, -0.4, 0.5, 1.8, 0.28), rect(1.86, 9.6, 0.5, 1.8, 0.28)], doorPaint, { capEnd: true });

  // the wall: full height toward −X (screen-left, away from the camera), low and broken toward +X
  let x = -6.8;
  for (let i = 0; i < 7; i++) {
    const length = rr(rng, 4.5, 6.5);
    const height = 6.4 - i * 0.55 + rr(rng, -0.7, 0.7);
    b.loft([rect(x - length / 2, -0.5, 0.35, length / 2 + 0.03, 0.9), rect(x - length / 2, Math.max(1.2, height), 0.35, length / 2 - 0.05, 0.72)], wallPaint, { capEnd: true });
    x -= length;
  }
  const leftEnd = x;
  x = 6.8;
  for (let i = 0; i < 5; i++) {
    const length = rr(rng, 3.5, 5.5);
    const height = Math.max(0.35, 1.35 - i * 0.2 + rr(rng, -0.3, 0.15));
    b.loft([rect(x + length / 2, -0.5, 0.35, length / 2 + 0.03, 0.8), rect(x + length / 2, height, 0.35, length / 2 - 0.08, 0.6)], wallPaint, { capEnd: true });
    x += length + (i === 2 ? 1.2 : 0);
  }
  const rightEnd = x;

  const object = new THREE.Group();
  object.name = 'north-gate';
  object.add(solidMesh(b.build(), stoneMaterial(), 'gate'));

  // one lamp from the city, still lit, in the lintel
  const lamp = V(0, 9.25, -1.02);
  const lampGeometry = new THREE.OctahedronGeometry(0.17, 0);
  const lampMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(F.light).multiplyScalar(2.4), toneMapped: false });
  const lampMesh = new THREE.Mesh(lampGeometry, lampMaterial);
  lampMesh.position.copy(lamp);
  lampMesh.name = 'gate-lamp';
  object.add(lampMesh);

  // the city's fog, clinging: a few soft discs of mauve haze at the foot of the gate
  const fogColor = new THREE.Color(F.fog);
  const fogPositions: number[] = [];
  const fogColors: number[] = [];
  const discs: Array<[number, number, number, number, number]> = [
    // x, y, z, radius, opacity
    [-3, 0.7, -3, 13, 0.34],
    [6, 1.5, -1, 10, 0.26],
    [-11, 2.6, 1, 12, 0.24],
    [1, 4.2, 2, 9, 0.2],
    [-2, 0.4, -10, 9, 0.16],
  ];
  const segments = 14;
  for (const [cx, cy, cz, radius, opacity] of discs) {
    for (let j = 0; j < segments; j++) {
      const a0 = (j / segments) * TAU;
      const a1 = ((j + 1) / segments) * TAU;
      fogPositions.push(cx, cy, cz, cx + Math.cos(a1) * radius, cy, cz + Math.sin(a1) * radius * 0.7, cx + Math.cos(a0) * radius, cy, cz + Math.sin(a0) * radius * 0.7);
      fogColors.push(fogColor.r, fogColor.g, fogColor.b, opacity, fogColor.r, fogColor.g, fogColor.b, 0, fogColor.r, fogColor.g, fogColor.b, 0);
    }
  }
  const fogGeometry = new THREE.BufferGeometry();
  fogGeometry.setAttribute('position', new THREE.Float32BufferAttribute(fogPositions, 3));
  fogGeometry.setAttribute('color', new THREE.Float32BufferAttribute(fogColors, 4));
  const fogMaterial = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const fogMesh = new THREE.Mesh(fogGeometry, fogMaterial);
  fogMesh.name = 'gate-fog';
  fogMesh.renderOrder = 4;
  object.add(fogMesh);

  const colliders: Collider[] = [
    { id: 'gate', kind: 'box', x: 0, z: 0.2, halfX: 7, halfZ: 1.7, rotation: 0, top: pylonTop },
    { id: 'wall-left', kind: 'box', x: (leftEnd - 6.8) / 2, z: 0.35, halfX: (-6.8 - leftEnd) / 2 + 0.3, halfZ: 1.0, rotation: 0, top: 4 },
    { id: 'wall-right', kind: 'box', x: (rightEnd + 6.8) / 2, z: 0.35, halfX: (rightEnd - 6.8) / 2 + 0.3, halfZ: 0.9, rotation: 0, top: 1.2 },
  ];

  return {
    object,
    colliders,
    anchors: { threshold: V(0, 0, -2.6), lamp },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// ------------------------------------------------------------ haze impostors

const HAZE_VERTEX = /* glsl */ `
attribute vec3 aColor;

varying vec3 vColor;
varying float vHeight;

void main() {
	vColor = aColor;
	vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
	vHeight = worldPosition.y;
	gl_Position = projectionMatrix * viewMatrix * worldPosition;
}
`;

const HAZE_FRAGMENT = /* glsl */ `
uniform vec3 uHaze;
uniform float uClarity;
uniform float uOpacity;
uniform vec2 uFadeY;

varying vec3 vColor;
varying float vHeight;

void main() {
	// the foot of anything this far away is lost in the air
	float rise = smoothstep( uFadeY.x, uFadeY.y, vHeight );
	vec3 shade = mix( uHaze, vColor, uClarity * ( 0.5 + 0.5 * rise ) );
	gl_FragColor = vec4( shade, uOpacity * rise );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}
`;

/**
 * Something too far away for scene fog (which would erase it): drawn in the colour of the air,
 * with `clarity` of its own colour showing through and its foot dissolved. Keep `haze` equal to
 * the horizon colour of the sky.
 */
export interface HazeProp extends Disposable {
  readonly object: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  /** Live colour (linear) — copy the sky's horizon / fog colour into it. */
  readonly haze: THREE.Color;
  /** opacity 0 hides it; clarity 0 = pure haze silhouette … 1 = its own colours. */
  setReveal(opacity: number, clarity: number): void;
  readonly triangles: number;
}

class HazeSoup {
  private readonly positions: number[] = [];
  private readonly colors: number[] = [];
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly n = new THREE.Vector3();
  private readonly tint = new THREE.Color();

  constructor(
    private readonly sun: THREE.Vector3,
    private readonly lit: THREE.Color,
    private readonly shadow: THREE.Color,
  ) {}

  get triangles(): number {
    return this.positions.length / 9;
  }

  /** Flat triangle shaded by its own facing to the sun (winding decides the facing; both sides are drawn). */
  tri(p0: THREE.Vector3, p1: THREE.Vector3, p2: THREE.Vector3, outward: THREE.Vector3 | null, darken = 1): void {
    this.n.crossVectors(this.a.subVectors(p1, p0), this.b.subVectors(p2, p0)).normalize();
    if (outward && this.n.dot(outward) < 0) this.n.negate();
    const k = clamp01(0.5 + 0.62 * this.n.dot(this.sun));
    this.tint.copy(this.shadow).lerp(this.lit, k).multiplyScalar(darken);
    for (const p of [p0, p1, p2]) {
      this.positions.push(p.x, p.y, p.z);
      this.colors.push(this.tint.r, this.tint.g, this.tint.b);
    }
  }

  quad(p0: THREE.Vector3, p1: THREE.Vector3, p2: THREE.Vector3, p3: THREE.Vector3, outward: THREE.Vector3 | null, darken = 1): void {
    this.tri(p0, p1, p2, outward, darken);
    this.tri(p0, p2, p3, outward, darken);
  }

  build(name: string, fadeFrom: number, fadeTo: number): HazeProp {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(this.colors, 3));
    geometry.computeBoundingSphere();
    const haze = new THREE.Color(W.skyHorizon);
    const uClarity = { value: 0.3 };
    const uOpacity = { value: 1 };
    const material = new THREE.ShaderMaterial({
      name: `Haze:${name}`,
      vertexShader: HAZE_VERTEX,
      fragmentShader: HAZE_FRAGMENT,
      uniforms: {
        uHaze: { value: haze },
        uClarity,
        uOpacity,
        uFadeY: { value: new THREE.Vector2(fadeFrom, fadeTo) },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
    });
    const object = new THREE.Mesh(geometry, material);
    object.name = name;
    object.castShadow = false;
    object.receiveShadow = false;
    object.renderOrder = -20; // first of the transparents: it is the furthest thing there is
    const triangles = this.triangles;
    return {
      object,
      haze,
      triangles,
      setReveal(opacity: number, clarity: number): void {
        uOpacity.value = clamp01(opacity);
        uClarity.value = clamp01(clarity);
        object.visible = uOpacity.value > 0.003;
      },
      dispose(): void {
        geometry.dispose();
        material.dispose();
      },
    };
  }
}

/**
 * The Great Structure as it is first seen: a fluted throat of stone 420 m tall, flaring at the
 * crown, with a slot of a door and four buttress fins. Built at the origin (its foot at y = 0);
 * the door faces +Z (south, toward the fields). `fadeFrom`/`fadeTo` are WORLD heights between which its foot
 * dissolves, so pass them for where it will stand.
 */
export function createGreatStructureImpostor(sunDirection: THREE.Vector3, fadeFrom: number, fadeTo: number): HazeProp {
  const G = PALETTE.greatStructure;
  const soup = new HazeSoup(sunDirection, mixHex(G.edge, W.ivory, 0.35), col(G.stone));
  const flutes = 12;
  const points = flutes * 2;
  // height, radius
  const profile: Array<[number, number]> = [
    [0, 152],
    [36, 122],
    [110, 84],
    [210, 61],
    [300, 55],
    [356, 62],
    [396, 77],
    [420, 88],
  ];
  const ringAt = (height: number, radius: number): THREE.Vector3[] => {
    const ring: THREE.Vector3[] = [];
    for (let j = 0; j < points; j++) {
      const a = (j / points) * TAU;
      const r = radius * (j % 2 === 0 ? 1 : 0.84);
      ring.push(V(Math.sin(a) * r, height, Math.cos(a) * r));
    }
    return ring;
  };
  const rings = profile.map(([h, r]) => ringAt(h, r));
  const axis = new THREE.Vector3();
  const outward = new THREE.Vector3();
  for (let i = 0; i < rings.length - 1; i++) {
    for (let j = 0; j < points; j++) {
      const k = (j + 1) % points;
      axis.set(0, (profile[i][0] + profile[i + 1][0]) / 2, 0);
      outward.copy(rings[i][j]).add(rings[i][k]).multiplyScalar(0.5).sub(axis).setY(0).normalize();
      soup.quad(rings[i][j], rings[i][k], rings[i + 1][k], rings[i + 1][j], outward);
    }
  }
  // the open throat: a dark mouth sunk inside the crown
  const crown = rings[rings.length - 1];
  const mouth = V(0, 392, 0);
  for (let j = 0; j < points; j++) soup.tri(crown[j], crown[(j + 1) % points], mouth, null, 0.45);
  // the door: a slot sixty metres tall on the south face
  const doorZ = 150;
  soup.quad(V(-7, 2, doorZ), V(7, 2, doorZ - 1), V(6, 64, doorZ - 22), V(-6, 64, doorZ - 22), null, 0.3);
  // buttress fins on the diagonals
  for (let f = 0; f < 4; f++) {
    const a = Math.PI / 4 + (f * Math.PI) / 2;
    const dx = Math.sin(a);
    const dz = Math.cos(a);
    const sideX = dz;
    const sideZ = -dx;
    const foot = V(dx * 236, 0, dz * 236);
    const footL = V(dx * 150 - sideX * 11, 0, dz * 150 - sideZ * 11);
    const footR = V(dx * 150 + sideX * 11, 0, dz * 150 + sideZ * 11);
    const top = V(dx * 62, 205, dz * 62);
    soup.tri(foot, top, footL, V(-sideX, 0.2, -sideZ));
    soup.tri(foot, footR, top, V(sideX, 0.2, sideZ));
  }
  return soup.build('great-structure-impostor', fadeFrom, fadeTo);
}

export interface MountainRangeOptions {
  seed: number;
  /** Ridge line (world x, z). */
  from: readonly [number, number];
  to: readonly [number, number];
  /** Highest summit above `baseY` in metres. */
  height: number;
  /** World height of the foot. */
  baseY: number;
  /** Half-depth of the massif across the ridge line. */
  depth: number;
  /** Number of crest points. Default 22. */
  segments?: number;
}

/** A far range of pale mountains: one faceted ridge with spurs, already in world space. */
export function createMountainRange(sunDirection: THREE.Vector3, ranges: MountainRangeOptions[]): HazeProp {
  const lit = mixHex(W.ivory, W.skyTop, 0.35);
  const shadow = mixHex(W.skyTop, W.stem, 0.3, 0.72);
  const soup = new HazeSoup(sunDirection, lit, shadow);
  let lowest = Infinity;
  let highest = -Infinity;
  for (const range of ranges) {
    const noise = createNoise2D(range.seed);
    const segments = range.segments ?? 22;
    const ax = range.from[0];
    const az = range.from[1];
    const bx = range.to[0];
    const bz = range.to[1];
    const length = Math.hypot(bx - ax, bz - az);
    const tx = (bx - ax) / length;
    const tz = (bz - az) / length;
    const nx = tz;
    const nz = -tx;
    const crest: THREE.Vector3[] = [];
    const front: THREE.Vector3[] = [];
    const back: THREE.Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const ends = Math.sin(Math.PI * t);
      const jag = 0.5 + 0.5 * noise(t * 5.3 + 1.7, 0.3);
      const peak = 1 - Math.abs(noise(t * 2.1 + 9.1, 4.2));
      const h = range.height * (0.22 + 0.78 * Math.pow(ends, 0.7) * (0.35 + 0.4 * jag + 0.25 * peak * peak));
      const wander = noise(t * 3.7, 7.7) * range.depth * 0.35;
      const cx = ax + tx * length * t + nx * wander;
      const cz = az + tz * length * t + nz * wander;
      const spread = range.depth * (0.75 + 0.5 * noise(t * 4.4 + 3.3, 1.1));
      crest.push(V(cx, range.baseY + h, cz));
      front.push(V(cx + nx * spread, range.baseY, cz + nz * spread));
      back.push(V(cx - nx * spread, range.baseY, cz - nz * spread));
    }
    lowest = Math.min(lowest, range.baseY);
    highest = Math.max(highest, range.baseY + range.height);
    const outFront = V(nx, 0.5, nz).normalize();
    const outBack = V(-nx, 0.5, -nz).normalize();
    for (let i = 0; i < segments; i++) {
      soup.quad(front[i], front[i + 1], crest[i + 1], crest[i], outFront);
      soup.quad(back[i + 1], back[i], crest[i], crest[i + 1], outBack);
    }
  }
  return soup.build('distant-mountains', lowest + (highest - lowest) * 0.02, lowest + (highest - lowest) * 0.4);
}

// ------------------------------------------------------------ thread ribbon

export interface ThreadRibbon extends Disposable {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  /** Length of the road in metres. */
  readonly length: number;
  /** Shows the first `distance` metres (the road is mown from its first point). Instant. */
  setMown(distance: number): void;
  readonly triangles: number;
}

/**
 * The ground of the Thread: grass laid flat and pale, a feathered ribbon that hugs the terrain
 * along a polyline. It is revealed from its first point onward with `setMown`.
 */
export function createThreadRibbon(
  seed: number,
  points: ReadonlyArray<readonly [number, number]>,
  terrain: ITerrain,
  options: { halfWidth: number; feather: number; step?: number },
): ThreadRibbon {
  const noise = createNoise2D(seed);
  const step = options.step ?? 3;
  const straw = new THREE.Color(W.ivory).lerp(new THREE.Color(W.sun), 0.28).multiplyScalar(0.9);
  const strawDark = new THREE.Color(W.ivory).lerp(new THREE.Color(W.green), 0.45).multiplyScalar(0.86);
  const tint = new THREE.Color();

  // resample the polyline at even steps, rounding the corners a little
  const samples: Array<{ x: number; z: number; tx: number; tz: number }> = [];
  let total = 0;
  for (let i = 0; i < points.length - 1; i++) total += Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
  const count = Math.max(2, Math.round(total / step));
  const at = (distance: number): [number, number] => {
    let left = clamp(distance, 0, total);
    for (let i = 0; i < points.length - 1; i++) {
      const segment = Math.hypot(points[i + 1][0] - points[i][0], points[i + 1][1] - points[i][1]);
      if (left <= segment || i === points.length - 2) {
        const t = segment > 0 ? left / segment : 0;
        return [lerp(points[i][0], points[i + 1][0], t), lerp(points[i][1], points[i + 1][1], t)];
      }
      left -= segment;
    }
    return [points[0][0], points[0][1]];
  };
  for (let i = 0; i <= count; i++) {
    const d = (i / count) * total;
    // average three nearby points: soft corners
    const a = at(d - 5);
    const b = at(d);
    const c = at(d + 5);
    const x = (a[0] + 2 * b[0] + c[0]) / 4;
    const z = (a[1] + 2 * b[1] + c[1]) / 4;
    let tx = c[0] - a[0];
    let tz = c[1] - a[1];
    const len = Math.hypot(tx, tz) || 1;
    tx /= len;
    tz /= len;
    samples.push({ x, z, tx, tz });
  }

  const across = [-(options.halfWidth + options.feather), -options.halfWidth * 0.72, 0, options.halfWidth * 0.72, options.halfWidth + options.feather];
  const alpha = [0, 0.78, 0.86, 0.78, 0];
  const columns = across.length;
  const positions: number[] = [];
  const normals: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];
  const normal = new THREE.Vector3();
  samples.forEach((sample, row) => {
    const endFade = Math.min(1, row / 3, (samples.length - 1 - row) / 3);
    for (let k = 0; k < columns; k++) {
      const x = sample.x + sample.tz * across[k];
      const z = sample.z - sample.tx * across[k];
      positions.push(x, terrain.heightAt(x, z) + 0.06, z);
      terrain.normalAt(x, z, normal);
      normals.push(normal.x, normal.y, normal.z);
      // long streaks along the road, as if combed
      const streak = 0.5 + 0.5 * noise(across[k] * 0.9, row * 0.045);
      tint.copy(strawDark).lerp(straw, 0.25 + 0.75 * streak);
      colors.push(tint.r, tint.g, tint.b, alpha[k] * endFade);
    }
    if (row > 0) {
      const r0 = (row - 1) * columns;
      const r1 = row * columns;
      for (let k = 0; k < columns - 1; k++) {
        indices.push(r0 + k, r1 + k, r1 + k + 1, r0 + k, r1 + k + 1, r0 + k + 1);
      }
    }
  });
  const indicesPerRow = (columns - 1) * 6;

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4));
  geometry.setIndex(indices);
  geometry.computeBoundingSphere();
  geometry.setDrawRange(0, 0);
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    roughness: 1,
    metalness: 0,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'thread-ribbon';
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.visible = false;
  mesh.renderOrder = 1;

  let shown = -1;
  return {
    mesh,
    length: total,
    triangles: indices.length / 3,
    setMown(distance: number): void {
      const rows = clamp(Math.floor((distance / total) * count + 0.001), 0, count);
      if (rows === shown) return;
      shown = rows;
      geometry.setDrawRange(0, rows * indicesPerRow);
      mesh.visible = rows > 0;
    },
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}
