import { media } from '../media.js';

const { still } = media('northdesk');
const W = [540, 1080];

export default {
  slug: 'northdesk',
  title: 'Northdesk',
  group: 'Motion',
  category: 'Product film for an invented app',
  accent: '#9b86ff',
  note: 'Three people answered the same customer. Nobody answered the next one.',
  description:
    'A film for a shared support inbox that does not exist. It starts with the mess, then the camera glides through one calm workflow: every conversation gets an owner, notes stay private, and the longest wait rises to the top. The whole interface was drawn in code.',
  facts: [['Made with', 'Lemo-Opuscar'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/northdesk/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/northdesk/card.webp', ratio: 4 / 5, clip: '/projects/northdesk/card.mp4' },
  cover: still('cover', 9 / 16, 'A dark inbox with the longest-waiting conversation lit up at the top', undefined, W),
  film: { src: '/projects/northdesk/film.mp4', poster: '/projects/northdesk/still-1-1080.webp', duration: '0:46', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'Three replies stacked under one customer’s question', 'Three replies, one customer', W),
      still('still-2', 9 / 16, 'A crowd of dark message cards and cursors', 'Nobody can see who is doing what', W),
      still('still-3', 9 / 16, 'The shared inbox with a name beside every conversation', 'Every conversation has an owner', W),
      still('still-4', 9 / 16, 'A private note under a reply, and the customer’s own view below it', 'The customer never sees the note', W),
    ]],
  }],
  rights: 'Northdesk is an invented product. The film shows no real company, customer or price.',
};
