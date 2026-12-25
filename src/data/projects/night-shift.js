import { media } from '../media.js';

const { still, loop } = media('night-shift');
const W = [800, 1600, 2160];
const scene = still('scene', 9 / 16, 'A giant moss-covered robot sitting in dark water at night, a small lantern-lit noodle stall in its arms', undefined, W);

export default {
  slug: 'night-shift',
  title: 'Night Shift',
  group: 'Scene',
  category: 'Looping scene',
  role: 'Modelling, animation, lighting and rendering',
  note: 'The robot retired. The noodle stall did not.',
  description:
    'A giant robot sits in a flooded city, overgrown with moss, holding a noodle stall in its arms. It is raining, the lanterns are on, and somebody has rowed over for dinner. The whole scene was made in Blender.',
  accent: '#ff8f52',
  thumbnail: '/projects/night-shift/post-1600.webp',
  // Cut from the tall picture at the same place as the clip, so nothing jumps when it starts to play
  tile: { from: '/projects/night-shift/card.webp', ratio: 4 / 5, clip: '/projects/night-shift/card.mp4' },
  cover: scene,
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Loop', '10 seconds']],
  pieces: [
    {
      title: 'The loop',
      text: 'Rain falls, steam rises from the stall, and now and then the robot blinks.',
      rows: [[
        loop('loop', 9 / 16, 'Rain falls on the robot and the water while its eye closes and opens'),
        still('post', 4 / 5, 'A closer view of the robot, the stall and the rowing boat', undefined, W),
      ]],
    },
    {
      title: 'Before and after',
      compare: {
        final: scene,
        grey: still('grey', 9 / 16, 'The same view as a plain grey 3D model', undefined, [800, 1600]),
        ratio: 9 / 16,
      },
    },
  ],
};
