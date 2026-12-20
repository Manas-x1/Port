'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CHAPTERS } from '@/data/chapters';
import { CERTAINTY, FACT_BY_ID } from '@/data/scientificFacts';
import type { Certainty } from '@/types/timeline';
import { useUI } from '@/lib/store';

const TONE: Record<Certainty, string> = { observed: '#8fd6a8', model: '#9fc2e8', theory: '#e9c46a', speculative: '#e58f6c' };

function Badge({ c }: { c: Certainty }) {
  return (
    <span className="label inline-flex items-center gap-2" style={{ color: TONE[c] }}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {CERTAINTY[c].label}
    </span>
  );
}

/**
 * The science behind each moment, kept out of the way until asked for. Every
 * entry is labelled by how well established it is, so an observation is never
 * confused with a projection.
 */
export function InformationPanel() {
  const fact = useUI((s) => s.fact);
  const chapter = useUI((s) => s.chapter);
  const set = useUI((s) => s.set);
  const c = CHAPTERS[chapter];
  const f = fact && fact !== 'list' ? FACT_BY_ID[fact] : null;

  return (
    <AnimatePresence>
      {fact && (
        <motion.aside
          key="panel"
          role="dialog"
          aria-label="Scientific notes"
          data-lenis-prevent
          initial={{ x: '100%', opacity: 0.4 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: '100%', opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-y-0 right-0 z-40 w-[min(100vw,460px)] overflow-y-auto border-l border-white/10 bg-black/85 px-7 pt-8 pb-12 backdrop-blur-md md:px-10"
        >
          <div className="mb-10 flex items-start justify-between gap-6">
            <span className="label opacity-60">
              Science notes <span className="accent mx-2">·</span> {c.n} {c.era}
            </span>
            <button className="label shrink-0 whitespace-nowrap opacity-60 hover:opacity-100" onClick={() => set({ fact: null })} aria-label="Close notes">
              Close ✕
            </button>
          </div>

          {f ? (
            <motion.div key={f.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Badge c={f.certainty} />
              <h2 className="mt-4 font-serif text-[2.1rem] leading-[1.08]">{f.title}</h2>
              <div className="label mt-3 opacity-60">{f.when}</div>
              <p className="mt-7 text-[15px] leading-[1.7] text-white/80">{f.body}</p>
              <p className="mt-5 text-[13px] leading-[1.6] text-white/45">{CERTAINTY[f.certainty].note}</p>
              <div className="label mt-9 mb-3 opacity-50">Sources</div>
              <ul className="space-y-2">
                {f.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="text-[13px] leading-[1.5] text-white/70 underline decoration-white/25 underline-offset-4 hover:text-white">
                      {s.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
              <button className="label mt-10 opacity-60 hover:opacity-100" onClick={() => set({ fact: 'list' })}>
                ← All notes for this chapter
              </button>
            </motion.div>
          ) : (
            <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
              <h2 className="font-serif text-[2.1rem] leading-[1.08]">{c.title}</h2>
              <p className="mt-5 text-[14px] leading-[1.65] text-white/60">
                What is shown here ranges from direct observation to open speculation. Each note says which.
              </p>
              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {c.facts.map((id) => {
                  const x = FACT_BY_ID[id];
                  return (
                    <li key={id}>
                      <button className="group w-full py-5 text-left" onClick={() => set({ fact: id })}>
                        <Badge c={x.certainty} />
                        <div className="mt-2 flex items-baseline justify-between gap-4">
                          <span className="font-serif text-[1.45rem] leading-tight">{x.title}</span>
                          <span className="accent transition-transform group-hover:translate-x-1">→</span>
                        </div>
                        <div className="label mt-1 opacity-50">{x.when}</div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
