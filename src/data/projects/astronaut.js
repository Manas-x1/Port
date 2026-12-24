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
