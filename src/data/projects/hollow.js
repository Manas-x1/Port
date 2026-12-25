import { media } from '../media.js';

const { still } = media('hollow');
const WIDE = 1920 / 804;
const frame = (name, alt, caption) => still(name, WIDE, alt, caption, [800, 1600, 1920]);

export default {
  slug: 'hollow',
  title: 'Hollow',
  group: 'Blender film',
  category: 'Blender short film, in the making',
  role: 'Story, modelling, lighting and rendering',
  note: 'Expedition day 41. Crew: one.',
  description:
    'A 50-second sci-fi thriller made in Blender. Alone on the Moon, an astronaut follows a gravity fault underground and finds a mineral that pushes rock upward. There is no dialogue and no monster, just weight. The animation is still being made. These are frames from it so far.',
  accent: '#8dbcf0',
  thumbnail: '/projects/hollow/base-1920.webp',
  tile: { from: '/projects/hollow/base-1920.webp', ratio: WIDE },
  // Phones get the part with the mast
  cover: { ...frame('base', 'A lone Moon base under a tall radio mast, a six-wheeled rover driving out and a crescent Earth behind the ridge'), tall: '/projects/hollow/base-tall.webp' },
  facts: [['Software', 'Blender'], ['Render engine', 'Cycles'], ['Planned length', '50 seconds']],
  pieces: [
    {
      title: 'The surface',
      text: 'Hard sun, a black sky and one lit window. The rover is the only thing moving.',
      rows: [
        [frame('base', 'The Moon base with its mast, the rover and a crescent Earth behind the ridge', 'The base')],
        [frame('rover', 'Low view beside the rover’s metal wheels with the radio mast behind', 'Beside the wheels')],
      ],
    },
    {
      title: 'The tunnel',
      text: 'A lava tunnel so large that the rover is a dot on the rock bridge. A glowing cable marks the way back.',
      rows: [
        [frame('tunnel', 'A giant lava tunnel with the tiny rover crossing a thin bridge of rock', 'The bridge')],
        [frame('escape', 'The rover driving towards the camera along the bridge, its lamps lit and the cable glowing behind it', 'The way out')],
      ],
    },
    {
      title: 'The cavern',
      text: 'Stone pillars the size of towers hang from the roof. Each one stops just above the rock below, and nothing seems to hold it up.',
      rows: [
        [frame('cavern', 'Huge stone pillars hanging over cones of rock in a shaft of light, with a tiny figure between them', 'The pillars')],
        [
          frame('pillars', 'A row of hanging pillars in hazy light', 'The row'),
          frame('mineral', 'Thin sheets of dark, glassy mineral floating between two rock faces', 'The mineral in the gap'),
        ],
      ],
    },
    {
      title: 'Back on the surface',
      text: 'The last part is on foot. What is left of the base shows in the visor.',
      rows: [
        [frame('boot', 'A boot lands in the grey dust with the sun low on the horizon', 'The boot')],
        [
          frame('footprints', 'A line of footprints in the dust behind the walking astronaut', 'Footprints'),
          frame('visor', 'A dark crater and floating wreckage reflected in the helmet’s visor', 'The visor'),
        ],
      ],
    },
  ],
};
