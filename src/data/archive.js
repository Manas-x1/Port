/**
 * archive.js — how the archive is laid out: its groups, and which projects stand side by side in each row.
 * A row's pictures share one height, so their widths follow their shapes (tile.ratio in each project).
 */
export const ARCHIVE = [
  { id: 'ai-work', name: 'AI work', parts: [{ rows: [['kaliya-daman'], ['shiv-mahapuran', 'ramayan']] }] },
  { id: 'ar', name: 'AR', parts: [{ rows: [['hanuman-chalisa-ar-book']] }] },
  {
    id: '3d',
    name: '3D',
    parts: [
      { name: 'Blender films', rows: [['hollow']] },
      { name: 'Models made in Blender', rows: [['astronaut', 'lunar-rover']] },
      {
        name: 'Scenes',
        rows: [['ebb'], ['night-shift', 'the-reading-room', 'first-day-of-spring'], ['dusk-road'], ['two-skies', 'slow-line', 'phone-booth', 'sunlit-signs']],
      },
      {
        name: 'Shaders',
        rows: [
          ['paper-craft-shader', 'painted-strokes-shader', 'stained-glass-shader'],
          ['stop-motion-clay-shader', 'watercolor-shader', 'pixel-art-shader', 'knitted-wool-shader'],
          ['cel-shader', 'ink-engraving-shader', 'riso-print-shader', 'gouache-paint-shader'],
        ],
      },
      { name: 'Tools', rows: [['stylized-river-generator', 'procedural-cloud-generator']] },
    ],
  },
  {
    id: 'motion',
    name: 'Motion design',
    parts: [
      { name: 'Explainers', rows: [['phantom-jam', 'torn-qr-code', 'infinity-repeated', 'why-is-pi-everywhere']] },
      { name: 'Films for invented products', rows: [['pipewell', 'tally-lane', 'northdesk']] },
      { name: 'Concepts for known brands', rows: [['stripe-concept-explainer'], ['linear-concept-teaser', 'notion-concept-social']] },
    ],
  },
  { id: 'web', name: 'Web design', parts: [{ rows: [['night-bazaar'], ['interactive-room', 'old-computer']] }] },
  { id: 'story', name: 'Scroll story', parts: [{ rows: [['the-24th-hour']] }] },
  { id: 'games', name: 'Games', parts: [{ rows: [['the-last-wind']] }] },
];
