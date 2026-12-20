'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from '@/data/chapters';
import { audio } from '@/lib/audio/engine';
import { T } from '@/lib/animation/state';
import { progressToU } from '@/lib/animation/timeline';
import { readClock } from '@/lib/animation/clock';
import { scroller } from '@/lib/animation/scroll';
import { useUI } from '@/lib/store';
import { useTick } from '@/hooks/useScrollProgress';

const KEY = 'the-24th-hour:progress';

/**
 * The threshold. It explains the analogy in one sentence, asks about sound
 * (a click is required before any audio can play), and offers to resume if
 * the reader has been here before in this session.
 */
export function Intro() {
  const entered = useUI((s) => s.entered);
  const set = useUI((s) => s.set);
  const [saved, setSaved] = useState(0);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const p = Number(sessionStorage.getItem(KEY) ?? 0);
    if (p > 0.01 && p < 0.995) setSaved(p);
  }, []);

  // remember the reader's place in the timeline
  useTick((time) => {
    if (!entered || Math.floor(time * 2) % 2) return;
    try {
      sessionStorage.setItem(KEY, T.progress.toFixed(5));
    } catch {}
  });

  const begin = (sound: boolean, resume: boolean) => {
    if (sound) audio.start();
    if (resume) {
      scroller.toProgress(saved, true);
      scroller.settle();
    }
    set({ entered: true, sound });
  };

  const u = progressToU(saved);
  const at = readClock(Math.floor(u), u % 1);
  const chapterLabel = at.exp || at.tail === 'h' ? CHAPTERS[Math.floor(u)].era.toLowerCase() : at.main;

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black px-6 py-10 text-center"
        >
          {/* the way back to the portfolio this piece belongs to */}
          <a href="/work" className="label absolute left-5 top-5 flex min-h-11 items-center px-2 opacity-60 transition-opacity hover:opacity-100 sm:left-8 sm:top-7">
            ← Portfolio
          </a>
          <div className="max-w-[720px]">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} transition={{ duration: 1.4, delay: 0.2 }} className="label">
              A journey through the beginning, evolution and end of time
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-serif text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.95] tracking-[-0.02em]"
            >
              The 24th Hour
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, delay: 1.3 }} className="mx-auto mt-8 max-w-[46ch] text-[15px] leading-[1.7] text-white/60">
              13.8 billion years, compressed into a single day. The clock is an analogy: the universe did not begin at a literal
              midnight, and its future has no fixed end.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 1.9 }} className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-5">
              <button className="label border border-white/35 px-7 py-4 transition-colors hover:border-white hover:bg-white hover:text-black" onClick={() => begin(true, false)}>
                Begin with sound
              </button>
              <button className="label border-b border-white/30 pb-1 opacity-70 transition-opacity hover:opacity-100" onClick={() => begin(false, false)}>
                Begin in silence
              </button>
            </motion.div>
            {saved > 0 && (
              <motion.button initial={{ opacity: 0 }} animate={{ opacity: 0.7 }} transition={{ delay: 2.3 }} className="label mt-8 border-b border-white/30 pb-1 hover:!opacity-100" onClick={() => begin(true, true)}>
                Continue from {chapterLabel}
              </motion.button>
            )}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.4 }} transition={{ duration: 1.2, delay: 2.5 }} className="label mt-14">
              Scroll to travel through time · headphones recommended
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
