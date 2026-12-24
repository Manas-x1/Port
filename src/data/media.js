/**
 * media.js — short ways to describe a project's pictures and loops (see projects/phone-booth.js).
 * Files are public/projects/<slug>/<name>-<width>.webp for pictures, <name>.mp4 + <name>.webp for loops.
 */
export const media = (slug) => ({
  // ratio is width / height
  still: (name, ratio, alt, caption, widths = [800, 1600, 2400]) => {
    const at = (w) => `/projects/${slug}/${name}-${w}.webp`;
    return { src: at(widths[1] ?? widths[0]), srcSet: widths.map((w) => `${at(w)} ${w}w`).join(', '), width: widths[1] ?? widths[0], ratio, alt, caption };
  },
  loop: (name, ratio, alt, caption, poster = `${name}.webp`) => ({
    video: `/projects/${slug}/${name}.mp4`,
    poster: `/projects/${slug}/${poster}`,
    ratio,
    alt,
    caption,
  }),
});
