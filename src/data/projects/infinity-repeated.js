import { media } from '../media.js';

const { still } = media('infinity-repeated');
const W = [540, 1080];

export default {
  slug: 'infinity-repeated',
  title: 'Infinity, Repeated',
  group: 'Motion',
  category: 'Maths film',
  accent: '#5cc9b4',
  note: 'One simple rule, repeated.',
  description:
    'It starts with a line and one small bump, repeated until the edge never ends. Then the same idea is given to a number, and the Mandelbrot set appears. The last part dives into its edge, where smaller copies of the whole shape are waiting.',
  facts: [['Made with', 'Manim'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/infinity-repeated/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/infinity-repeated/card.webp', ratio: 4 / 5, clip: '/projects/infinity-repeated/card.mp4' },
  cover: still('cover', 9 / 16, 'A small Mandelbrot shape deep inside swirling teal and gold patterns', undefined, W),
  film: { src: '/projects/infinity-repeated/film.mp4', poster: '/projects/infinity-repeated/still-1-1080.webp', duration: '0:59', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'A Koch snowflake with its edge length and area measured below', 'An endless edge around a fixed area', W),
      still('still-2', 9 / 16, 'A triangle made of smaller and smaller triangles', 'The whole thing, again and again', W),
      still('still-3', 9 / 16, 'The Mandelbrot set glowing teal and gold', 'The Mandelbrot set', W),
      still('still-4', 9 / 16, 'A fern drawn from one repeated branch', 'Nature repeats too', W),
    ]],
  }],
};
