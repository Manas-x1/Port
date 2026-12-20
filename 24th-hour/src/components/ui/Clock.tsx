'use client';

import { useRef } from 'react';
import { CHAPTERS } from '@/data/chapters';
import { T } from '@/lib/animation/state';
import { readClock, readPercent, readYears } from '@/lib/animation/clock';
import { useUI } from '@/lib/store';
import { useTick } from '@/hooks/useScrollProgress';
import { TimelineProgress } from './TimelineProgress';

const write = (el: HTMLElement | null, text: string) => {
  if (el && el.textContent !== text) el.textContent = text;
};

/**
 * The clock is the spine of the piece. It runs 00:00 → 24:00 across 13.8
 * billion years, needs milliseconds to resolve human history, overflows past
 * midnight into powers of ten, and finally gives up on numbers altogether.
 * Clicking it opens the full timeline.
 */
export function Clock() {
  const chapter = useUI((s) => s.chapter);
  const entered = useUI((s) => s.entered);
  const set = useUI((s) => s.set);
  const c = CHAPTERS[chapter];
  const main = useRef<HTMLSpanElement>(null), tail = useRef<HTMLSpanElement>(null), exp = useRef<HTMLElement>(null);
  const years = useRef<HTMLDivElement>(null), pct = useRef<HTMLDivElement>(null);

  useTick(() => {
    const r = readClock(T.chapter, T.local);
    write(main.current, r.main);
    write(exp.current, r.exp);
    write(tail.current, r.tail);
    write(years.current, readYears(T.chapter, T.local));
    write(pct.current, readPercent(T.chapter, T.local));
    if (main.current) main.current.style.fontSize = r.infinite ? '1.5em' : '';
  });

  return (
    <button
      className="fixed top-5 right-5 z-30 text-right transition-opacity duration-1000 md:top-8 md:right-10"
      style={{ opacity: entered ? 1 : 0 }}
      onClick={() => set({ overview: true })}
      aria-label={`Cosmic clock, chapter ${c.n}: ${c.era}. Open the timeline overview.`}
    >
      <div className="font-mono text-[clamp(1.7rem,3.4vw,3rem)] leading-none tabular-nums">
        <span ref={main}>00:00:00</span>
        <sup ref={exp} className="text-[0.52em]" />
        <span ref={tail} className="ml-1 text-[0.42em] opacity-60" />
      </div>
      <div className="chrome">
        <div className="label accent mt-3">
          {c.n} · {c.era}
        </div>
        <div ref={years} className="label mt-1 opacity-60" />
        <TimelineProgress />
        <div ref={pct} className="label mt-1 opacity-40" />
      </div>
    </button>
  );
}
