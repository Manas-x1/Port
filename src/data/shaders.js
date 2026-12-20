/**
 * shaders.js — the six Blender shaders, one project each. Spread into projects.js.
 * Media lives in public/projects/<slug>/ as <scene>-<format>-<version>-<width>.webp; the true widths
 * are listed here because the pixel art is only ever scaled by whole numbers.
 */
import { shaderLabels } from './shaderLabels.js';

const WIDTHS = { wide: [800, 1600, 2400], crop: [800, 1600] };
// Pixel art: 426x240, 240x240 and 240x300 art pixels, times 2, 4 and 6
const PIXEL_WIDTHS = { wide: [852, 1704, 2556], crop: [720, 1440] };

const image = (slug, widths, name, alt) => {
  const at = (w) => `/projects/${slug}/${name}-${w}.webp`;
  return { src: at(widths[1]), width: widths[1], srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '), alt };
};

function shader({ slug, title, summary, description, engine, main, second, film, looks, pixel = false }) {
  const w = pixel ? PIXEL_WIDTHS : WIDTHS;
  const pair = (scene) => ({
    name: scene.name,
    ...shaderLabels[scene.id],
    final: image(slug, w.wide, `${scene.id}-wide-final`, scene.alt),
    grey: image(slug, w.wide, `${scene.id}-wide-workbench`, `The same view as a plain grey 3D model: ${scene.model}`),
  });
  const first = pair(main);
  return {
    slug,
    title,
    group: 'Shader',
    category: 'Blender Shader',
    role: 'Shader design, modelling, lighting, animation and rendering',
    note: summary,
    description,
    bullets: [],
    skills: [],
    pixel,
    thumbnail: first.final.src,
    card: image(slug, w.crop, `${main.id}-square-final`, ''),
    cardVideo: `/projects/${slug}/breakdown.mp4`,
    heroImage: { ...first.final, tall: image(slug, w.crop, `${main.id}-tall-final`, '').srcSet },
    shader: {
      engine,
      main: first,
      second: second && pair(second),
      breakdown: { src: `/projects/${slug}/breakdown.mp4`, poster: `/projects/${slug}/breakdown.webp` },
      film: film && { ...film, src: `/projects/${slug}/film.mp4`, poster: `/projects/${slug}/film.webp` },
      looks: looks && { src: `/projects/${slug}/looks.webp`, alt: looks },
      materials: { src: `/projects/${slug}/materials.webp`, alt: `Twelve ${title} materials, each on the same preview ball` },
    },
  };
}

export const shaders = [
  shader({
    slug: 'cel-shader',
    title: 'Cel Shader',
    summary: 'Flat painted light, ink outlines and anime skies for Blender EEVEE.',
    description:
      'A shader that makes 3D look drawn. It turns any lamp into flat bands of painted colour, then adds a hand-inked outline, a rim light and a shiny spot that follows the lights.',
    engine: 'EEVEE',
    main: {
      id: 'island',
      name: 'Floating island',
      alt: 'A floating island at sunset with a small house, round trees and a waterfall, drawn in flat cel-shaded colour',
      model: 'a floating island with a house, trees and a waterfall',
    },
    second: {
      id: 'knot',
      name: 'Knot among planets',
      alt: 'A striped knot floating among small planets in front of a low sun, in flat cel-shaded colour',
      model: 'a knot surrounded by spheres',
    },
    film: { caption: 'Floating island', duration: '30 sec', label: 'The floating island in cel shading, 30-second film' },
  }),
  shader({
    slug: 'ink-engraving-shader',
    title: 'Ink Engraving Shader',
    summary: 'Lines that follow the form and thicken with the shade, like an old engraving or a banknote.',
    description:
      'Black lines wrap around the form, swell in the shade and cross into hatching in the dark. The lines keep an even spacing when the camera moves closer or the picture is rendered at another size.',
    engine: 'EEVEE',
    main: {
      id: 'ship',
      name: 'Ship and wave',
      alt: 'A sailing ship beside a giant breaking wave under a red sun, drawn in black engraved lines on cream paper',
      model: 'a sailing ship beside a giant wave',
    },
    second: {
      id: 'shell',
      name: 'Spiral shell',
      alt: 'A ribbed spiral shell in front of a red sun, with small spheres around it, drawn in engraved lines',
      model: 'a spiral shell with small spheres around it',
    },
  }),
  shader({
    slug: 'pixel-art-shader',
    title: 'Pixel Art Shader',
    pixel: true,
    summary: 'Turn any Blender render into crisp pixel art with your own palette, dithering and one-pixel outlines.',
    description:
      'Built in 3D, shown as pixel art. One compositor node turns the whole render into square pixels with a limited palette, clean dithering and one-pixel outlines.',
    engine: 'EEVEE and the Blender compositor',
    main: {
      id: 'ramen',
      name: 'Ramen stall',
      alt: 'A glowing ramen stall on a rainy night street, as pixel art in blues, oranges and neon pink',
      model: 'a ramen stall on a city street',
    },
    looks: 'The ramen stall in six palettes: Neon Night 16, Sunset 8, Pastel 16, Ocean 8, Handheld 4 and Ink 2',
  }),
  shader({
    slug: 'knitted-wool-shader',
    title: 'Knitted Wool Shader',
    summary: 'Chunky hand-knitted yarn for any mesh in Blender, with real stitches and colour patterns.',
    description:
      'Stitches, twisted yarn and soft fuzz on any model, with no image textures. Stripes, hearts, snowflakes and Fair Isle patterns follow whole stitches, the way real knitting does.',
    engine: 'EEVEE and Cycles',
    main: {
      id: 'fox',
      name: 'Sleeping fox',
      alt: 'A knitted fox asleep in a striped scarf, among balls of yarn and knitted winter trees',
      model: 'a sleeping fox among cone-shaped trees',
    },
  }),
  shader({
    slug: 'gouache-paint-shader',
    title: 'Gouache Paint Shader',
    summary: 'Repaint any Blender render with matte, hand-brushed gouache strokes.',
    description:
      'A compositor node repaints the finished picture in eight passes, from broad strokes down to fine ones. The strokes turn along the shapes and stop at edges, so details stay readable.',
    engine: 'EEVEE and the Blender compositor',
    main: {
      id: 'desert',
      name: 'Canyon desert',
      alt: 'A blue camper van parked by a campfire in a canyon desert with cacti and red rock towers, painted in gouache',
      model: 'a camper van among cacti and rock towers',
    },
    second: {
      id: 'arcs',
      name: 'Arcs and pebbles',
      alt: 'Abstract coloured arcs and stacked pebbles on pink sand under a pale sun, painted in gouache',
      model: 'arcs and stacked pebbles',
    },
  }),
  shader({
    slug: 'riso-print-shader',
    title: 'Riso Print Shader',
    summary: 'Turn any Blender render into a riso-style print: real ink separation, halftone dots and slipped colours.',
    description:
      'The effect splits a picture into two or three inks, prints each one as dots at its own angle, and lays them over each other like see-through ink.',
    engine: 'Any render engine, with the Blender compositor',
    main: {
      id: 'cafe',
      name: 'Harbour cafe',
      alt: 'A harbour cafe with a giant coffee cup on its roof, a lighthouse and sailing boats, printed in pink, blue and yellow halftone dots',
      model: 'a harbour cafe with a giant coffee cup on its roof',
    },
    second: {
      id: 'toys',
      name: 'Toy towers',
      alt: 'A cluster of toy towers topped with balls, rings and cones in front of an orange sun, in halftone dots',
      model: 'toy towers topped with balls, rings and cones',
    },
    film: {
      caption: 'Cafe, animated loop',
      duration: '60 sec',
      context: 'An earlier version of the cafe in clean flat colour, without the print effect.',
      label: 'Cafe, animated loop, 60 seconds',
    },
  }),
];
