import { media } from '../media.js';

const { still } = media('lunar-rover');

export default {
  slug: 'lunar-rover',
  title: 'Lunar Rover',
  group: 'Blender model',
  category: '3D model made in Blender',
  role: 'Design, modelling, rigging, materials and rendering',
  note: 'Six wheels, a glass nose and a ramp at the back.',
  description:
    'A six-wheeled Moon rover built in Blender. Everything on it works: the wheels steer and ride over bumps, the ramp folds down, the hatches, ladders and side containers open, and the solar wings unfold. The same rover drives through my short film Hollow.',
  accent: '#f0765a',
  thumbnail: '/projects/lunar-rover/front-1600.webp',
  tile: { from: '/projects/lunar-rover/front-2400.webp', ratio: 16 / 9 },
  cover: still('front', 16 / 9, 'A white six-wheeled rover with a glass nose and lit headlamps on the Moon'),
  facts: [['Software', 'Blender'], ['Render engine', 'Cycles'], ['Size of the model', '327,252 triangles'], ['Rig', '101 bones, 3 animations']],
  pieces: [
    {
      title: 'The glass nose',
      rows: [[still('nose', 16 / 9, 'Close view of the glass nose, its white frame and the seats inside')]],
    },
    {
      title: 'Opened up',
      text: 'With the ramp down, the cargo tray out, the containers open and the solar wings spread.',
      rows: [
        [still('rear', 16 / 9, 'The rover from behind with its ramp down and side containers open')],
        [still('side', 16 / 9, 'The open side door with its ladder down and the stores inside', 'Side door'), still('top', 16 / 9, 'The opened rover from above, with its solar wings spread', 'Above')],
      ],
    },
    {
      title: 'Wheels and suspension',
      rows: [[still('under', 16 / 9, 'The wheels, springs and suspension arms, seen from low on the ground')]],
    },
  ],
};
