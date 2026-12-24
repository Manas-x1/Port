import { media } from '../media.js';

const { loop } = media('wave-grid');

export default {
  slug: 'wave-grid',
  title: 'Wave Grid',
  group: 'Loop',
  category: 'Seamless 3D loop',
  role: 'Modelling, animation and rendering',
  note: 'Hundreds of small cubes rising and changing colour in a wave.',
  description:
    'A diamond of small cubes ripples from the centre, changing between teal, yellow and coral as the wave goes through. The last frame runs straight into the first.',
  accent: '#f2c14e',
  thumbnail: '/projects/wave-grid/still-1080.webp',
  tile: { ratio: 1, clip: '/projects/wave-grid/loop.mp4' },
  cover: { src: '/projects/wave-grid/still-1080.webp', width: 1080, ratio: 1, alt: 'A diamond of small teal, yellow and coral cubes rippling on a cream background', loop: '/projects/wave-grid/loop.mp4' },
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Length', '6 seconds, no visible cut']],
  pieces: [{ title: 'The loop', rows: [[loop('loop', 1, 'A diamond of small teal, yellow and coral cubes rippling on a cream background', undefined, 'still-1080.webp')]] }],
};
