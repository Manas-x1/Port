/**
 * roverControls.js — every control of the rover's Blender rig, in the groups the page shows, and what each one moves.
 * Values are 0 to 1, or -1 to 1 where the rig's slider goes both ways; the arm is in metres and degrees.
 */
const pairs = (make) => [...make('L', 'left', 1), ...make('R', 'right', -1)];
const deg = (label, lo, hi) => ({ label, min: lo, max: hi, step: 1, unit: '°', pace: 70 });
const metres = (label, lo, hi) => ({ label, min: lo, max: hi, step: 0.01, unit: ' m', pace: 0.55 });
const part = (label, seconds) => ({ label, min: 0, max: 1, step: 0.01, pace: 1 / seconds });
const lift = (label) => ({ label, min: -0.14, max: 0.14, step: 0.005, unit: ' m', pace: 0.3 });

const side = (s, word, az) => ({
  name: `${word[0].toUpperCase()}${word.slice(1)} side`,
  view: { az, el: 9, far: 12.6, at: [0.2, 1.6, 0] },
  controls: { [`ladder${s}`]: part('Ladder', 3.2), [`hatch${s}`]: part('Hatch', 2), [`containers${s}`]: part('Containers', 3) },
});

export const GROUPS = [
  {
    name: 'Wheels',
    view: { az: 42, el: 24, far: 14, at: [0, 0.9, 0] },
    controls: {
      steer: { label: 'Steer', min: -1, max: 1, step: 0.01, pace: 2.4, flip: true },
      crab: { label: 'Crab', min: -1, max: 1, step: 0.01, pace: 2.4, flip: true },
      drive: { label: 'Drive', min: -1, max: 1, step: 0.01, springs: true },
    },
  },
  {
    name: 'Suspension',
    view: { az: 24, el: 5, far: 11, at: [0, 0.95, 0.4] },
    controls: { FL: lift('Front left'), FR: lift('Front right'), ML: lift('Middle left'), MR: lift('Middle right'), RL: lift('Back left'), RR: lift('Back right') },
  },
  { name: 'Ramp', view: { az: -62, el: 14, far: 13, at: [-2.6, 1.2, 0] }, controls: { ramp: part('Ramp', 3.5), tray: part('Cargo tray', 2) } },
  side('L', 'left', 165),
  side('R', 'right', 15),
  {
    name: 'Arm',
    view: { az: 60, el: 12, far: 7, at: [4.1, 1.05, 0.3] },
    controls: {
      armX: metres('Reach', 3.94, 5.4), armY: metres('Sideways', -1.9, 0.9), armZ: metres('Height', 0.35, 2.3),
      armTurn: deg('Hand turn', -120, 120), armTilt: deg('Hand tilt', -120, 120), armRoll: deg('Hand roll', -120, 120), grip: part('Gripper', 0.8),
    },
  },
  {
    name: 'Roof',
    view: { az: 58, el: 24, far: 11, at: [0.2, 3.1, 0] },
    controls: {
      mast: part('Mast', 2.6), mastTurn: deg('Camera turn', -170, 170), mastTilt: deg('Camera tilt', -60, 60),
      dishTurn: deg('Dish turn', -180, 180), dishTilt: deg('Dish tilt', -75, 75), solar: part('Solar wings', 4),
      lamps: { label: 'Lamp tilt', min: -1, max: 1, step: 0.01, pace: 1.4 },
    },
  },
];

export const CONTROLS = Object.assign({}, ...GROUPS.map((g) => g.controls));

/** Everything folded away, as the rover starts */
export const HOME = { ...Object.fromEntries(Object.keys(CONTROLS).map((k) => [k, 0])), armX: 3.94, armY: -0.3, armZ: 1.19 };

/** "Open it up" */
export const OPEN = {
  ramp: 1, tray: 1, ladderL: 1, ladderR: 1, hatchL: 1, hatchR: 1, containersL: 1, containersR: 1, solar: 1, mast: 1, mastTurn: -73, mastTilt: 7,
  dishTurn: 80, dishTilt: 43, armX: 4.8, armY: -0.52, armZ: 0.85, armTilt: 90, grip: 1,
};

/** What would drag on the ground: folded before the rover rolls */
export const LOW = ['ramp', 'tray', 'ladderL', 'ladderR', 'hatchL', 'hatchR'];

/** Safety, as in the rig: the first needs the second open first */
export const NEEDS = { tray: ['ramp', 0.85, 1], hatchL: ['ladderL', 0.3, 0.5], hatchR: ['ladderR', 0.3, 0.5] };

/** Which part moves, along or about which axis, for which control, by how much, over which share of the slider */
export const MOVES = [
  ['ramp', 'ry', 'ramp', -128, 0, 0.55], ['ramp_extension', 'ry', 'ramp', -180, 0.5, 1], ['cargo_tray', 'x', 'tray', -1.15, 0, 1],
  ...pairs((s, _, k) => [
    [`hatch_${s}`, 'rz', `hatch${s}`, -112 * k, 0, 1],
    [`ladder_upper_${s}`, 'rx', `ladder${s}`, -170 * k, 0, 0.5], [`ladder_lower_${s}`, 'rx', `ladder${s}`, -180 * k, 0.45, 0.8], [`ladder_foot_${s}`, 'z', `ladder${s}`, -0.27, 0.78, 1],
    ...[1, 2, 3, 4].map((n) => [`container_${n}_${s}_door`, 'rx', `containers${s}`, -88 * k, 0.18 * (n - 1), 0.46 + 0.18 * (n - 1)]),
  ]),
  ['solar_wing_L', 'rx', 'solar', -176, 0, 0.9], ['solar_wing_R', 'rx', 'solar', 176, 0.1, 1],
  ['mast_stage_1', 'z', 'mast', 0.48, 0, 0.55], ['mast_stage_2', 'z', 'mast', 0.48, 0.5, 1],
  ['arm_jaw_A', 'x', 'grip', -0.035, 0, 1], ['arm_jaw_B', 'x', 'grip', 0.035, 0, 1],
  // These follow their slider one to one
  ['mast_pan', 'rz', 'mastTurn'], ['mast_head', 'ry', 'mastTilt'], ['dish_pan', 'rz', 'dishTurn'], ['dish', 'ry', 'dishTilt'], ['light_bar', 'ry', 'lamps', 35],
];
