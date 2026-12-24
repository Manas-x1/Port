import { media } from '../media.js';

const { still, loop } = media('ebb');

export default {
  slug: 'ebb',
  title: 'EBB',
  group: 'Scene',
  category: 'Game main menu scene',
  role: 'Concept, modelling, character, animation, lighting and rendering',
  note: 'One last letter, and a long walk across the seabed to deliver it.',
  description:
    'The main menu scene for a game called EBB. The sea has gone out and left a ship stranded with one window still lit. A postman in a yellow raincoat walks out to it across the wet sand. The scene, the characters and the animation were all made in Blender.',
  accent: '#ffb35c',
  thumbnail: '/projects/ebb/scene-1600.webp',
  tile: { from: '/projects/ebb/scene-2400.webp', ratio: 2.1, clip: '/projects/ebb/loop.mp4' },
  cover: still('scene', 16 / 9, 'A stranded ship on the seabed at sunset, a postman in a yellow raincoat walking towards it'),
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Menu loop', '10 seconds']],
  pieces: [
    {
      title: 'The menu',
      text: 'The title and menu sit in the quiet part of the sky. Behind them the scene keeps moving in a loop.',
      rows: [[still('menu', 16 / 9, 'The EBB title screen with New Game, Continue, Settings and Quit over the stranded ship')]],
    },
    {
      title: 'New game',
      text: 'What happens when you press the first button.',
      rows: [[loop('new-game', 16 / 9, 'The camera leaves the menu and moves into the scene after New Game is chosen')]],
    },
    {
      title: 'Before and after',
      compare: {
        final: still('scene', 16 / 9, 'The finished scene at sunset'),
        grey: still('grey', 16 / 9, 'The same view as a plain grey 3D model: a ship, telegraph poles, a rowing boat and a postman'),
      },
    },
    {
      title: 'The postman and the ship',
      text: 'The postman is 1.7 metres tall and built from 15,023 faces, with a 30-frame walk cycle. The ship is 90 metres long and built from 30,812.',
      rows: [
        [still('postman', 16 / 9, 'Character sheet of the postman from five sides, with the walk cycle, satchel, letter and boots', 'The postman')],
        [still('ship', 16 / 9, 'Model sheet of the ship from the side, above and both ends, with close-ups of the hull and funnel', 'The ship')],
      ],
    },
    {
      title: 'Posters',
      rows: [[
        still('poster', 4 / 5, 'EBB poster with the title above the stranded ship', undefined, [800, 1600]),
        still('cover', 9 / 16, 'Tall EBB poster with the postman in the foreground', undefined, [800, 1600]),
      ]],
    },
  ],
};
