import { media } from '../media.js';

const { still, loop } = media('first-day-of-spring');
const W = [800, 1600, 2160];
const scene = still('scene', 9 / 16, 'A spotted lilac deer with a blossoming tree for antlers walks through a meadow at sunrise, a rider in a red cape on its back', undefined, W);

export default {
  slug: 'first-day-of-spring',
  title: 'First Day of Spring',
  group: 'Scene',
  category: 'Looping scene',
  role: 'Modelling, animation, lighting and rendering',
  note: 'Spring arrives on foot.',
  description:
    'A pale lilac deer walks across a meadow with a blossom tree for antlers and a small rider in a red cape on its back. Behind them the field is in flower. In front, it is still winter grass. A 3D scene in Blender with a painted look.',
  accent: '#ffa3c4',
  thumbnail: '/projects/first-day-of-spring/post-1600.webp',
  // Cut from the tall picture at the same place as the clip, so nothing jumps when it starts to play
  tile: { from: '/projects/first-day-of-spring/card.webp', ratio: 4 / 5, clip: '/projects/first-day-of-spring/card.mp4' },
  cover: scene,
  facts: [['Software', 'Blender'], ['Render engine', 'EEVEE'], ['Loop', '10 seconds']],
  pieces: [
    {
      title: 'The loop',
      text: 'The deer keeps walking, and the flowers open where it has been.',
      rows: [[
        loop('loop', 9 / 16, 'The deer walks through the meadow while petals drift from its antlers'),
        still('post', 4 / 5, 'A closer view of the deer and its rider against the low sun', undefined, W),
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
