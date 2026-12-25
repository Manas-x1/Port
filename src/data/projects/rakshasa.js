import { media } from '../media.js';

const { still } = media('rakshasa');
const W = [800, 1600, 2160];
const SHEET = 3559 / 2160;

export default {
  slug: 'rakshasa',
  title: 'Rakshasa',
  group: 'Model',
  category: 'Character model',
  role: 'Modelling, hair, materials and rendering',
  note: 'Fangs, gold, and a very large club.',
  description:
    'A rakshasa, the demon of Indian epics, modelled in Blender. Blue-grey skin, amber eyes, heavy gold bangles, prayer beads and a torn cloth tied with rope.',
  accent: '#f2b84b',
  thumbnail: '/projects/rakshasa/pose-1600.webp',
  tile: { from: '/projects/rakshasa/pose-2160.webp', ratio: 4 / 5 },
  cover: still('pose', 4 / 5, 'A blue-skinned rakshasa roaring with a wooden club raised in one hand', undefined, W),
  facts: [['Software', 'Blender'], ['Render engine', 'Cycles']],
  pieces: [
    {
      title: 'From every side',
      compare: {
        final: still('turnaround', SHEET, 'The rakshasa from the front, side and back, with a close-up of the face'),
        grey: still('grey', SHEET, 'The same four views as a plain grey 3D model'),
        ratio: SHEET,
      },
    },
    {
      title: 'Up close',
      text: 'Amber eyes, four fangs, and a beard that hangs down to the beads.',
      rows: [[
        still('face', 4 / 5, 'Close-up of the roaring face with its amber eyes, fangs and long black beard', undefined, [800]),
        still('pose', 4 / 5, 'The rakshasa swinging its club, seen from the knees up', undefined, W),
      ]],
    },
  ],
};
