/**
 * main.jsx — Application entry point
 * 
 * Renders the root App component into the DOM.
 * Imports global styles from index.css.
 */
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// A new deploy renames the page chunks, so a tab opened before it asks for files that are gone.
// Reload to get the current build, at most once every 10 seconds so a real outage can't loop.
window.addEventListener('vite:preloadError', () => {
  try {
    if (Date.now() - Number(sessionStorage.getItem('chunk_reload') || 0) < 10000) return;
    sessionStorage.setItem('chunk_reload', String(Date.now()));
  } catch { return; /* storage blocked: no way to tell a loop, so don't reload */ }
  window.location.reload();
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
