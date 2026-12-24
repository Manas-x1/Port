/**
 * roverRig.js — the rover's moving parts, by the same rules as its Blender rig. Positions are in the rover's own space:
 * x forward, y left, z up, in metres.
 *
 * Each side has a rocker (front wheel and bogie) and a bogie (middle and back wheel). The two rockers are joined by a
 * bar across the body, so the body always sits halfway between them.
 */
import { Euler, Quaternion, Vector3 } from 'three';
import { CONTROLS, HOME, LOW, MOVES, NEEDS, OPEN } from './roverControls';

const WHEELS = [['FL', 2.7, 1.4], ['FR', 2.7, -1.4], ['ML', 0, 1.4], ['MR', 0, -1.4], ['RL', -2.7, 1.4], ['RR', -2.7, -1.4]];
const RADIUS = 0.7;
const WIDTH = 0.52;
const TRAVEL = 0.2;
const RAD = Math.PI / 180;
const TOE = 0.385; // how far the corner wheels turn in to spin on the spot: the rig's limit
const SPIN = 0.5; // radians a second
const SHOULDER = [3.94, -0.72, 1.36];
const UPPER = 1.22;
const FORE = Math.hypot(0.8, 0.17);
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
    if (!/^(damper|steer|ramp_cylinder)_.*_barrel$/.test(name)) continue;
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

  const at = { x: 0, y: 0, yaw: 0, speed: 0, steer: 0, crab: 0, spin: 0, toe: 0, nose: 0, noseSpeed: 0 };
  const now = { ...HOME }; // where each control is
  const goal = { ...HOME }; // and where it is going
  const turns = WHEELS.map(() => 0);
  let reel = 0;

  /* ── Everything that folds, slides or turns by its slider ── */
  const AXES = { x: X, y: Y, z: Z };
  const moves = MOVES.filter(([name]) => all[name]);
  function setParts() {
    for (const [name, channel, key, amount = 1, start, end] of moves) {
      const o = all[name];
      let share = now[key];
      if (start !== undefined) { const t = clamp((share - start) / (end - start), 0, 1); share = t * t * (3 - 2 * t); }
      if (NEEDS[key]) { const [other, lo, hi] = NEEDS[key]; share *= clamp((now[other] - lo) / (hi - lo), 0, 1); }
      if (channel[0] === 'r') turned(o, AXES[channel[1]], share * amount * RAD);
      else o.position[channel] = rest.get(o).p[channel] + share * amount;
    }
  }

  /* ── The arm: the hand goes where it is told, the two links follow ── */
  const [qBase, qUpper, qFore] = [new Quaternion(), new Quaternion(), new Quaternion()];
  const restFore = rest.get(all.arm_upper).q.clone().multiply(rest.get(all.arm_fore).q);
  const restHand = restFore.clone().multiply(rest.get(all.arm_wrist).q);
  const straight = atan2(-0.17, -0.8);
  function setArm() {
    const [x, y, z] = [now.armX - SHOULDER[0], now.armY - SHOULDER[1], now.armZ - SHOULDER[2]];
    const flatLong = hypot(x, y);
    const far = clamp(hypot(flatLong, z), 0.453, UPPER + FORE - 0.02);
    const up = atan2(z, flatLong);
    const a = up + Math.acos(clamp((UPPER ** 2 + far ** 2 - FORE ** 2) / (2 * UPPER * far), -1, 1));
    const b = atan2(far * sin(up) - UPPER * sin(a), far * cos(up) - UPPER * cos(a)) - straight;
    qBase.setFromAxisAngle(Z, -atan2(x, y));
    all.arm_base.quaternion.copy(qBase).multiply(rest.get(all.arm_base).q);
    qUpper.setFromAxisAngle(X, a).multiply(rest.get(all.arm_upper).q);
    all.arm_upper.quaternion.copy(qUpper);
    qFore.setFromAxisAngle(X, b).multiply(restFore);
    all.arm_fore.quaternion.copy(qUpper).invert().multiply(qFore);
    // The hand keeps its own direction, whatever the arm does
    q.setFromEuler(euler.set(now.armTilt * RAD, now.armRoll * RAD, now.armTurn * RAD, 'ZYX')).multiply(restHand);
    all.arm_wrist.quaternion.copy(qBase.multiply(qFore)).invert().multiply(q);
  }

  function pose() {
    moon.follow(at.x, -at.y);
    const [c, s] = [cos(at.yaw), sin(at.yaw)];
    const spots = WHEELS.map(([, x, y]) => [at.x + x * c - y * s, at.y + x * s + y * c]);
    const h = spots.map(([x, y]) => moon.height(x, -y));
    // The plane that fits the six wheels best carries the rover; what is left over goes into the suspension
    const mid = h.reduce((a, b) => a + b) / 6;
    const [sx, sy] = [h.reduce((a, b, i) => a + b * WHEELS[i][1], 0) / 29.16, h.reduce((a, b, i) => a + b * WHEELS[i][2], 0) / 11.76];
    const [fl, fr, ml, mr, rl, rr] = h.map((b, i) => clamp(b - mid - sx * WHEELS[i][1] - sy * WHEELS[i][2] + now[WHEELS[i][0]], -TRAVEL, TRAVEL));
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
      // On the spot, the corner wheels turn in and the two sides roll against each other
      const angle = clamp(atan2(x * t, 2.7 - y * t) + CRAB * at.crab, -TOE, TOE) * (1 - at.toe) - Math.sign(x * y) * TOE * at.toe;
      turned(all[`knuckle_${name}`], Z, angle);
      turned(all[`wheel_${name}`], Y, turns[i]);
      if (at.speed || at.spin) moon.press(i, spots[i][0], -spots[i][1], -sin(at.yaw + angle), -cos(at.yaw + angle), WIDTH);
    });
    turned(all.cable_reel, Y, reel);
    setParts();
    setArm();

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
    /** Where every control is going, and whether anything is folded out */
    goals: () => ({ at: { ...goal }, open: Object.keys(OPEN).some((k) => goal[k] !== HOME[k]) }),
    /** Moves a control. Whatever it needs opens too, and whatever needs it closes. */
    set(key, value) {
      goal[key] = value;
      if (NEEDS[key] && value > 0 && goal[NEEDS[key][0]] < NEEDS[key][2]) goal[NEEDS[key][0]] = 1;
      for (const [k, [other, , hi]] of Object.entries(NEEDS)) if (other === key && value < hi) goal[k] = 0;
    },
    /** Everything out, or everything back in */
    open(yes) {
      for (const k of Object.keys(OPEN)) goal[k] = (yes ? OPEN : HOME)[k];
    },
    reset() { Object.assign(goal, HOME); },
    /** Lifts what would drag on the ground */
    fold() {
      for (const k of LOW) goal[k] = 0;
      goal.armZ = max(goal.armZ, 0.6);
    },
    /** Jumps straight there, for people who prefer no motion */
    settle() { Object.assign(now, goal); pose(); },
    /**
     * One step. gas and turn come from the keys or buttons, -1 to 1. Returns whether anything still moves, and
     * 'folded' when it had to fold something away before rolling.
     */
    drive(dt, gas, turn, crab, top) {
      let folded = false;
      const rolls = gas || goal.drive || (turn && !crab);
      if (rolls && (LOW.some((k) => goal[k] > 0) || goal.armZ < 0.6)) {
        this.fold();
        folded = true;
      }
      const waits = LOW.some((k) => now[k] > 0.03);
      let busy = false;
      for (const [k, { pace }] of Object.entries(CONTROLS)) {
        if (!pace || now[k] === goal[k]) continue;
        const most = pace * dt * (rolls && waits ? 2.2 : 1);
        now[k] += clamp(goal[k] - now[k], -most, most);
        busy = true;
      }

      const before = at.speed;
      const want = waits ? 0 : (gas || goal.drive) * top;
      const grip = (want ? 2.2 : 2.8) * dt;
      at.speed += clamp(want - at.speed, -grip, grip);
      // Left or right alone, standing still: turn on the spot
      const spins = !waits && turn && !crab && !want && abs(at.speed) < 0.05;
      const k = 1 - Math.exp(-4.5 * dt);
      const toe = clamp((spins ? 1 : 0) - at.toe, -3.2 * dt, 3.2 * dt);
      if (spins || abs(at.spin) < 0.05) at.toe += toe;
      const spin = spins && at.toe > 0.6 ? turn * SPIN : 0;
      at.spin += clamp(spin - at.spin, -1.1 * dt, 1.1 * dt);
      const steerTo = crab || spins ? 0 : clamp(turn + now.steer, -1, 1);
      const crabTo = clamp((crab ? turn : 0) + now.crab, -1, 1);
      at.steer += (steerTo - at.steer) * k;
      at.crab += (crabTo - at.crab) * k;
      const bend = tan(STEER * at.steer) / 2.7;
      const run = at.speed * dt;
      at.yaw += run * bend + at.spin * dt;
      const way = at.yaw + CRAB * at.crab;
      at.x += run * cos(way);
      at.y += run * sin(way);
      WHEELS.forEach(([, x, y], i) => {
        const round = -y * cos(TOE * abs(Math.sign(x))) - abs(x) * Math.sign(y) * sin(TOE);
        turns[i] += (run * hypot(1 - y * bend, x * bend) + at.spin * dt * round) / RADIUS;
      });
      reel += (run / RADIUS) * 4.5;
      // The body dips and lifts on its dampers as the rover brakes and sets off
      const push = dt ? (at.speed - before) / dt : 0;
      at.noseSpeed += (90 * (-0.011 * push - at.nose) - 6.5 * at.noseSpeed) * dt;
      at.nose += at.noseSpeed * dt;
      busy ||= at.speed !== 0 || at.spin !== 0 || (at.toe > 0 && at.toe < 1) || abs(at.steer - steerTo) > 0.002 || abs(at.crab - crabTo) > 0.002 || abs(at.nose) + abs(at.noseSpeed) > 0.0008;
      if (busy) pose();
      return folded ? 'folded' : busy;
    },
  };
}
