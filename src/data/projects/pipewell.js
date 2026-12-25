import { media } from '../media.js';

const { still } = media('pipewell');
const W = [540, 1080];

export default {
  slug: 'pipewell',
  title: 'Pipewell',
  group: 'Motion',
  category: 'Product film for an invented app',
  accent: '#f3c545',
  note: 'Four apps, and none of them agree.',
  description:
    'A film for a data-syncing app that does not exist. Four little buildings stand for four business apps, each with its own version of the same customer. Pipes join them up, records travel along on a schedule, and when one gets stuck the film shows exactly where.',
  facts: [['Made with', 'Lemo-Opuscar'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/pipewell/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/pipewell/card.webp', ratio: 4 / 5, clip: '/projects/pipewell/card.mp4' },
  cover: still('cover', 9 / 16, 'Four isometric buildings joined by yellow pipes on a teal ground', undefined, W),
  film: { src: '/projects/pipewell/film.mp4', poster: '/projects/pipewell/still-1-1080.webp', duration: '0:45', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'Four small buildings, each with a different spelling of one name', 'None of them agree', W),
      still('still-2', 9 / 16, 'Yellow pipes joining the four buildings through a clock in the middle', 'Connected directly', W),
      still('still-3', 9 / 16, 'Two lists of fields joined by crossing yellow pipes', 'Fields are matched once', W),
      still('still-4', 9 / 16, 'A red alert over a greyed-out board with one broken pipe', 'A sync fails, and the record is named', W),
    ]],
  }],
  rights: 'Pipewell is an invented product. The film shows no real company, customer or price.',
};
