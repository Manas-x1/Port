/**
 * travel.js — how one page turns into the next.
 *
 * Opening a project, the picture that was pressed grows into the project's cover, and shrinks back into its
 * place on the way back. The layers, from the bottom: the pages, the picture, its shade, the words, the
 * navigation, the archive bar (z-index in styles/index.css).
 *
 * The picture only ever moves by `transform`, so the graphics card can do it while the new page is still
 * being set up. Its frame is stretched from one shape to the other and the picture inside is stretched the
 * opposite way, which keeps it undistorted and filling the frame, like object-fit: cover.
 */
import { useEffect, useState } from 'react';

const TIME = 600;
const STEPS = 36;
// Sets off gently, is quickest early on and settles slowly
const ease = (t) => {
  const u = t ** 0.7;
  return u ** 3 * (u * (6 * u - 15) + 10);
};

/* ── Things that should wait until the page has arrived (films, loops) ── */
let trip = null;
export function useArrived() {
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    let here = true;
    Promise.resolve(trip).then(() => here && setArrived(true));
    return () => { here = false; };
  }, []);
  return arrived;
}

const box = (el) => {
  const { left: x, top: y, width: w, height: h } = el.getBoundingClientRect();
  return { x, y, w, h };
};

/** `shades`: the dark fade under a title, [name, its box, the box of the picture it lies on]. It rides along with the picture */
function movePicture(from, to, whole, shades) {
  const frame = [];
  const rides = shades.map(() => []);
  const old = [];
  const next = [];
  const inside = (w, h, ratio) => {
    const width = Math.max(w, h * ratio);
    return `scale(${width / w}, ${width / ratio / h})`;
  };
  for (let i = 0; i <= STEPS; i++) {
    const p = ease(i / STEPS);
    const [x, y, w, h] = ['x', 'y', 'w', 'h'].map((k) => from[k] + (to[k] - from[k]) * p);
    frame.push({ transform: `translate(${x}px, ${y}px) scale(${w / to.w}, ${h / to.h})` });
    shades.forEach(([, s, art], k) => {
      const [sx, sy] = [w / art.w, h / art.h];
      rides[k].push({ transform: `translate(${x + (s.x - art.x) * sx}px, ${y + (s.y - art.y) * sy}px) scale(${sx}, ${sy})` });
    });
    old.push({ transform: inside(w, h, from.w / from.h) });
    next.push({ transform: inside(w, h, to.w / to.h) });
  }
  const animate = (part, keyframes, options, of = 'art') =>
    document.documentElement.animate(keyframes, { pseudoElement: `::view-transition-${part}(${of})`, duration: TIME, fill: 'both', ...options });
  animate('group', frame);
  animate('old', old);
  animate('new', next);

  // Both ends show the same picture, but cropped differently. The one that shows more of it can stand in for
  // the other, so it makes the trip, and they trade places at the end where they look the same. A tiny one
  // hands over early, before its few pixels show
  const crop = ({ w, h }) => Math.abs(Math.log(w / h / whole));
  const early = crop(to) < crop(from) || to.w / from.w > 5;
  const [delay, duration] = early ? [0, 180] : [TIME - 240, 240];
  animate('old', [{ opacity: 1 }, { opacity: 0 }], { delay, duration });
  animate('new', [{ opacity: 0 }, { opacity: 1 }], { delay, duration });

  // The new shade is there before the old one leaves, so the picture never lights up in between
  shades.forEach(([of], k) => {
    animate('group', rides[k], {}, of);
    if (of === 'shade-in') animate('new', [{ opacity: 0 }, { opacity: 1 }], { delay: 40, duration: 260 }, of);
    else animate('old', [{ opacity: 1 }, { opacity: 0 }], { delay: shades.length > 1 ? 200 : 0, duration: 220 }, of);
  });
}

const name = (el, value, named) => {
  if (!el) return;
  el.style.viewTransitionName = value;
  named.add(el);
};
const over = (art, what) => art?.closest('[data-cover]')?.querySelector(`[data-${what}]`);

let running = null;

/** Runs `swap` (which puts the new page on screen) as an animated change. `find` gives the project's picture on the page at hand */
export function travel({ leaving, find, swap }) {
  running?.stop();
  const named = new Set();
  const clean = () => named.forEach((el) => el.style.removeProperty('view-transition-name'));
  const from = leaving && box(leaving);
  const { naturalWidth = 0, naturalHeight = 0 } = leaving?.querySelector('img') ?? {};
  let to;
  const shades = [];
  const shade = (art, value) => {
    const el = over(art, 'shade');
    if (!el) return;
    name(el, value, named);
    shades.push([value, box(el), box(art)]);
  };
  name(leaving, 'art', named);
  name(over(leaving, 'words'), 'words-out', named);
  shade(leaving, 'shade-out');

  const transition = document.startViewTransition(async () => {
    swap();
    const arriving = find();
    // A picture without a partner fades with its page
    if (!arriving || !from) return;
    name(arriving, 'art', named);
    name(over(arriving, 'words'), 'words-in', named);
    shade(arriving, 'shade-in');
    to = box(arriving);
    const img = arriving.querySelector('img');
    // A cover already shows the small picture underneath (Cover.jsx). Others get a moment to be ready
    if (img && !img.complete && !arriving.closest('[data-cover]')) await Promise.race([img.decode().catch(() => {}), new Promise((ok) => setTimeout(ok, 120))]);
  });
  const me = { stop: () => { transition.skipTransition(); clean(); } };
  running = me;
  transition.ready.then(() => { if (to) movePicture(from, to, naturalWidth / naturalHeight || from.w / from.h, shades); }).catch(() => {});
  trip = transition.finished.catch(() => {}).then(() => {
    clean();
    if (running === me) running = null;
  });
  return transition.updateCallbackDone.catch(() => {});
}
