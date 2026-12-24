/**
 * main.jsx — starts the site in the browser. The page's HTML is already there (scripts/prerender.mjs
 * writes it at build time), so React only has to take it over.
 */
import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { loadRoute } from './router/routes';
import './styles/index.css';

// A new deploy renames the page files, so a tab opened before it asks for files that are gone.
// Reload to get the current build, at most once every 10 seconds so a real outage can't loop.
window.addEventListener('vite:preloadError', () => {
  try {
    if (Date.now() - Number(sessionStorage.getItem('chunk_reload') || 0) < 10000) return;
    sessionStorage.setItem('chunk_reload', String(Date.now()));
  } catch { return; /* storage blocked: no way to tell a loop, so don't reload */ }
  window.location.reload();
});

const root = document.getElementById('root');
const { pathname } = window.location;

loadRoute(pathname).then((route) => {
  if (route.leave) return void window.location.replace(route.leave);
  const app = <App route={route} />;
  // The HTML is only right for the address it was written for (the host answers unknown ones with the home page)
  if (root.dataset.path === route.path) hydrateRoot(root, app);
  else {
    root.replaceChildren();
    createRoot(root).render(app);
  }
});
