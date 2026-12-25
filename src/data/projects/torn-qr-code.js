import { media } from '../media.js';

const { still } = media('torn-qr-code');
const W = [540, 1080];

export default {
  slug: 'torn-qr-code',
  title: 'Torn QR Code',
  group: 'Motion',
  category: 'Explainer film',
  accent: '#ff6a45',
  note: 'Why a torn QR code still scans',
  description:
    'Rip a piece out of a QR code and it still works. The film colours in which squares carry the message and which are backup, then shows with points on a curve how the missing part is worked out again.',
  facts: [['Made with', 'Remotion'], ['Voice', 'Synthetic, made with Kokoro'], ['Music', 'Composed in code']],
  thumbnail: '/projects/torn-qr-code/share.webp',
  // The card's picture is the first frame of its clip, so nothing jumps when it starts to play
  tile: { from: '/projects/torn-qr-code/card.webp', ratio: 4 / 5, clip: '/projects/torn-qr-code/card.mp4' },
  cover: still('cover', 9 / 16, 'A QR code coloured blue for data and orange for error correction', undefined, W),
  film: { src: '/projects/torn-qr-code/film.mp4', poster: '/projects/torn-qr-code/still-1-1080.webp', duration: '0:51', aspect: '9/16' },
  pieces: [{
    title: 'Stills',
    rows: [[
      still('still-1', 9 / 16, 'A torn QR code above a bar that says Scanned', 'Torn, and it still scans', W),
      still('still-2', 9 / 16, 'A tilted QR code with only its three corner squares left dark', 'Three corners show which way is up', W),
      still('still-3', 9 / 16, 'Blue and orange points on a smooth curve beside the code', 'Missing points are found from the curve', W),
      still('still-4', 9 / 16, 'A QR code with a blue dot in the middle, marked Scanned', 'Why a logo can sit in the middle', W),
    ]],
  }],
  rights: 'QR Code is a registered trademark of DENSO WAVE INCORPORATED in Japan and in other countries.',
};
