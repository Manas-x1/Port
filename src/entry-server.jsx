/** entry-server.jsx — draws a page to HTML at build time (called by scripts/prerender.mjs) */
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { loadRoute } from './router/routes';

export async function render(path) {
  const route = await loadRoute(path);
  return renderToString(<App route={route} />);
}
