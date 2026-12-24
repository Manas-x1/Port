import { shader, spot } from '../shader.js';

export default shader({
  slug: 'pixel-art-shader',
  title: 'Pixel Art Shader',
  pixel: true,
  summary: 'Turn any Blender render into crisp pixel art with your own palette, dithering and one-pixel outlines.',
  description:
    'Built in 3D, shown as pixel art. One compositor node turns the whole render into square pixels with a limited palette, clean dithering and one-pixel outlines.',
  engine: 'EEVEE and the Blender compositor',
  accent: '#63f2ee',
  main: {
    id: 'ramen',
    shader: 'Pixel Shade',
    how: 'Every object uses the Pixel Shade node in its own colour. The Pixel Art node, set to the Neon Night 16 palette, then turns the whole picture into square pixels.',
    spots: [
      spot(48, 40, 'Awning', 'Ramen Red, Ramen Cream'),
      spot(36.5, 43, 'Lantern', 'Ramen Lantern Glow'),
      spot(61, 22, 'Neon bowl', 'Ramen Neon Magenta, Cyan'),
      spot(28, 56, 'Vending machine', 'Ramen Screen Cyan'),
      spot(30.5, 69, 'Cat', 'Ramen Cat Orange, Cat Cream'),
      spot(43, 61.5, 'Guest', 'Ramen Raincoat'),
      spot(57, 78, 'Counter', 'Ramen Wood'),
      spot(73, 84, 'Bicycle', 'Ramen Bike Paint'),
      spot(16, 34, 'Brick wall', 'Ramen Brick A, B and C'),
    ],
    name: 'Ramen stall',
    alt: 'A glowing ramen stall on a rainy night street, as pixel art in blues, oranges and neon pink',
    model: 'a ramen stall on a city street',
  },
  looks: 'The ramen stall in six palettes: Neon Night 16, Sunset 8, Pastel 16, Ocean 8, Handheld 4 and Ink 2',
});
