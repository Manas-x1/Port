/*
 * Halftone scene worker: builds the chosen scene off the main thread (the one-off
 * terrain, shadow and texture passes are the heavy part), then ticks it at the
 * scene's frame rate and posts each frame as { level, color }: one dot size (0-3)
 * and one palette index per cell. The first message also carries the scene's meta
 * (size, palette, ground colour) so the page never has to load the scene code.
 *
 * Messages in: { scene, still } starts it ('still' renders one frame and stops);
 * 'pause' / 'resume'.
 */
const SCENES = {
  earthrise: () => import('./scenes/earthrise.js'),
  'alpine-dawn': () => import('./scenes/alpine-dawn.ts'),
  'aurora-fjord': () => import('./scenes/aurora-fjord.ts'),
  'misty-forest': () => import('./scenes/misty-forest.ts'),
  'kyoto-dusk': () => import('./scenes/kyoto-dusk.ts'),
};
const DOTS = ' ·•●';

let frame = null, meta = null, N = 0;
let timer = 0, paused = false, still = false, sentMeta = false;
let t0 = 0;

function post() {
  const color = new Uint8Array(N);
  const text = frame((performance.now() - t0) / 1000, { color });
  const level = new Uint8Array(N);
  // text rows are joined by "\n": skip one extra char per row
  for (let r = 0, i = 0, k = 0; r < meta.rows; r++, i++) {
    for (let c = 0; c < meta.cols; c++, i++, k++) level[k] = DOTS.indexOf(text[i]);
  }
  const msg = { level, color };
  if (!sentMeta) {
    msg.meta = { cols: meta.cols, rows: meta.rows, palette: meta.palette, ground: meta.ground };
    sentMeta = true;
  }
  self.postMessage(msg, [level.buffer, color.buffer]);
}

function loop() {
  clearTimeout(timer);
  if (paused || still || !frame) return;
  const start = performance.now();
  post();
  timer = setTimeout(loop, Math.max(0, 1000 / meta.fps - (performance.now() - start)));
}

self.onmessage = async (e) => {
  const msg = e.data;
  if (msg === 'pause') {
    paused = true;
    clearTimeout(timer);
  } else if (msg === 'resume') {
    paused = false;
    loop();
  } else if (msg && msg.scene) {
    still = !!msg.still;
    const mod = await (SCENES[msg.scene] || SCENES.earthrise)();
    meta = mod.meta;
    N = meta.cols * meta.rows;
    frame = mod.default();
    t0 = performance.now();
    if (still) post();
    else loop();
  }
};
