import { shader, spot } from '../shader.js';

export default shader({
  slug: 'painted-strokes-shader',
  title: 'Painted Strokes Shader',
  summary: 'Brush dabs that sit on your model and catch your real lamps.',
  description:
    'A shader that covers a model in brush dabs. The strokes stay on the surface as the camera moves and still react to the lamps in the scene, so a fire really lights the paint around it.',
  // The main material needs EEVEE; the outline and finish also run in Cycles
  engine: 'EEVEE',
  accent: '#ff8a2b',
  count: 20,
  main: {
    id: 'truck',
    shader: 'Painted Strokes',
    how: 'The Painted Strokes node paints the truck and everything on the road. The flames have a node of their own.',
    spots: [
      spot(53, 36, 'Fire', 'Fire core', { shader: 'Painted Fire' }),
      spot(38.5, 32, 'Ice cream', 'Paint Vanilla'),
      spot(37, 66, 'Truck', 'Paint Cream, Paint Pink'),
      spot(47, 72, 'Lettering', 'Paint Cream'),
      spot(36.5, 78, 'Tyre', 'Paint Tyre'),
      spot(24, 81, 'Traffic cone', 'Paint Orange, Paint White'),
      spot(85, 84, 'Dropped scoop', 'Paint BerryS'),
      spot(29, 48, 'Pole', 'Paint Pole'),
      spot(48.5, 94, 'Road', 'Wet asphalt'),
    ],
    name: 'Ice cream truck',
    alt: 'An ice cream truck on fire on an empty road at night, painted in loose brush strokes',
    model: 'an ice cream truck with a giant cone on its roof',
  },
  second: [
    {
      id: 'closeup',
      shader: 'Painted Strokes',
      how: 'The same road from the ground, where the dabs of paint are easiest to see.',
      spots: [
        spot(40, 70, 'Dropped scoop', 'Paint BerryS'),
        spot(77, 56, 'Traffic cone', 'Paint Orange, Paint White'),
        spot(33, 40, 'Truck', 'Paint Pink'),
        spot(52, 86, 'Road', 'Wet asphalt'),
      ],
      name: 'On the road',
      alt: 'A melting scoop of pink ice cream and a fallen traffic cone on the road in front of the burning truck',
      model: 'a dropped scoop and a traffic cone in front of the truck',
    },
    {
      id: 'launch',
      how: 'A second scene painted the same way: big soft strokes in the sky, short ones in the smoke.',
      name: 'Rocket launch',
      alt: 'A rocket climbing out of a huge cloud of orange and violet smoke at sunset, painted in brush strokes',
      model: 'a rocket above a cloud of smoke',
    },
  ],
  film: { duration: '8 sec', context: 'Rocket launch', label: 'The rocket launch scene as an 8-second painted loop', aspect: '4/5' },
});
