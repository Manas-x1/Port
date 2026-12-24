import { shader, spot } from '../shader.js';

export default shader({
  slug: 'stained-glass-shader',
  title: 'Stained Glass Shader',
  summary: 'Leaded, glowing stained glass on any mesh, for Blender EEVEE and Cycles.',
  description:
    'A shader that cuts any model into panes of coloured glass, sets them in dark lead lines and lights them from behind. A second node throws the coloured light onto whatever stands nearby.',
  engine: 'EEVEE and Cycles',
  accent: '#ff7d9c',
  count: 19,
  main: {
    id: 'greenhouse',
    shader: 'Stained Glass',
    how: 'The Stained Glass node cuts and lights every pane. Glass Light Spill puts the coloured glow on the ground.',
    spots: [
      spot(48.5, 31, 'Dome', 'Roof Glass'),
      spot(48.5, 54, 'Skirt roof', 'Roof Glass'),
      spot(56, 70, 'Window', 'Window Glass'),
      spot(31, 57, 'Butterfly', 'Butterfly Glass'),
      spot(63.5, 70, 'Hummingbird', 'Hummingbird Glass'),
      spot(28, 76, 'Tulip', 'Flower Glass'),
      spot(36.5, 78, 'Lantern', 'Lantern Glass'),
      spot(45, 93, 'Path', 'Wet Stone', { shader: 'Glass Light Spill' }),
    ],
    name: 'Greenhouse',
    alt: 'A glowing stained glass greenhouse in a moonlit garden, with glass butterflies, tulips and lanterns around it',
    model: 'a small greenhouse surrounded by flowers and butterflies',
  },
  second: {
    id: 'hummingbird',
    shader: 'Stained Glass',
    how: 'The hummingbird from the same garden, close enough to see each pane and the lead between them.',
    spots: [
      spot(41, 27, 'Wing', 'Hummingbird Glass'),
      spot(48, 47, 'Body', 'Hummingbird Glass'),
      spot(72, 53, 'Lily', 'Flower Glass'),
    ],
    name: 'Hummingbird',
    alt: 'A hummingbird made of small stained glass panes drinking from a glowing glass lily at night',
    model: 'a hummingbird at a lily',
  },
});
