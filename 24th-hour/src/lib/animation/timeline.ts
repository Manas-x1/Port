import { CHAPTERS } from '@/data/chapters';
import type { Chapter } from '@/types/timeline';
import { bell, sat } from './math';

export const COUNT = CHAPTERS.length;

/**
 * Scroll is not mapped to the timeline linearly. While a line of narration is
 * on screen the timeline advances slowly, so the same wheel movement covers
 * less story; between lines it moves faster. The effect is a series of soft
 * stops: the reader is held on each sentence without the scroll ever locking.
 */
const HOLD = 2.3; // text on screen costs (1 + HOLD) times the scroll of a gap
const LENGTH = 1.7; // overall scroll length relative to the chapter weights
const N = 200; // samples per chapter

function cost(c: Chapter, t: number) {
  let hold = 0;
  for (const b of c.beats) {
    if (b.kind === 'stamp') continue;
    const f = Math.min(0.045, (b.b - b.a) * 0.3);
    const fin = b.a < 0 ? 1 : sat((t - b.a) / f);
    const fout = b.b > 1.5 ? 0 : sat((t - (b.b - f)) / f);
    hold = Math.max(hold, fin * (1 - fout));
  }
  return 1 + HOLD * bell(hold, 0, 2, 1);
}

/** cumulative scroll cost at every sample, normalised to 0..1 */
const TABLE = (() => {
  const raw = new Float64Array(COUNT * N + 1);
  let acc = 0, base = 0;
  CHAPTERS.forEach((c, i) => {
    base += c.weight;
    for (let k = 0; k < N; k++) {
      raw[i * N + k] = acc;
      acc += (c.weight * cost(c, (k + 0.5) / N)) / N;
    }
  });
  raw[COUNT * N] = acc;
  for (let j = 0; j < raw.length; j++) raw[j] /= acc;
  return { s: raw, base };
})();

/** Total scroll length in viewport heights. */
export const TOTAL = TABLE.base * LENGTH;

/** Scroll position (0..1) at which each chapter starts, plus a final 1. */
export const STARTS: number[] = Array.from({ length: COUNT + 1 }, (_, i) => TABLE.s[i * N]);

/** chapter units (index + local progress) → overall scroll progress 0..1 */
export function uToProgress(u: number) {
  const x = Math.min(COUNT, Math.max(0, u)) * N;
  const i = Math.min(COUNT * N - 1, Math.floor(x));
  return TABLE.s[i] + (TABLE.s[i + 1] - TABLE.s[i]) * (x - i);
}

/** where navigation lands in a chapter: just past its opening transition */
export const chapterEntry = (i: number) => i + (i === 0 ? 0 : i === 1 ? 0.2 : 0.1);

/** overall scroll progress 0..1 → chapter units */
export function progressToU(p: number) {
  p = sat(p);
  const s = TABLE.s;
  let lo = 0, hi = COUNT * N;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (s[mid] <= p) lo = mid;
    else hi = mid;
  }
  const span = s[lo + 1] - s[lo];
  return Math.min(COUNT - 1e-6, (lo + (span > 0 ? (p - s[lo]) / span : 0)) / N);
}
