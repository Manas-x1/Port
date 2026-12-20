import { CHAPTERS } from '@/data/chapters';
import { lerp, sat } from './math';

export const AGE = 13.8e9;
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sup = (n: number) => String(n).split('').map((d) => SUP[+d] ?? d).join('');
const pad = (n: number, w = 2) => String(n).padStart(w, '0');
const group = (n: number) => Math.round(n).toLocaleString('en-US');

/** Real time, in years relative to today, at a point in the journey. */
export function yearsAt(chapter: number, t: number): number {
  const c = CHAPTERS[chapter];
  const [a, b] = c.years;
  t = sat(t);
  switch (c.scale) {
    case 'log-since': {
      const sa = a + AGE, sb = b + AGE;
      return Math.pow(sa, 1 - t) * Math.pow(sb, t) - AGE;
    }
    case 'log-past':
      return -(Math.pow(-a, 1 - t) * Math.pow(-b, t));
    case 'log-future':
      return Math.pow(a, 1 - t) * Math.pow(b, t);
    default:
      return lerp(a, b, t);
  }
}

export interface ClockReading {
  main: string;
  /** exponent, when the hours no longer fit in digits */
  exp: string;
  /** smaller trailing part: milliseconds, or the unit */
  tail: string;
  infinite: boolean;
}

/** The 24-hour analogy: 13.8 billion years = 24 hours. */
export function readClock(chapter: number, t: number): ClockReading {
  const c = CHAPTERS[chapter];
  if (c.infinityAt !== undefined && t >= c.infinityAt) return { main: '∞', exp: '', tail: '', infinite: true };
  const years = yearsAt(chapter, t);
  const hours = 24 * (1 + years / AGE);

  if (hours < 100) {
    const sec = Math.max(0, 86400 * (1 + years / AGE));
    const whole = Math.floor(sec + 1e-9);
    const h = Math.floor(whole / 3600), m = Math.floor((whole % 3600) / 60), s = whole % 60;
    // in the final ten seconds of the day, human history needs milliseconds
    const showMs = sec >= 86390 && sec < 86400;
    const ms = Math.min(999, Math.floor((sec - whole) * 1000));
    return { main: `${pad(h)}:${pad(m)}:${pad(s)}`, exp: '', tail: showMs ? `.${pad(ms, 3)}` : '', infinite: false };
  }
  if (hours < 1e7) return { main: group(hours), exp: '', tail: 'h', infinite: false };
  return { main: '10', exp: String(Math.floor(Math.log10(hours))), tail: 'h', infinite: false };
}

function span(y: number): string {
  if (y >= 1e15) return `10${sup(Math.round(Math.log10(y)))} years`;
  if (y >= 1e12) return `${(y / 1e12).toFixed(y < 1e13 ? 1 : 0)} trillion years`;
  if (y >= 1e9) return `${(y / 1e9).toFixed(y < 1e11 ? 2 : 0)} billion years`;
  if (y >= 1e6) return `${(y / 1e6).toFixed(y < 1e7 ? 1 : 0)} million years`;
  if (y >= 1e4) return `${group(Number(y.toPrecision(2)))} years`;
  if (y >= 1.5) return `${group(Number(y.toPrecision(2)))} years`;
  return 'a year';
}

/** Plain-language position in real time. */
export function readYears(chapter: number, t: number): string {
  const c = CHAPTERS[chapter];
  if (c.infinityAt !== undefined && t >= c.infinityAt) return 'no meaningful measure of time';
  if (chapter === 0) return 'the beginning';
  const years = yearsAt(chapter, t);
  const since = years + AGE;
  if (chapter === 1) return 'the first moments';
  if (since < 1e9) return `${span(since)} after the beginning`;
  if (years < -1.5) return `${span(-years)} ago`;
  if (years <= 1.5) return chapter === 10 ? 'the present' : years < 0 ? 'a year ago' : 'a year from now';
  return `${span(years)} from now`;
}

/** Share of elapsed cosmic history, as a label. */
export function readPercent(chapter: number, t: number): string {
  const years = yearsAt(chapter, t);
  if (chapter >= 11) return 'beyond the present';
  if (chapter === 10) return '100% of cosmic history';
  const pct = sat((years + AGE) / AGE) * 100;
  const digits = pct > 99.99 ? 6 : pct > 99 ? 3 : pct < 1 ? 4 : 1;
  return `${pct.toFixed(digits)}% of cosmic history`;
}

/** Short clock label for a chapter start, used in navigation. */
export function chapterClock(chapter: number): string {
  if (chapter === CHAPTERS.length - 1) return '∞';
  const r = readClock(chapter, 0);
  if (r.tail === 'h') return `${r.main}${r.exp ? sup(+r.exp) : ''} h`;
  return r.main.slice(0, 5);
}
