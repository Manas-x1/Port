/**
 * WRECKAGE — the explorer's small survey craft, broken across the sand.
 * OWNER: Environment Artist (hero props). API: TECHNICAL_ARCHITECTURE.md §9.
 *
 * Human-made, utilitarian, a little retro: chamfered box-section fuselage,
 * pale plating with darker replacement panels, a rust-red livery stripe,
 * scorch streaks, bright torn edges, exposed ribs. Non-glossy — the metal
 * reads through colour. The only lights still alive are a pale teal (the same
 * cool accent as the explorer's visor); warm ivory belongs to the builders.
 *
 * Conventions: built at the origin, y = 0 is the ground, parts are sunk into
 * the sand. The craft's nose points toward local +Z.
 */
import * as THREE from 'three';
import { clamp01, createNoise2D, createRng, lerp, smoothstep, TAU } from '../../core/math';
import type { Noise2D } from '../../core/math';
import { EXPLORER, PALETTE } from '../../core/palette';
import type { Prop } from '../../core/types';
import { GeoBuilder, V, col, disposeObject, flat, hash1, insetRing, mixHex, placement, roughen, rr, solidMesh } from './propKit';
import type { Paint, Rng } from './propKit';

// ---------------------------------------------------------------- public API

export interface RecorderProp extends Prop {
  setHighlight(amount: number): void;
  setFound(): void;
}

// ------------------------------------------------------------------ palette

const C = PALETTE.crashSite;
const HULL = col(C.hull);
const HULL_LIGHT = col(C.hullLight);
const HULL_DARK = col(C.hullDark);
const RUST = col(C.rust);
const SCORCH = col(C.scorch);
const SAND = col(C.sand);
const RECORDER_ORANGE = mixHex(C.rust, C.sandLight, 0.16, 1.12);
const GLASS = mixHex(C.hullLight, EXPLORER.visor, 0.45, 0.9);
const LAMP = col(EXPLORER.visor);

const AXIS_X = V(1, 0, 0);
const AXIS_Y = V(0, 1, 0);
const AXIS_Z = V(0, 0, 1);
const V2 = (x: number, y: number): THREE.Vector2 => new THREE.Vector2(x, y);
const _lampShape = V(1, 0.7, 1);

/** Shared flat-shaded, vertex-coloured hull material (use it with the debris geometries). */
export function createHullMaterial(): THREE.Material {
  return new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.88, metalness: 0.08 });
}

interface HullPaints {
  skin: Paint;
  stripe: Paint;
  inner: Paint;
  rim: Paint;
  frame: Paint;
  dark: Paint;
}

/** Plating tones for one piece of wreckage. `scorch(p)` → 0..1 burn at a part-local point. */
function hullPaints(noise: Noise2D, salt: number, scorch: (p: THREE.Vector3) => number = () => 0): HullPaints {
  const burn = (p: THREE.Vector3): number => {
    const streak = clamp01((noise(p.z * 0.45 + salt, p.y * 2.3 + p.x * 1.1) - 0.15) * 1.6) * 0.8;
    return clamp01(Math.max(scorch(p), streak));
  };
  return {
    skin: (p, n, out) => {
      const sector = Math.round(Math.atan2(n.y, n.x) / (Math.PI / 4));
      const id = Math.floor(p.z / 0.85) * 13 + sector * 3 + Math.floor(p.x / 1.3) * 7;
      const h = hash1(id, salt);
      out.copy(HULL).lerp(HULL_LIGHT, 0.3 + 0.55 * h);
      if (h < 0.1) out.copy(HULL_DARK).lerp(HULL, 0.5); // the odd replacement panel
      out.lerp(HULL_DARK, (noise(p.x * 0.9 + salt, p.z * 0.9 + p.y * 0.7) * 0.5 + 0.5) * 0.18);
      out.lerp(SCORCH, burn(p));
    },
    stripe: (p, _n, out) => {
      out.copy(RUST).lerp(HULL_DARK, hash1(Math.floor(p.z / 0.85) + Math.floor(p.x / 1.3) * 3, salt + 2) * 0.22);
      out.lerp(SCORCH, burn(p) * 0.85);
    },
    inner: (p, _n, out) => {
      out.copy(HULL_DARK).lerp(SCORCH, 0.3 + 0.35 * (noise(p.z * 1.1, p.y * 1.3 + salt) * 0.5 + 0.5));
    },
    rim: (p, _n, out) => {
      out.copy(HULL_LIGHT).lerp(SCORCH, 0.2 + 0.5 * hash1(Math.floor(p.x * 5) + Math.floor(p.z * 5) * 3, salt + 4));
    },
    frame: (p, _n, out) => {
      const h = hash1(Math.floor(p.z * 2.3) + Math.floor(p.x * 1.7) * 5, salt + 6);
      out.copy(HULL_DARK).lerp(HULL, 0.3 + 0.25 * h);
      if (h > 0.8) out.lerp(RUST, 0.3);
    },
    dark: (p, _n, out) => {
      out.copy(HULL_DARK).lerp(SCORCH, 0.25 + 0.3 * hash1(Math.floor(p.x * 3) + Math.floor(p.z * 3) * 7, salt + 8));
    },
  };
}

const glassPaint: Paint = (p, _n, out) => {
  out.copy(GLASS).multiplyScalar(0.85 + 0.25 * hash1(Math.floor(p.z * 4) + Math.floor(p.y * 4), 5.5));
};

// --------------------------------------------------------------- sections

/**
 * Fuselage cross-section in the XY plane at `z`: a chamfered box with a slight
 * barrel and a narrower roof. 12 points; faces (j → j + 1):
 * 0 lower right · 1 right stripe band · 2 upper right · 3 right roof chamfer ·
 * 4 roof · 5 left roof chamfer · 6 upper left · 7 left stripe band ·
 * 8 lower left · 9 left belly chamfer · 10 belly · 11 right belly chamfer.
 */
function fuselageRing(z: number, w: number, h: number, yc = 0, xc = 0): THREE.Vector3[] {
  const ch = Math.min(w, h) * 0.36;
  const chT = ch * 1.25;
  const y0 = yc + h * 0.02;
  const y1 = yc + h * 0.36;
  const bulge = w * 1.035;
  return [
    V(xc + w, yc - h + ch, z),
    V(xc + bulge, y0, z),
    V(xc + bulge, y1, z),
    V(xc + w * 0.97, yc + h - chT, z),
    V(xc + w - chT, yc + h, z),
    V(xc - w + chT, yc + h, z),
    V(xc - w * 0.97, yc + h - chT, z),
    V(xc - bulge, y1, z),
    V(xc - bulge, y0, z),
    V(xc - w, yc - h + ch, z),
    V(xc - w + ch, yc - h, z),
    V(xc + w - ch, yc - h, z),
  ];
}

/**
 * Aerofoil section in the ZY plane at span position `x` (leading edge toward +Z).
 * 8 points; faces: 0 leading-upper · 1 upper front · 2 upper rear · 3 trailing-upper ·
 * 4 trailing-lower · 5 lower rear · 6 lower front · 7 leading-lower.
 */
function airfoilRing(x: number, zLE: number, chord: number, thick: number, yc: number): THREE.Vector3[] {
  return [
    V(x, yc, zLE),
    V(x, yc + 0.5 * thick, zLE - 0.14 * chord),
    V(x, yc + 0.48 * thick, zLE - 0.45 * chord),
    V(x, yc + 0.24 * thick, zLE - 0.8 * chord),
    V(x, yc, zLE - chord),
    V(x, yc - 0.2 * thick, zLE - 0.8 * chord),
    V(x, yc - 0.44 * thick, zLE - 0.45 * chord),
    V(x, yc - 0.44 * thick, zLE - 0.14 * chord),
  ];
}

const stripeFaces = (_i: number, j: number): boolean => j === 1 || j === 7;

/** Mid fuselage: torn open on its +X flank, ribs and stringers bare at the forward break. */
function buildMidSection(b: GeoBuilder, rng: Rng, noise: Noise2D, m: THREE.Matrix4): void {
  b.setTransform(m);
  const gashCentre = V(1.5, 0.3, -0.45);
  const P = hullPaints(noise, 1.3, (p) =>
    Math.max(smoothstep(2.0, 0.5, p.distanceTo(gashCentre)) * 0.85, smoothstep(0.2, 1.15, p.z) * 0.6),
  );
  const W = 1.4;
  const H = 1.15;
  const zs = [-2.1, -1.3, -0.45, 0.4, 1.15];
  const rings = zs.map((z, i) =>
    roughen(fuselageRing(z, W, H), rng, 0.03, AXIS_Z, i === 0 || i === zs.length - 1 ? 0.3 : 0.04),
  );
  // plating peeled outward around the gash
  for (const i of [1, 2, 3]) {
    for (const j of [0, 1, 2, 3, 4]) {
      rings[i][j].x += rr(rng, 0.04, 0.2);
      rings[i][j].y += rr(rng, -0.06, 0.12);
    }
  }
  const gash = new Set(['1:1', '1:2', '1:3', '1:4', '2:0', '2:1', '2:2', '2:3']);
  const skip = (i: number, j: number): boolean => gash.has(`${i}:${j}`);
  b.shell(rings, rings.map((r) => insetRing(r, 0.9)), P.skin, P.inner, P.rim, {
    skip,
    facePaint: (i, j) => (stripeFaces(i, j) ? P.stripe : null),
  });

  // frames: three inside (seen through the gash), two left bare where the skin tore away
  const ribOuter = (z: number): THREE.Vector3[] => fuselageRing(z, W * 0.895, H * 0.895);
  const ribInner = (z: number): THREE.Vector3[] => fuselageRing(z, W * 0.74, H * 0.74);
  for (const z of [-0.9, 0.0, 0.85]) b.frame(ribOuter(z), ribInner(z), AXIS_Z, 0.08, P.frame);
  b.frame(ribOuter(1.55), ribInner(1.55), AXIS_Z, 0.08, P.frame, [6, 9]);
  b.frame(ribOuter(1.95), ribInner(1.95), AXIS_Z, 0.08, P.frame, [8, 5]);
  const sa = fuselageRing(0.95, W * 0.93, H * 0.93);
  const sb = fuselageRing(2.08, W * 0.93, H * 0.93);
  const stringers: [number, number, number][] = [
    [9, 1, 0],
    [0, 0.55, -0.2],
    [10, 0.85, 0],
    [11, 1, -0.05],
    [6, 0.42, -0.28],
    [8, 0.9, 0],
  ];
  for (const [j, cut, sag] of stringers) {
    const end = sa[j].clone().lerp(sb[j], cut);
    end.y += sag;
    b.beam(sa[j], end, 0.07, 0.07, P.frame);
  }

  // deck and two equipment racks, so the inside is not an empty tube
  b.beam(V(0, -0.42, -2.0), V(0, -0.42, 1.9), 2.3, 0.07, P.dark, AXIS_Y);
  b.strut(V(-0.62, -0.4, -0.3), V(-0.66, 0.38, -0.36), 0.36, 0.3, 4, P.dark, 0.6);
  b.strut(V(0.25, -0.4, 0.55), V(0.25, 0.12, 0.6), 0.3, 0.27, 4, P.frame, 0.3);

  // port wing root: a drooping stub with its spars sticking out
  const stub = [
    airfoilRing(-1.2, 0.75, 2.3, 0.36, -0.25),
    airfoilRing(-2.0, 0.66, 2.05, 0.3, -0.42),
    roughen(airfoilRing(-2.75, 0.58, 1.85, 0.26, -0.78), rng, 0.03, AXIS_X, 0.22),
  ];
  b.shell(stub, stub.map((r) => insetRing(r, 0.8)), P.skin, P.inner, P.rim, { capStart: true });
  b.beam(V(-2.3, -0.55, 0.1), V(-3.3, -1.0, 0.02), 0.12, 0.16, P.frame);
  b.beam(V(-2.3, -0.6, -0.75), V(-3.05, -0.98, -0.8), 0.1, 0.12, P.frame);
}

/** Nose: tapering cockpit section, roof open under a cracked canopy frame. */
function buildNoseSection(
  b: GeoBuilder,
  rng: Rng,
  noise: Noise2D,
  m: THREE.Matrix4,
): { cockpit: THREE.Vector3; lamp: THREE.Vector3 } {
  b.setTransform(m);
  const P = hullPaints(noise, 4.7, (p) =>
    Math.max(smoothstep(-0.9, -2.1, p.z) * 0.7, smoothstep(1.5, 2.4, p.z) * 0.5),
  );
  // z, half width, half height, y centre — the nose droops as it narrows
  const stations: [number, number, number, number][] = [
    [-2.0, 1.38, 1.12, 0],
    [-1.1, 1.36, 1.1, 0],
    [-0.3, 1.28, 1.02, -0.03],
    [0.5, 1.12, 0.9, -0.08],
    [1.3, 0.88, 0.7, -0.16],
    [1.95, 0.55, 0.45, -0.26],
    [2.35, 0.24, 0.2, -0.33],
  ];
  const rings = stations.map(([z, w, h, yc], i) =>
    roughen(fuselageRing(z, w, h, yc), rng, i === 0 ? 0.03 : 0.02, AXIS_Z, i === 0 ? 0.32 : 0.02),
  );
  const canopyHole = (i: number, j: number): boolean => (i === 2 || i === 3) && j >= 3 && j <= 5;
  b.shell(rings, rings.map((r) => insetRing(r, 0.9)), P.skin, P.inner, P.rim, {
    skip: canopyHole,
    capEnd: true,
    capPaint: P.dark,
    facePaint: (i, j) => (stripeFaces(i, j) && i < 5 ? P.stripe : null),
  });
  b.frame(fuselageRing(-1.5, 1.37 * 0.895, 1.11 * 0.895), fuselageRing(-1.5, 1.37 * 0.74, 1.11 * 0.74), AXIS_Z, 0.08, P.frame);

  // canopy: three hoops and their rails, one leg snapped, one rail gone
  const bar = (p: THREE.Vector3, q: THREE.Vector3): void => b.beam(p, q, 0.075, 0.075, P.frame);
  const rise = [0.44, 0.46, 0.16];
  const hoops = [2, 3, 4].map((ri, k) => {
    const [z, w, h, yc] = stations[ri];
    const zz = z + (k === 2 ? -0.12 : 0);
    return {
      sillR: rings[ri][3],
      sillL: rings[ri][6],
      topR: V(w * 0.42, yc + h + rise[k], zz),
      topL: V(-w * 0.42, yc + h + rise[k], zz),
    };
  });
  hoops.forEach((hp, k) => {
    bar(hp.sillL, hp.topL);
    bar(hp.topL, hp.topR);
    if (k !== 1) bar(hp.topR, hp.sillR);
    else bar(hp.topR, hp.topR.clone().lerp(hp.sillR, 0.45).add(V(0.25, 0.1, 0.1)));
  });
  bar(hoops[0].topL, hoops[1].topL);
  bar(hoops[1].topL, hoops[2].topL);
  bar(hoops[0].topR, hoops[1].topR);
  bar(hoops[2].topR, hoops[2].topR.clone().lerp(hoops[1].topR, 0.4).add(V(0.05, -0.12, 0)));
  // the last panes of glass
  b.quadDouble(hoops[0].sillL, hoops[1].sillL, hoops[1].topL, hoops[0].topL, glassPaint);
  const shard = hoops[1].topL.clone().lerp(hoops[1].topR, 0.3);
  b.tri(hoops[0].topL, hoops[0].topR, shard, glassPaint);
  b.tri(hoops[0].topL, shard, hoops[0].topR, glassPaint);

  // seat, console — visible from above through the open roof
  b.beam(V(-0.38, -0.55, -0.05), V(-0.38, 0.6, -0.3), 0.55, 0.14, P.dark, AXIS_Z);
  b.beam(V(-0.38, -0.55, -0.05), V(-0.38, -0.5, 0.5), 0.55, 0.14, P.dark, AXIS_Y);
  b.beam(V(0, -0.45, 1.12), V(0, 0.42, 1.02), 1.1, 0.4, P.dark, AXIS_Z);
  // pitot probe, bent in the slide
  b.tube([V(0.05, -0.3, 2.3), V(0.08, -0.26, 2.85), V(0.2, -0.12, 3.15)], 0.03, 4, P.frame);

  return {
    cockpit: V(0, 1.4, 0.4).applyMatrix4(m),
    lamp: V(0.3, 0.47, 1.0).applyMatrix4(m),
  };
}

/** Tail: buckled, tapering to the exhaust collar, with a bent fin. */
function buildTailSection(b: GeoBuilder, rng: Rng, noise: Noise2D, m: THREE.Matrix4): void {
  b.setTransform(m);
  const P = hullPaints(noise, 8.2, (p) =>
    Math.max(smoothstep(0.6, 1.6, p.z) * 0.7, smoothstep(-1.3, -2.0, p.z) * 0.8),
  );
  // z, half width, half height, y centre, x centre — kinked in the middle
  const stations: [number, number, number, number, number][] = [
    [1.6, 1.36, 1.1, 0, 0],
    [0.8, 1.3, 1.05, 0, 0.02],
    [0.0, 1.14, 0.95, 0.1, 0.13],
    [-0.9, 0.95, 0.78, 0.12, 0.05],
    [-1.6, 0.78, 0.62, 0.15, 0],
    [-1.85, 0.66, 0.52, 0.15, 0],
    [-2.0, 0.6, 0.47, 0.15, 0],
  ];
  const rings = stations.map(([z, w, h, yc, xc], i) =>
    roughen(fuselageRing(z, w, h, yc, xc), rng, i === 0 ? 0.03 : 0.025, AXIS_Z, i === 0 ? 0.34 : 0.02),
  );
  rings[2][4].y -= 0.18; // roof buckled in
  rings[2][5].y -= 0.1;
  b.shell(rings, rings.map((r) => insetRing(r, 0.9)), P.skin, P.inner, P.rim, {
    capEnd: true,
    capPaint: flat(SCORCH),
    skip: (i, j) => i === 1 && (j === 8 || j === 9),
    facePaint: (i, j) => (i >= 4 ? P.dark : stripeFaces(i, j) ? P.stripe : null),
  });
  b.frame(fuselageRing(1.1, 1.33 * 0.895, 1.07 * 0.895), fuselageRing(1.1, 1.33 * 0.74, 1.07 * 0.74), AXIS_Z, 0.08, P.frame);
  // exhaust collar
  b.frame(fuselageRing(-2.04, 0.66, 0.52, 0.15), fuselageRing(-2.04, 0.48, 0.37, 0.15), AXIS_Z, 0.14, P.dark);

  // fin: swept, torn at the tip, bent to port
  const fin = [
    [V(0, 0.8, 0.35), V(0.08, 0.8, -0.55), V(0, 0.8, -1.6), V(-0.08, 0.8, -0.55)],
    [V(-0.1, 1.85, -0.35), V(-0.045, 1.85, -1.0), V(-0.1, 1.85, -1.68), V(-0.155, 1.85, -1.0)],
    [V(-0.3, 2.55, -0.9), V(-0.27, 2.5, -1.3), V(-0.3, 2.42, -1.66), V(-0.33, 2.5, -1.3)],
  ];
  b.loft(fin, P.skin, { capEnd: true, capPaint: P.rim, facePaint: (i) => (i === 1 ? P.stripe : null) });
  // port tailplane, and the stump of the starboard one
  const tailplane = [
    airfoilRing(-0.7, -0.75, 1.0, 0.12, 0.3),
    airfoilRing(-1.7, -0.95, 0.8, 0.08, 0.38),
    roughen(airfoilRing(-2.3, -1.1, 0.65, 0.06, 0.42), rng, 0.02, AXIS_X, 0.12),
  ];
  b.loft(tailplane, P.skin, { capEnd: true, capPaint: P.rim });
  b.beam(V(0.7, 0.3, -1.25), V(1.25, 0.24, -1.32), 0.5, 0.09, P.frame, AXIS_Y);
}

/** A cable hanging from `from`: stiff for a hand's width, then gravity takes it. */
function hangCable(b: GeoBuilder, from: THREE.Vector3, reachX: number, reachZ: number, drop: number, paint: Paint, radius = 0.035): void {
  const pts: THREE.Vector3[] = [];
  const segments = 5;
  for (let k = 0; k <= segments; k++) {
    const s = k / segments;
    const out = 1 - (1 - s) * (1 - s);
    pts.push(V(from.x + reachX * out, from.y - drop * Math.pow(s, 1.6), from.z + reachZ * out));
  }
  b.tube(pts, radius, 3, paint);
}

// --------------------------------------------------------------------- wreck

/**
 * The main hull in three pieces spread over ≈ 14 m along local Z: nose /
 * cockpit toward +Z, mid fuselage at the origin (torn open on its +X flank),
 * buckled tail toward −Z. There is a walkable break (≈ 1.3 m) between the mid
 * section and the nose. Anchors: 'cockpit', 'hatch', 'light'.
 */
export function createWreck(seed: number): Prop {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 2203);
  const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.05, dust: { color: SAND, height: 0.6, amount: 0.3 } });

  const noseYaw = 0.24;
  const midYaw = 0.05;
  const tailYaw = -0.35;
  const mNose = placement(0.9, 0.62, 5.5, 0.1, noseYaw, -0.17);
  const mMid = placement(0, 0.75, -0.2, -0.02, midYaw, 0.14);
  const mTail = placement(-0.5, 0.55, -4.3, 0.3, tailYaw, 0.42);

  buildMidSection(b, rng, noise, mMid);
  const nose = buildNoseSection(b, rng, noise, mNose);
  buildTailSection(b, rng, noise, mTail);

  // dangling cables and loose plating, in prop space
  b.setTransform(null);
  const P = hullPaints(noise, 5.9, (p) => clamp01(noise(p.x * 0.8, p.z * 0.8) * 0.7));
  const at = (m: THREE.Matrix4, x: number, y: number, z: number): THREE.Vector3 => V(x, y, z).applyMatrix4(m);
  const cables: [THREE.Vector3, number, number, number, Paint][] = [
    [at(mMid, 0.7, 1.02, 1.2), 0.3, 1.0, -1, P.dark],
    [at(mMid, -0.8, 0.98, 1.25), -0.2, 0.7, 1.1, P.frame],
    [at(mMid, 1.5, 0.78, -0.95), 0.55, 0.1, -1, P.dark],
    [at(mNose, 0.3, 0.98, -2.0), -0.1, -0.8, -1, P.dark],
    [at(mNose, -0.9, 0.6, -2.05), -0.3, -0.5, 0.8, P.stripe],
    [at(mTail, 0.5, 0.88, 1.6), 0.3, 0.6, -1, P.dark],
  ];
  for (const [from, rx, rz, drop, paint] of cables) hangCable(b, from, rx, rz, drop < 0 ? from.y - 0.03 : drop, paint);

  // the hatch door, thrown clear of the gash
  b.setTransform(placement(2.75, 0.02, -0.95, 0.06, 0.5, -0.05));
  b.plate(
    [V2(-0.55, -0.34), V2(-0.4, -0.42), V2(0.42, -0.42), V2(0.56, -0.3), V2(0.56, 0.32), V2(0.4, 0.42), V2(-0.42, 0.42), V2(-0.56, 0.3)],
    0.06,
    P.skin,
    (x) => Math.max(0, x - 0.15) * 0.3,
    P.rim,
  );
  b.setTransform(placement(-1.7, 0.03, 2.95, -0.1, 1.9, 0.08));
  b.plate([V2(-0.5, -0.3), V2(0.6, -0.2), V2(0.1, 0.45)], 0.05, P.stripe, (x) => x * x * 0.3, P.rim);
  b.setTransform(placement(2.3, 0.02, 3.3, 0.05, 0.4, 0.3));
  b.plate([V2(-0.45, -0.3), V2(0.2, -0.38), V2(0.5, 0.05), V2(0.1, 0.36), V2(-0.4, 0.22)], 0.05, P.skin, (x, z) => Math.abs(z) * 0.2, P.rim);
  b.setTransform(null);
  b.beam(V(1.6, -0.2, 2.6), V(1.95, 0.75, 2.85), 0.09, 0.09, P.frame); // a strut standing in the sand

  const object = new THREE.Group();
  object.name = 'wreck';
  object.add(solidMesh(b.build(), createHullMaterial(), 'hull'));

  // one instrument light on the console, still blinking
  const lampMaterial = new THREE.MeshBasicMaterial({ color: LAMP, toneMapped: false });
  const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), lampMaterial);
  lamp.name = 'instrument-light';
  lamp.scale.set(1, 0.6, 1);
  lamp.position.copy(nose.lamp);
  object.add(lamp);

  const noseMid = at(mNose, 0, 0, 0.2);
  const stubMid = at(mMid, -2.3, 0, -0.5);
  const tailMid = at(mTail, 0, 0, -0.2);
  return {
    object,
    colliders: [
      { id: `${seed}-wreck-nose`, kind: 'box', x: noseMid.x, z: noseMid.z, halfX: 1.55, halfZ: 2.25, rotation: noseYaw, top: 1.9 },
      { id: `${seed}-wreck-mid`, kind: 'box', x: 0, z: -0.35, halfX: 1.6, halfZ: 2.2, rotation: midYaw, top: 2.0 },
      { id: `${seed}-wreck-wingroot`, kind: 'box', x: stubMid.x, z: stubMid.z, halfX: 0.8, halfZ: 1.15, rotation: midYaw, top: 1.0 },
      { id: `${seed}-wreck-tail`, kind: 'box', x: tailMid.x, z: tailMid.z, halfX: 1.45, halfZ: 2.1, rotation: tailYaw, top: 2.4 },
    ],
    anchors: {
      cockpit: nose.cockpit,
      hatch: at(mMid, 1.75, 0.2, -0.45),
      light: nose.lamp.clone(),
    },
    update(_dt: number, elapsed: number): void {
      // a quick double flick every couple of seconds, like a fault indicator
      const t = elapsed % 1.9;
      const flick = Math.max(Math.exp(-t * 14), t > 0.28 ? 0.6 * Math.exp(-(t - 0.28) * 18) : 0);
      lampMaterial.color.copy(LAMP).multiplyScalar(0.05 + 2.6 * flick);
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// -------------------------------------------------------------- antenna mast

/**
 * A lattice mast torn out with its footing, leaning ≈ 25° toward local +X, its
 * banded upper pole bent further over. Anchor 'tip' (≈ 3.2 m up, ≈ 2.1 m
 * toward +X of the base) is where fabric snags.
 */
export function createAntennaMast(seed: number): Prop {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 4409);
  const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.05, dust: { color: SAND, height: 0.5, amount: 0.4 } });
  const P = hullPaints(noise, 2.9);
  const light = flat(HULL_LIGHT.clone().lerp(HULL, 0.15));
  const m = placement(0, 0, 0, 0, 0, -0.436);
  b.setTransform(m);

  // footing: a plug of deck with a curl of plating still bolted to it
  b.strut(V(0, -0.6, 0), V(0, 0.22, 0), 0.46, 0.34, 6, P.dark, 0.3);
  b.plate([V2(-0.7, -0.5), V2(0.55, -0.62), V2(0.8, 0.1), V2(0.3, 0.66), V2(-0.6, 0.5)], 0.06, P.skin, (x) => 0.12 + x * 0.14, P.rim);

  // triangular lattice
  const levels = [0.2, 0.75, 1.3, 1.85];
  const node = (k: number, y: number): THREE.Vector3 => {
    const a = (k / 3) * TAU + 0.5;
    const r = lerp(0.22, 0.1, (y - 0.2) / 1.65);
    return V(Math.cos(a) * r, y, Math.sin(a) * r);
  };
  for (let k = 0; k < 3; k++) b.strut(node(k, 0.2), node(k, 1.85), 0.03, 0.024, 3, P.frame);
  for (const y of levels) for (let k = 0; k < 3; k++) b.strut(node(k, y), node((k + 1) % 3, y), 0.018, 0.018, 3, P.frame);
  for (let li = 0; li < 3; li++) {
    for (let k = 0; k < 3; k++) {
      if (li === 1 && k === 2) continue; // one brace sheared off
      b.strut(node(k, levels[li]), node((k + 1) % 3, levels[li + 1]), 0.016, 0.016, 3, P.dark);
    }
  }
  b.strut(V(0, 1.8, 0), V(0, 1.99, 0), 0.12, 0.07, 5, P.dark, 0.4);

  // upper pole: light / rust bands, bent
  const pole = [V(0, 1.95, 0), V(0, 2.5, 0), V(0.04, 2.95, 0.02), V(0.24, 3.38, 0.06), V(0.55, 3.8, 0.12)];
  b.tube(pole, (s) => lerp(0.05, 0.03, s), 5, light, {
    capStart: true,
    capEnd: true,
    facePaint: (i) => (i % 2 === 1 ? P.stripe : null),
  });
  b.strut(pole[4], pole[4].clone().add(V(0.06, 0.08, 0.01)), 0.045, 0.02, 5, P.dark); // tip insulator

  // crossed receiving elements, one snapped and hanging
  b.strut(V(0, 2.2, -0.58), V(0, 2.2, 0.58), 0.016, 0.016, 3, P.frame);
  b.strut(V(0, 2.56, -0.45), V(0, 2.56, 0.05), 0.015, 0.015, 3, P.frame);
  b.strut(V(0, 2.56, 0.05), V(0.05, 2.36, 0.4), 0.015, 0.012, 3, P.frame);
  b.strut(V(0.03, 2.92, -0.31), V(0.03, 2.92, 0.31), 0.014, 0.014, 3, P.frame);

  // small dish, knocked askew
  const dishMatrix = placement(-0.17, 2.04, 0.1, -0.9, 0.6, 0.5);
  const dish = new THREE.LatheGeometry([V2(0.02, 0), V2(0.2, 0.035), V2(0.36, 0.13)], 7);
  b.addGeometry(dish, dishMatrix, light, true);
  dish.dispose();
  b.strut(V(0, 0, 0).applyMatrix4(dishMatrix), V(0, 0.32, 0).applyMatrix4(dishMatrix), 0.015, 0.03, 3, P.dark);

  // snapped guy wire
  b.setTransform(null);
  hangCable(b, V(0, 2.5, 0).applyMatrix4(m), -0.5, 0.8, V(0, 2.5, 0).applyMatrix4(m).y - 0.03, P.dark, 0.02);

  const object = new THREE.Group();
  object.name = 'antenna-mast';
  object.add(solidMesh(b.build(), createHullMaterial(), 'mast'));
  const tip = pole[4].clone().applyMatrix4(m);
  return {
    object,
    colliders: [{ id: `${seed}-mast`, kind: 'circle', x: 0, z: 0, radius: 0.25, top: tip.y }],
    anchors: { tip },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// ------------------------------------------------------------- wing fragment

/**
 * The starboard wing, ≈ 7 m. Its tip (local −X end) is dug into the sand; the
 * torn root (+X end) hangs ≈ 3.3 m up, propped on its own underwing pod, ribs
 * and spars bare. Anchor 'perch' = the tip of the front spar, the highest point.
 */
export function createWingFragment(seed: number): Prop {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 6007);
  const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.05, dust: { color: SAND, height: 0.7, amount: 0.4 } });
  const P = hullPaints(noise, 6.1, (p) => smoothstep(4.2, 5.9, p.x) * 0.75);
  const tilt = Math.PI / 6;
  const span = 7;
  const m = placement((-span * Math.cos(tilt)) / 2, -0.35, 0.2, 0, 0, tilt);
  b.setTransform(m);

  // span x, leading edge z, chord, thickness, y offset (the tip is crumpled upward)
  const stations: [number, number, number, number, number][] = [
    [0.0, 0.15, 0.85, 0.07, 0.1],
    [0.5, 0.4, 1.3, 0.14, 0.12],
    [1.8, 0.62, 1.6, 0.2, 0.03],
    [3.2, 0.82, 1.95, 0.26, 0],
    [4.6, 0.98, 2.25, 0.3, 0],
    [5.7, 1.08, 2.45, 0.33, 0],
    [7.1, 1.2, 2.68, 0.35, 0],
  ];
  const wingAt = (x: number): [number, number, number, number] => {
    let i = 0;
    while (i < stations.length - 2 && stations[i + 1][0] < x) i++;
    const a = stations[i];
    const c = stations[i + 1];
    const f = clamp01((x - a[0]) / (c[0] - a[0]));
    return [lerp(a[1], c[1], f), lerp(a[2], c[2], f), lerp(a[3], c[3], f), lerp(a[4], c[4], f)];
  };
  const section = (x: number, scale = 1): THREE.Vector3[] => {
    const [zLE, chord, thick, yc] = wingAt(x);
    const ring = airfoilRing(x, zLE, chord, thick, yc);
    return scale === 1 ? ring : insetRing(ring, scale);
  };

  // skin from the tip to a ragged tear, with two panels missing
  const skin = stations.slice(0, 6).map(([x], i) => roughen(section(x), rng, 0.015, AXIS_X, i === 5 ? 0.4 : 0));
  b.shell(skin, skin.map((r) => insetRing(r, 0.82)), P.skin, P.inner, P.rim, {
    capStart: true,
    skip: (i, j) => (i === 3 && (j === 1 || j === 2)) || (i === 4 && j === 5),
    facePaint: (i, j) => (i === 1 && j !== 0 && j !== 7 ? P.stripe : null),
  });

  // ribs: one seen through the missing panels, two bare at the root
  for (const x of [3.9, 6.15, 6.85]) b.frame(section(x, 0.94), section(x, 0.6), AXIS_X, 0.06, P.frame);
  // spars and stringers past the tear
  const sparPoint = (x: number, chordFraction: number, dy = 0): THREE.Vector3 => {
    const [zLE, chord, , yc] = wingAt(x);
    return V(x, yc + dy, zLE - chord * chordFraction);
  };
  const frontSparTip = sparPoint(7.05, 0.25, 0.04);
  b.beam(sparPoint(4.9, 0.25), frontSparTip, 0.1, wingAt(6)[2] * 0.8, P.frame, AXIS_Z);
  b.beam(sparPoint(4.9, 0.62), sparPoint(6.65, 0.62, -0.18), 0.09, wingAt(6)[2] * 0.6, P.frame, AXIS_Z);
  b.beam(sparPoint(5.5, 0.42, 0.13), sparPoint(6.5, 0.42, 0.1), 0.05, 0.05, P.frame);
  b.beam(sparPoint(5.4, 0.8, 0.06), sparPoint(6.3, 0.82, -0.1), 0.05, 0.05, P.frame);

  // flap, hanging off its hinge
  const flapDrop = V(0, -0.43, -0.3);
  const flapRing = (x: number): THREE.Vector3[] => {
    const hinge = sparPoint(x, 0.98);
    const tipPoint = hinge.clone().add(flapDrop);
    return [hinge.clone().add(V(0, 0.03, 0.02)), hinge.clone().add(V(0, -0.03, -0.02)), tipPoint.clone().add(V(0, -0.015, -0.01)), tipPoint.clone().add(V(0, 0.015, 0.01))];
  };
  b.loft([flapRing(2.0), flapRing(3.5)], P.skin, { capStart: true, capEnd: true });

  // underwing pod on its pylon — it is what props the wing up
  b.beam(V(3.0, -0.08, 0.15), V(3.0, -0.52, 0.15), 0.14, 0.75, P.dark, AXIS_Z);
  b.tube(
    [V(3.0, -0.9, 1.3), V(3.0, -0.9, 1.0), V(3.0, -0.9, 0.45), V(3.0, -0.9, -0.4), V(3.0, -0.9, -0.95), V(3.0, -0.9, -1.2)],
    (s) => [0.03, 0.27, 0.4, 0.4, 0.31, 0.2][Math.round(s * 5)],
    7,
    P.skin,
    { capStart: true, capEnd: true, capPaint: P.dark, facePaint: (i) => (i === 2 ? P.stripe : null) },
  );

  // cables hanging from the torn root
  b.setTransform(null);
  const hang = (x: number, chordFraction: number, rx: number, rz: number, drop: number): void => {
    const from = sparPoint(x, chordFraction, -0.1).applyMatrix4(m);
    hangCable(b, from, rx, rz, drop < 0 ? from.y - 0.03 : drop, P.dark, 0.03);
  };
  hang(6.7, 0.3, 0.25, 0.2, -1);
  hang(6.4, 0.6, 0.1, -0.3, 1.9);
  hang(6.0, 0.45, -0.1, 0.15, -1);

  const object = new THREE.Group();
  object.name = 'wing-fragment';
  object.add(solidMesh(b.build(), createHullMaterial(), 'wing'));
  const perch = frontSparTip.clone().applyMatrix4(m);
  perch.y += 0.14;
  return {
    object,
    colliders: [{ id: `${seed}-wing`, kind: 'box', x: 0, z: 0, halfX: 3.1, halfZ: 1.45, rotation: 0, top: perch.y }],
    anchors: { perch },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// --------------------------------------------------------------- engine bell

/**
 * An engine nozzle lying half-buried, mouth tilted up toward local +Z, rim
 * scorched and dented. Anchor 'top' = the highest point of the rim.
 */
export function createEngineBell(seed: number): Prop {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 8111);
  const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.06, dust: { color: SAND, height: 0.6, amount: 0.4 } });
  const P = hullPaints(noise, 7.3);
  const m = placement(0, -0.35, -0.6, 0.95, 0, 0);
  b.setTransform(m);

  const N = 10;
  const LENGTH = 1.56;
  const profile: [number, number][] = [
    [0, 0.34],
    [0.25, 0.42],
    [0.6, 0.58],
    [1.0, 0.78],
    [1.35, 0.93],
    [LENGTH, 1.0],
  ];
  const circle = (y: number, r: number): THREE.Vector3[] => {
    const ring: THREE.Vector3[] = [];
    for (let j = 0; j < N; j++) {
      const a = (j / N) * TAU;
      ring.push(V(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    return ring;
  };
  const rings = profile.map(([y, r], i) => {
    const ring = roughen(circle(y, r), rng, 0.012);
    if (i >= 4) {
      // dented lip
      for (const j of [2, 3]) {
        ring[j].x *= 0.8;
        ring[j].z *= 0.8;
        ring[j].y -= 0.07;
      }
    }
    return ring;
  });
  const bellPaint: Paint = (p, _n, out) => {
    const t = p.y / LENGTH;
    const h = hash1(Math.floor(Math.atan2(p.z, p.x) * 1.6) + Math.floor(t * 4) * 5, 2.2);
    out.copy(HULL_DARK).lerp(HULL, 0.25 + 0.3 * h);
    out.lerp(RUST, smoothstep(0.45, 0.72, t) * 0.5); // heat tint below the lip
    out.lerp(SCORCH, smoothstep(0.74, 1.0, t) * 0.9);
  };
  const throatPaint: Paint = (p, _n, out) => {
    out.copy(SCORCH).lerp(HULL_DARK, 0.15 + 0.2 * (noise(p.x * 3, p.z * 3 + p.y) * 0.5 + 0.5));
  };
  const lipPaint: Paint = (p, _n, out) => {
    out.copy(SCORCH).lerp(HULL, 0.2 + 0.25 * hash1(Math.floor(Math.atan2(p.z, p.x) * 3), 4.4));
  };
  b.shell(rings, rings.map((r) => insetRing(r, 0.9)), bellPaint, throatPaint, lipPaint, {
    capStart: true,
    skip: (i, j) => i === 4 && (j === 6 || j === 7), // a bite out of the lip
  });
  // stiffening hoops
  for (const [y, r] of [profile[2], profile[3]]) b.frame(circle(y, r * 1.09), circle(y, r * 0.99), AXIS_Y, 0.07, P.dark);

  // what is left of the engine behind the throat
  b.strut(V(0, -0.95, 0), V(0, 0.06, 0), 0.52, 0.4, 8, P.dark, 0.2);
  b.strut(V(0.3, -0.5, 0), V(0.98, -0.45, 0.1), 0.26, 0.2, 6, P.frame);
  b.tube([V(0.5, -0.3, 0.3), V(0.6, 0.15, 0.4), V(0.64, 0.56, 0.36)], 0.05, 4, P.frame);
  b.tube([V(-0.45, -0.35, -0.3), V(-0.56, 0.1, -0.4), V(-0.62, 0.58, -0.34)], 0.045, 4, P.dark);
  b.setTransform(null);

  const object = new THREE.Group();
  object.name = 'engine-bell';
  object.add(solidMesh(b.build(), createHullMaterial(), 'bell'));
  const top = V(0, LENGTH, -1.0).applyMatrix4(m);
  return {
    object,
    colliders: [{ id: `${seed}-engine`, kind: 'circle', x: 0, z: 0.15, radius: 1.2, top: top.y }],
    anchors: { top },
    dispose(): void {
      disposeObject(object);
    },
  };
}

// ----------------------------------------------------------- flight recorder

/**
 * A rugged orange-rust box with a carry handle, lying askew in the sand, one
 * light blinking slowly. Anchor 'light'.
 */
export function createFlightRecorder(seed: number): RecorderProp {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 9973);
  const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.04, dust: { color: SAND, height: 0.28, amount: 0.35 } });
  const m = placement(0, 0.17, 0, 0.16, 0.5 + rr(rng, -0.4, 0.4), -0.2);
  b.setTransform(m);

  const dark: Paint = (p, _n, out) => {
    out.copy(HULL_DARK).lerp(SCORCH, 0.2 + 0.3 * hash1(Math.floor(p.y * 9) + Math.floor(p.z * 9) * 3, 1.1));
  };
  const body: Paint = (p, _n, out) => {
    out.copy(RECORDER_ORANGE).lerp(HULL_DARK, clamp01(noise(p.x * 6, p.z * 6 + p.y * 4) * 0.5) * 0.45);
  };
  const band = flat(HULL_LIGHT);
  // chamfered box section in the ZY plane, lofted along X; bumper frames at both ends
  const section = (x: number, s: number): THREE.Vector3[] => {
    const hy = 0.2 * s;
    const hz = 0.22 * s;
    const c = 0.06 * s;
    return [
      V(x, -hy + c, hz),
      V(x, hy - c, hz),
      V(x, hy, hz - c),
      V(x, hy, -hz + c),
      V(x, hy - c, -hz),
      V(x, -hy + c, -hz),
      V(x, -hy, -hz + c),
      V(x, -hy, hz - c),
    ];
  };
  const rings = [
    section(-0.36, 1.1),
    section(-0.27, 1.1),
    section(-0.245, 1),
    section(-0.07, 1),
    section(0.07, 1),
    section(0.245, 1),
    section(0.27, 1.1),
    section(0.36, 1.1),
  ];
  const spanPaint = [dark, dark, body, band, body, dark, dark];
  b.loft(rings, body, { capStart: true, capEnd: true, capPaint: dark, facePaint: (i) => spanPaint[i] });
  // handle
  b.beam(V(-0.16, 0.19, 0), V(-0.16, 0.31, 0), 0.035, 0.035, dark);
  b.beam(V(-0.175, 0.31, 0), V(0.175, 0.31, 0), 0.04, 0.04, dark);
  b.beam(V(0.16, 0.31, 0), V(0.16, 0.19, 0), 0.035, 0.035, dark);
  // lamp housing
  b.strut(V(0.19, 0.19, 0.12), V(0.19, 0.24, 0.12), 0.06, 0.05, 6, dark);
  b.setTransform(null);

  const object = new THREE.Group();
  object.name = 'flight-recorder';
  object.add(solidMesh(b.build(), createHullMaterial(), 'case'));
  const lampMaterial = new THREE.MeshBasicMaterial({ color: LAMP, toneMapped: false });
  const lamp = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), lampMaterial);
  lamp.name = 'recorder-light';
  const lampPosition = V(0.19, 0.262, 0.12).applyMatrix4(m);
  lamp.position.copy(lampPosition);
  lamp.scale.set(1, 0.7, 1);
  object.add(lamp);

  let highlight = 0;
  let found = false;
  let lastElapsed = 0;
  const refresh = (elapsed: number): void => {
    let level: number;
    if (found) {
      level = 0.5 + 0.06 * Math.sin(elapsed * 1.3); // steady, soft
    } else {
      const t = elapsed % 2.6;
      level = Math.max(0.04, Math.exp(-t * 4.5)) * (1 + 1.4 * highlight) + 0.3 * highlight;
    }
    lampMaterial.color.copy(LAMP).multiplyScalar(0.05 + 2.4 * level);
    lamp.scale.setScalar(1 + 0.35 * highlight).multiply(_lampShape);
  };
  refresh(0);

  return {
    object,
    colliders: [{ id: `${seed}-recorder`, kind: 'circle', x: 0, z: 0, radius: 0.38, top: 0.45 }],
    anchors: { light: lampPosition },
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
      refresh(elapsed);
    },
    dispose(): void {
      disposeObject(object);
    },
  };
}


// --------------------------------------------------------------------- debris

/**
 * Six small pieces for instanced scatter, each lying flat with y = 0 at its
 * underside: 0 buckled skin panel · 1 bent L-strut · 2 rib arc · 3 hull shard
 * with livery stripe · 4 pipes · 5 crushed equipment box. Colours are baked;
 * render with createHullMaterial().
 */
export function createDebrisGeometries(seed: number): THREE.BufferGeometry[] {
  const rng = createRng(seed);
  const noise = createNoise2D(seed + 911);
  const P = hullPaints(noise, 3.3, (p) => clamp01(noise(p.x * 1.7, p.z * 1.7) * 0.6));
  const make = (fn: (b: GeoBuilder) => void): THREE.BufferGeometry => {
    const b = new GeoBuilder({ rng, skyShade: 0.16, faceJitter: 0.06 });
    fn(b);
    return b.build();
  };
  const shardPaint: Paint = (p, n, out) => (p.x > -0.02 ? P.stripe(p, n, out) : P.skin(p, n, out));
  const boxSection = (x: number, s: number, skew: number): THREE.Vector3[] => {
    const h = 0.11 * s;
    const c = 0.03;
    return [
      V(x, -h + c, 0.14 * s + skew),
      V(x, h - c, 0.14 * s + skew),
      V(x, h, 0.14 * s - c + skew),
      V(x, h, -0.14 * s + c),
      V(x, h - c, -0.14 * s),
      V(x, -h + c, -0.14 * s),
      V(x, -h, -0.14 * s + c),
      V(x, -h, 0.14 * s - c + skew),
    ];
  };
  return [
    make((b) =>
      b.plate(
        [V2(-0.55, -0.32), V2(0.1, -0.42), V2(0.58, -0.2), V2(0.5, 0.3), V2(-0.1, 0.4), V2(-0.5, 0.22)],
        0.035,
        P.skin,
        (x, z) => Math.max(0, x - 0.1) * 0.45 + Math.abs(z) * 0.05,
        P.rim,
      ),
    ),
    make((b) => {
      const a = V(-0.6, 0.012, 0);
      const k = V(0.05, 0.012, 0.06);
      const e = V(0.55, 0.2, -0.1);
      const web = V(0, 0.045, 0.05);
      b.beam(a, k, 0.1, 0.024, P.frame, AXIS_Y);
      b.beam(a.clone().add(web), k.clone().add(web), 0.024, 0.09, P.frame, AXIS_Y);
      b.beam(k, e, 0.1, 0.024, P.frame, AXIS_Y);
      b.beam(k.clone().add(web), e.clone().add(web), 0.024, 0.09, P.dark, AXIS_Y);
    }),
    make((b) => {
      const pts: THREE.Vector3[] = [];
      for (let q = 0; q <= 5; q++) {
        const a = -0.6 + q * 0.24;
        pts.push(V(Math.sin(a) * 0.9, 0.05 + (q === 5 ? 0.08 : 0), Math.cos(a) * 0.9 - 0.8));
      }
      b.tube(pts, 0.05, 4, P.frame);
    }),
    make((b) => b.plate([V2(-0.4, -0.25), V2(0.45, -0.12), V2(0.05, 0.38)], 0.04, shardPaint, (x) => x * x * 0.35, P.rim)),
    make((b) => {
      b.tube([V(-0.3, 0.036, -0.05), V(0, 0.04, 0), V(0.22, 0.05, 0.12), V(0.3, 0.17, 0.2)], 0.035, 5, P.dark);
      b.tube([V(-0.25, 0.026, 0.08), V(0.05, 0.03, 0.1), V(0.28, 0.028, -0.02)], 0.025, 4, P.frame);
    }),
    make((b) => {
      b.setTransform(placement(0, 0.1, 0, 0.12, 0, 0.1));
      b.loft([boxSection(-0.17, 1, 0), boxSection(0.02, 1, 0.03), boxSection(0.17, 0.78, 0.05)], P.dark, {
        capStart: true,
        capEnd: true,
        capPaint: P.frame,
        facePaint: (i) => (i === 0 ? P.stripe : null),
      });
    }),
  ];
}
