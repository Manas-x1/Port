/**
 * shader.js — builds a shader's project from a short description (see projects/cel-shader.js).
 * Media lives in public/projects/<slug>/ as <scene>-<format>-<version>-<width>.webp; the true widths
 * are listed here because the pixel art is only ever scaled by whole numbers.
 */
const WIDTHS = { wide: [800, 1600, 2400], crop: [800, 1600] };
// Pixel art: 426x240, 240x240 and 240x300 art pixels, times 2, 4 and 6
const PIXEL_WIDTHS = { wide: [852, 1704, 2556], crop: [720, 1440] };

/** A numbered spot on a scene's picture. x and y are percentages of the wide picture; the material
 *  names are the ones in the Blender file. finishedOnly: the object isn't in the grey model's view */
export const spot = (x, y, object, material, extra) => ({ x, y, object, material, ...extra });

const picture = (slug, widths, name, alt) => {
  const at = (w) => `/projects/${slug}/${name}-${w}.webp`;
  return { src: at(widths[1]), width: widths[1], srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '), alt };
};

export function shader({ slug, title, summary, description, engine, accent, main, second, film, looks, pixel = false, count = 12, breakdown = 8 }) {
  const w = pixel ? PIXEL_WIDTHS : WIDTHS;
  const pair = ({ model, alt, id, ...scene }) => ({
    ...scene,
    final: picture(slug, w.wide, `${id}-wide-final`, alt),
    grey: picture(slug, w.wide, `${id}-wide-workbench`, `The same view as a plain grey 3D model: ${model}`),
  });
  const first = pair(main);
  const square = picture(slug, w.crop, `${main.id}-square-final`, '');
  return {
    slug,
    title,
    group: 'Shader',
    category: 'Blender shader',
    role: 'Shader design, modelling, lighting, animation and rendering',
    note: summary,
    description,
    accent,
    pixel,
    thumbnail: first.final.src,
    // Pixel art keeps its own whole-number sizes instead of the resized card pictures
    tile: { ...(pixel ? { srcSet: square.srcSet, src: square.src } : { from: square.src }), ratio: 1, clip: `/projects/${slug}/breakdown.mp4` },
    cover: { ...first.final, tall: picture(slug, w.crop, `${main.id}-tall-final`, '').srcSet },
    shader: {
      engine,
      scenes: [first, ...[second].flat().filter(Boolean).map(pair)],
      breakdown: { src: `/projects/${slug}/breakdown.mp4`, poster: `/projects/${slug}/breakdown.webp`, seconds: breakdown, scene: main.name },
      film: film && { ...film, src: `/projects/${slug}/film.mp4`, poster: `/projects/${slug}/film.webp` },
      looks: looks && { src: `/projects/${slug}/looks.webp`, alt: looks },
      materials: { src: `/projects/${slug}/materials.webp`, alt: `${count} ${title} materials, each on the same preview ball`, count },
    },
  };
}
