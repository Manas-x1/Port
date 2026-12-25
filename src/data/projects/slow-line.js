import { media } from '../media.js';

const { still, loop } = media('slow-line');
const W = [800, 1600, 2160];
const scene = still('scene', 9 / 16, 'A red toy steam train on a record player whose record is a tiny village with lavender fields', undefined, W);

export default {
  slug: 'slow-line',
  title: 'Slow Line',
  group: 'Scene',
  category: 'Looping scene',
  role: 'Modelling, animation, lighting and rendering',
  note: 'Next stop, side B.',
  description:
    'A toy railway runs round a record player. The record is the landscape, with a village, a river and lavender fields on it, and the tone arm rests on the last carriage of the train. Built and lit in Blender like a small model on a windowsill.',
  accent: '#ff6a55',
  thumbnail: '/projects/slow-line/post-1600.webp',
  // Cut from the tall picture at the same place as the clip, so nothing jumps when it starts to play
  tile: { from: '/projects/slow-line/card.webp', ratio: 4 / 5, clip: '/projects/slow-line/card.mp4' },
  cover: scene,
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Loop', '10 seconds']],
  pieces: [
    {
      title: 'The loop',
      text: 'The record turns, so the village travels and the train stays under the needle.',
      rows: [[
        loop('loop', 9 / 16, 'The village turns on the record while the red train keeps its place under the tone arm'),
        still('post', 4 / 5, 'A closer view of the train, the station and the clock tower', undefined, W),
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
