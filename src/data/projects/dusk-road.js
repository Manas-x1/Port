import { media } from '../media.js';

const { still, loop } = media('dusk-road');
const WIDE = 1920 / 804;

export default {
  slug: 'dusk-road',
  title: 'Dusk Road',
  group: 'Scene',
  category: 'Looping scene',
  role: 'Modelling, animation, lighting and rendering',
  note: 'Slippery for the next three kilometres.',
  description:
    'An old saloon on a snowy road just after sunset. The snow has gone blue, and the only warm things left are the tail lights, the steam from the power station and the tops of the pylons. Made in Blender as a wide, quiet film frame.',
  accent: '#ff938a',
  thumbnail: '/projects/dusk-road/scene-1600.webp',
  tile: { from: '/projects/dusk-road/scene-1920.webp', ratio: WIDE, clip: '/projects/dusk-road/loop.mp4' },
  // Phones get the part with the car
  cover: { ...still('scene', WIDE, 'An old car with glowing tail lights on a snowy road at dusk, pylons and a steaming power station ahead', undefined, [800, 1600, 1920]), tall: '/projects/dusk-road/scene-tall.webp' },
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Loop', '10 seconds']],
  pieces: [
    {
      title: 'The loop',
      text: 'The car waits, the tail lights glow on the wet road, and the steam drifts away.',
      rows: [[loop('loop', WIDE, 'Steam drifts from the chimneys while the car waits on the snowy road')]],
    },
  ],
};
