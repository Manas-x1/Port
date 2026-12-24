/**
 * card.js — the light version of a project that every page carries: enough for its picture in the
 * archive, the strip on the home page and the "next project" link. The rest loads with its own page.
 */
export const CARD_WIDTHS = [240, 480, 960, 1600];

export const cardPicture = (slug, width) => `/cards/${slug}-${width}.webp`;

/** The picture a project's card sizes are made from (scripts/make-cards.mjs) */
export const cardSource = (p) => p.tile?.from ?? p.thumbnail;

export function toCard(p) {
  const { srcSet, src, ratio = 16 / 9, clip } = p.tile ?? {};
  const sizes = CARD_WIDTHS.map((w) => `${cardPicture(p.slug, w)} ${w}w`).join(', ');
  return {
    slug: p.slug,
    title: p.title,
    category: p.category,
    accent: p.accent,
    live: p.live,
    brand: p.brand,
    pixel: p.pixel || undefined,
    ratio,
    art: cardSource(p) || src ? { src: src ?? cardPicture(p.slug, 960), srcSet: srcSet ?? sizes } : undefined,
    clips: clip ? [clip] : p.clips?.length ? p.clips.map((c) => c.src) : undefined,
  };
}
