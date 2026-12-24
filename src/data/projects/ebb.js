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
  // Angles in degrees round the postman and up from the ground, distances in metres. The front is at 0
  model: {
    title: 'Meet the postman',
    file: '/models/postman.glb',
    small: '/models/postman-small.glb',
    poster: { ...still('model', 16 / 9, 'The postman in a yellow raincoat on wet sand at sunset'), tall: '/projects/ebb/model-tall.webp' },
    land: 'beach',
    sun: [-0.7, 0.42, 0.45],
    radius: 1.7,
    turned: 180, // modelled facing the other way
    clips: [{ name: 'Idle', label: 'Stand' }, { name: 'Walk', label: 'Walk' }],
    walk: { speed: 1.06, foot: [0.13, 0.27], prints: [[0.7, 0.086, 0.11], [0.2, -0.086, 0.11]] },
    views: [
      { name: 'Whole postman', az: -30, el: 6, far: 4.1, at: [0, 0.86, 0] },
      { name: 'Face', az: -22, el: 3, far: 1.5, at: [0, 1.42, 0.05] },
      { name: 'Satchel', az: 118, el: 6, far: 1.7, at: [0.2, 0.86, 0] },
      { name: 'Letter', az: -62, el: 4, far: 1.4, at: [-0.3, 0.72, 0.05] },
      { name: 'Boots', az: 34, el: 6, far: 1.35, at: [0, 0.2, 0.05] },
    ],
  },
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
