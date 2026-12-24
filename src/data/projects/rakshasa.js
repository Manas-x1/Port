import { media } from '../media.js';

const { still } = media('rakshasa');

export default {
  slug: 'rakshasa',
  title: 'Rakshasa',
  group: 'Scene',
  category: '3D character',
  role: 'Character modelling, hair, shading, posing and rendering',
  note: 'A demon from Hindu mythology, club raised and mid-roar.',
  description:
    'A full character built in Blender: blue skin, a wild mane and beard, fangs, a rope belt, gold bangles, strings of beads and a heavy club ringed with copper.',
  accent: '#8fa0e6',
  thumbnail: '/projects/rakshasa/pose-1600.webp',
  tile: { from: '/projects/rakshasa/pose-2160.webp', ratio: 4 / 5 },
  cover: still('pose', 4 / 5, 'A blue-skinned rakshasa with a long black beard roaring and raising a club', undefined, [800, 1600, 2160]),
  facts: [['Software', 'Blender'], ['Render engine', 'Cycles']],
  pieces: [
    {
      title: 'The face',
      rows: [[
        still('face', 965 / 2159, 'Close-up of the rakshasa’s face: yellow eyes, fangs and a braided beard with beads', undefined, [480, 965]),
        still('pose', 4 / 5, 'The rakshasa roaring with the club raised over one shoulder', undefined, [800, 1600, 2160]),
      ]],
    },
    {
      title: 'Before and after',
      text: 'Front, side, back and face, as the finished render and as the plain model.',
      compare: {
        final: still('turnaround', 3559 / 2160, 'The rakshasa from the front, side and back, with a close-up of the face'),
        grey: still('turnaround-grey', 3559 / 2160, 'The same four views as a plain grey 3D model'),
        ratio: 3559 / 2160,
      },
    },
  ],
};
