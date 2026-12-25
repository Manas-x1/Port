import { media } from '../media.js';

const { still, loop } = media('two-skies');
const W = [800, 1600, 2160];
const scene = still('scene', 9 / 16, 'A sunny seaside town below and a night town hanging upside down above it, with two kites tangled between them', undefined, W);

export default {
  slug: 'two-skies',
  title: 'Two Skies',
  group: 'Scene',
  category: 'Looping scene',
  role: 'Modelling, animation, lighting and rendering',
  note: 'Two towns, two kites, one tangled string.',
  description:
    'One town stands in the day and another hangs above it in the night. A child on each side flies a kite into the other sky, and the tails meet in the middle. It looks like a flat illustration, but everything in it is a 3D model.',
  accent: '#ff7a5c',
  thumbnail: '/projects/two-skies/post-1600.webp',
  // Cut from the tall picture at the same place as the clip, so nothing jumps when it starts to play
  tile: { from: '/projects/two-skies/card.webp', ratio: 4 / 5, clip: '/projects/two-skies/card.mp4' },
  cover: scene,
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Loop', '10 seconds']],
  pieces: [
    {
      title: 'The loop',
      text: 'The kites pull at each other while boats, birds and washing move around them.',
      rows: [[
        loop('loop', 9 / 16, 'Two kites sway between the day town and the upside-down night town'),
        still('post', 4 / 5, 'A closer view of the two kites with their tails knotted together', undefined, W),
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
