import { shader, spot } from '../shader.js';

export default shader({
  slug: 'gouache-paint-shader',
  title: 'Gouache Paint Shader',
  summary: 'Repaint any Blender render with matte, hand-brushed gouache strokes.',
  description:
    'A compositor node repaints the finished picture in eight passes, from broad strokes down to fine ones. The strokes turn along the shapes and stop at edges, so details stay readable.',
  engine: 'EEVEE and the Blender compositor',
  accent: '#f59a6e',
  main: {
    id: 'desert',
    shader: 'Gouache Paint',
    how: 'Gouache Paint colours the objects, and helper nodes add the rock layers, patches and stripes. The Gouache Painter node then repaints the whole picture in brush strokes.',
    spots: [
      spot(47, 73, 'Camper van', 'Van Blue, Van Cream'),
      spot(66, 66.5, 'Awning', 'Awning Stripe', { shader: 'Gouache Paint + Stripes' }),
      spot(68, 31, 'Rock tower', 'Canyon Rock', { shader: 'Gouache Paint + Strata' }),
      spot(27, 43, 'Far rocks', 'Mesa Near', { shader: 'Gouache Paint + Strata' }),
      spot(20, 60, 'Cactus', 'Cactus Skin', { shader: 'Gouache Paint + Patches' }),
      spot(72.5, 85.5, 'Agave', 'Agave Leaf'),
      spot(54, 91, 'Sand', 'Desert Sand', { shader: 'Gouache Paint + Patches' }),
      spot(34, 82, 'Dog', 'Dog Coat'),
      spot(16, 92, 'Road', 'Road', { shader: 'Gouache Paint + Patches' }),
      spot(35, 8.5, 'Cloud', 'Cloud'),
    ],
    name: 'Canyon desert',
    alt: 'A blue camper van parked by a campfire in a canyon desert with cacti and red rock towers, painted in gouache',
    model: 'a camper van among cacti and rock towers',
  },
  second: {
    id: 'arcs',
    shader: 'Gouache Paint',
    how: 'Every piece uses the Gouache Paint node in one of seven colours. The Gouache Painter node then repaints the whole picture in brush strokes.',
    spots: [
      spot(47, 48, 'Big arch', 'Terracotta, Ochre, Cream, Blue'),
      spot(47, 72, 'Ball', 'Terracotta'),
      spot(29, 77, 'Small arch', 'Rose, Navy'),
      spot(64, 83, 'Cradle', 'Navy, Sage, Rose'),
      spot(85, 71.5, 'Pebble stack', 'Navy, Sage, Rose'),
      spot(37, 25, 'Floating arc', 'Sage, Cream'),
      spot(58, 93, 'Ground', 'Ground', { shader: 'Gouache Paint + Patches' }),
      spot(80, 48, 'Sky', 'Backdrop', { shader: 'Colour gradient', finishedOnly: true }),
    ],
    name: 'Arcs and pebbles',
    alt: 'Abstract coloured arcs and stacked pebbles on pink sand under a pale sun, painted in gouache',
    model: 'arcs and stacked pebbles',
  },
});
