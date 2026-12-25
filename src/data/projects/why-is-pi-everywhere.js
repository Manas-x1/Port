import { media } from '../media.js';

const { still } = media('why-is-pi-everywhere');
const W = [540, 1080];

export default {
  slug: 'why-is-pi-everywhere',
  title: 'Why Is Pi Everywhere?',
  group: 'Motion',
  category: 'Maths film',
  accent: '#ec6a66',
  note: 'There is no circle here. Or is there?',
  description:
    'The area under a bell curve is the square root of pi, with no circle in sight. The film spins the curve into a hill, slices it into rings and finds the circle that was hiding there. Then it finds another one in Euler’s identity.',
  facts: [['Made with', 'Manim'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/why-is-pi-everywhere/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/why-is-pi-everywhere/card.webp', ratio: 4 / 5, clip: '/projects/why-is-pi-everywhere/card.mp4' },
  cover: still('cover', 9 / 16, 'A hill of rings with one ring lifted out as a cylinder', undefined, W),
  film: { src: '/projects/why-is-pi-everywhere/film.mp4', poster: '/projects/why-is-pi-everywhere/still-1-1080.webp', duration: '0:56', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'A circle filled by a 96-sided shape, with pi worked out below', 'Closing in on pi', W),
      still('still-2', 9 / 16, 'The bell curve standing inside a round hill', 'The curve becomes a hill', W),
      still('still-3', 9 / 16, 'Half a circle drawn in red with a wave below it', 'Half a turn lands on minus one', W),
      still('still-4', 9 / 16, 'A red pi inside rings, above the film’s title', 'The end card', W),
    ]],
  }],
};
