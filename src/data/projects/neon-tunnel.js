import { media } from '../media.js';

const { loop } = media('neon-tunnel');

export default {
  slug: 'neon-tunnel',
  title: 'Neon Tunnel',
  group: 'Loop',
  category: 'Seamless 3D loop',
  role: 'Modelling, animation and rendering',
  note: 'A flight through rounded frames of light that never ends.',
  description:
    'The camera flies down a tunnel of glowing pink and blue frames that turn as they pass. The last frame runs straight into the first.',
  accent: '#53d6ff',
  thumbnail: '/projects/neon-tunnel/still-1080.webp',
  tile: { ratio: 1, clip: '/projects/neon-tunnel/loop.mp4' },
  cover: { src: '/projects/neon-tunnel/still-1080.webp', width: 1080, ratio: 1, alt: 'Rounded neon frames in pink and blue turning into a tunnel', loop: '/projects/neon-tunnel/loop.mp4' },
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Length', '6 seconds, no visible cut']],
  pieces: [{ title: 'The loop', rows: [[loop('loop', 1, 'Rounded neon frames in pink and blue turning into a tunnel', undefined, 'still-1080.webp')]] }],
};
