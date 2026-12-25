/**
 * ExplorerAnimator — all of the explorer's procedural animation.
 * OWNER: Gameplay.
 *
 * Layers, blended channel-by-channel (see Pose.ts) so nothing pops:
 *   idle  ⟷  gait            (by smoothed speed; gait phase is driven by DISTANCE
 *                              travelled, so planted feet never slide)
 *   → body action            (lying / wake / inspect key poses, eased, always
 *                              ending on the live locomotion pose)
 *   → overlays               (stumble, look, wind lean, visor shield)
 *   → ground adaptation      (per-foot terrain height, slope, hip drop)
 *   → two-bone IK            (legs always; arms when a pose asks for it)
 *
 * No allocations per frame.
 */
import * as THREE from 'three';
import type { Carriage, ITerrain } from '../core/types';
import { TAU, clamp, clamp01, damp, easeInOutCubic, lerp, smoothstep } from '../core/math';
import { ExplorerRig, RIG, SIDE_SIGN } from './ExplorerRig';
import { ARM, ARM_STRIDE, CH, FOOT, FOOT_STRIDE, POSE_KNEEL, POSE_KNEEL_DOWN, POSE_LYING, POSE_PUSH, POSE_REACH, POSE_SIT, REST_HAND, createPose, lerpPose } from './Pose';
import type { Pose } from './Pose';

export type BodyAction = 'none' | 'lying' | 'wake' | 'inspect' | 'kneel' | 'reach' | 'raise-hand' | 'sit';

export const WAKE_DURATION = 4.5;
export const INSPECT_DURATION = 1.6;
export const KNEEL_DURATION = 4.0;
/** Idle rest: sit down over SIT_DOWN seconds, stay until the action clock is moved to SIT_RISE_START, rise over SIT_RISE. */
export const SIT_DOWN = 1.5;
export const SIT_RISE_START = 10000;
export const SIT_RISE = 1.0;
export const SIT_DURATION = SIT_RISE_START + SIT_RISE;
export const REACH_DURATION = 3.0;
export const RAISE_HAND_DURATION = 3.5;
export const STUMBLE_DURATION = 0.8;
export const LOOK_AROUND_DURATION = 3.6;

/** Gait tuning. Stride = one full cycle (two steps) in metres. */
export const GAIT = {
  strideBase: 0.4,
  strideLinear: 0.62,
  strideQuadratic: -0.021,
  /** Longest distance a planted foot may sweep under the body (limited by leg reach). */
  maxStanceTravel: 0.66,
  /** Share of the cycle a foot stays planted at slow speeds. */
  maxDuty: 0.62,
  /** Fraction of the stance sweep that lies in front of the hip. */
  frontShare: 0.42,
} as const;

const LEG_MAX = (RIG.upLeg + RIG.lowLeg) * 0.997;

// ------------------------------------------------------------------ IK

const ikDir = new THREE.Vector3();
const ikPole = new THREE.Vector3();
const ikX = new THREE.Vector3();
const ikY = new THREE.Vector3();
const ikZ = new THREE.Vector3();
const ikBasis = new THREE.Matrix4();

/**
 * Two-bone IK for a limb whose bones rest along −Y and hinge about local X.
 * All vectors are in the upper bone's parent frame. The middle joint is pushed
 * toward `pole`. `zSign` +1: lower bone folds with +X rotation (legs); −1: with
 * −X rotation (arms). Writes the upper bone's quaternion and returns the bend.
 */
function solveTwoBone(
  root: THREE.Vector3,
  target: THREE.Vector3,
  pole: THREE.Vector3,
  lenA: number,
  lenB: number,
  zSign: number,
  out: THREE.Quaternion,
): number {
  const dir = ikDir.subVectors(target, root);
  let c = dir.length();
  if (c < 1e-5) {
    dir.set(0, -1, 0);
    c = 1e-5;
  } else {
    dir.multiplyScalar(1 / c);
  }
  c = clamp(c, Math.abs(lenA - lenB) + 0.02, (lenA + lenB) * 0.999);

  const cosA = clamp((lenA * lenA + c * c - lenB * lenB) / (2 * lenA * c), -1, 1);
  const cosG = clamp((lenA * lenA + lenB * lenB - c * c) / (2 * lenA * lenB), -1, 1);
  const alpha = Math.acos(cosA);
  const bend = Math.PI - Math.acos(cosG);

  // pole, made perpendicular to the root→target line
  const p = ikPole.copy(pole).addScaledVector(dir, -pole.dot(dir));
  if (p.lengthSq() < 1e-6) {
    p.set(1, 0, 0).addScaledVector(dir, -dir.x);
    if (p.lengthSq() < 1e-6) p.set(0, 0, 1).addScaledVector(dir, -dir.z);
  }
  p.normalize();

  const ca = Math.cos(alpha);
  const sa = Math.sin(alpha);
  // upper bone direction u = dir·cos + p·sin  →  local −Y
  ikY.copy(dir).multiplyScalar(-ca).addScaledVector(p, -sa);
  // local +Z: in the bend plane, perpendicular to u
  ikZ.copy(p).multiplyScalar(ca * zSign).addScaledVector(dir, -sa * zSign);
  ikX.crossVectors(ikY, ikZ);
  ikBasis.makeBasis(ikX, ikY, ikZ);
  out.setFromRotationMatrix(ikBasis);
  return bend;
}

// ------------------------------------------------------------ animator

export interface AnimatorParams {
  /** Seconds, for breathing / sway clocks. */
  time: number;
  /** Actual horizontal speed (m/s) and distance covered this frame (m). */
  speed: number;
  distance: number;
  /** Heading change rate (rad/s, positive = turning left) and forward acceleration (m/s²). */
  turnRate: number;
  accel: number;
  heading: number;
  /** Smoothed 0..1. */
  confidence: number;
  /** Wind velocity in the player's local frame (m/s). */
  windX: number;
  windZ: number;
  /** 0..1 visor-shield amount and which arm does it (0 = left, 1 = right). */
  shield: number;
  shieldSide: number;
  /** Desired look offsets relative to the body (radians) and how quickly the head follows. */
  lookYaw: number;
  lookPitch: number;
  lookSpeed: number;
  action: BodyAction;
  actionTime: number;
  /** Moved by something other than his legs, and 0..1 through a climb. */
  carriage: Carriage;
  climb: number;
  /** 0..1 stumble envelope and its sideways bias (−1 / +1). */
  stumble: number;
  stumbleSide: number;
  /** Right-wrist target for `inspect` / `reach` / `raise-hand`, tilt space. */
  reachX: number;
  reachY: number;
  reachZ: number;
}

export class ExplorerAnimator {
  readonly params: AnimatorParams = {
    time: 0,
    speed: 0,
    distance: 0,
    turnRate: 0,
    accel: 0,
    heading: 0,
    confidence: 0.3,
    windX: 0,
    windZ: 0,
    shield: 0,
    shieldSide: 1,
    lookYaw: 0,
    lookPitch: 0,
    lookSpeed: 5,
    action: 'none',
    actionTime: 0,
    carriage: 'none',
    climb: 0,
    stumble: 0,
    stumbleSide: 1,
    reachX: POSE_REACH[CH.ARM + ARM_STRIDE + ARM.HX],
    reachY: POSE_REACH[CH.ARM + ARM_STRIDE + ARM.HY],
    reachZ: POSE_REACH[CH.ARM + ARM_STRIDE + ARM.HZ],
  };

  /** Called on every footfall: side 0 = left, 1 = right. */
  onStep: ((side: number) => void) | null = null;
  /** World position of each foot on the ground (valid after update). */
  readonly footWorld: [THREE.Vector3, THREE.Vector3] = [new THREE.Vector3(), new THREE.Vector3()];

  /** 0..1 gait cycle; 0 = left foot strike, 0.5 = right foot strike. */
  phase = 0.6;
  /** 0 = standing, 1 = fully in the walk/run cycle. */
  gaitWeight = 0;
  /** 0 = walk, 1 = full run (for effects). */
  runBlend = 0;

  private readonly rig: ExplorerRig;
  private readonly idle: Pose = createPose();
  private readonly gait: Pose = createPose();
  private readonly loco: Pose = createPose();
  private readonly final: Pose = createPose();
  private readonly reach: Pose = createPose();
  private readonly carried: Pose = createPose();
  private carriedBy: Carriage = 'none';
  private carriedAmount = 0;

  private speedSm = 0;
  private leanSm = 0;
  private accelSm = 0;
  private windPitch = 0;
  private windRoll = 0;
  private lookYaw = 0;
  private lookPitch = 0;
  private slopePitch = 0;
  private slopeRoll = 0;
  private readonly ground: [number, number] = [0, 0];
  private readonly shieldW: [number, number] = [0, 0];
  private antennaX = 0;
  private antennaZ = 0;
  private antennaVX = 0;
  private antennaVZ = 0;
  private snapNext = true;

  // scratch
  private readonly normal = new THREE.Vector3(0, 1, 0);
  private readonly v1 = new THREE.Vector3();
  private readonly v2 = new THREE.Vector3();
  private readonly v3 = new THREE.Vector3();
  private readonly pole = new THREE.Vector3();
  private readonly chestOrigin = new THREE.Vector3();
  private readonly q1 = new THREE.Quaternion();
  private readonly q2 = new THREE.Quaternion();
  private readonly qChest = new THREE.Quaternion();
  private readonly qInv = new THREE.Quaternion();
  private readonly euler = new THREE.Euler();

  constructor(rig: ExplorerRig) {
    this.rig = rig;
    this.reach.set(POSE_REACH);
  }

  /** Drop all smoothing on the next update (teleport, hard pose changes). */
  snap(): void {
    this.snapNext = true;
    this.phase = 0.6;
    this.gaitWeight = 0;
    this.speedSm = 0;
    this.leanSm = 0;
    this.accelSm = 0;
    this.antennaVX = 0;
    this.antennaVZ = 0;
  }

  update(dt: number, position: THREE.Vector3, terrain: ITerrain): void {
    const P = this.params;
    const snap = this.snapNext;
    this.snapNext = false;
    const conf = clamp01(P.confidence);
    const hunch = 1 - conf;

    // ------------------------------------------------ gait clock
    this.speedSm = snap ? P.speed : damp(this.speedSm, P.speed, 12, dt);
    const v = Math.min(this.speedSm, 7.5);
    const stride = (GAIT.strideBase + GAIT.strideLinear * v + GAIT.strideQuadratic * v * v) * lerp(0.86, 1, conf);
    const travel = Math.min(GAIT.maxDuty * stride, GAIT.maxStanceTravel * lerp(0.9, 1, conf));
    const duty = travel / stride;
    const run = smoothstep(2.4, 5.4, v);
    this.runBlend = run;

    const gaitTarget = P.action === 'none' ? smoothstep(0.06, 0.45, v) : 0;
    this.gaitWeight = snap ? gaitTarget : damp(this.gaitWeight, gaitTarget, gaitTarget > this.gaitWeight ? 14 : 9, dt);

    if (this.gaitWeight < 0.02 && P.speed < 0.04) {
      // At rest: park the cycle just before the left foot lifts, so the first step always starts cleanly.
      this.phase = 0.6;
    } else {
      const previous = this.phase;
      let phase = previous + P.distance / stride;
      let leftStrike = false;
      if (phase >= 1) {
        phase -= Math.floor(phase);
        leftStrike = true;
      }
      const rightStrike = previous < 0.5 && phase >= 0.5;
      this.phase = phase;
      if (this.onStep && this.gaitWeight > 0.35 && P.action === 'none') {
        if (leftStrike) {
          this.antennaVX += 0.5 + run;
          this.onStep(0);
        }
        if (rightStrike) {
          this.antennaVX += 0.5 + run;
          this.onStep(1);
        }
      }
    }

    this.leanSm = damp(this.leanSm, clamp(-P.turnRate * v * 0.016, -0.2, 0.2), 6, dt);
    this.accelSm = damp(this.accelSm, clamp(P.accel * 0.016, -0.12, 0.14), 6, dt);

    // ------------------------------------------------ locomotion pose
    this.writeIdle(this.idle, P.time, hunch);
    if (this.gaitWeight > 0.001) {
      this.writeGait(this.gait, stride, travel, duty, run, conf);
      lerpPose(this.loco, this.idle, this.gait, this.gaitWeight);
    } else {
      this.loco.set(this.idle);
    }

    // ------------------------------------------------ body action
    const F = this.final;
    this.writeAction(F, P.action, P.actionTime);
    const upright = 1 - clamp01(F[CH.TILT]);

    // ------------------------------------------------ carried by something else
    if (P.carriage !== 'none') this.carriedBy = P.carriage;
    this.carriedAmount = snap ? 0 : damp(this.carriedAmount, P.carriage !== 'none' && P.action === 'none' ? 1 : 0, P.carriage === 'climb' ? 16 : 8, dt);
    if (this.carriedAmount > 0.002) {
      this.writeCarried(this.carried, F, this.carriedBy);
      lerpPose(F, F, this.carried, this.carriedAmount);
    }

    // ------------------------------------------------ overlays
    if (P.stumble > 0.001) {
      const e = P.stumble;
      const side = P.stumbleSide;
      F[CH.HIP_Y] -= 0.1 * e;
      F[CH.HIP_PITCH] += 0.24 * e;
      F[CH.HIP_ROLL] += 0.1 * e * side;
      F[CH.SPINE_PITCH] += 0.3 * e;
      F[CH.CHEST_PITCH] += 0.24 * e;
      F[CH.CHEST_ROLL] -= 0.08 * e * side;
      F[CH.HEAD_PITCH] -= 0.32 * e;
      for (let s = 0; s < 2; s++) {
        const a = CH.ARM + s * ARM_STRIDE;
        F[a + ARM.PITCH] = lerp(F[a + ARM.PITCH], -0.75, e * 0.8);
        F[a + ARM.ABDUCT] += (s === (side > 0 ? 0 : 1) ? 0.9 : 0.55) * e;
        F[a + ARM.ELBOW] = lerp(F[a + ARM.ELBOW], 0.5, e * 0.7);
      }
    }

    this.lookYaw = snap ? P.lookYaw : damp(this.lookYaw, P.lookYaw, P.lookSpeed, dt);
    this.lookPitch = snap ? P.lookPitch : damp(this.lookPitch, P.lookPitch, P.lookSpeed, dt);
    F[CH.HEAD_YAW] += this.lookYaw * 0.6 * upright;
    F[CH.CHEST_YAW] += this.lookYaw * 0.25 * upright;
    F[CH.SPINE_YAW] += this.lookYaw * 0.15 * upright;
    F[CH.HEAD_PITCH] += this.lookPitch * 0.75 * upright;
    F[CH.CHEST_PITCH] += this.lookPitch * 0.15 * upright;

    // lean into strong wind
    const windSpeed = Math.hypot(P.windX, P.windZ);
    const leanGain = smoothstep(3.5, 10, windSpeed) * 0.02;
    this.windPitch = damp(this.windPitch, -P.windZ * leanGain, 3, dt);
    this.windRoll = damp(this.windRoll, P.windX * leanGain, 3, dt);
    const wp = this.windPitch * upright;
    const wr = this.windRoll * upright;
    F[CH.HIP_PITCH] += wp * 0.5;
    F[CH.SPINE_PITCH] += wp * 0.5;
    F[CH.HIP_ROLL] += wr * 0.5;
    F[CH.SPINE_ROLL] += wr * 0.5;
    F[CH.HIP_Z] += wp * 0.3;
    F[CH.HIP_X] -= wr * 0.3;

    // shield the visor in a gust
    const shieldTarget = clamp01(P.shield) * upright;
    for (let s = 0; s < 2; s++) {
      const target = s === P.shieldSide ? shieldTarget : 0;
      this.shieldW[s] = snap ? target : damp(this.shieldW[s], target, target > this.shieldW[s] ? 6 : 3, dt);
    }
    const shield = Math.max(this.shieldW[0], this.shieldW[1]);
    if (shield > 0.001) {
      F[CH.HEAD_PITCH] += 0.16 * shield;
      F[CH.CHEST_PITCH] += 0.07 * shield;
      F[CH.SPINE_PITCH] += 0.05 * shield;
      F[CH.HEAD_YAW] += clamp(P.windX * 0.05, -0.3, 0.3) * shield;
    }

    // ------------------------------------------------ ground
    const heading = P.heading;
    const ch = Math.cos(heading);
    const sh = Math.sin(heading);

    const n = terrain.normalAt(position.x, position.z, this.normal);
    const nlx = n.x * ch - n.z * sh;
    const nlz = n.x * sh + n.z * ch;
    const ny = Math.max(n.y, 0.2);
    const slopePitchTarget = clamp(Math.atan2(nlz, ny), -0.7, 0.7);
    const slopeRollTarget = clamp(-Math.atan2(nlx, ny), -0.7, 0.7);
    this.slopePitch = snap ? slopePitchTarget : damp(this.slopePitch, slopePitchTarget, 10, dt);
    this.slopeRoll = snap ? slopeRollTarget : damp(this.slopeRoll, slopeRollTarget, 10, dt);

    // lean into the hill while climbing / brace back while descending
    F[CH.HIP_PITCH] -= this.slopePitch * 0.28 * upright * this.gaitWeight;

    let gLow = Infinity;
    let gHigh = -Infinity;
    for (let s = 0; s < 2; s++) {
      const f = CH.FOOT + s * FOOT_STRIDE;
      const fx = F[f + FOOT.X];
      const fz = F[f + FOOT.Z];
      const wx = position.x + fx * ch + fz * sh;
      const wz = position.z - fx * sh + fz * ch;
      const gh = terrain.heightAt(wx, wz);
      // terrain height is continuous, so this needs no smoothing: the sole lands exactly on the surface
      const g = clamp(gh - position.y, -0.5, 0.5);
      this.ground[s] = g;
      this.footWorld[s].set(wx, gh, wz);
      F[f + FOOT.Y] += g * upright;
      if (g < gLow) gLow = g;
      if (g > gHigh) gHigh = g;
    }
    F[CH.HIP_Y] += (gLow * 0.8 + gHigh * 0.2) * upright;

    this.apply(F, upright);
    this.animateCoat(dt, F, v, snap);
    this.animateAntenna(dt, v, snap);
  }

  // --------------------------------------------------------------- layers

  private writeIdle(I: Pose, time: number, hunch: number): void {
    const breath = Math.sin(time * 1.38);
    const shift = (Math.sin(time * 0.41 + 0.6) + 0.35 * Math.sin(time * 0.97)) / 1.35;
    I[CH.HIP_X] = 0.02 * shift;
    I[CH.HIP_Y] = RIG.standHip - 0.014 * hunch + 0.004 * breath;
    I[CH.HIP_Z] = -0.01 - 0.012 * hunch;
    I[CH.HIP_PITCH] = 0.02 + 0.05 * hunch;
    I[CH.HIP_YAW] = 0;
    I[CH.HIP_ROLL] = 0.028 * shift;
    I[CH.SPINE_PITCH] = 0.03 + 0.1 * hunch + 0.012 * breath;
    I[CH.SPINE_YAW] = 0;
    I[CH.SPINE_ROLL] = -0.03 * shift;
    I[CH.CHEST_PITCH] = 0.02 + 0.11 * hunch - 0.022 * breath;
    I[CH.CHEST_YAW] = 0;
    I[CH.CHEST_ROLL] = -0.01 * shift;
    I[CH.HEAD_PITCH] = -0.03 + 0.07 * hunch + 0.008 * breath;
    I[CH.HEAD_YAW] = 0;
    I[CH.HEAD_ROLL] = 0.012 * shift;
    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      const a = CH.ARM + s * ARM_STRIDE;
      I[a + ARM.PITCH] = 0.05 - 0.02 * breath - 0.06 * hunch;
      I[a + ARM.ABDUCT] = 0.1 + 0.012 * breath - 0.035 * hunch;
      I[a + ARM.TWIST] = 0.12 * hunch;
      I[a + ARM.ELBOW] = 0.22 + 0.34 * hunch;
      I[a + ARM.IK] = 0;
      I[a + ARM.HX] = sign * REST_HAND.x;
      I[a + ARM.HY] = REST_HAND.y;
      I[a + ARM.HZ] = REST_HAND.z;
      const f = CH.FOOT + s * FOOT_STRIDE;
      I[f + FOOT.X] = sign * 0.105;
      I[f + FOOT.Y] = 0;
      I[f + FOOT.Z] = s === 0 ? 0.035 : -0.03;
      I[f + FOOT.PITCH] = 0;
    }
    I[CH.TILT] = 0;
  }

  private writeGait(G: Pose, stride: number, travel: number, duty: number, run: number, conf: number): void {
    const hunch = 1 - conf;
    const phase = this.phase;
    const amp = clamp01(travel / 0.6);
    const zFront = GAIT.frontShare * travel;
    const strikePitch = lerp(-0.32, -0.06, run);
    const toePitch = lerp(0.55, 0.85, run);
    const lift = lerp(0.07, 0.2, run) * (0.35 + 0.65 * amp);
    const stanceWidth = lerp(0.095, 0.06, run);

    for (let s = 0; s < 2; s++) {
      let ph = phase + s * 0.5;
      if (ph >= 1) ph -= 1;
      const f = CH.FOOT + s * FOOT_STRIDE;
      let z: number;
      let y: number;
      let pitch: number;
      if (ph < duty) {
        // planted: sweeps straight back under the body at exactly ground speed
        const u = ph / duty;
        z = zFront - travel * u;
        y = 0;
        if (u < 0.18) pitch = strikePitch * (1 - u / 0.18);
        else if (u > 0.6) pitch = toePitch * smoothstep(0.6, 1, u);
        else pitch = 0;
      } else {
        // swinging forward
        const u = (ph - duty) / (1 - duty);
        const e = u * u * (3 - 2 * u);
        z = zFront - travel + travel * e;
        y = lift * Math.sin(Math.PI * Math.pow(u, lerp(1, 0.72, run)));
        pitch = lerp(toePitch, strikePitch, e) + run * 0.55 * Math.sin(Math.PI * u);
      }
      G[f + FOOT.X] = SIDE_SIGN[s] * stanceWidth;
      G[f + FOOT.Y] = y;
      G[f + FOOT.Z] = z;
      G[f + FOOT.PITCH] = pitch * amp;
    }

    const legForward = Math.cos(TAU * phase - 0.25); // +1: left leg ahead
    const stance = Math.cos(TAU * (phase - duty * 0.5)); // +1: weight on the left foot
    const bob = Math.cos(2 * TAU * (phase - duty * 0.5));
    const lean = this.leanSm;

    G[CH.HIP_X] = 0.022 * (1 - 0.6 * run) * stance * amp;
    G[CH.HIP_Y] = RIG.standHip - 0.012 - 0.03 * run - 0.012 * hunch + lerp(0.018, -0.04, run) * bob * amp;
    G[CH.HIP_Z] = 0.02 * run;
    G[CH.HIP_PITCH] = 0.05 + 0.11 * run + 0.05 * hunch + this.accelSm;
    G[CH.HIP_YAW] = -0.1 * legForward * amp;
    G[CH.HIP_ROLL] = 0.045 * (1 - 0.5 * run) * stance * amp + lean * 0.4;
    G[CH.SPINE_PITCH] = 0.04 + 0.07 * run + 0.08 * hunch;
    G[CH.SPINE_YAW] = 0.1 * legForward * amp;
    G[CH.SPINE_ROLL] = -0.04 * (1 - 0.5 * run) * stance * amp + lean * 0.3;
    G[CH.CHEST_PITCH] = 0.03 + 0.07 * run + 0.09 * hunch;
    const chestYaw = 0.09 * legForward * amp * (0.6 + 0.6 * run);
    G[CH.CHEST_YAW] = chestYaw;
    G[CH.CHEST_ROLL] = lean * 0.3;
    G[CH.HEAD_PITCH] = -0.05 - 0.1 * run + 0.06 * hunch;
    G[CH.HEAD_YAW] = -chestYaw * 0.9;
    G[CH.HEAD_ROLL] = -lean * 0.35;

    const swing = lerp(0.4, 0.75, run) * (0.7 + 0.3 * conf) * amp;
    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      const a = CH.ARM + s * ARM_STRIDE;
      // arms counter the legs: the left arm is back while the left leg is forward
      const back = legForward * sign;
      G[a + ARM.PITCH] = swing * back + 0.15 * run - 0.05 * hunch;
      G[a + ARM.ABDUCT] = 0.1 + 0.07 * run - 0.03 * hunch;
      G[a + ARM.TWIST] = 0.15 * run + 0.1 * hunch;
      G[a + ARM.ELBOW] = lerp(0.35, 1.45, run) + 0.3 * hunch * (1 - run) + (0.3 + 0.3 * run) * Math.max(0, -back) * amp;
      G[a + ARM.IK] = 0;
      G[a + ARM.HX] = sign * REST_HAND.x;
      G[a + ARM.HY] = REST_HAND.y;
      G[a + ARM.HZ] = REST_HAND.z;
    }
    G[CH.TILT] = 0;
  }

  private writeAction(F: Pose, action: BodyAction, t: number): void {
    const loco = this.loco;
    const footL = CH.FOOT;
    const footR = CH.FOOT + FOOT_STRIDE;
    const armR = CH.ARM + ARM_STRIDE;

    switch (action) {
      case 'lying':
        F.set(POSE_LYING);
        return;

      case 'wake': {
        if (t < 1.0) {
          // still… then the first small signs of life
          F.set(POSE_LYING);
          const u = smoothstep(0.45, 1.0, t);
          F[CH.HEAD_YAW] -= 0.18 * u;
          F[CH.HEAD_PITCH] -= 0.12 * u;
          F[armR + ARM.HY] += 0.035 * Math.sin(Math.PI * u);
          F[armR + ARM.HZ] -= 0.05 * u;
        } else if (t < 2.3) {
          const u = easeInOutCubic((t - 1.0) / 1.3);
          lerpPose(F, POSE_LYING, POSE_PUSH, u);
          // carry the "signs of life" offsets through so the hand-off is seamless
          const k = 1 - u;
          F[CH.HEAD_YAW] -= 0.18 * k;
          F[CH.HEAD_PITCH] -= 0.12 * k;
          F[armR + ARM.HZ] -= 0.05 * k;
        } else if (t < 2.55) {
          F.set(POSE_PUSH);
          F[CH.HIP_Y] += 0.008 * Math.sin(((t - 2.3) / 0.25) * Math.PI);
        } else if (t < 3.4) {
          const raw = (t - 2.55) / 0.85;
          const u = easeInOutCubic(raw);
          lerpPose(F, POSE_PUSH, POSE_KNEEL, u);
          // the left foot is drawn under the body and planted
          F[footL + FOOT.Y] += 0.07 * Math.sin(Math.PI * raw);
        } else if (t < 3.6) {
          F.set(POSE_KNEEL);
          F[CH.HEAD_PITCH] -= 0.06 * Math.sin(((t - 3.4) / 0.2) * Math.PI);
        } else if (t < 4.4) {
          const raw = (t - 3.6) / 0.8;
          const u = easeInOutCubic(raw);
          lerpPose(F, POSE_KNEEL, loco, u);
          const arc = Math.sin(Math.PI * raw);
          F[footR + FOOT.Y] += 0.09 * arc;
          F[CH.HIP_PITCH] += 0.14 * arc;
          F[CH.SPINE_PITCH] += 0.08 * arc;
        } else {
          F.set(loco);
        }
        return;
      }

      case 'inspect': {
        const R = this.reach;
        const P = this.params;
        R[armR + ARM.HX] = P.reachX;
        R[armR + ARM.HY] = P.reachY;
        R[armR + ARM.HZ] = P.reachZ;
        // crouch deeper for low things, stay taller for high ones
        const low = clamp01((0.75 - P.reachY) / 0.5);
        R[CH.HIP_Y] = lerp(0.74, 0.58, low);
        R[CH.HIP_PITCH] = lerp(0.2, 0.36, low);
        R[CH.SPINE_PITCH] = lerp(0.1, 0.22, low);
        if (t < 0.5) {
          lerpPose(F, loco, R, easeInOutCubic(t / 0.5));
        } else if (t < 1.1) {
          F.set(R);
          const touch = Math.sin(((t - 0.5) / 0.6) * Math.PI);
          F[armR + ARM.HZ] += 0.03 * touch;
          F[CH.HEAD_PITCH] += 0.05 * touch;
        } else {
          lerpPose(F, R, loco, easeInOutCubic(clamp01((t - 1.1) / 0.5)));
        }
        return;
      }

      case 'kneel': {
        // down 0.8 s · held 2.45 s · up 0.75 s
        const K = POSE_KNEEL_DOWN;
        if (t < 0.8) {
          const raw = t / 0.8;
          lerpPose(F, loco, K, easeInOutCubic(raw));
          // the left foot steps forward, the right slides back onto its toes
          const arc = Math.sin(Math.PI * raw);
          F[footL + FOOT.Y] += 0.055 * arc;
          F[footR + FOOT.Y] += 0.03 * arc;
        } else if (t < 3.25) {
          F.set(K);
          const breath = Math.sin((t - 0.8) * 1.5);
          F[CH.HIP_Y] += 0.006 * breath;
          F[CH.CHEST_PITCH] -= 0.015 * breath;
          F[CH.HEAD_PITCH] += 0.05 * Math.sin((t - 0.8) * 0.9);
        } else {
          const raw = clamp01((t - 3.25) / 0.75);
          lerpPose(F, K, loco, easeInOutCubic(raw));
          const arc = Math.sin(Math.PI * raw);
          F[footR + FOOT.Y] += 0.09 * arc;
          F[CH.HIP_PITCH] += 0.14 * arc;
          F[CH.SPINE_PITCH] += 0.08 * arc;
        }
        return;
      }

      case 'sit': {
        const S = POSE_SIT;
        if (t < SIT_DOWN) {
          lerpPose(F, loco, S, easeInOutCubic(t / SIT_DOWN));
        } else if (t < SIT_RISE_START) {
          F.set(S);
          const breath = Math.sin((t - SIT_DOWN) * 1.3);
          F[CH.HIP_Y] += 0.004 * breath;
          F[CH.CHEST_PITCH] -= 0.014 * breath;
          F[CH.HEAD_PITCH] += 0.06 * Math.sin((t - SIT_DOWN) * 0.5);
          F[CH.HEAD_YAW] += 0.35 * Math.sin((t - SIT_DOWN) * 0.23);
        } else {
          const raw = clamp01((t - SIT_RISE_START) / SIT_RISE);
          lerpPose(F, S, loco, easeInOutCubic(raw));
          F[CH.HIP_PITCH] += 0.18 * Math.sin(Math.PI * raw);
        }
        return;
      }

      case 'reach': {
        // up 0.7 s · held 1.5 s · down 0.8 s — stretching up on the toes toward something overhead
        const R = this.reach;
        const P = this.params;
        R.set(loco);
        R[CH.HIP_Y] += 0.05;
        R[CH.HIP_PITCH] -= 0.03;
        R[CH.SPINE_PITCH] -= 0.07;
        R[CH.CHEST_PITCH] -= 0.12;
        R[CH.CHEST_ROLL] -= 0.1;
        R[CH.CHEST_YAW] += 0.12;
        R[CH.HEAD_PITCH] = -0.5;
        R[CH.HEAD_YAW] = -0.12;
        R[footL + FOOT.PITCH] = 0.32;
        R[footR + FOOT.PITCH] = 0.4;
        R[CH.ARM + ARM.PITCH] = 0.12;
        R[CH.ARM + ARM.ABDUCT] = 0.3;
        R[CH.ARM + ARM.ELBOW] = 0.2;
        R[armR + ARM.IK] = 1;
        R[armR + ARM.HX] = P.reachX;
        R[armR + ARM.HY] = P.reachY;
        R[armR + ARM.HZ] = P.reachZ;
        if (t < 0.7) {
          lerpPose(F, loco, R, easeInOutCubic(t / 0.7));
        } else if (t < 2.2) {
          F.set(R);
          // small working motion of the hand, as if tying something off
          const u = t - 0.7;
          const work = Math.sin(Math.PI * clamp01(u / 1.5));
          F[armR + ARM.HX] += 0.022 * Math.sin(u * 9) * work;
          F[armR + ARM.HY] += 0.016 * Math.sin(u * 7 + 1) * work;
        } else {
          lerpPose(F, R, loco, easeInOutCubic(clamp01((t - 2.2) / 0.8)));
        }
        return;
      }

      case 'raise-hand': {
        // up 0.8 s · held 2 s · down 0.7 s — an open hand held out into the wind
        const R = this.reach;
        const P = this.params;
        R.set(loco);
        R[CH.CHEST_PITCH] -= 0.05;
        R[CH.CHEST_YAW] += 0.1;
        R[CH.HEAD_PITCH] -= 0.06;
        R[CH.HEAD_YAW] -= 0.14;
        R[armR + ARM.IK] = 1;
        R[armR + ARM.HX] = P.reachX;
        R[armR + ARM.HY] = P.reachY;
        R[armR + ARM.HZ] = P.reachZ;
        if (t < 0.8) {
          lerpPose(F, loco, R, easeInOutCubic(t / 0.8));
        } else if (t < 2.8) {
          F.set(R);
          // the hand rides the air a little
          const u = t - 0.8;
          const feel = Math.sin(Math.PI * clamp01(u / 2));
          const push = clamp(Math.hypot(P.windX, P.windZ) / 8, 0.25, 1);
          F[armR + ARM.HY] += 0.03 * Math.sin(u * 2.3) * feel * push;
          F[armR + ARM.HX] += 0.02 * Math.sin(u * 1.7 + 0.8) * feel * push;
          F[CH.HEAD_PITCH] -= 0.1 * feel;
        } else {
          lerpPose(F, R, loco, easeInOutCubic(clamp01((t - 2.8) / 0.7)));
        }
        return;
      }

      default:
        F.set(loco);
    }
  }

  /** Whole-body carriages. `F` is what the legs were doing: anything a carriage leaves alone comes from there. */
  private writeCarried(C: Pose, F: Pose, kind: Carriage): void {
    const P = this.params;
    const t = P.time;
    const L = CH.ARM;
    const R = CH.ARM + ARM_STRIDE;
    const fl = CH.FOOT;
    const fr = CH.FOOT + FOOT_STRIDE;
    const arms = (pitch: number, out: number, elbow: number, skew = 0): void => {
      for (const [a, s] of [[L, 1], [R, -1]] as const) {
        C[a + ARM.PITCH] = pitch + skew * s;
        C[a + ARM.ABDUCT] = out;
        C[a + ARM.TWIST] = 0;
        C[a + ARM.ELBOW] = elbow + skew * s * 0.5;
        C[a + ARM.IK] = 0;
      }
    };
    const feet = (lz: number, ly: number, rz: number, ry: number, pitch: number): void => {
      C[fl + FOOT.X] = 0.11;
      C[fl + FOOT.Z] = lz;
      C[fl + FOOT.Y] = ly;
      C[fl + FOOT.PITCH] = pitch;
      C[fr + FOOT.X] = -0.11;
      C[fr + FOOT.Z] = rz;
      C[fr + FOOT.Y] = ry;
      C[fr + FOOT.PITCH] = pitch;
    };
    C.set(F);
    if (kind === 'shove') {
      // both palms on the stone, legs still walking
      C[CH.HIP_Y] = F[CH.HIP_Y] - 0.12;
      C[CH.HIP_PITCH] = 0.46;
      C[CH.HIP_Z] = -0.12;
      C[CH.SPINE_PITCH] = 0.2;
      C[CH.HEAD_PITCH] = -0.18;
      arms(-1.62, 0.12, 0.42);
      return;
    }
    C[CH.HIP_YAW] = C[CH.HIP_ROLL] = C[CH.SPINE_YAW] = C[CH.SPINE_ROLL] = C[CH.CHEST_YAW] = C[CH.CHEST_ROLL] = 0;
    C[CH.HIP_X] = C[CH.HIP_Z] = 0;
    C[CH.HIP_Y] = RIG.standHip - 0.03;
    if (kind === 'glide') {
      C[CH.HIP_PITCH] = 0.34 + 0.04 * Math.sin(t * 1.6);
      C[CH.SPINE_PITCH] = 0.1;
      C[CH.CHEST_PITCH] = -0.12;
      C[CH.HEAD_PITCH] = -0.3;
      C[CH.HIP_ROLL] = 0.05 * Math.sin(t * 1.1);
      arms(0.34, 1.12 + 0.08 * Math.sin(t * 2.3), 0.28, 0.05 * Math.sin(t * 1.9));
      feet(-0.46, 0.2 + 0.04 * Math.sin(t * 2.1), -0.3, 0.34 + 0.04 * Math.sin(t * 2.1 + 1.5), 0.95);
    } else if (kind === 'hang') {
      C[CH.HIP_PITCH] = 0.16;
      C[CH.SPINE_PITCH] = -0.1;
      C[CH.CHEST_PITCH] = -0.12;
      C[CH.HEAD_PITCH] = -0.32;
      arms(-2.78, 0.16, 0.36, 0.12);
      feet(-0.34, 0.16, -0.16, 0.3 + 0.05 * Math.sin(t * 3), 0.9);
    } else if (kind === 'slide') {
      // sitting back into it, one hand trailing in the sand
      C[CH.HIP_Y] = 0.4;
      C[CH.HIP_Z] = -0.22;
      C[CH.HIP_PITCH] = -0.42 + 0.03 * Math.sin(t * 9);
      C[CH.SPINE_PITCH] = 0.3;
      C[CH.CHEST_PITCH] = 0.16;
      C[CH.HEAD_PITCH] = 0.02;
      arms(-0.35, 0.95 + 0.06 * Math.sin(t * 7), 0.5);
      C[R + ARM.PITCH] = 0.72;
      C[R + ARM.ABDUCT] = 0.5;
      C[R + ARM.ELBOW] = 0.18;
      feet(0.52, 0.02, 0.3, 0.02, -0.18);
    } else if (kind === 'fall') {
      C[CH.HIP_PITCH] = -0.5 + 0.12 * Math.sin(t * 3.1);
      C[CH.HIP_ROLL] = 0.3 * Math.sin(t * 2.3);
      C[CH.SPINE_PITCH] = 0.3;
      C[CH.HEAD_PITCH] = 0.25;
      arms(-1.5 + 0.9 * Math.sin(t * 8.5), 1 + 0.4 * Math.sin(t * 6.1), 0.55, 0.9 * Math.cos(t * 7.3));
      feet(0.34 * Math.sin(t * 7.2), 0.26, -0.34 * Math.sin(t * 7.2 + 0.7), 0.36, 0.5);
    } else if (kind === 'climb') {
      const k = P.climb;
      const over = smoothstep(0.45, 0.95, k);
      C[CH.HIP_PITCH] = lerp(0.06, 0.75, Math.sin(Math.PI * over));
      C[CH.HIP_Y] = lerp(RIG.standHip, 0.62, Math.sin(Math.PI * clamp01(k * 1.1)));
      C[CH.SPINE_PITCH] = 0.18 * Math.sin(Math.PI * k);
      C[CH.HEAD_PITCH] = lerp(-0.5, 0, over);
      arms(lerp(-2.7, 0.1, over), 0.18, lerp(0.3, 0.9, Math.sin(Math.PI * over)));
      feet(0.14, lerp(0.05, 0.36, Math.sin(Math.PI * clamp01(k * 1.35))), -0.06, 0.12 * Math.sin(Math.PI * k), 0.4 * (1 - over));
    }
  }

  // ---------------------------------------------------------------- apply

  private apply(F: Pose, upright: number): void {
    const rig = this.rig;
    const tiltAmount = 1 - upright;
    const heading = this.params.heading;
    const ch = Math.cos(heading);
    const sh = Math.sin(heading);

    // whole-body alignment to the ground plane (lying / getting up)
    if (tiltAmount > 0.001) {
      const n = this.normal;
      this.v1.set(n.x * ch - n.z * sh, n.y, n.x * sh + n.z * ch).normalize();
      this.q1.setFromUnitVectors(this.v2.set(0, 1, 0), this.v1);
      rig.tilt.quaternion.identity().slerp(this.q1, tiltAmount);
    } else {
      rig.tilt.quaternion.identity();
    }

    rig.hips.position.set(F[CH.HIP_X], F[CH.HIP_Y], F[CH.HIP_Z]);
    rig.hips.rotation.set(F[CH.HIP_PITCH], F[CH.HIP_YAW], F[CH.HIP_ROLL]);

    // --- keep both feet within reach: drop the hips rather than let a foot slide
    const qHips = rig.hips.quaternion;
    for (let s = 0; s < 2; s++) {
      const f = CH.FOOT + s * FOOT_STRIDE;
      const joint = this.v1.set(SIDE_SIGN[s] * RIG.hipHalf, 0, 0).applyQuaternion(qHips);
      const ankleY = F[f + FOOT.Y] + this.ankleHeight(F[f + FOOT.PITCH]);
      const dx = F[f + FOOT.X] - (F[CH.HIP_X] + joint.x);
      const dz = F[f + FOOT.Z] - (F[CH.HIP_Z] + joint.z);
      const hipMax = ankleY - joint.y + Math.sqrt(Math.max(LEG_MAX * LEG_MAX - dx * dx - dz * dz, 0.0004));
      if (F[CH.HIP_Y] > hipMax) F[CH.HIP_Y] = hipMax;
    }
    rig.hips.position.y = F[CH.HIP_Y];

    rig.spine.rotation.set(F[CH.SPINE_PITCH], F[CH.SPINE_YAW], F[CH.SPINE_ROLL]);
    rig.chest.rotation.set(F[CH.CHEST_PITCH], F[CH.CHEST_YAW], F[CH.CHEST_ROLL]);
    rig.head.rotation.set(F[CH.HEAD_PITCH], F[CH.HEAD_YAW], F[CH.HEAD_ROLL]);

    const lie = smoothstep(0.75, 1, tiltAmount);

    // --- legs
    const qInv = this.qInv.copy(qHips).invert();
    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      const f = CH.FOOT + s * FOOT_STRIDE;
      const pitch = F[f + FOOT.PITCH];
      const target = this.v1
        .set(F[f + FOOT.X] - F[CH.HIP_X], F[f + FOOT.Y] + this.ankleHeight(pitch) - F[CH.HIP_Y], F[f + FOOT.Z] - F[CH.HIP_Z])
        .applyQuaternion(qInv);
      const root = this.v2.set(sign * RIG.hipHalf, 0, 0);
      const pole = this.pole.set(sign * (0.12 + 1.6 * lie), 0, 1 - 0.9 * lie).normalize();
      const upLeg = rig.upLeg[s];
      const bend = solveTwoBone(root, target, pole, RIG.upLeg, RIG.lowLeg, 1, upLeg.quaternion);
      rig.lowLeg[s].rotation.set(bend, 0, 0);

      // foot: flat to the slope when planted, pitched by the gait otherwise
      const contact = (1 - clamp01((F[f + FOOT.Y] - this.ground[s] * upright) / 0.1)) * upright;
      this.euler.set(pitch + this.slopePitch * contact, 0, this.slopeRoll * contact, 'ZXY');
      const desired = this.q1.setFromEuler(this.euler);
      const chain = this.q2.copy(qHips).multiply(upLeg.quaternion).multiply(rig.lowLeg[s].quaternion);
      rig.foot[s].quaternion.copy(chain.invert()).multiply(desired);
    }

    // --- arms
    const qChest = this.qChest.copy(qHips).multiply(rig.spine.quaternion).multiply(rig.chest.quaternion);
    this.chestOrigin
      .set(0, RIG.chestOffset, 0)
      .applyQuaternion(rig.spine.quaternion)
      .add(this.v1.set(0, RIG.spineOffset, 0))
      .applyQuaternion(qHips)
      .add(rig.hips.position);
    qInv.copy(qChest).invert();

    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      const a = CH.ARM + s * ARM_STRIDE;
      const upArm = rig.upArm[s];
      this.euler.set(F[a + ARM.PITCH], -sign * F[a + ARM.TWIST], sign * F[a + ARM.ABDUCT], 'XZY');
      const q = upArm.quaternion.setFromEuler(this.euler);
      let elbow = Math.max(0, F[a + ARM.ELBOW]);
      const root = this.v2.set(sign * RIG.shoulderX, RIG.shoulderY, 0);

      const ik = clamp01(F[a + ARM.IK]);
      if (ik > 0.001) {
        const target = this.v1.set(F[a + ARM.HX], F[a + ARM.HY], F[a + ARM.HZ]).sub(this.chestOrigin).applyQuaternion(qInv);
        const pole = this.pole.set(sign * (0.6 + 0.5 * lie), -0.35, -0.75 + 0.5 * lie).normalize();
        const bend = solveTwoBone(root, target, pole, RIG.upArm, RIG.lowArm, -1, this.q1);
        q.slerp(this.q1, ik);
        elbow = lerp(elbow, bend, ik);
      }

      const shield = this.shieldW[s];
      if (shield > 0.001) {
        // forearm across the visor, elbow out
        const target = this.v1.set(sign * 0.06, RIG.neckOffset + RIG.helmetY + 0.035, 0.235);
        const pole = this.pole.set(sign * 0.8, -0.55, 0.15).normalize();
        const bend = solveTwoBone(root, target, pole, RIG.upArm, RIG.lowArm, -1, this.q1);
        const w = shield * shield * (3 - 2 * shield);
        q.slerp(this.q1, w);
        elbow = lerp(elbow, bend, w);
      }
      rig.lowArm[s].rotation.set(-elbow, 0, 0);
    }
  }

  /** Ankle height above the sole's contact point for a given foot pitch (heel-rise / heel-strike). */
  private ankleHeight(pitch: number): number {
    if (pitch >= 0) return RIG.ankle + RIG.ball * Math.sin(Math.min(pitch, Math.PI));
    return RIG.ankle + RIG.heel * Math.sin(Math.min(-pitch, 1.2));
  }

  // ------------------------------------------------------ secondary motion

  private animateCoat(dt: number, F: Pose, speed: number, snap: boolean): void {
    const P = this.params;
    const airX = P.windX;
    const airZ = P.windZ - speed;
    const airSpeed = Math.hypot(airX, airZ);
    const flutter = clamp01(airSpeed / 5);
    const footLZ = F[CH.FOOT + FOOT.Z] - F[CH.HIP_Z];
    const footRZ = F[CH.FOOT + FOOT_STRIDE + FOOT.Z] - F[CH.HIP_Z];
    const upright = 1 - clamp01(F[CH.TILT]);
    const panels = this.rig.panels;
    for (let i = 0; i < panels.length; i++) {
      const panel = panels[i];
      const az = panel.azimuth;
      const push = airX * Math.sin(az) + airZ * Math.cos(az);
      let target = panel.rest + clamp(push * 0.05, -0.1, 0.75) * upright;
      // thighs push the panels they swing into
      const footZ = az > 0 ? footLZ : footRZ;
      const absAz = Math.abs(az);
      if (absAz < 1.0) target = Math.max(target, footZ * 1.5 * upright);
      else if (absAz > 2.0 && absAz < 3.0) target = Math.max(target, -footZ * 0.9 * upright);
      target += 0.035 * Math.sin(P.time * (7.5 + i * 0.9) + i * 2.1) * flutter * upright;
      // lying face down: the front of the coat is pinned flat under the body
      if (absAz < 1.6) target *= upright;
      target = clamp(target, 0, 1.15);
      panel.flare = snap ? target : damp(panel.flare, target, 9, dt);
      panel.group.rotation.x = -panel.flare;
    }
  }

  private animateAntenna(dt: number, speed: number, snap: boolean): void {
    const P = this.params;
    // rest: raked back; bends further with speed and with the wind
    const targetX = -0.14 - clamp(speed * 0.035, 0, 0.25) + clamp(P.windZ * 0.02, -0.25, 0.25) - this.accelSm * 1.5;
    const targetZ = clamp(-P.windX * 0.02, -0.25, 0.25) - this.leanSm * 0.8;
    if (snap) {
      this.antennaX = targetX;
      this.antennaZ = targetZ;
      this.antennaVX = 0;
      this.antennaVZ = 0;
    } else {
      const stiffness = 90;
      const damping = 5;
      this.antennaVX += (-stiffness * (this.antennaX - targetX) - damping * this.antennaVX) * dt;
      this.antennaVZ += (-stiffness * (this.antennaZ - targetZ) - damping * this.antennaVZ) * dt;
      this.antennaX = clamp(this.antennaX + this.antennaVX * dt, -0.9, 0.6);
      this.antennaZ = clamp(this.antennaZ + this.antennaVZ * dt, -0.7, 0.7);
    }
    this.rig.antenna.rotation.set(this.antennaX, 0, this.antennaZ);
  }
}
