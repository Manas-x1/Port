/**
 * ANCIENT STONES — what the vanished builders left standing.
 * OWNER: Environment Artist (hero props). API: TECHNICAL_ARCHITECTURE.md §9.
 *
 * Deep purple-grey monoliths with strange proportions: slab-like, tapered,
 * slightly twisted, chipped. Every one carries a thin carved seam (part of the
 * Loom's wind-circuit) that can be lit from a shadowed groove to warm ivory,
 * and most carry an empty bronze banner hook with a few rotted threads — the
 * recurring clue that each stone once flew a woven banner.
 *
 * Conventions: built at the origin, y = 0 is the ground, bases are sunk ~0.5 m.
 * The carved (seam) face of a stone looks toward local +Z, and a positive
 * `lean` tips the stone toward +Z — it bows over whoever stands in front of it.
 */
import * as THREE from 'three';
import { clamp, clamp01, createNoise2D, createRng, easeInOutSine, lerp, TAU } from '../../core/math';
import type { Noise2D } from '../../core/math';
import { PALETTE } from '../../core/palette';
import type { Collider, Prop } from '../../core/types';
import {
  GeoBuilder,
  GlowMesh,
  V,
  centroidOf,
  col,
  createSpiralGlyphStrip,
  disposeObject,
  flat,
  hash1,
  joinStrips,
  mixHex,
  placement,
  ribbon,
  rr,
  solidMesh,
  transformStrip,
} from './propKit';
import type { GlowStrip, Paint, Rng } from './propKit';

// ---------------------------------------------------------------- public API

export interface StoneProp extends Prop {
  /** 0..1 seam glow. */
  setGlow(amount: number): void;
}

export interface ListeningStonesProp extends Prop {
  /** 0..1 proximity glow on the heart stone seam (interaction indicator). */
  setHeartHighlight(amount: number): void;
  /** Starts the wake sequence: heart seam floods with light, then the ring stones light one by one (~6 s total). */
  wake(): void;
  /** Instantly in the woken state (save restore). */
  setAwake(): void;
  /** 0..1 progress of the wake sequence. */
  readonly awake: number;
}

export interface PylonProp extends StoneProp {
  /** 0 = buried (only the cap shows), 1 = risen ~1.8 m. */
  setRise(amount: number): void;
}

export interface MarkStoneProp extends Prop {
  setHighlight(amount: number): void;
  setFound(): void;
}

// ------------------------------------------------------------------ palette

const C = PALETTE.crashSite;
const STONE = col(C.ancient);
const STONE_DARK = col(C.ancient).multiplyScalar(0.68);
const STONE_BAND = mixHex(C.ancient, C.rock, 0.3);
const STONE_LIGHT = mixHex(C.ancient, C.rock, 0.42);
const SAND = col(C.sand);
const GLOW = col(C.glow);
/** Unlit carving: a shadowed groove, barely there. */
const GROOVE = col(C.ancient).multiplyScalar(0.42);
const BRONZE = mixHex(PALETTE.silentArchitecture.gold, C.ancient, 0.5, 0.85);
const BRONZE_DARK = mixHex(PALETTE.silentArchitecture.gold, C.ancient, 0.72, 0.72);
const THREAD = mixHex(C.sandShadow, C.rockDark, 0.45, 0.85);

function createStoneMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.96, metalness: 0 });
}

/** Weathering strata: bands of tone that follow the stone's own height. */
function stonePaint(noise: Noise2D, salt: number, bandFreq: number): Paint {
  return (p, _n, out) => {
    const s1 = noise(p.y * bandFreq + salt * 1.7, salt * 0.37 + (p.x + p.z) * 0.04);
    const s2 = noise(p.y * bandFreq * 2.7 + 11.3, salt + 5.1 + (p.x - p.z) * 0.09);
    out.copy(STONE);
    if (s1 > 0.2) out.lerp(STONE_BAND, 0.66);
    else if (s1 < -0.28) out.lerp(STONE_DARK, 0.75);
    out.lerp(STONE_LIGHT, clamp01(0.1 + s2 * 0.24));
  };
}

const bronzePaint: Paint = (p, _n, out) => {
  out.copy(BRONZE).lerp(BRONZE_DARK, hash1(Math.floor(p.y * 9) + Math.floor(p.x * 7), 3.3) * 0.6);
};
const threadPaint: Paint = (p, _n, out) => {
  out.copy(THREAD).multiplyScalar(0.8 + hash1(Math.floor(p.y * 5), 1.9) * 0.3);
};

const emptyStrip = (): GlowStrip => ({ positions: [], along: [], length: 0 });

// ------------------------------------------------------------- banner hook

/**
 * A dull bronze bracket with a hanging ring and a few rotted thread strands.
 * Built in the current part space; `down` is world-down expressed in that space
 * so the ring and threads hang true even on a leaning (or fallen) stone.
 */
function buildHook(
  b: GeoBuilder,
  rng: Rng,
  pos: THREE.Vector3,
  normal: THREE.Vector3,
  scale: number,
  down: THREE.Vector3,
): void {
  const s = scale;
  const up = down.clone().negate();
  const side = new THREE.Vector3().crossVectors(up, normal);
  if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
  side.normalize();

  // wall plate, bracket, upturned nib
  b.strut(pos.clone().addScaledVector(normal, -0.04 * s), pos.clone().addScaledVector(normal, 0.06 * s), 0.17 * s, 0.13 * s, 5, bronzePaint, 0.3);
  const root = pos.clone().addScaledVector(normal, -0.05 * s);
  const tip = pos.clone().addScaledVector(normal, 0.44 * s).addScaledVector(down, 0.04 * s);
  b.strut(root, tip, 0.075 * s, 0.05 * s, 4, bronzePaint, Math.PI / 4);
  const nib = tip.clone().addScaledVector(up, 0.17 * s).addScaledVector(normal, 0.05 * s);
  b.strut(tip, nib, 0.05 * s, 0.028 * s, 4, bronzePaint, Math.PI / 4);

  // ring threaded on the bracket, seen full-face from the front
  const ringR = 0.17 * s;
  const ringC = pos.clone().addScaledVector(normal, 0.3 * s).addScaledVector(down, ringR + 0.03 * s);
  const basisUp = new THREE.Vector3().crossVectors(normal, side).normalize();
  const m = new THREE.Matrix4().makeBasis(side, basisUp, normal).setPosition(ringC);
  const torus = new THREE.TorusGeometry(ringR, 0.036 * s, 4, 7);
  b.addGeometry(torus, m, bronzePaint);
  torus.dispose();

  // what is left of the banner: a few bleached strands
  const bottom = ringC.clone().addScaledVector(down, ringR);
  const strands = 3 + Math.floor(rng() * 2);
  for (let q = 0; q < strands; q++) {
    const len = rr(rng, 0.45, 1.5) * s;
    const w = 0.03 * s;
    const p0 = bottom.clone().addScaledVector(side, rr(rng, -0.07, 0.07) * s);
    const p1 = p0
      .clone()
      .addScaledVector(down, len * 0.55)
      .addScaledVector(side, rr(rng, -0.08, 0.08) * s)
      .addScaledVector(normal, rr(rng, -0.05, 0.06) * s);
    const p2 = p0
      .clone()
      .addScaledVector(down, len)
      .addScaledVector(side, rr(rng, -0.14, 0.14) * s)
      .addScaledVector(normal, rr(rng, -0.04, 0.1) * s);
    const a = p0.clone().addScaledVector(side, w);
    const bb = p0.clone().addScaledVector(side, -w);
    const c = p1.clone().addScaledVector(side, -w * 0.7);
    const d = p1.clone().addScaledVector(side, w * 0.7);
    b.quadDouble(a, bb, c, d, threadPaint);
    b.tri(d, c, p2, threadPaint);
    b.tri(c, d, p2, threadPaint);
  }
}

// ---------------------------------------------------------------- monolith

interface MonolithSpec {
  height: number;
  /** Base half extents: X (width) and Z (depth). */
  halfW: number;
  halfD: number;
  /** 5..7 main faces (each corner is chamfered into two vertices). */
  sides: number;
  /** Top / base size ratio. */
  topScale: number;
  /** Radians of twist from base to top. */
  twist: number;
  salt: number;
  sink?: number;
  chips?: number;
  /** Snapped-off top instead of a chisel point. */
  broken?: boolean;
  capBase?: boolean;
  hook?: boolean;
  hookScale?: number;
  seam?: boolean;
}

interface MonolithInfo {
  /** Prop-space apex. */
  top: THREE.Vector3;
  /** Prop-space hook tip (where a banner would hang), present even without a hook mesh. */
  hook: THREE.Vector3;
  /** Prop-space seam strip, or an empty strip. */
  seam: GlowStrip;
}

interface FaceTrack {
  ys: number[];
  mids: THREE.Vector3[];
  dirs: THREE.Vector3[];
  norms: THREE.Vector3[];
}

/** Follows one face (between ring vertices ia and ib) up a stack of rings. */
function trackFace(rings: readonly THREE.Vector3[][], ia: number, ib: number, from: number): FaceTrack {
  const track: FaceTrack = { ys: [], mids: [], dirs: [], norms: [] };
  const cen = new THREE.Vector3();
  for (let i = from; i < rings.length; i++) {
    const a = rings[i][ia];
    const c = rings[i][ib];
    const mid = new THREE.Vector3().addVectors(a, c).multiplyScalar(0.5);
    const dir = new THREE.Vector3().subVectors(c, a).normalize();
    centroidOf(rings[i], cen);
    const nrm = new THREE.Vector3().subVectors(mid, cen);
    nrm.y = 0;
    nrm.addScaledVector(dir, -nrm.dot(dir));
    if (nrm.lengthSq() < 1e-8) nrm.set(0, 0, 1);
    nrm.normalize();
    track.ys.push(mid.y);
    track.mids.push(mid);
    track.dirs.push(dir);
    track.norms.push(nrm);
  }
  return track;
}

/** Point and outward normal on a tracked face at height y. */
function sampleFace(track: FaceTrack, y: number): { pos: THREE.Vector3; normal: THREE.Vector3 } {
  const last = track.ys.length - 1;
  let i = 0;
  while (i < last - 1 && track.ys[i + 1] < y) i++;
  const span = track.ys[i + 1] - track.ys[i];
  const f = span > 1e-6 ? clamp01((y - track.ys[i]) / span) : 0;
  return {
    pos: new THREE.Vector3().lerpVectors(track.mids[i], track.mids[i + 1], f),
    normal: new THREE.Vector3().lerpVectors(track.norms[i], track.norms[i + 1], f).normalize(),
  };
}

/** Seam ribbon hugging a tracked face from its first level up to `topY`. */
function seamStrip(track: FaceTrack, topY: number, offset: number, halfWidth: number): GlowStrip {
  const pts: THREE.Vector3[] = [];
  const sides: THREE.Vector3[] = [];
  for (let i = 0; i < track.ys.length; i++) {
    if (i > 0 && track.ys[i] > topY) break;
    pts.push(track.mids[i].clone().addScaledVector(track.norms[i], offset));
    sides.push(track.dirs[i]);
  }
  if (pts.length < 2) return emptyStrip();
  return ribbon(pts, sides, (s) => halfWidth * (1 - 0.35 * s));
}

function buildMonolith(
  b: GeoBuilder,
  rng: Rng,
  noise: Noise2D,
  matrix: THREE.Matrix4,
  spec: MonolithSpec,
): MonolithInfo {
  const H = spec.height;
  const { halfW, halfD, sides } = spec;
  const sink = spec.sink ?? 0.6;
  const chips = spec.chips ?? 1;
  b.setTransform(matrix);
  const paint = stonePaint(noise, spec.salt, clamp(5 / H, 0.15, 1.3));

  // Irregular polygon whose first face (between corners 0 and 1) looks toward +Z.
  const sector = TAU / sides;
  const cx: number[] = [];
  const cz: number[] = [];
  for (let k = 0; k < sides; k++) {
    const seamCorner = k < 2;
    const a = Math.PI / 2 + sector / 2 - k * sector + (seamCorner ? 0 : rr(rng, -0.2, 0.2) * sector);
    const r = seamCorner ? 1 : rr(rng, 0.78, 1.14);
    cx.push(Math.cos(a) * r);
    cz.push(Math.sin(a) * r);
  }
  // Chamfer every corner into two vertices: 2k (toward the previous corner), 2k + 1 (toward the next).
  const ox: number[] = [];
  const oz: number[] = [];
  for (let k = 0; k < sides; k++) {
    const prev = (k - 1 + sides) % sides;
    const next = (k + 1) % sides;
    const f = rr(rng, 0.06, 0.22); // some edges stay crisp, some are worn round
    ox.push(lerp(cx[k], cx[prev], f), lerp(cx[k], cx[next], f));
    oz.push(lerp(cz[k], cz[prev], f), lerp(cz[k], cz[next], f));
  }
  const n = sides * 2;

  const steps = clamp(Math.round(H / 1.3) + 1, 3, 12);
  const ys: number[] = sink > 0 ? [-sink] : [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const jitter = i > 0 && i < steps ? rr(rng, -0.22, 0.22) / steps : 0;
    ys.push(H * (t + jitter));
  }
  const L = ys.length;
  const first = sink > 0 ? 1 : 0; // index of the ground-level ring

  const phase = rr(rng, 0, TAU);
  const wander = rr(rng, 0, TAU);
  // the top is cut on a slant, like a chisel
  const tiltX = (rng() < 0.5 ? -1 : 1) * rr(rng, 0.4, 0.95);
  const tiltZ = rr(rng, -0.35, 0.35) * (spec.broken ? 1.5 : 1);
  const rings: THREE.Vector3[][] = [];
  for (let i = 0; i < L; i++) {
    const y = ys[i];
    const t = clamp01(y / H);
    let s = lerp(1, spec.topScale, Math.pow(t, 1.3)) * (1 + 0.035 * Math.sin(t * 6.5 + phase));
    if (i === 0 && sink > 0) s *= 1.1;
    const tw = spec.twist * t;
    const cosT = Math.cos(tw);
    const sinT = Math.sin(tw);
    const wx = Math.sin(t * 3.1 + wander) * 0.04 * halfW;
    const wz = Math.cos(t * 2.3 + wander) * 0.04 * halfD;
    const ring: THREE.Vector3[] = [];
    for (let j = 0; j < n; j++) {
      const jit = j === 1 || j === 2 ? 1 : 1 + rr(rng, -0.03, 0.03);
      const lx = ox[j] * halfW * s * jit;
      const lz = oz[j] * halfD * s * jit;
      let py = y;
      if (i === L - 1) {
        py += tiltX * lx + tiltZ * lz;
        if (spec.broken) py += rr(rng, -0.5, 0.5) * Math.min(1, H * 0.09);
      }
      ring.push(V(lx * cosT + lz * sinT + wx, py, -lx * sinT + lz * cosT + wz));
    }
    rings.push(ring);
  }

  const cen = new THREE.Vector3();
  // A sheared shoulder: somewhere up the back, a slab has split away and everything above is thinner.
  if (!spec.broken && H > 4 && rng() < 0.8) {
    const k0 = 2 + Math.floor(rng() * (sides - 2));
    const k1 = k0 + 1 < sides ? k0 + 1 : k0 - 1;
    const from = clamp(Math.round(lerp(0.4, 0.72, rng()) * (L - 1)), first + 1, L - 1);
    const depth = rr(rng, 0.16, 0.3);
    for (let i = from; i < L; i++) {
      centroidOf(rings[i], cen);
      for (const [k, amount] of [
        [k0, depth],
        [k1, k1 >= 2 ? depth * 0.55 : 0],
      ]) {
        for (const j of [2 * k, 2 * k + 1]) {
          const p = rings[i][j];
          p.x = lerp(p.x, cen.x, amount);
          p.z = lerp(p.z, cen.z, amount);
        }
      }
    }
  }
  // Chipped corners (never on the carved face).
  for (let i = first + 1; i < L - 1; i++) {
    for (let k = 2; k < sides; k++) {
      if (rng() > 0.24 * chips) continue;
      const depth = rr(rng, 0.1, 0.26);
      const drop = rr(rng, 0, 0.3) * (ys[i] - ys[i - 1]);
      centroidOf(rings[i], cen);
      for (const j of [2 * k, 2 * k + 1]) {
        const p = rings[i][j];
        p.x = lerp(p.x, cen.x, depth);
        p.z = lerp(p.z, cen.z, depth);
        p.y -= drop;
      }
    }
  }

  b.loft(rings, paint, { capStart: spec.capBase });
  const topRing = rings[L - 1];
  const topR = (halfW + halfD) * 0.5 * spec.topScale;
  const apex = centroidOf(topRing).add(
    V(
      rr(rng, -0.35, 0.35) * halfW * spec.topScale,
      topR * (spec.broken ? rr(rng, -0.12, 0.15) : rr(rng, 0.3, 0.6)),
      rr(rng, -0.3, 0.3) * halfD * spec.topScale,
    ),
  );
  b.cap(topRing, apex, centroidOf(rings[L - 2]), paint);

  // Carved seam up the +Z face, banner hook just above where it ends.
  const track = trackFace(rings, 1, 2, first);
  let seam = emptyStrip();
  if (spec.seam !== false) {
    seam = transformStrip(seamStrip(track, H * 0.84, 0.015 + H * 0.002, clamp(H * 0.0052, 0.03, 0.12)), matrix);
  }
  const hookScale = spec.hookScale ?? clamp(H / 9, 0.8, 1.3);
  const hookAt = sampleFace(track, H * 0.9);
  if (spec.hook) {
    const down = V(0, -1, 0).transformDirection(new THREE.Matrix4().copy(matrix).invert());
    buildHook(b, rng, hookAt.pos, hookAt.normal, hookScale, down);
  }
  b.setTransform(null);

  // 'top' is the highest point of the stone once it is leaning in prop space
  const top = apex.clone().applyMatrix4(matrix);
  const probe = new THREE.Vector3();
  for (const p of topRing) {
    probe.copy(p).applyMatrix4(matrix);
    if (probe.y > top.y) top.copy(probe);
  }

  return {
    top,
    hook: hookAt.pos.clone().addScaledVector(hookAt.normal, 0.44 * hookScale).applyMatrix4(matrix),
    seam,
  };
}

// ------------------------------------------------------------ standing stone

/**
 * A single tall monolith. The carved face looks toward +Z; positive `lean`
 * (radians) tips it toward +Z. Anchors: 'top', 'hook'.
 */
export function createStandingStone(opts: { seed: number; height: number; lean?: number; hook?: boolean }): StoneProp {
  const { seed, height } = opts;
  const lean = opts.lean ?? 0;
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 7919);
  const b = new GeoBuilder({
    rng,
    skyShade: 0.2,
    faceJitter: 0.07,
    dust: { color: SAND, height: clamp(height * 0.14, 0.45, 1.6), amount: 0.42 },
  });
  const halfW = (0.5 + 0.09 * height) * rr(rng, 0.9, 1.1);
  const halfD = halfW * rr(rng, 0.56, 0.72);
  const info = buildMonolith(b, rng, noise, new THREE.Matrix4().makeRotationX(lean), {
    height,
    halfW,
    halfD,
    sides: 5 + Math.floor(rng() * 3),
    topScale: rr(rng, 0.42, 0.6),
    twist: rr(rng, -0.3, 0.3),
    salt: seed % 97,
    hook: opts.hook ?? false,
  });

  const object = new THREE.Group();
  object.name = 'standing-stone';
  object.add(solidMesh(b.build(), createStoneMaterial(), 'stone'));
  const glow = new GlowMesh([info.seam], { glow: GLOW, dark: GROOVE });
  object.add(glow.mesh);

  return {
    object,
    colliders: [
      { id: `${seed}-stone`, kind: 'box', x: 0, z: 0, halfX: halfW * 0.92, halfZ: halfD * 0.92, rotation: 0, top: info.top.y },
    ],
    anchors: { top: info.top, hook: info.hook },
    setGlow(amount: number): void {
      glow.setAll(clamp01(amount));
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// ---------------------------------------------------------- listening stones

const RING_RADIUS = 11;
const RING_COUNT = 7;
const HEART_TOP = 1.05;
const WAKE_HEART = 1.5; // heart spiral floods
const WAKE_STEP = 0.55; // delay between ring stones
const WAKE_SPOKE = 0.5; // light runs out along a spoke
const WAKE_SEAM_DELAY = 0.3;
const WAKE_SEAM = 0.9; // light climbs a stone
const WAKE_TOTAL = WAKE_HEART + (RING_COUNT - 1) * WAKE_STEP + WAKE_SEAM_DELAY + WAKE_SEAM; // = 6.0 s

/** Distance from the origin to a ring's outline along the direction (dx, dz). */
function ringRadiusAt(ring: readonly THREE.Vector3[], dx: number, dz: number): number {
  let best = 0;
  const n = ring.length;
  for (let j = 0; j < n; j++) {
    const a = ring[j];
    const b = ring[(j + 1) % n];
    const ex = b.x - a.x;
    const ez = b.z - a.z;
    const denom = ex * dz - ez * dx;
    if (Math.abs(denom) < 1e-9) continue;
    const s = -(a.x * dz - a.z * dx) / denom;
    if (s < 0 || s > 1) continue;
    const t = (a.x + ex * s) * dx + (a.z + ez * s) * dz;
    if (t > best) best = t;
  }
  return best;
}

/**
 * The Listening Stones: seven leaning monoliths on a ring of radius 11 around
 * a low heart stone carrying the spiral wind glyph. Unrotated, the ring has
 * open gaps toward local +Z (heading 0) and toward heading ≈ 206°.
 * Anchors: 'heart', 'above', 'stone0'..'stone6'.
 */
export function createListeningStones(seed: number): ListeningStonesProp {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 104729);
  const b = new GeoBuilder({ rng, skyShade: 0.2, faceJitter: 0.07, dust: { color: SAND, height: 1.3, amount: 0.42 } });
  const colliders: Collider[] = [];
  const anchors: Record<string, THREE.Vector3> = {};

  // ---- plan the ring
  const baseHeights = [9.4, 7.0, 11.0, 6.3, 8.6, 10.2, 6.9];
  const shift = Math.floor(rng() * RING_COUNT);
  interface StonePlan {
    theta: number;
    radius: number;
    height: number;
    halfW: number;
    halfD: number;
    leanIn: number;
    leanSide: number;
    broken: boolean;
  }
  const plans: StonePlan[] = [];
  for (let i = 0; i < RING_COUNT; i++) {
    const slot = (i + shift) % RING_COUNT;
    const broken = slot === 3; // its top lies in the sand behind it
    const toppling = slot === 4; // leaning hard, about to go
    const height = clamp(baseHeights[slot] + rr(rng, -0.25, 0.25), 6, 11);
    const halfW = (0.5 + 0.09 * height) * rr(rng, 0.92, 1.08);
    plans.push({
      theta: -TAU / 14 + (i * TAU) / RING_COUNT + rr(rng, -0.05, 0.05),
      radius: RING_RADIUS + rr(rng, -0.35, 0.35),
      height,
      halfW,
      halfD: halfW * rr(rng, 0.56, 0.7),
      leanIn: toppling ? -0.1 : rr(rng, 0.06, 0.2),
      leanSide: toppling ? (rng() < 0.5 ? -0.36 : 0.36) : rr(rng, -0.09, 0.09),
      broken,
    });
  }

  // ---- heart stone: a worn, waist-high table
  const heartN = 11;
  const heartPaint = stonePaint(noise, 31.7, 1.7);
  const heartTopPaint: Paint = (p, _n, out) => {
    out.copy(STONE).lerp(STONE_LIGHT, 0.45 + 0.2 * noise(p.x * 1.3, p.z * 1.3));
  };
  const profile: [number, number][] = [
    [-0.5, 2.1],
    [0.1, 1.98],
    [0.3, 1.56],
    [0.62, 1.42],
    [0.86, 1.6],
    [1.0, 1.72],
    [HEART_TOP, 1.62],
  ];
  const heartAng: number[] = [];
  const heartRad: number[] = [];
  const heartWorn: number[] = [];
  for (let j = 0; j < heartN; j++) {
    heartAng.push((j / heartN) * TAU + rr(rng, -0.12, 0.12));
    heartRad.push(rr(rng, 0.94, 1.05));
    heartWorn.push(rng() < 0.3 ? rr(rng, 0.9, 0.95) : 1);
  }
  const heartRings = profile.map(([y, r], i) => {
    const ring: THREE.Vector3[] = [];
    for (let j = 0; j < heartN; j++) {
      const rj = r * heartRad[j] * (i >= 4 ? heartWorn[j] : 1);
      const yj = i === profile.length - 1 ? y : y + rr(rng, -0.03, 0.03);
      ring.push(V(Math.cos(heartAng[j]) * rj, yj, Math.sin(heartAng[j]) * rj));
    }
    return ring;
  });
  b.setTransform(null);
  b.loft(heartRings, heartPaint);
  b.cap(heartRings[heartRings.length - 1], V(0, HEART_TOP, 0), V(0, 0, 0), heartTopPaint);
  colliders.push({ id: `${seed}-heart`, kind: 'circle', x: 0, z: 0, radius: 1.85, top: HEART_TOP });
  anchors.heart = V(0, HEART_TOP, 0);
  anchors.above = V(0, HEART_TOP + 3, 0);

  // ---- glyph on the table top
  const glyph = transformStrip(
    createSpiralGlyphStrip({ radius: 1.0, width: 0.1, tail: 0.42 }),
    placement(0, HEART_TOP + 0.02, 0, 0, rr(rng, 0, TAU), 0),
  );

  // ---- spokes: a seam down the heart's flank, then half-buried conduit slabs toward each stone
  const slabPaint = stonePaint(noise, 12.9, 2.2);
  const spokes: GlowStrip[] = [];
  for (let i = 0; i < RING_COUNT; i++) {
    const plan = plans[i];
    const dx = Math.sin(plan.theta);
    const dz = Math.cos(plan.theta);
    const across = V(dz, 0, -dx);
    const pts: THREE.Vector3[] = [V(dx * 1.3, HEART_TOP + 0.02, dz * 1.3)];
    const sides: THREE.Vector3[] = [across];
    for (let k = heartRings.length - 1; k >= 1; k--) {
      const top = k === heartRings.length - 1;
      const r = ringRadiusAt(heartRings[k], dx, dz) + (top ? 0.015 : 0.035);
      pts.push(V(dx * r, profile[k][0] + (top ? 0.02 : 0), dz * r));
      sides.push(across);
    }
    const parts: GlowStrip[] = [ribbon(pts, sides, 0.05)];

    const spoke = placement(0, 0, 0, 0, plan.theta, 0);
    b.setTransform(spoke);
    let a = 2.55;
    const end = plan.radius - plan.halfD - 0.9;
    while (a < end - 0.8) {
      const len = Math.min(rr(rng, 1.2, 1.9), end - a);
      const w = rr(rng, 0.42, 0.6);
      const topY = rr(rng, 0.05, 0.09);
      const j = (): number => rr(rng, 0.85, 1.05);
      const outline = [
        new THREE.Vector2(-w * j(), a),
        new THREE.Vector2(-w * 1.08, a + len * rr(rng, 0.35, 0.65)),
        new THREE.Vector2(-w * j(), a + len),
        new THREE.Vector2(w * j(), a + len),
        new THREE.Vector2(w * 1.08, a + len * rr(rng, 0.35, 0.65)),
        new THREE.Vector2(w * j(), a),
      ];
      const tilt = rr(rng, -0.03, 0.03);
      b.plate(outline, 0.5, slabPaint, (x) => topY - 0.5 + x * tilt);
      const strip = ribbon(
        [V(0, topY + 0.02, a + 0.08), V(0, topY + 0.02, a + len - 0.08)],
        [V(1, 0, 0), V(1, 0, 0)],
        0.05,
      );
      parts.push(transformStrip(strip, spoke));
      a += len + rr(rng, 0.15, 0.4);
    }
    spokes.push(joinStrips(parts));
  }

  // ---- the seven stones
  const seams: GlowStrip[] = [];
  for (let i = 0; i < RING_COUNT; i++) {
    const plan = plans[i];
    const x = Math.sin(plan.theta) * plan.radius;
    const z = Math.cos(plan.theta) * plan.radius;
    const yaw = plan.theta + Math.PI; // carved face looks at the heart
    const info = buildMonolith(b, rng, noise, placement(x, 0, z, plan.leanIn, yaw, plan.leanSide), {
      height: plan.height,
      halfW: plan.halfW,
      halfD: plan.halfD,
      sides: 5 + Math.floor(rng() * 3),
      topScale: plan.broken ? 0.78 : rr(rng, 0.42, 0.6),
      twist: rr(rng, -0.3, 0.3),
      salt: 3 + i * 4.3,
      broken: plan.broken,
      hook: !plan.broken,
    });
    seams.push(info.seam);
    anchors[`stone${i}`] = info.top;
    colliders.push({ id: `${seed}-stone${i}`, kind: 'circle', x, z, radius: plan.halfW * 0.85, top: info.top.y });

    if (plan.broken) {
      // The snapped-off top, lying carved-face-up in the sand behind the stump, hook and all.
      const fragLen = 2.7;
      const fragD = plan.halfD * 0.6;
      const frag = placement(x, 0, z, 0, yaw, 0).multiply(
        placement(0.5, fragD * 0.55, -(plan.halfD + 0.7), -Math.PI / 2 + 0.14, Math.PI / 2 + rr(rng, -0.35, 0.35), -(Math.PI / 2 - 0.1)),
      );
      buildMonolith(b, rng, noise, frag, {
        height: fragLen,
        halfW: plan.halfW * 0.62,
        halfD: fragD,
        sides: 5,
        topScale: 0.72,
        twist: 0.1,
        salt: 77.7,
        sink: 0,
        capBase: true,
        chips: 1.6,
        hook: true,
        hookScale: 1,
        seam: false,
      });
      const mid = V(0, fragLen / 2, 0).applyMatrix4(frag);
      colliders.push({ id: `${seed}-stone${i}-fallen`, kind: 'circle', x: mid.x, z: mid.z, radius: 1.3, top: 1.0 });
    }
  }

  const object = new THREE.Group();
  object.name = 'listening-stones';
  object.add(solidMesh(b.build(), createStoneMaterial(), 'stones'));
  // sections: 0 = glyph, 1..7 = spokes, 8..14 = stone seams
  const glow = new GlowMesh([glyph, ...spokes, ...seams], { glow: GLOW, dark: GROOVE });
  object.add(glow.mesh);

  let wakeT = -1; // seconds since wake(); -1 = asleep
  let highlight = 0;
  let lastElapsed = 0;

  const flash = (since: number): number => (since > 0 ? 1 + 0.45 * Math.exp(-since * 2.5) : 1);

  const refresh = (elapsed: number): void => {
    if (wakeT < 0) {
      const breathe = 0.5 + 0.12 * Math.sin(elapsed * 2.2);
      glow.setSection(0, 1, highlight * breathe);
      return;
    }
    const done = wakeT >= WAKE_TOTAL;
    const heartFill = easeInOutSine(clamp01(wakeT / WAKE_HEART));
    const heartLevel = done ? 0.86 + 0.14 * Math.sin(elapsed * 0.9) : flash(wakeT - WAKE_HEART);
    glow.setSection(0, heartFill, heartLevel, highlight * 0.5 * (1 - heartFill));
    for (let i = 0; i < RING_COUNT; i++) {
      const t0 = WAKE_HEART + i * WAKE_STEP;
      const spokeFill = clamp01((wakeT - t0) / WAKE_SPOKE);
      const seamT = wakeT - t0 - WAKE_SEAM_DELAY;
      const seamFill = easeInOutSine(clamp01(seamT / WAKE_SEAM));
      const pulse = done ? 0.84 + 0.16 * Math.sin(elapsed * 0.9 - (i + 1) * 0.55) : 1;
      glow.setSection(1 + i, spokeFill, done ? pulse : flash(wakeT - t0 - WAKE_SPOKE));
      glow.setSection(1 + RING_COUNT + i, seamFill, done ? pulse : flash(seamT - WAKE_SEAM));
    }
  };

  return {
    object,
    colliders,
    anchors,
    get awake(): number {
      return wakeT < 0 ? 0 : clamp01(wakeT / WAKE_TOTAL);
    },
    setHeartHighlight(amount: number): void {
      const v = clamp01(amount);
      if (v === highlight) return;
      highlight = v;
      refresh(lastElapsed);
    },
    wake(): void {
      if (wakeT < 0) wakeT = 0;
    },
    setAwake(): void {
      wakeT = WAKE_TOTAL;
      refresh(lastElapsed);
    },
    update(dt: number, elapsed: number): void {
      lastElapsed = elapsed;
      if (wakeT >= 0 && wakeT < WAKE_TOTAL) wakeT = Math.min(WAKE_TOTAL, wakeT + dt);
      refresh(elapsed);
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// ------------------------------------------------------------------ wind gate

const GATE_HALF_GAP = 3.5;
const GATE_BASE_HALF_W = 3.3;
const GATE_BASE_HALF_D = 2.6;

/** One of the two colossal blades. `side` = −1 (local −X) or +1. */
function buildGatePillar(
  b: GeoBuilder,
  rng: Rng,
  noise: Noise2D,
  strips: GlowStrip[],
  side: 1 | -1,
  H: number,
  salt: number,
): void {
  b.setTransform(null);
  const paint = stonePaint(noise, salt, 0.17);

  // Levels, with a few weathered notch bands cut all the way round.
  const baseLevels = 20;
  const notches = [0.17, 0.38, 0.59, 0.8].map((t) => (t + rr(rng, -0.04, 0.04)) * H);
  const levels: { y: number; s: number }[] = [{ y: -0.7, s: 1.07 }];
  for (let i = 0; i <= baseLevels; i++) {
    const t = i / baseLevels;
    const y = H * (t + (i > 0 && i < baseLevels ? rr(rng, -0.22, 0.22) / baseLevels : 0));
    if (notches.some((ny) => Math.abs(ny - y) < 0.75)) continue;
    levels.push({ y, s: 1 });
  }
  for (const ny of notches) {
    const depth = rr(rng, 0.925, 0.95);
    levels.push({ y: ny - 0.5, s: 1 }, { y: ny - 0.26, s: depth }, { y: ny + 0.26, s: depth }, { y: ny + 0.5, s: 1 });
  }
  levels.sort((p, q) => p.y - q.y);

  const chamfer = [rr(rng, 0.2, 0.36), rr(rng, 0.18, 0.4), rr(rng, 0.22, 0.42), rr(rng, 0.2, 0.36)];
  const phase = rr(rng, 0, TAU);
  const twist = rr(rng, -0.14, 0.14);
  const L = levels.length;
  const rings: THREE.Vector3[][] = [];
  for (let i = 0; i < L; i++) {
    const { y, s } = levels[i];
    const t = clamp01(y / H);
    // The inner edge stays near-vertical at the ground and bows in toward the top.
    const xin = GATE_HALF_GAP - (GATE_HALF_GAP - 0.6) * Math.pow(t, 1.7);
    const hwBase = lerp(GATE_BASE_HALF_W, 1.05, Math.pow(t, 0.85));
    const hw = hwBase * s;
    const hd = lerp(GATE_BASE_HALF_D, 0.9, Math.pow(t, 0.9)) * s;
    const cu = xin + hwBase;
    const czc = 0.5 * t * Math.sin(t * 2.4 + phase);
    const c = chamfer.map((f) => f * Math.min(hw, hd));
    const outline: [number, number][] = [
      [-hw, hd - c[0]],
      [-hw + c[0], hd],
      [hw - c[1], hd],
      [hw, hd - c[1]],
      [hw, -hd + c[2]],
      [hw - c[2], -hd],
      [-hw + c[3], -hd],
      [-hw, -hd + c[3]],
    ];
    const tw = twist * t;
    const cosT = Math.cos(tw);
    const sinT = Math.sin(tw);
    const ring: THREE.Vector3[] = [];
    for (let j = 0; j < 8; j++) {
      const weathered = j >= 3 && j <= 6; // outer and back vertices take the damage
      const jit = weathered ? 1 + rr(rng, -0.035, 0.035) : 1;
      const chip = weathered && i > 2 && i < L - 1 && rng() < 0.1 ? rr(rng, 0.86, 0.93) : 1;
      const u = outline[j][0] * jit * chip;
      const z = outline[j][1] * jit * chip;
      let py = y;
      if (i === L - 1) py += (-u / hw) * 1.4; // beak: the inner edge reaches highest
      ring.push(V(side * (cu + u * cosT + z * sinT), py, czc - u * sinT + z * cosT));
    }
    rings.push(ring);
  }
  b.loft(rings, paint);
  const topRing = rings[L - 1];
  const apex = centroidOf(topRing).add(V(-side * 0.45, 1.3, rr(rng, -0.3, 0.3)));
  b.cap(topRing, apex, centroidOf(rings[L - 2]), paint);

  // Seams on the approach (+Z) face and on the face that looks into the gap; hooks high on both.
  const start = levels.findIndex((l) => l.y >= 0);
  const down = V(0, -1, 0);
  const front = trackFace(rings, 1, 2, start);
  strips.push(seamStrip(front, H * 0.9, 0.07, 0.12));
  const frontHook = sampleFace(front, H * 0.72);
  buildHook(b, rng, frontHook.pos, frontHook.normal, 2.6, down);
  const inner = trackFace(rings, 7, 0, start);
  strips.push(seamStrip(inner, H * 0.93, 0.07, 0.12));
  const innerHook = sampleFace(inner, H * 0.52);
  buildHook(b, rng, innerHook.pos, innerHook.normal, 2.2, down);
}

/**
 * The Wind Gate: two colossal blades (≈ 30 m) that bow toward each other and
 * almost touch. The gap is ≈ 7 m wide along local X; the passage runs along
 * local Z. Anchors: 'centre' (4 m up in the gap), 'threshold', 'top'.
 */
export function createWindGate(seed: number): StoneProp {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 15485863);
  const b = new GeoBuilder({ rng, skyShade: 0.2, faceJitter: 0.07, dust: { color: SAND, height: 3.2, amount: 0.4 } });
  const strips: GlowStrip[] = [];
  const colliders: Collider[] = [];
  const heights: [number, number] = [30.6, 28.6];

  buildGatePillar(b, rng, noise, strips, -1, heights[0], 5.1);
  buildGatePillar(b, rng, noise, strips, 1, heights[1], 9.4);
  const pillarX = GATE_HALF_GAP + GATE_BASE_HALF_W;
  colliders.push(
    { id: `${seed}-gate-west`, kind: 'box', x: -pillarX, z: 0, halfX: GATE_BASE_HALF_W, halfZ: GATE_BASE_HALF_D + 0.1, rotation: 0, top: heights[0] },
    { id: `${seed}-gate-east`, kind: 'box', x: pillarX, z: 0, halfX: GATE_BASE_HALF_W, halfZ: GATE_BASE_HALF_D + 0.1, rotation: 0, top: heights[1] },
  );

  // Threshold: flagstones across the gap, with the seam that once joined the two blades.
  const slabPaint = stonePaint(noise, 2.2, 2.0);
  let sx = -GATE_HALF_GAP + 0.1;
  while (sx < GATE_HALF_GAP - 0.4) {
    const len = Math.min(rr(rng, 1.7, 2.6), GATE_HALF_GAP - 0.1 - sx);
    const d = rr(rng, 0.8, 1.05);
    const topY = rr(rng, 0.05, 0.09);
    const j = (): number => rr(rng, 0.86, 1.04);
    b.plate(
      [
        new THREE.Vector2(sx, -d * j()),
        new THREE.Vector2(sx + len * 0.5, -d * 1.08),
        new THREE.Vector2(sx + len, -d * j()),
        new THREE.Vector2(sx + len, d * j()),
        new THREE.Vector2(sx + len * 0.45, d * 1.08),
        new THREE.Vector2(sx, d * j()),
      ],
      0.5,
      slabPaint,
      () => topY - 0.5,
    );
    sx += len + rr(rng, 0.1, 0.22);
  }
  strips.push(
    ribbon([V(-GATE_HALF_GAP - 0.05, 0.115, 0), V(GATE_HALF_GAP + 0.05, 0.115, 0)], [V(0, 0, 1), V(0, 0, 1)], 0.09),
  );

  // Lesser shards leaning on the blades' outer flanks.
  const shards: { x: number; z: number; h: number; lean: number; yaw: number; roll: number }[] = [
    { x: -(pillarX + GATE_BASE_HALF_W + 1.2), z: 1.5, h: 12.5, lean: 0.2, yaw: Math.PI / 2, roll: 0.05 },
    { x: pillarX + GATE_BASE_HALF_W + 0.9, z: -1.3, h: 9.2, lean: 0.25, yaw: -Math.PI / 2, roll: -0.04 },
    { x: -(pillarX + 1.6), z: -4.3, h: 5.6, lean: 0.12, yaw: 2.5, roll: 0.1 },
  ];
  shards.forEach((s, i) => {
    const halfW = 0.55 + 0.085 * s.h;
    buildMonolith(b, rng, noise, placement(s.x, 0, s.z, s.lean, s.yaw, s.roll), {
      height: s.h,
      halfW,
      halfD: halfW * 0.66,
      sides: 5 + (i % 2),
      topScale: 0.5,
      twist: rr(rng, -0.25, 0.25),
      salt: 40 + i * 6.1,
      seam: false,
    });
    colliders.push({ id: `${seed}-gate-shard${i}`, kind: 'circle', x: s.x, z: s.z, radius: halfW * 0.95, top: s.h * 0.95 });
  });

  // Broken blocks at the feet — never in the passage itself.
  for (let q = 0; q < 6; q++) {
    const side = q % 2 === 0 ? -1 : 1;
    const x = side * rr(rng, 5.6, 13.2);
    const z = (q < 3 ? 1 : -1) * rr(rng, 4.2, 8.2);
    const h = rr(rng, 1.5, 3.3);
    const halfW = rr(rng, 0.6, 1.05);
    const m = placement(x, rr(rng, 0.15, 0.4), z, rr(rng, -0.3, 0.3), rr(rng, 0, TAU), (Math.PI / 2 - rr(rng, 0, 0.4)) * (rng() < 0.5 ? 1 : -1));
    buildMonolith(b, rng, noise, m, {
      height: h,
      halfW,
      halfD: halfW * rr(rng, 0.6, 0.8),
      sides: 5,
      topScale: rr(rng, 0.7, 0.9),
      twist: 0.1,
      salt: 60 + q * 3.7,
      sink: 0,
      capBase: true,
      broken: true,
      chips: 1.5,
      seam: false,
    });
    const mid = V(0, h / 2, 0).applyMatrix4(m);
    colliders.push({ id: `${seed}-gate-block${q}`, kind: 'circle', x: mid.x, z: mid.z, radius: h * 0.4 + 0.45, top: 1.1 });
  }

  const object = new THREE.Group();
  object.name = 'wind-gate';
  object.add(solidMesh(b.build(), createStoneMaterial(), 'gate'));
  const glow = new GlowMesh(strips, { glow: GLOW, dark: GROOVE });
  object.add(glow.mesh);

  return {
    object,
    colliders,
    anchors: {
      centre: V(0, 4, 0),
      threshold: V(0, 0, 0),
      top: V(0, Math.min(heights[0], heights[1]), 0),
    },
    setGlow(amount: number): void {
      glow.setAll(clamp01(amount));
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// --------------------------------------------------------------------- pylon

const PYLON_TRAVEL = 1.5;

/**
 * A small marker pylon (≈ 1.8 m when risen) with a glowing capstone.
 * setRise(0): buried, only the cap shows above y = 0. Anchor: 'top'.
 */
export function createPylon(seed: number): PylonProp {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 331);
  const paint = stonePaint(noise, (seed % 53) + 0.5, 2.4);
  const bandPaint = flat(STONE_DARK);

  // shaft: slender five-sided obelisk with a carved collar
  const b = new GeoBuilder({ rng, skyShade: 0.2, faceJitter: 0.07 });
  const ang: number[] = [];
  const rad: number[] = [];
  for (let j = 0; j < 5; j++) {
    ang.push((j / 5) * TAU + rr(rng, -0.16, 0.16));
    rad.push(rr(rng, 0.9, 1.08));
  }
  const profile: [number, number][] = [
    [-0.7, 0.3],
    [0, 0.27],
    [0.32, 0.235],
    [1.18, 0.165],
    [1.26, 0.215],
    [1.38, 0.215],
    [1.44, 0.15],
    [1.5, 0.125],
  ];
  const twist = rr(rng, -0.25, 0.25);
  const rings = profile.map(([y, r]) =>
    ang.map((a, j) => {
      const aa = a + (twist * y) / 1.5;
      const collar = y > 1.2 && y < 1.42;
      const rj = r * (collar ? 1 : rad[j]);
      return V(Math.cos(aa) * rj, y, Math.sin(aa) * rj);
    }),
  );
  b.loft(rings, paint, { capEnd: true, facePaint: (i) => (i === 4 ? bandPaint : null) });

  // capstone: a faceted bud, lit from within
  const cb = new GeoBuilder({ rng, skyShade: 0.12, faceJitter: 0.05 });
  const capColor = STONE_LIGHT.clone().lerp(GLOW, 0.18);
  const capPaint = flat(capColor);
  const capProfile: [number, number][] = [
    [1.5, 0.085],
    [1.6, 0.16],
    [1.7, 0.125],
  ];
  const capRings = capProfile.map(([y, r]) =>
    [0, 1, 2, 3].map((j) => {
      const a = Math.PI / 4 + (j / 4) * TAU + twist;
      return V(Math.cos(a) * r, y, Math.sin(a) * r * 0.85);
    }),
  );
  cb.loft(capRings, capPaint, { capStart: true });
  cb.cap(capRings[2], V(0.02, 1.83, 0), centroidOf(capRings[1]), capPaint);

  const object = new THREE.Group();
  object.name = 'pylon';
  const inner = new THREE.Group();
  inner.name = 'pylon-rise';
  object.add(inner);
  inner.add(solidMesh(b.build(), createStoneMaterial(), 'shaft'));
  const capMaterial = new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.9,
    metalness: 0,
    emissive: GLOW,
    emissiveIntensity: 0,
  });
  const cap = solidMesh(cb.build(), capMaterial, 'cap');
  inner.add(cap);

  const top = V(0, 1.83, 0);
  const applyRise = (amount: number): void => {
    inner.position.y = -PYLON_TRAVEL * (1 - clamp01(amount));
    top.y = 1.83 + inner.position.y;
  };
  applyRise(0);

  return {
    object,
    colliders: [{ id: `${seed}-pylon`, kind: 'circle', x: 0, z: 0, radius: 0.28, top: 1.8 }],
    anchors: { top },
    setRise: applyRise,
    setGlow(amount: number): void {
      capMaterial.emissiveIntensity = 2.6 * clamp01(amount);
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// ---------------------------------------------------------------- mark stone

/**
 * A knee-high, half-buried stone whose sloped face (tilted toward +Z) carries
 * the spiral wind glyph. Anchor: 'glyph'.
 */
export function createMarkStone(seed: number): MarkStoneProp {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 613);
  const b = new GeoBuilder({ rng, skyShade: 0.2, faceJitter: 0.07, dust: { color: SAND, height: 0.6, amount: 0.5 } });
  const paint = stonePaint(noise, (seed % 41) + 0.3, 2.6);
  const facePaint: Paint = (p, _n, out) => {
    out.copy(STONE).lerp(STONE_LIGHT, 0.4 + 0.2 * noise(p.x * 2.1, p.z * 2.1));
  };

  const tiltAngle = 0.45; // the carved face leans toward +Z (≈ 26°)
  const slope = Math.tan(tiltAngle);
  const faceY = (z: number): number => 0.5 - slope * z;
  const n = 8;
  const ang: number[] = [];
  const rad: number[] = [];
  for (let j = 0; j < n; j++) {
    ang.push((j / n) * TAU + rr(rng, -0.15, 0.15));
    rad.push(rr(rng, 0.9, 1.08));
  }
  const ringAt = (scale: number, y: number | null): THREE.Vector3[] =>
    ang.map((a, j) => {
      const x = Math.cos(a) * 0.98 * rad[j] * scale;
      const z = Math.sin(a) * 0.8 * rad[j] * scale;
      return V(x, y === null ? faceY(z) : y + rr(rng, -0.04, 0.04), z);
    });
  const rings = [ringAt(1.1, -0.5), ringAt(1.0, 0.1), ringAt(0.8, null)];
  // keep the low front lip above the ring beneath it
  for (let j = 0; j < n; j++) rings[1][j].y = Math.min(rings[1][j].y, rings[2][j].y - 0.06);
  b.loft(rings, paint);
  b.cap(rings[2], V(0, 0.5, 0), V(0, 0, 0), facePaint);

  const faceNormal = V(0, Math.cos(tiltAngle), Math.sin(tiltAngle));
  const glyphMatrix = new THREE.Matrix4()
    .makeTranslation(faceNormal.x * 0.02, 0.5 + faceNormal.y * 0.02, faceNormal.z * 0.02)
    .multiply(new THREE.Matrix4().makeRotationX(tiltAngle))
    .multiply(new THREE.Matrix4().makeRotationY(rr(rng, 0, TAU)));
  const glyph = transformStrip(createSpiralGlyphStrip({ radius: 0.4, width: 0.055, tail: 0.38 }), glyphMatrix);

  const object = new THREE.Group();
  object.name = 'mark-stone';
  object.add(solidMesh(b.build(), createStoneMaterial(), 'stone'));
  const glow = new GlowMesh([glyph], { glow: GLOW, dark: GROOVE });
  object.add(glow.mesh);

  let highlight = 0;
  let found = false;
  let lastElapsed = 0;
  const refresh = (elapsed: number): void => {
    const steady = found ? 0.42 + 0.06 * Math.sin(elapsed * 1.1) : 0;
    glow.setSection(0, 1, Math.max(steady, highlight * 0.85));
  };

  return {
    object,
    colliders: [{ id: `${seed}-mark`, kind: 'circle', x: 0, z: 0, radius: 0.8, top: 0.8 }],
    anchors: { glyph: V(0, 0.5, 0) },
    setHighlight(amount: number): void {
      highlight = clamp01(amount);
      refresh(lastElapsed);
    },
    setFound(): void {
      found = true;
      refresh(lastElapsed);
    },
    update(_dt: number, elapsed: number): void {
      lastElapsed = elapsed;
      if (found) refresh(elapsed);
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}
