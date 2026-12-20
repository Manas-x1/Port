'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from '@/data/chapters';
import { chapterClock } from '@/lib/animation/clock';
import { chapterEntry } from '@/lib/animation/timeline';
import { scroller } from '@/lib/animation/scroll';
import { useUI } from '@/lib/store';

/** Opened from the clock: the whole day, and what follows it, on one screen. */
export function TimelineOverview() {
  const open = useUI((s) => s.overview);
  const chapter = useUI((s) => s.chapter);
  const set = useUI((s) => s.set);

  const go = (i: number) => {
    set({ overview: false });
    scroller.toU(chapterEntry(i));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Timeline overview"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-40 overflow-y-auto bg-black/90 backdrop-blur-md"
        >
          <div className="mx-auto max-w-[1000px] px-6 pt-8 pb-20 md:px-10 md:pt-12">
            <div className="flex items-start justify-between gap-6">
              <div>
                <div className="label opacity-60">The 24th Hour</div>
                <h2 className="mt-3 font-serif text-[clamp(2rem,5vw,3.6rem)] leading-[1.02]">One day, and everything after.</h2>
              </div>
              <button className="label shrink-0 opacity-60 hover:opacity-100" onClick={() => set({ overview: false })}>
                Close ✕
              </button>
            </div>
            <p className="mt-6 max-w-[58ch] text-[14px] leading-[1.7] text-white/55">
              The clock compresses 13.8 billion years into 24 hours: one hour is about 575 million years. It is an analogy, not a
              measurement. After midnight the scale stops being linear, because the future is immeasurably longer than the past.
            </p>

            <ol className="mt-10">
              {CHAPTERS.map((c, i) => (
                <motion.li key={c.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.025, duration: 0.5 }}>
                  {i === 10 && <div className="label accent border-t border-white/25 pt-3 pb-1">Midnight — the present</div>}
                  {i === 11 && <div className="label border-t border-white/25 pt-3 pb-1 opacity-50">Past midnight — projections</div>}
                  <button
                    onClick={() => go(i)}
                    aria-current={i === chapter ? 'step' : undefined}
                    className={`group grid w-full grid-cols-[5.6rem_1fr] items-baseline gap-x-4 border-t border-white/10 py-4 text-left transition-colors hover:bg-white/[0.04] md:grid-cols-[8rem_2.4rem_13rem_1fr] ${i > 10 ? 'text-white/70' : ''}`}
                  >
                    <span className={`font-mono text-[clamp(1rem,2vw,1.45rem)] tabular-nums ${i === chapter ? 'accent' : ''}`}>{chapterClock(i)}</span>
                    <span className="label hidden opacity-40 md:block">{c.n}</span>
                    <span className="label hidden opacity-70 md:block">{c.era}</span>
                    <span className="font-serif text-[clamp(1.15rem,2vw,1.55rem)] leading-tight">
                      {c.title}
                      <span className="label mt-1 block opacity-60 md:hidden">{c.era}</span>
                    </span>
                  </button>
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
