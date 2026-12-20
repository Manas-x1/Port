/**
 * Pose — a flat array of animation channels for the explorer rig.
 * OWNER: Gameplay.
 *
 * Every animation layer (idle, gait, wake, inspect…) writes one of these and
 * layers are blended channel-by-channel, so nothing ever pops. Legs are always
 * solved by IK from the foot channels; arms are FK angles that can cross-fade
 * to IK hand targets (`ARM*_IK`).
 *
 * All positions are in "tilt space": the player root's frame (forward +Z, the
 * figure's left +X), y = 0 on the ground under the root.
 */
import { RIG } from './ExplorerRig';

export const CH = {
  HIP_X: 0,
  HIP_Y: 1,
  HIP_Z: 2,
  HIP_PITCH: 3,
  HIP_YAW: 4,
  HIP_ROLL: 5,
  SPINE_PITCH: 6,
  SPINE_YAW: 7,
  SPINE_ROLL: 8,
  CHEST_PITCH: 9,
  CHEST_YAW: 10,
  CHEST_ROLL: 11,
  HEAD_PITCH: 12,
  HEAD_YAW: 13,
  HEAD_ROLL: 14,
  /** Arm block (8 channels) for the left arm; the right arm follows at +ARM_STRIDE. */
  ARM: 15,
  /** Foot block (4 channels) for the left foot; the right foot follows at +FOOT_STRIDE. */
  FOOT: 31,
  /** 1 = body aligned to the ground plane (lying), 0 = upright. */
  TILT: 39,
  COUNT: 40,
} as const;

export const ARM_STRIDE = 8;
/** Offsets inside an arm block. */
export const ARM = {
  /** Shoulder swing: negative = forward. */
  PITCH: 0,
  /** Abduction: positive = away from the body. */
  ABDUCT: 1,
  /** Twist about the upper arm: positive = elbow plane turned inward. */
  TWIST: 2,
  /** Elbow flexion, >= 0. */
  ELBOW: 3,
  /** 0 = FK angles above, 1 = IK toward the wrist target below. */
  IK: 4,
  HX: 5,
  HY: 6,
  HZ: 7,
} as const;

export const FOOT_STRIDE = 4;
/** Offsets inside a foot block. */
export const FOOT = {
  X: 0,
  /** Height of the SOLE above the ground. */
  Y: 1,
  Z: 2,
  /** Positive = toes down / heel up. */
  PITCH: 3,
} as const;

export type Pose = Float32Array;

export const createPose = (): Pose => new Float32Array(CH.COUNT);

export function lerpPose(out: Pose, a: Pose, b: Pose, t: number): Pose {
  for (let i = 0; i < CH.COUNT; i++) out[i] = a[i] + (b[i] - a[i]) * t;
  return out;
}

const armL = CH.ARM;
const armR = CH.ARM + ARM_STRIDE;
const footL = CH.FOOT;
const footR = CH.FOOT + FOOT_STRIDE;

/** Neutral hanging-hand wrist positions, so IK targets blend from somewhere sensible. */
export const REST_HAND = { x: 0.27, y: 0.76, z: 0.03 } as const;

function basePose(): Pose {
  const p = createPose();
  p[CH.HIP_Y] = RIG.standHip;
  p[armL + ARM.ABDUCT] = 0.1;
  p[armR + ARM.ABDUCT] = 0.1;
  p[armL + ARM.ELBOW] = 0.25;
  p[armR + ARM.ELBOW] = 0.25;
  p[armL + ARM.HX] = REST_HAND.x;
  p[armL + ARM.HY] = REST_HAND.y;
  p[armL + ARM.HZ] = REST_HAND.z;
  p[armR + ARM.HX] = -REST_HAND.x;
  p[armR + ARM.HY] = REST_HAND.y;
  p[armR + ARM.HZ] = REST_HAND.z;
  p[footL + FOOT.X] = 0.105;
  p[footR + FOOT.X] = -0.105;
  return p;
}

/** Face down in the sand beside the wreck: one arm flung forward, one folded by the helmet, one knee drawn out. */
export const POSE_LYING: Pose = (() => {
  const p = basePose();
  p[CH.HIP_X] = 0;
  p[CH.HIP_Y] = 0.145;
  p[CH.HIP_Z] = 0.08;
  p[CH.HIP_PITCH] = 1.5;
  p[CH.SPINE_PITCH] = -0.05;
  p[CH.CHEST_PITCH] = -0.08;
  p[CH.HEAD_PITCH] = 0.15;
  p[CH.HEAD_YAW] = 0.95;

  p[armL + ARM.IK] = 1;
  p[armL + ARM.HX] = 0.4;
  p[armL + ARM.HY] = 0.07;
  p[armL + ARM.HZ] = 0.62;
  p[armR + ARM.IK] = 1;
  p[armR + ARM.HX] = -0.27;
  p[armR + ARM.HY] = 0.07;
  p[armR + ARM.HZ] = 0.96;

  p[footL + FOOT.X] = 0.12;
  p[footL + FOOT.Y] = 0;
  p[footL + FOOT.Z] = -0.74;
  p[footL + FOOT.PITCH] = 2.6;
  p[footR + FOOT.X] = -0.2;
  p[footR + FOOT.Y] = 0;
  p[footR + FOOT.Z] = -0.64;
  p[footR + FOOT.PITCH] = 2.4;
  p[CH.TILT] = 1;
  return p;
})();

/** Propped on both hands, chest off the ground, toes dug in. */
export const POSE_PUSH: Pose = (() => {
  const p = basePose();
  p[CH.HIP_Y] = 0.26;
  p[CH.HIP_Z] = 0.0;
  p[CH.HIP_PITCH] = 1.0;
  p[CH.SPINE_PITCH] = -0.12;
  p[CH.CHEST_PITCH] = -0.15;
  p[CH.HEAD_PITCH] = -0.4;
  p[CH.HEAD_YAW] = 0.25;

  p[armL + ARM.IK] = 1;
  p[armL + ARM.HX] = 0.27;
  p[armL + ARM.HY] = 0.07;
  p[armL + ARM.HZ] = 0.44;
  p[armR + ARM.IK] = 1;
  p[armR + ARM.HX] = -0.25;
  p[armR + ARM.HY] = 0.07;
  p[armR + ARM.HZ] = 0.4;

  p[footL + FOOT.X] = 0.12;
  p[footL + FOOT.Z] = -0.77;
  p[footL + FOOT.PITCH] = 1.45;
  p[footR + FOOT.X] = -0.14;
  p[footR + FOOT.Z] = -0.75;
  p[footR + FOOT.PITCH] = 1.45;
  p[CH.TILT] = 0.6;
  return p;
})();

/** Half kneeling: left foot planted, right knee down, left hand on the knee. */
export const POSE_KNEEL: Pose = (() => {
  const p = basePose();
  p[CH.HIP_Y] = 0.5;
  p[CH.HIP_Z] = -0.05;
  p[CH.HIP_PITCH] = 0.22;
  p[CH.SPINE_PITCH] = 0.12;
  p[CH.CHEST_PITCH] = 0.1;
  p[CH.HEAD_PITCH] = -0.2;
  p[CH.HEAD_YAW] = -0.2;

  p[armL + ARM.IK] = 1;
  p[armL + ARM.HX] = 0.12;
  p[armL + ARM.HY] = 0.56;
  p[armL + ARM.HZ] = 0.36;
  p[armR + ARM.IK] = 0;
  p[armR + ARM.PITCH] = 0.12;
  p[armR + ARM.ABDUCT] = 0.14;
  p[armR + ARM.ELBOW] = 0.35;
  p[armR + ARM.HX] = -0.25;
  p[armR + ARM.HY] = 0.07;
  p[armR + ARM.HZ] = 0.4;

  p[footL + FOOT.X] = 0.11;
  p[footL + FOOT.Z] = 0.3;
  p[footL + FOOT.PITCH] = 0;
  p[footR + FOOT.X] = -0.11;
  p[footR + FOOT.Z] = -0.55;
  p[footR + FOOT.PITCH] = 1.35;
  p[CH.TILT] = 0.2;
  return p;
})();

/** Down on one knee, upright, head slightly bowed — the held pose of the `kneel` action (no ground tilt). */
export const POSE_KNEEL_DOWN: Pose = (() => {
  const p = basePose();
  p[CH.HIP_Y] = 0.5;
  p[CH.HIP_Z] = -0.05;
  p[CH.HIP_PITCH] = 0.2;
  p[CH.SPINE_PITCH] = 0.1;
  p[CH.CHEST_PITCH] = 0.08;
  p[CH.HEAD_PITCH] = 0.14;

  p[armL + ARM.IK] = 1;
  p[armL + ARM.HX] = 0.12;
  p[armL + ARM.HY] = 0.56;
  p[armL + ARM.HZ] = 0.36;
  p[armR + ARM.PITCH] = 0.1;
  p[armR + ARM.ABDUCT] = 0.12;
  p[armR + ARM.ELBOW] = 0.3;

  p[footL + FOOT.X] = 0.11;
  p[footL + FOOT.Z] = 0.3;
  p[footR + FOOT.X] = -0.11;
  p[footR + FOOT.Z] = -0.55;
  p[footR + FOOT.PITCH] = 1.35;
  return p;
})();

/** Sitting on the ground, knees drawn up, hands resting on them — the idle rest pose. */
export const POSE_SIT: Pose = (() => {
  const p = basePose();
  p[CH.HIP_Y] = 0.23;
  p[CH.HIP_Z] = -0.16;
  p[CH.HIP_PITCH] = -0.12;
  p[CH.SPINE_PITCH] = 0.22;
  p[CH.CHEST_PITCH] = 0.14;
  p[CH.HEAD_PITCH] = -0.08;

  p[armL + ARM.IK] = 1;
  p[armL + ARM.HX] = 0.17;
  p[armL + ARM.HY] = 0.5;
  p[armL + ARM.HZ] = 0.3;
  p[armR + ARM.IK] = 1;
  p[armR + ARM.HX] = -0.17;
  p[armR + ARM.HY] = 0.5;
  p[armR + ARM.HZ] = 0.3;

  p[footL + FOOT.X] = 0.15;
  p[footL + FOOT.Z] = 0.44;
  p[footR + FOOT.X] = -0.15;
  p[footR + FOOT.Z] = 0.4;
  return p;
})();

/** Crouched reach for `inspect`. The right-hand target is overwritten per use. */
export const POSE_REACH: Pose = (() => {
  const p = basePose();
  p[CH.HIP_Y] = 0.64;
  p[CH.HIP_Z] = 0.03;
  p[CH.HIP_PITCH] = 0.32;
  p[CH.SPINE_PITCH] = 0.2;
  p[CH.CHEST_PITCH] = 0.15;
  p[CH.CHEST_YAW] = 0.2;
  p[CH.HEAD_PITCH] = 0.08;
  p[CH.HEAD_YAW] = -0.12;

  p[armL + ARM.PITCH] = -0.3;
  p[armL + ARM.ABDUCT] = 0.16;
  p[armL + ARM.ELBOW] = 0.9;
  p[armR + ARM.IK] = 1;
  p[armR + ARM.HX] = -0.08;
  p[armR + ARM.HY] = 0.66;
  p[armR + ARM.HZ] = 0.6;

  p[footL + FOOT.X] = 0.11;
  p[footL + FOOT.Z] = 0.24;
  p[footR + FOOT.X] = -0.11;
  p[footR + FOOT.Z] = -0.26;
  p[footR + FOOT.PITCH] = 0.5;
  return p;
})();

/** Approximate right-shoulder position in the reach pose (tilt space) — used to clamp the hand target to arm's length. */
export const REACH_SHOULDER = { x: -0.2, y: 0.99, z: 0.25 } as const;

/** Approximate right-shoulder position while standing tall (tilt space) — for `reach` and `raise-hand`. */
export const STAND_SHOULDER = { x: -0.2, y: RIG.standHip + RIG.spineOffset + RIG.chestOffset + RIG.shoulderY + 0.03, z: 0.02 } as const;
