import { media } from '../media.js';

const { still } = media('astronaut');
const view = (name, alt, caption) => still(name, 9 / 14, alt, caption, [480, 900]);
const close = (name, alt, caption) => still(name, 10 / 9, alt, caption, [800, 1600]);

export default {
  slug: 'astronaut',
  title: 'Astronaut',
  group: 'Blender model',
  category: '3D model made in Blender',
  role: 'Suit design, modelling, materials and rendering',
  note: 'No name and no face, just a gold visor.',
  description:
    'The astronaut from my short film Hollow, built in Blender. The suit is 1.9 metres tall, with folded fabric, metal rings at the neck and wrists, a life-support pack and Moon dust worked into the knees and boots. The meter on the wrist shows gravity, because in the film gravity starts to fall.',
  accent: '#e0b060',
  thumbnail: '/projects/astronaut/hero-1600.webp',
  tile: { from: '/projects/astronaut/hero-1800.webp', ratio: 4 / 5 },
  cover: still('hero', 4 / 5, 'An astronaut in a white suit with a gold visor standing on the Moon in hard sunlight', undefined, [800, 1600, 1800]),
  facts: [['Software', 'Blender'], ['Render engine', 'Cycles'], ['Made for', 'Hollow, a short film']],
  // Angles in degrees round the astronaut and up from the ground, distances in metres. The front is at 0
  model: {
    title: 'Walk around it',
    file: '/models/astronaut.glb',
    small: '/models/astronaut-small.glb',
    poster: { ...still('model', 16 / 9, 'The astronaut standing on the Moon'), tall: '/projects/astronaut/model-tall.webp' },
    sun: [-0.62, 0.52, 0.6],
    radius: 1.8,
    clips: [{ name: 'Idle', label: 'Stand' }, { name: 'Walk', label: 'Walk' }, { name: 'Wave', label: 'Wave', once: true }, { name: 'Reach', label: 'Reach', once: true, view: { az: 38, el: 5, far: 4.7, at: [0, 0.98, 0.1] } }, { name: 'Jump', label: 'Jump', once: true, view: { az: -28, el: 4, far: 5.9, at: [0, 1.22, 0] } }],
    // Metres a second; the size of a boot print; and for each foot when in the clip it lands (0 to 1), how far out and how far ahead
    walk: { speed: 0.89, foot: [0.16, 0.36], prints: [[0.12, 0.125, 0.23], [0.62, -0.125, 0.23]] },
    views: [
      { name: 'Whole suit', az: -28, el: 5, far: 4.5, at: [0, 0.98, 0] },
      { name: 'Visor', az: 24, el: 4, far: 1.5, at: [0, 1.7, 0] },
      { name: 'Chest unit', az: -14, el: 5, far: 1.7, at: [0, 1.32, 0.05] },
      { name: 'Gravity meter', az: 62, el: 26, far: 1, at: [0.4, 0.98, 0.03] },
      { name: 'Life-support pack', az: 150, el: 12, far: 2.4, at: [0, 1.4, -0.25] },
    ],
  },
  pieces: [
    {
      title: 'All round',
      rows: [[
        view('front', 'The astronaut from the front', 'Front'),
        view('side', 'The astronaut from the side, with the pack behind', 'Side'),
        view('b34', 'The astronaut from behind at an angle', 'Three-quarter back'),
        view('back', 'The astronaut from the back, with two tanks inside the pack', 'Back'),
      ]],
    },
    {
      title: 'Up close',
      rows: [
        [close('helmet', 'The gold visor with the Moon reflected in it', 'The visor'), close('chest', 'The chest unit, straps and hoses', 'The chest unit')],
        [close('packc', 'The top of the life-support pack with its tanks and hoses', 'The life-support pack'), close('meter', 'A small screen on the wrist that reads 1.62 metres per second squared', 'The gravity meter')],
      ],
    },
  ],
};
