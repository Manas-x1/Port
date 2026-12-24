import { shader, spot } from '../shader.js';

export default shader({
  slug: 'cel-shader',
  title: 'Cel Shader',
  summary: 'Flat painted light, ink outlines and anime skies for Blender EEVEE.',
  description:
    'A shader that makes 3D look drawn. It turns any lamp into flat bands of painted colour, then adds a hand-inked outline, a rim light and a shiny spot that follows the lights.',
  engine: 'EEVEE',
  accent: '#ff7fb0',
  main: {
    id: 'island',
    shader: 'Cel Shade',
    how: 'The Cel Shade node colours the solid pieces, each with its own palette. An Ink Outline material adds the black line. The waterfall and sky are flat colour with no lighting.',
    spots: [
      spot(76.5, 9, 'Balloon', 'Cel Balloon'),
      spot(88, 29, 'Cloud', 'Cel Cloud'),
      spot(65, 33, 'Tree', 'Cel Leaves Pink'),
      spot(32, 39, 'Tree', 'Cel Leaves Teal'),
      spot(46, 46, 'House walls', 'Cel Wall'),
      spot(45, 70, 'Grass and rock', 'Cel Island'),
      spot(63.5, 78, 'Waterfall', 'Cel Waterfall', { shader: 'Flat colour' }),
      spot(10, 62, 'Sky', 'Cel Sky', { shader: 'Flat colour', finishedOnly: true }),
    ],
    name: 'Floating island',
    alt: 'A floating island at sunset with a small house, round trees and a waterfall, drawn in flat cel-shaded colour',
    model: 'a floating island with a house, trees and a waterfall',
  },
  second: {
    id: 'knot',
    shader: 'Cel shading',
    how: 'One striped cel material covers the knot. The planets share another, swapped between three sets of colours. An ink outline wraps every piece.',
    spots: [
      spot(54, 72, 'Knot', 'Stripes in teal, cream and pink'),
      spot(50, 50, 'Planet', 'Coral colours'),
      spot(29, 83, 'Planet', 'Indigo colours'),
      spot(72, 20.5, 'Planet', 'Mint colours'),
      spot(9, 38, 'Sky and sun', 'Painted sky', { shader: 'Flat colour', finishedOnly: true }),
    ],
    name: 'Knot among planets',
    alt: 'A striped knot floating among small planets in front of a low sun, in flat cel-shaded colour',
    model: 'a knot surrounded by spheres',
  },
  film: { caption: 'Floating island', duration: '30 sec', label: 'The floating island in cel shading, 30-second film' },
});
