'use client';

import { CHAPTERS } from '@/data/chapters';
import { chapterClock } from '@/lib/animation/clock';

/**
 * Shown when WebGL 2 is unavailable. The pictures are gone but the story,
 * the clock and the science all survive as a readable page.
 */
export function Fallback() {
  return (
    <div className="mx-auto max-w-[820px] px-6 py-[14vh]">
      <div className="label opacity-60">A journey through the beginning, evolution and end of time</div>
      <h1 className="mt-6 font-serif text-[clamp(3rem,10vw,6.5rem)] leading-[0.95]">The 24th Hour</h1>
      <p className="mt-8 max-w-[52ch] text-[15px] leading-[1.7] text-white/60">
        This device cannot run the 3D experience, so here is the story in words. Imagine all 13.8 billion years of cosmic
        history as one day: the clock is an analogy, not a measurement.
      </p>
      {CHAPTERS.map((c, i) => (
        <section key={c.id} className="mt-[16vh] border-t border-white/15 pt-6">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-2xl tabular-nums" style={{ color: c.accent }}>
              {chapterClock(i)}
            </span>
            <span className="label opacity-60">
              {c.n} · {c.era}
            </span>
          </div>
          <h2 className="mt-6 font-serif text-[clamp(2rem,6vw,3.6rem)] leading-[1.04]">{c.title}</h2>
          {c.beats
            .filter((b) => b.kind === 'line' || b.kind === 'big' || b.kind === 'end')
            .map((b, j) => (
              <p key={j} className="mt-5 max-w-[40ch] font-serif text-[1.45rem] leading-[1.3] text-white/80">
                {b.text}
              </p>
            ))}
        </section>
      ))}
    </div>
  );
}
