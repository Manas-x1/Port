/**
 * router.jsx — the site's own small router.
 *
 *   - A link's page starts loading on hover, focus or touch, so the click itself has nothing to wait for
 *   - Pages change with a view transition where the browser has them: the picture that was clicked grows
 *     into the title card of its project, and shrinks back into its place on the way back
 *   - New pages open at the top; Back and Forward return to where the visitor was
 */
import React, { createContext, useContext, useEffect, useLayoutEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { SHARE_IMAGE, SITE } from '../data/pageMeta';
import { cleanPath, loadRoute } from './routes';

const RouteContext = createContext(null);
export const useRoute = () => useContext(RouteContext);

let show = null; // puts a loaded route on screen (set by Router)
let current = null;
let wanted = 0; // number of the latest navigation, so a slow one never lands on top of a newer one

/* ── Where the visitor was on each page, kept in the tab ── */
const SPOTS = 'scroll_spots';
const spots = (() => {
  try { return new Map(JSON.parse(sessionStorage.getItem(SPOTS) || '[]')); } catch { return new Map(); }
})();
const entryKey = () => history.state?.key ?? 'first';
let shownKey = 'first';
const rememberSpot = () => {
  spots.set(shownKey, Math.round(window.scrollY));
  try { sessionStorage.setItem(SPOTS, JSON.stringify([...spots].slice(-40))); } catch { /* storage blocked */ }
};

export function scrollTo(y, { smooth = false } = {}) {
  if (window.__lenis) window.__lenis.scrollTo(y, smooth ? {} : { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: smooth ? 'smooth' : 'instant' });
}

/* ── Title, description and address of the page on screen ── */
function setHead({ title, description, image = SHARE_IMAGE }, path) {
  const put = (selector, attr, value) => document.head.querySelector(selector)?.setAttribute(attr, value);
  document.title = title;
  let robots = document.head.querySelector('meta[name="robots"]');
  if (!description) {
    if (!robots) {
      robots = Object.assign(document.createElement('meta'), { name: 'robots' });
      document.head.append(robots);
    }
    robots.content = 'noindex';
    return;
  }
  robots?.remove();
  // Phones share the canonical address, so a stale one would send people to the wrong page
  put('link[rel="canonical"]', 'href', SITE + path);
  put('meta[property="og:url"]', 'content', SITE + path);
  put('meta[name="description"]', 'content', description);
  put('meta[property="og:title"]', 'content', title);
  put('meta[property="og:description"]', 'content', description);
  put('meta[property="og:image"]', 'content', SITE + image);
  put('meta[name="twitter:image"]', 'content', SITE + image);
}

/* ── The picture that travels between two pages ── */
const onScreen = (el) => {
  const r = el?.getBoundingClientRect();
  return r && r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
};
const findArt = (slug) => slug && [...document.querySelectorAll(`[data-art="${CSS.escape(slug)}"]`)].find(onScreen);
const slugOf = (path) => path.match(/^\/project\/(.+)$/)?.[1];
/** The small picture a project was opened from: its title card shows it until its own has loaded */
export const travelling = { slug: null, src: null };

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

async function change(route, { y = 0, from }) {
  const swap = () => {
    flushSync(() => show(route));
    current = route;
    if (route.meta) setHead(route.meta, route.path);
    window.__lenis?.resize();
    scrollTo(typeof y === 'function' ? y() : y);
  };
  if (!document.startViewTransition || still() || document.hidden) return swap();

  const slug = slugOf(route.path) ?? slugOf(current.path);
  const leaving = from?.querySelector?.('[data-art]') ?? findArt(slug);
  const src = leaving?.querySelector('img')?.currentSrc;
  Object.assign(travelling, { slug, src });
  if (leaving) leaving.style.viewTransitionName = 'art';

  let arriving;
  const transition = document.startViewTransition(async () => {
    swap();
    arriving = findArt(slug);
    if (arriving) {
      arriving.style.viewTransitionName = 'art';
      const img = arriving.querySelector('img');
      // Give the picture a moment to be ready, but never hold the page for it
      if (img && !img.complete) await Promise.race([img.decode().catch(() => {}), new Promise((ok) => setTimeout(ok, 120))]);
    }
  });
  transition.ready.catch(() => {});
  transition.finished.catch(() => {}).finally(() => arriving?.style.removeProperty('view-transition-name'));
  return transition.updateCallbackDone.catch(() => {});
}

async function go(path, options) {
  const turn = ++wanted;
  const slow = setTimeout(() => { document.documentElement.dataset.loading = ''; }, 150);
  let route;
  try {
    route = await loadRoute(path);
  } catch {
    // The page's file could not be fetched: let the browser load the page itself
    window.location.assign(path);
    return;
  } finally {
    clearTimeout(slow);
    delete document.documentElement.dataset.loading;
  }
  if (turn !== wanted) return;
  if (route.leave) return void window.location.assign(route.leave);
  options.before?.();
  await change(route, options);
  // Tell screen readers and the keyboard that this is a new page
  if (!options.back) document.getElementById('main')?.focus({ preventScroll: true });
}

export function navigate(path, from) {
  if (cleanPath(path) === current.path) return scrollTo(0, { smooth: true });
  return go(path, {
    from,
    before: () => {
      rememberSpot();
      shownKey = Math.random().toString(36).slice(2);
      history.pushState({ key: shownKey }, '', path);
    },
  });
}

export function Router({ route: first, children }) {
  const [route, setRoute] = useState(first);

  useLayoutEffect(() => {
    show = setRoute;
    current = first;
    history.scrollRestoration = 'manual';
    shownKey = entryKey();
    // Reloading, or coming back from another site, returns to the same spot
    const kind = performance.getEntriesByType('navigation')[0]?.type;
    const spot = spots.get(shownKey);
    if (spot && !window.location.hash && (kind === 'reload' || kind === 'back_forward')) scrollTo(spot);
  }, [first]);

  useEffect(() => {
    const onPop = () => {
      // Only the hash changed (a link inside the page): the browser scrolls there by itself
      if (cleanPath(window.location.pathname) === current.path) return;
      rememberSpot();
      const key = entryKey();
      go(window.location.pathname, { back: true, before: () => { shownKey = key; }, y: () => spots.get(key) ?? 0 });
    };
    window.addEventListener('popstate', onPop);
    window.addEventListener('pagehide', rememberSpot);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('pagehide', rememberSpot);
    };
  }, []);

  return <RouteContext.Provider value={route}>{children}</RouteContext.Provider>;
}

const plainClick = (e) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && !e.defaultPrevented;

export function Link({ to, onClick, ...rest }) {
  const prepare = () => { loadRoute(to).catch(() => {}); };
  return (
    <a
      href={to}
      onPointerEnter={prepare}
      onFocus={prepare}
      onTouchStart={prepare}
      onClick={(e) => {
        onClick?.(e);
        if (!plainClick(e)) return;
        e.preventDefault();
        navigate(to, e.currentTarget);
      }}
      {...rest}
    />
  );
}
