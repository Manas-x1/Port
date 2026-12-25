import { media } from '../media.js';

const { still } = media('phantom-jam');
const W = [540, 1080];

export default {
  slug: 'phantom-jam',
  title: 'Phantom Jam',
  group: 'Motion',
  category: 'Explainer film',
  accent: '#4fc09f',
  note: 'The traffic jam with no cause',
  description:
    'Twenty-two cars drive around a ring, all trying to hold the same speed. Nobody crashes, and still a jam appears and rolls backwards through the traffic. The film explains why, using a running simulation, and how one car driven smoothly can calm it.',
  facts: [['Made with', 'Remotion'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/phantom-jam/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/phantom-jam/card.webp', ratio: 4 / 5, clip: '/projects/phantom-jam/card.mp4' },
  cover: still('cover', 9 / 16, 'A ring of cars with a red jam at the top and the words No crash, no roadworks', undefined, W),
  film: { src: '/projects/phantom-jam/film.mp4', poster: '/projects/phantom-jam/still-1-1080.webp', duration: '0:49', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'A ring of evenly spaced cars with the words 22 cars, 230 m, about 30 km/h', 'The set-up', W),
      still('still-2', 9 / 16, 'A close view of cars turning red as they bunch up', 'One brake tap spreads', W),
      still('still-3', 9 / 16, 'The ring above a chart where the jam draws slanted red bands', 'The jam, drawn over time', W),
      still('still-4', 9 / 16, 'One blue car on the ring, with the red bands fading in the chart', 'One car, driven smoothly', W),
    ]],
  }],
  rights: 'Based on Sugiyama et al., New Journal of Physics 10 (2008), and Stern et al., Transportation Research Part C 89 (2018). The cars on screen are a simulation, not a recording of either experiment.',
};
