/**
 * App.jsx — what every page shares: the opening card, the navigation, smooth wheel scrolling and the page itself.
 * The same component runs at build time to write each page's HTML, so anything that needs a browser waits for an effect.
 */
import React, { useEffect } from 'react';
import { Router, useRoute } from './router/router';
import TitleCard from './features/title-card/TitleCard';
import Navbar from './layout/Navbar';

/** Gliding scroll for mouse wheels. Touch screens scroll by themselves, better than any script can */
function useSmoothWheel() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return undefined;
    let frame = 0;
    let gone = false;
    import('lenis').then(({ default: Lenis }) => {
      if (gone) return;
      const lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)) });
      window.__lenis = lenis;
      const tick = (time) => {
        lenis.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }).catch(() => { /* the page scrolls normally without it */ });
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      window.__lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);
}

function Page() {
  const { Page: Current, props, path } = useRoute();
  return (
    <main id="main" tabIndex={-1} className="w-full min-h-svh">
      <Current key={path} {...props} />
    </main>
  );
}

export default function App({ route }) {
  useSmoothWheel();
  return (
    <Router route={route}>
      <a href="#main" className="btn btn-primary fixed top-3 left-3 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
      {route.path === '/' && <TitleCard />}
      <Navbar />
      <Page />
    </Router>
  );
}
