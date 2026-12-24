import { media } from '../media.js';

const { still, loop } = media('sunlit-signs');
const W = [800, 1600, 2160];

export default {
  slug: 'sunlit-signs',
  title: 'Sunlit Signs',
  group: 'Scene',
  category: 'Two lighting scenes',
  role: 'Modelling, foliage, lighting and rendering',
  note: 'Two old road signs, and the sun coming through the leaves.',
  description:
    'Two small scenes about light. One sign hangs in the shade with evening sun breaking through behind it; the other sits in the grass by the coast on a clear day. The rust, the leaves and the flowers are all modelled in Blender.',
  accent: '#ff8d5c',
  thumbnail: '/projects/sunlit-signs/slow-down-1600.webp',
  tile: { from: '/projects/sunlit-signs/slow-down-2160.webp', ratio: 4 / 5, clip: '/projects/sunlit-signs/slow-down.mp4' },
  cover: still('slow-down', 4 / 5, 'A rusty red Slow Down sign among dark leaves with low sun behind it', undefined, W),
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE']],
  pieces: [
    {
      title: 'Slow down, to the sea',
      rows: [[
        still('slow-down', 4 / 5, 'A rusty red Slow Down sign among dark leaves with low sun behind it', 'Slow Down', W),
        still('to-the-sea', 4 / 5, 'A blue To The Sea sign in long grass with poppies and cornflowers, sun glinting off its corner', 'To The Sea', W),
      ]],
    },
    {
      title: 'In motion',
      rows: [[loop('slow-down', 4 / 5, 'The camera drifts past the Slow Down sign while the leaves move', 'Slow Down, 8 seconds')]],
    },
  ],
};
