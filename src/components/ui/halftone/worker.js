/*
 * Halftone scene worker: builds earthrise off the main thread (the one-off
 * terrain, shadow and texture passes are the heavy part), then ticks it at the
 * scene's frame rate and posts each frame as { level, color }: one dot size (0-3)
 * and one palette index per cell. The scene is imported statically so the worker
 * is one file (one request); the page reads size and palette from earthrise-meta.
 *
 * Messages in: 'start'; 'pause' / 'resume'.
 */
import earthrise, { DOTS } from './scenes/earthrise.js';
import { meta } from './scenes/earthrise-meta.js';

const N = meta.cols * meta.rows;
let frame = null, timer = 0, paused = false, t0 = 0;

function post() {
  const color = new Uint8Array(N);
  const text = frame((performance.now() - t0) / 1000, { color });
  const level = new Uint8Array(N);
  // text rows are joined by "\n": skip one extra char per row
  for (let r = 0, i = 0, k = 0; r < meta.rows; r++, i++) {
    for (let c = 0; c < meta.cols; c++, i++, k++) level[k] = DOTS.indexOf(text[i]);
  }
  self.postMessage({ level, color }, [level.buffer, color.buffer]);
}

function loop() {
  clearTimeout(timer);
  if (paused || !frame) return;
  const start = performance.now();
  post();
  timer = setTimeout(loop, Math.max(0, 1000 / meta.fps - (performance.now() - start)));
}

self.onmessage = (e) => {
  const msg = e.data;
  if (msg === 'pause') {
    paused = true;
    clearTimeout(timer);
  } else if (msg === 'resume') {
    paused = false;
    loop();
  } else if (msg === 'start' && !frame) {
    frame = earthrise();
    // t starts at 0 here, so the first frame matches the baked poster the page is already showing
    t0 = performance.now();
    loop();
  }
};
