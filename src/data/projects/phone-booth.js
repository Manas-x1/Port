import { media } from '../media.js';

const { still, loop } = media('phone-booth');
const W = [800, 1600, 2160];

export default {
  slug: 'phone-booth',
  title: 'Phone Booth',
  group: 'Scene',
  category: 'Animated scene and Gaussian splat',
  role: 'Modelling, animation, lighting and rendering',
  note: 'A phone booth on an empty beach, made twice.',
  description:
    'A lit phone booth stands on a beach at dusk with a few gulls on its roof. The first version is an animated 3D scene with a painted look. The second is the same booth rebuilt out of 661,431 Gaussian splats, which blow away in the wind and come back together.',
  accent: '#ff6f7d',
  thumbnail: '/projects/phone-booth/booth-1600.webp',
  tile: { from: '/projects/phone-booth/booth-2160.webp', ratio: 4 / 5, clip: '/projects/phone-booth/loop.mp4' },
  cover: still('booth', 4 / 5, 'A lit red-topped phone booth on a beach at dusk, gulls on its roof', undefined, W),
  facts: [['Software', 'Blender 5.3'], ['Render engine', 'EEVEE'], ['Splats', '661,431']],
  pieces: [
    {
      title: 'Two versions',
      text: 'The splats were fitted inside Blender from eight angles of the 3D scene. No neural network was trained for it.',
      rows: [[
        loop('loop', 4 / 5, 'The painted phone booth scene: grass moves in the wind and gulls shift on the roof', 'Animated 3D scene'),
        loop('splats', 4 / 5, 'The splat version of the booth scattering into the dark and rebuilding itself', 'Gaussian splats'),
      ]],
    },
    {
      title: 'Before and after',
      compare: {
        final: still('booth', 4 / 5, 'The finished phone booth scene', undefined, W),
        grey: still('grey', 4 / 5, 'The same view as a plain grey 3D model', undefined, [800, 1080]),
        ratio: 4 / 5,
      },
    },
    {
      title: 'Splats, whole and scattered',
      rows: [[
        still('splats-whole', 4 / 5, 'The booth and beach drawn entirely with Gaussian splats', undefined, W),
        still('splats-scattered', 4 / 5, 'The booth half dissolved into thousands of glowing specks', undefined, W),
      ]],
    },
  ],
};
