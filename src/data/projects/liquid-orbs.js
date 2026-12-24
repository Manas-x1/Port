import { media } from '../media.js';

const { loop } = media('liquid-orbs');

export default {
  slug: 'liquid-orbs',
  title: 'Liquid Orbs',
  group: 'Loop',
  category: 'Seamless 3D loop',
  role: 'Modelling, animation and rendering',
  note: 'A soft pink blob that never settles.',
  description:
    'A blob of glossy pink liquid wobbles in the middle of the frame while small glass orbs circle it on thin ribbons. The last frame runs straight into the first.',
  accent: '#ff7f8f',
  thumbnail: '/projects/liquid-orbs/still-1080.webp',
  tile: { ratio: 1, clip: '/projects/liquid-orbs/loop.mp4' },
  cover: { src: '/projects/liquid-orbs/still-1080.webp', width: 1080, ratio: 1, alt: 'A glossy pink blob circled by small glass orbs on a violet and orange background', loop: '/projects/liquid-orbs/loop.mp4' },
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Length', '6 seconds, no visible cut']],
  pieces: [{ title: 'The loop', rows: [[loop('loop', 1, 'A glossy pink blob circled by small glass orbs on a violet and orange background', undefined, 'still-1080.webp')]] }],
};
