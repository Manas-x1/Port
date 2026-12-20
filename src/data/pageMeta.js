/**
 * pageMeta.js — title, description and share image of every page, in one place.
 * Read by the site (hooks/usePageMeta.js) and by the build (scripts/prerender-pages.mjs), which
 * writes them into each page's own HTML so shared links preview the page they point to.
 */
export const SITE = 'https://manasxz.qzz.io';
export const SHARE_IMAGE = '/og.jpg';

export const PAGES = {
  '/': {
    title: 'Manas Upadhyay (manasxz) | AI Content Creator, 3D Artist & Visual Designer',
    description: 'Manas Upadhyay (manasxz) — AI content creator, 3D artist and visual designer crafting cinematic AI films and worlds.',
  },
  '/about': {
    title: 'About Manas Upadhyay (manasxz) | Biography & AI Filmmaking Vision',
    description: 'Who Manas Upadhyay is and how the work gets made: generative AI, 3D production in Blender, and a finish in DaVinci Resolve.',
  },
  '/work': {
    title: 'Archive | Manas Upadhyay (manasxz)',
    description: 'Every project in one place: AI films, AR, motion design, interactive 3D websites, Blender shaders, a game and 3D tools by Manas Upadhyay.',
  },
  '/skills': {
    title: 'Skills & Tools | Manas Upadhyay (manasxz)',
    description: 'The production stack behind the work: 3D, film, design and generative AI, and every tool used.',
  },
};

export const NOT_FOUND = { title: '404 — Page Not Found | Manas Upadhyay' };

// Search results and link previews cut off around 160 characters: stop at a whole word before that
function shorten(text, max = 157) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(' ', max)).replace(/[\s,;:.]+$/, '')}…`;
}

export function projectMeta(project) {
  return {
    title: `${project.title} — Case Study | Manas Upadhyay (manasxz)`,
    description: shorten(project.description || `${project.title}, ${project.category} by Manas Upadhyay.`),
    // Made by scripts/make-share-images.mjs from the thumbnail; projects without one use the site's image
    image: project.thumbnail ? `/og/${project.slug}.jpg` : SHARE_IMAGE,
  };
}
