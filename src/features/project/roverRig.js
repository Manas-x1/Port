/**
 * roverRig.js — the rover's moving parts, by the same rules as its Blender rig. Positions are in the rover's own space:
 * x forward, y left, z up, in metres.
 *
 * Each side has a rocker (front wheel and bogie) and a bogie (middle and back wheel). The two rockers are joined by a
 * bar across the body, so the body always sits halfway between them.
 */
import { Euler, Quaternion, Vector3 } from 'three';

const WHEELS = [['FL', 2.7, 1.4], ['FR', 2.7, -1.4], ['ML', 0, 1.4], ['MR', 0, -1.4], ['RL', -2.7, 1.4], ['RR', -2.7, -1.4]];
const RADIUS = 0.7;
const WIDTH = 0.52;
const TRAVEL = 0.2;
const STEER = 17 * (Math.PI / 180);
const CRAB = 14 * (Math.PI / 180);
const { atan, atan2, asin, sin, cos, tan, abs, hypot, max, min } = Math;
const clamp = (v, lo, hi) => min(hi, max(lo, v));

/** Bones drawn in the skeleton view, from one part to the next */
const BONES = [
  ...['L', 'R'].flatMap((s) => [
    [`rocker_${s}`, `knuckle_F${s}`], [`rocker_${s}`, `bogie_${s}`], [`bogie_${s}`, `knuckle_M${s}`], [`bogie_${s}`, `knuckle_R${s}`],
    ...['F', 'M', 'R'].map((a) => [`knuckle_${a}${s}`, `wheel_${a}${s}`]),
    ...['front', 'mid', 'rear'].map((a) => [`damper_${a}_${s}_barrel`, `damper_${a}_${s}_rod`, true]),
    ['differential_bar', `tie_rod_${s}`],
    [`ladder_upper_${s}`, `ladder_lower_${s}`], [`ladder_lower_${s}`, `ladder_foot_${s}`],
    [`ramp_cylinder_${s}_barrel`, `ramp_cylinder_${s}_rod`],
  ]),
  ['rocker_L', 'body'], ['body', 'rocker_R'], ['cargo_bay', 'body'], ['body', 'cabin'],
  ['arm_base', 'arm_upper'], ['arm_upper', 'arm_fore'], ['arm_fore', 'arm_wrist'],
  ['mast_base', 'mast_stage_1'], ['mast_stage_1', 'mast_stage_2'], ['mast_stage_2', 'mast_pan'], ['mast_pan', 'mast_head'],
  ['dish_pan', 'dish'], ['ramp', 'ramp_extension'],
];

/** Parts that stay solid in the skeleton view */
export const RUNNING_GEAR = /^(rocker|bogie|knuckle|wheel|damper|steer|differential|tie_rod)_/;

export function createRoverRig(scene, moon) {
  const part = (name) => scene.getObjectByName(name);
  const root = part('root');
  const all = {};
  scene.traverse((o) => { if (o.name && !o.isMesh) all[o.name] ??= o; });
  scene.traverse((o) => { if (o.name) all[o.name] ??= o; });
  const rest = new Map(Object.values(all).map((o) => [o, { q: o.quaternion.clone(), p: o.position.clone() }]));
  const [X, Y, Z] = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)];
  const flat = new Quaternion().setFromAxisAngle(X, -Math.PI / 2);
  const [q, q2, v, v2] = [new Quaternion(), new Quaternion(), new Vector3(), new Vector3()];
  const euler = new Euler();
  const turned = (o, axis, angle) => o.quaternion.setFromAxisAngle(axis, angle).multiply(rest.get(o).q);

  /* Rods that always point at each other: [part, the part it points at, a point on that part, stretches] */
  const aims = [];
  for (const [name, o] of Object.entries(all)) {
    if (!/^(damper|steer)_.*_barrel$/.test(name)) continue;
    const rod = all[name.replace('barrel', 'rod')];
    const spring = all[name.replace('barrel', 'spring')];
    aims.push([o, rod], [rod, o]);
    if (spring) aims.push([spring, rod, null, true]);
  }
  aims.push([all.tie_rod_L, all.rocker_L, new Vector3(0, -0.16, -0.26)], [all.tie_rod_R, all.rocker_R, new Vector3(0, 0.16, -0.26)]);
  const reachOf = ([o, to, point]) => {
    to.localToWorld(v.copy(point ?? v.set(0, 0, 0)));
    return o.parent.worldToLocal(v).sub(o.position);
  };
  scene.updateMatrixWorld(true);
  for (const a of aims) a.length0 = reachOf(a).length();

  const at = { x: 0, y: 0, yaw: 0, speed: 0, steer: 0, crab: 0, nose: 0, noseSpeed: 0 };
  const turns = WHEELS.map(() => 0);
  let reel = 0;

  function pose() {
    moon.follow(at.x, -at.y);
    const [c, s] = [cos(at.yaw), sin(at.yaw)];
    const spots = WHEELS.map(([, x, y]) => [at.x + x * c - y * s, at.y + x * s + y * c]);
    const h = spots.map(([x, y]) => moon.height(x, -y));
    // The plane that fits the six wheels best carries the rover; what is left over goes into the suspension
    const mid = h.reduce((a, b) => a + b) / 6;
    const [sx, sy] = [h.reduce((a, b, i) => a + b * WHEELS[i][1], 0) / 29.16, h.reduce((a, b, i) => a + b * WHEELS[i][2], 0) / 11.76];
    const [fl, fr, ml, mr, rl, rr] = h.map((b, i) => clamp(b - mid - sx * WHEELS[i][1] - sy * WHEELS[i][2], -TRAVEL, TRAVEL));
    root.position.set(at.x, mid, -at.y);
    root.quaternion.copy(flat).multiply(q.setFromAxisAngle(Z, at.yaw)).multiply(q2.setFromUnitVectors(Z, v.set(-sx, -sy, 1).normalize()));

    const lean = (f, m, r) => atan((f - (m + r) / 2) / 4.05);
    const [tl, tr] = [lean(fl, ml, rl), lean(fr, mr, rr)];
    const [pl, pr] = [0.469 * fl + 0.2655 * (ml + rl), 0.469 * fr + 0.2655 * (mr + rr)];
    all.body.position.z = rest.get(all.body).p.z + (pl + pr) / 2;
    all.body.quaternion.setFromEuler(euler.set(atan((pl - pr) / 2.8), -(tl + tr) / 2 + at.nose, 0, 'ZYX'));
    turned(all.rocker_L, Y, -(tl - tr) / 2 - at.nose);
    turned(all.rocker_R, Y, -(tr - tl) / 2 - at.nose);
    turned(all.bogie_L, Y, tl - atan((ml - rl) / 2.7));
    turned(all.bogie_R, Y, tr - atan((mr - rr) / 2.7));
    turned(all.differential_bar, Z, -asin(0.4333 * sin((tl - tr) / 2)));
    const t = tan(STEER * at.steer);
    WHEELS.forEach(([name, x, y], i) => {
      const angle = clamp(atan2(x * t, 2.7 - y * t) + CRAB * at.crab, -0.385, 0.385);
      turned(all[`knuckle_${name}`], Z, angle);
      turned(all[`wheel_${name}`], Y, turns[i]);
      if (at.speed) moon.press(i, spots[i][0], -spots[i][1], -sin(at.yaw + angle), -cos(at.yaw + angle), WIDTH);
    });
    turned(all.cable_reel, Y, reel);

    root.updateMatrixWorld(true);
    for (const a of aims) {
      const [o, , , stretches] = a;
      const way = reachOf(a);
      const long = way.length();
      const { q: q0 } = rest.get(o);
      o.quaternion.setFromUnitVectors(v2.copy(Y).applyQuaternion(q0), way.divideScalar(long)).multiply(q0);
      if (stretches) o.scale.y = long / a.length0;
    }
  }

  return {
    at,
    root,
    pose,
    bones: BONES.filter(([a, b]) => all[a] && all[b]).map(([a, b, spring]) => ({ from: all[a], to: all[b], spring })),
    wheels: WHEELS.map(([name]) => all[`wheel_${name}`]),
    /** One step of driving: gas and steering from -1 to 1. Returns whether anything still moves */
    drive(dt, gas, steer, crab, top) {
      const before = at.speed;
      const want = gas * top;
      const grip = (gas ? 2.2 : 2.8) * dt;
      at.speed += clamp(want - at.speed, -grip, grip);
      const k = 1 - Math.exp(-4.5 * dt);
      at.steer += ((crab ? 0 : steer) - at.steer) * k;
      at.crab += ((crab ? steer : 0) - at.crab) * k;
      const bend = tan(STEER * at.steer) / 2.7;
      const run = at.speed * dt;
      at.yaw += run * bend;
      const way = at.yaw + CRAB * at.crab;
      at.x += run * cos(way);
      at.y += run * sin(way);
      WHEELS.forEach(([, x, y], i) => { turns[i] += (run * hypot(1 - y * bend, x * bend)) / RADIUS; });
      reel += (run / RADIUS) * 4.5;
      // The body dips and lifts on its dampers as the rover brakes and sets off
      const push = dt ? (at.speed - before) / dt : 0;
      at.noseSpeed += (90 * (-0.011 * push - at.nose) - 6.5 * at.noseSpeed) * dt;
      at.nose += at.noseSpeed * dt;
      const busy = at.speed !== 0 || abs(at.steer - (crab ? 0 : steer)) > 0.002 || abs(at.crab - (crab ? steer : 0)) > 0.002 || abs(at.nose) + abs(at.noseSpeed) > 0.0008;
      if (busy) pose();
      return busy;
    },
  };
}
