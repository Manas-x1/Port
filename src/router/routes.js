/**
 * routes.js — which page an address shows, and loading what that page needs before it is drawn.
 * Pages other than Home are separate files; a project page also loads its own data file.
 */
import catalog from 'virtual:catalog';
import Home from '../pages/Home';
import { NOT_FOUND, PAGES, projectMeta } from '../data/pageMeta';

const PAGE_FILES = {
  '/about': () => import('../pages/About'),
  '/work': () => import('../pages/Work'),
  '/skills': () => import('../pages/Skills'),
};
const projectPage = () => import('../pages/Project');
const notFoundPage = () => import('../pages/NotFound');
const projectFiles = import.meta.glob(['../data/projects/*.js', '!../data/projects/index.js'], { import: 'default' });

export const cleanPath = (pathname) => pathname.replace(/\/+$/, '') || '/';

const loaded = new Map();

async function load(path) {
  if (path === '/') return { path, Page: Home, meta: PAGES['/'] };

  if (PAGE_FILES[path]) {
    const { default: Page } = await PAGE_FILES[path]();
    return { path, Page, meta: PAGES[path] };
  }

  const slug = path.match(/^\/project\/([^/]+)$/)?.[1];
  const card = slug && catalog.find((c) => c.slug === slug);
  // Projects that run in the browser have no page of their own: their address opens them directly
  if (card?.live) return { path, leave: card.live };
  if (card) {
    const [{ default: Page }, project] = await Promise.all([projectPage(), projectFiles[`../data/projects/${slug}.js`]()]);
    return { path, Page, props: { project }, meta: projectMeta(project) };
  }

  const { default: Page } = await notFoundPage();
  const props = slug ? { detail: 'There is no project at this address.' } : {};
  return { path, Page, props, meta: NOT_FOUND };
}

/** Loads a page once and keeps it, so a link that was hovered opens at once */
export function loadRoute(pathname) {
  const path = cleanPath(pathname);
  if (!loaded.has(path)) {
    const job = load(path);
    loaded.set(path, job);
    // A failed download (offline for a moment) may be tried again
    job.catch(() => loaded.delete(path));
  }
  return loaded.get(path);
}
