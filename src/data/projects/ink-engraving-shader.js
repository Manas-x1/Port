import { shader, spot } from '../shader.js';

export default shader({
  slug: 'ink-engraving-shader',
  title: 'Ink Engraving Shader',
  summary: 'Lines that follow the form and thicken with the shade, like an old engraving or a banknote.',
  description:
    'Black lines wrap around the form, swell in the shade and cross into hatching in the dark. The lines keep an even spacing when the camera moves closer or the picture is rendered at another size.',
  engine: 'EEVEE',
  accent: '#ff5a40',
  main: {
    id: 'ship',
    shader: 'Ink Engrave',
    how: 'The Ink Engrave node draws the lines on the ship, sea, foam and clouds. Each material sets how those lines run. Red is its spot colour.',
    spots: [
      spot(48.5, 57, 'Sails', 'Ship Sails'),
      spot(50, 80, 'Hull', 'Ship Hull Planks'),
      spot(38.8, 57.5, 'Flag', 'Ship Red, Ship White Paint'),
      spot(30, 49, 'Hanging foam', 'Sea Foam'),
      spot(22, 76, 'Wave and sea', 'Sea'),
      spot(79, 43, 'Clouds', 'Cloud'),
      spot(61, 20, 'Gull', 'Ship Iron, Ship White Paint'),
    ],
    name: 'Ship and wave',
    alt: 'A sailing ship beside a giant breaking wave under a red sun, drawn in black engraved lines on cream paper',
    model: 'a sailing ship beside a giant wave',
  },
  second: {
    id: 'shell',
    shader: 'Ink Engrave',
    how: 'The Ink Engrave node draws every line here. On the shell they follow its ribs, and on the pearls they curve around the ball. Red is the same node with its spot colour on.',
    spots: [
      spot(50.5, 62, 'Shell', 'Shell, lines along the ribs'),
      spot(69.5, 84, 'Pearl', 'Pearl'),
      spot(13, 36, 'Pearl', 'Pearl'),
      spot(89, 74, 'Red pearl', 'Red Pearl, spot colour on'),
      spot(32, 10, 'Red pearl', 'Red Pearl, spot colour on'),
      spot(63, 17, 'Sky and sun', 'Engraved Backdrop', { finishedOnly: true }),
    ],
    name: 'Spiral shell',
    alt: 'A ribbed spiral shell in front of a red sun, with small spheres around it, drawn in engraved lines',
    model: 'a spiral shell with small spheres around it',
  },
});
