/**
 * HalftoneBackground.jsx — the animated earthrise halftone as a full-bleed canvas.
 *
 * The scene (./scenes/earthrise.js) runs in a worker (worker.js); this paints its
 * frames. Each cell is a round dot in one of four sizes and a palette colour, drawn
 * from a pre-rendered sprite sheet. Only cells that changed since the last frame
 * are repainted.
 *
 * The worker needs to download and run the scene's one-off setup before its first
 * frame, so frame 0 is baked at build time (scripts/bake-earthrise-poster.mjs) and
 * painted as soon as the card mounts (index.html fetches it early); the worker's frames then
 * carry on from it. The 2:1 frame covers the viewport; on narrow screens it crops
 * toward the Earth. Reduced motion gets the baked frame alone, and the worker
 * pauses while the tab is hidden.
 */
import React, { useLayoutEffect, useRef } from 'react';
import { meta, FOCUS, POSTER_URL } from './scenes/earthrise-meta';

const DOT = [0, 0.32, 0.56, 0.86]; // dot diameter per level, in cells
const N = meta.cols * meta.rows;

export default function HalftoneBackground({ className = '' }) {
  const canvasRef = useRef(null);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let last = null, prevLevel = null, prevColor = null, live = false, dead = false;
    let cell = 1, ox = 0, oy = 0, sprite = null, S = 1;

    // Fit: cover the canvas, cropped around the focus horizontally and centred vertically
    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
      // the observer's first call repeats the mount's size: resizing would wipe and reallocate the canvas
      if (sprite && w === canvas.width && h === canvas.height) return false;
      canvas.width = w;
      canvas.height = h;
      prevLevel = null; // repaint everything at the new size
      cell = Math.max(canvas.width / meta.cols, canvas.height / meta.rows);
      const fw = cell * meta.cols, fh = cell * meta.rows;
      ox = Math.min(0, Math.max(canvas.width - fw, canvas.width / 2 - FOCUS * fw));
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
      return true;
    };

    const paint = (level, color) => {
      const full = !prevLevel;
      ctx.fillStyle = meta.ground;
      if (full) ctx.fillRect(0, 0, canvas.width, canvas.height);
      const cols = meta.cols;
      for (let k = 0; k < N; k++) {
        // an empty cell looks the same whatever its colour index
        if (!full && level[k] === prevLevel[k] && (!level[k] || color[k] === prevColor[k])) continue;
        const x = ox + (k % cols) * cell, y = oy + ((k / cols) | 0) * cell;
        if (x + cell < 0 || x > canvas.width) continue;
        if (!full) ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(cell) + 1, Math.ceil(cell) + 1);
        if (level[k]) ctx.drawImage(sprite, level[k] * S, color[k] * S, S, S, x + (cell - S) / 2, y + (cell - S) / 2, S, S);
      }
      prevLevel = level;
      prevColor = color;
    };

    const show = (level, color) => {
      last = { level, color };
      paint(level, color);
    };

    layout();

    let worker = null;
    const startWorker = () => {
      worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = (e) => {
        live = true;
        show(e.data.level, e.data.color);
        if (still) worker.terminate(); // no poster to show: one live frame is enough
      };
      worker.postMessage('start');
      if (document.hidden) worker.postMessage('pause');
    };

    // The baked first frame, painted unless a live frame got here first. index.html starts
    // fetching it with the JS and swaps in the bytes when they land, so usually they are
    // already here and go into the very first paint of the card (hence a layout effect)
    const showPoster = (bytes) => {
      if (dead || live) return;
      if (!bytes || bytes.length !== N) {
        // no poster: reduced motion falls back to one live frame
        if (still && !worker) startWorker();
        return;
      }
      const level = new Uint8Array(N), color = new Uint8Array(N);
      for (let k = 0; k < N; k++) {
        level[k] = bytes[k] >> 6;
        color[k] = bytes[k] & 63;
      }
      show(level, color);
    };
    const early = window.__earthrisePoster;
    if (early instanceof Uint8Array) showPoster(early);
    else {
      Promise.resolve(early || fetch(POSTER_URL).then((r) => (r.ok ? r.arrayBuffer() : null)))
        .then((b) => showPoster(b && new Uint8Array(b)), () => showPoster(null));
    }
    const kick = still ? 0 : setTimeout(startWorker, 0);

    const ro = new ResizeObserver(() => {
      if (layout() && last) paint(last.level, last.color);
    });
    ro.observe(canvas);
    const onVis = () => worker?.postMessage(document.hidden ? 'pause' : 'resume');
    document.addEventListener('visibilitychange', onVis);

    return () => {
      dead = true;
      clearTimeout(kick);
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      worker?.terminate();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={`block w-full h-full ${className}`} />;
}
