import { media } from '../media.js';

const { still, loop } = media('the-reading-room');
const W = [800, 1600, 2160];
const scene = still('scene', 9 / 16, 'A diver with a lamp in a flooded library, open books swirling above and a whale passing over a hole in the roof', undefined, W);

export default {
  slug: 'the-reading-room',
  title: 'The Reading Room',
  group: 'Scene',
  category: 'Looping scene',
  role: 'Modelling, animation, lighting and rendering',
  note: 'Quiet, please. Whale overhead.',
  description:
    'A library at the bottom of the sea. A diver stands on a heap of books and lifts a lamp, and the books circle above like a shoal of fish. Through the hole in the roof, a whale goes by.',
  accent: '#7fd0ea',
  thumbnail: '/projects/the-reading-room/post-1600.webp',
  // Cut from the tall picture at the same place as the clip, so nothing jumps when it starts to play
  tile: { from: '/projects/the-reading-room/card.webp', ratio: 4 / 5, clip: '/projects/the-reading-room/card.mp4' },
  cover: scene,
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Loop', '10 seconds']],
  pieces: [
    {
      title: 'The loop',
      text: 'The books swim round the room and the whale crosses the opening once.',
      rows: [[
        loop('loop', 9 / 16, 'Books circle the diver like fish while a whale passes above the broken roof'),
        still('post', 4 / 5, 'A closer view of the diver, the books and the whale', undefined, W),
      ]],
    },
    {
      title: 'Before and after',
      compare: {
        final: scene,
        grey: still('grey', 9 / 16, 'The same view as a plain grey 3D model', undefined, [800, 1600]),
        ratio: 9 / 16,
      },
    },
  ],
};
