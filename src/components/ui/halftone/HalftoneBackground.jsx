/**
 * HalftoneBackground.jsx — an animated halftone scene as a full-bleed canvas.
 *
 * Scenes (./scenes) run in a worker (worker.js); this paints their frames. Each
 * cell is a round dot in one of four sizes and a palette colour, drawn from a
 * pre-rendered sprite sheet. Only cells that changed since the last frame are
 * repainted.
 *
 * Without a `scene` prop (or ?scene=<name> in the URL) it picks one at random per
 * visit, never the same one twice in a row. The 2:1 frame covers the viewport; on narrow screens it crops toward
 * the scene's focus so its subject stays in view. Reduced motion gets one still
 * frame, and the worker pauses while the tab is hidden.
 */
import React, { useEffect, useRef } from 'react';

// focus: the subject's x position as a share of the width, kept in view when cropped
export const SCENES = {
  earthrise: { focus: 0.705 }, // the Earth
  'alpine-dawn': { focus: 0.6 }, // the peaks and the rising sun
  'aurora-fjord': { focus: 0.62 }, // the lit cabin under the curtain
  'misty-forest': { focus: 0.62 }, // the sun and the clearing its beams fall into
  'kyoto-dusk': { focus: 0.68 }, // the pagoda
};
const DOT = [0, 0.32, 0.56, 0.86]; // dot diameter per level, in cells
const LAST_KEY = 'halftone_last_scene';

function pickScene() {
  const names = Object.keys(SCENES);
  let last = null;
  try { last = localStorage.getItem(LAST_KEY); } catch { /* storage blocked */ }
  const pool = names.filter((n) => n !== last);
  const name = pool[Math.floor(Math.random() * pool.length)];
  try { localStorage.setItem(LAST_KEY, name); } catch { /* storage blocked */ }
  return name;
}

export default function HalftoneBackground({ scene, className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // ?scene=<name> in the URL forces one, for previewing
    let forced = scene;
    try { forced = forced || new URLSearchParams(window.location.search).get('scene'); } catch { /* no URL */ }
    const name = SCENES[forced] ? forced : pickScene();
    const focus = SCENES[name].focus;
    canvas.dataset.scene = name;

    let meta = null, last = null, prevLevel = null, prevColor = null;
    let cell = 1, ox = 0, oy = 0, sprite = null, S = 1;

    // Fit: cover the canvas, cropped around the focus horizontally and centred vertically
    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      prevLevel = null; // repaint everything at the new size
      if (!meta) return;
      cell = Math.max(canvas.width / meta.cols, canvas.height / meta.rows);
      const fw = cell * meta.cols, fh = cell * meta.rows;
      ox = Math.min(0, Math.max(canvas.width - fw, canvas.width / 2 - focus * fw));
      oy = (canvas.height - fh) / 2;

      // sprite sheet: one row per palette colour, one column per dot size
      S = Math.ceil(cell);
      sprite = document.createElement('canvas');
      sprite.width = S * 4;
      sprite.height = S * meta.palette.length;
      const sc = sprite.getContext('2d');
      meta.palette.forEach((hex, i) => {
        sc.fillStyle = hex;
        for (let l = 1; l < 4; l++) {
          sc.beginPath();
          sc.arc(l * S + S / 2, i * S + S / 2, (DOT[l] * cell) / 2, 0, Math.PI * 2);
          sc.fill();
        }
      });
    };

    const paint = (level, color) => {
      const full = !prevLevel;
      ctx.fillStyle = meta.ground;
      if (full) ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cols = meta.cols, n = level.length;
      for (let k = 0; k < n; k++) {
        if (!full && level[k] === prevLevel[k] && color[k] === prevColor[k]) continue;
        const x = ox + (k % cols) * cell, y = oy + ((k / cols) | 0) * cell;
        if (x + cell < 0 || x > canvas.width) continue;
        if (!full) ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(cell) + 1, Math.ceil(cell) + 1);
        if (level[k]) ctx.drawImage(sprite, level[k] * S, color[k] * S, S, S, x + (cell - S) / 2, y + (cell - S) / 2, S, S);
      }
      prevLevel = level;
      prevColor = color;
    };

    const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = (e) => {
      if (e.data.meta) {
        meta = e.data.meta;
        layout();
      }
      last = e.data;
      paint(e.data.level, e.data.color);
    };
    worker.postMessage({ scene: name, still });

    const ro = new ResizeObserver(() => {
      layout();
      if (meta && last) paint(last.level, last.color);
    });
    ro.observe(canvas);
    const onVis = () => worker.postMessage(document.hidden ? 'pause' : 'resume');
    document.addEventListener('visibilitychange', onVis);

    return () => {
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      worker.terminate();
    };
  }, [scene]);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block w-full h-full ${className}`} />;
}
