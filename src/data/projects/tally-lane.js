import { media } from '../media.js';

const { still } = media('tally-lane');
const W = [540, 1080];

export default {
  slug: 'tally-lane',
  title: 'Tally Lane',
  group: 'Motion',
  category: 'Product film for an invented app',
  accent: '#ff5a3c',
  note: 'The work is done. The invoice isn’t.',
  description:
    'A film for an invoicing app that does not exist. Hours fill up as blocks while the work happens, one click turns them into an invoice, and a late payment gets its reminder on its own. Everything sits on a strict grid in black, off-white and one red.',
  facts: [['Made with', 'Lemo-Opuscar'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/tally-lane/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/tally-lane/card.webp', ratio: 4 / 5, clip: '/projects/tally-lane/card.mp4' },
  cover: still('cover', 9 / 16, 'Client hours filling up as black blocks, with a running total below', undefined, W),
  film: { src: '/projects/tally-lane/film.mp4', poster: '/projects/tally-lane/still-1-1080.webp', duration: '0:46', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'A full grid of black blocks under the words Work: done. Invoice: not yet.', 'The work is done', W),
      still('still-2', 9 / 16, 'An empty week with red question marks scattered over it', 'Hours from memory', W),
      still('still-3', 9 / 16, 'An invoice filled in with days, hours and a name', 'The invoice fills itself in', W),
      still('still-4', 9 / 16, 'One page listing invoices as paid, due and late', 'Paid, due and late', W),
    ]],
  }],
  rights: 'Tally Lane is an invented product. The film shows no real company, customer or price.',
};
