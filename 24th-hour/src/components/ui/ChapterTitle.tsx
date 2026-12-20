'use client';

import { useMemo, useRef } from 'react';
import { CHAPTERS } from '@/data/chapters';
import type { Beat } from '@/types/timeline';
import { T } from '@/lib/animation/state';
import { ramp } from '@/lib/animation/math';
import { scroller } from '@/lib/animation/scroll';
import { useUI } from '@/lib/store';
import { useTick } from '@/hooks/useScrollProgress';

const today = () => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

function BeatView({ beat, n, era }: { beat: Beat; n: string; era: string }) {
  const set = useUI((s) => s.set);
  const sub = beat.sub === '{date}' ? today() : beat.sub;
  switch (beat.kind) {
    case 'title':
      return (
        <>
          <div className="label mb-5 opacity-70 md:mb-7">
            Chapter {n} <span className="accent mx-2">—</span> {era}
          </div>
          <h1 className="font-serif text-[clamp(2.3rem,6.2vw,5.8rem)] leading-[1.02] tracking-[-0.01em]">{beat.text}</h1>
          {sub && <div className="label accent mt-6 md:mt-8">{sub}</div>}
        </>
      );
    case 'big':
      return (
        <>
          <p className="font-serif text-[clamp(2.1rem,5.4vw,5rem)] leading-[1.05]">{beat.text}</p>
          {sub && <div className="label accent mt-6">{sub}</div>}
        </>
      );
    case 'stamp':
      return (
        <button className="label group inline-flex items-start gap-3 text-right opacity-80 transition-opacity hover:opacity-100" onClick={() => set({ fact: beat.fact ?? 'list' })}>
          <span>{beat.text}</span>
          <span className="accent mt-[1px] grid h-4 w-4 shrink-0 place-items-center rounded-full border border-current text-[8px] tracking-normal normal-case">i</span>
        </button>
      );
    case 'end':
      return (
        <>
          <p className="font-mono text-[clamp(0.9rem,1.8vw,1.35rem)] uppercase tracking-[0.5em]">{beat.text}</p>
          <button className="label mt-12 border-b border-white/30 pb-1 opacity-60 transition-opacity hover:opacity-100" onClick={() => scroller.toU(0)}>
            Scroll back to the beginning ↑
          </button>
        </>
      );
    default:
      return <p className="font-serif text-[clamp(1.3rem,2.25vw,2.05rem)] leading-[1.24]">{beat.text}</p>;
  }
}

/**
 * The words. Each beat is fixed in the frame and faded by the timeline, so
 * text behaves like a film title rather than a block of page content, and
 * plays in reverse when the reader scrolls back.
 */
export function ChapterTitle() {
  const chapter = useUI((s) => s.chapter);
  const c = CHAPTERS[chapter];
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const beats = useMemo(() => c.beats, [c]);

  useTick(() => {
    if (T.chapter !== chapter) return;
    const t = T.local;
    beats.forEach((b, i) => {
      const el = els.current[i];
      if (!el) return;
      const f = Math.min(0.045, (b.b - b.a) * 0.3);
      const fin = b.a < 0 ? 1 : ramp(t, b.a, b.a + f), fout = b.b > 1.5 ? 0 : ramp(t, b.b - f, b.b);
      const vis = fin * (1 - fout);
      const y = T.reduced ? 0 : (1 - fin) * 22 - fout * 22;
      const centred = (b.pos ?? 'c') === 'c' || b.pos === 'bc' ? 'translateX(-50%) ' : '';
      const mid = b.kind === 'title' || b.kind === 'big' || b.kind === 'end' || (b.pos ?? 'c') === 'c' ? 'translateY(-50%) ' : '';
      el.style.opacity = vis.toFixed(3);
      el.style.transform = `${centred}${b.pos === 'bc' ? '' : mid}translateY(${y.toFixed(1)}px)`;
      el.style.visibility = vis < 0.004 ? 'hidden' : 'visible';
      el.style.pointerEvents = vis > 0.5 && (b.kind === 'stamp' || b.kind === 'end') ? 'auto' : 'none';
      if (b.kind === 'title' || b.kind === 'big') el.style.filter = vis > 0.98 || T.reduced ? 'none' : `blur(${((1 - vis) * 7).toFixed(1)}px)`;
    });
  });

  return (
    <div key={c.id} aria-live="polite">
      {beats.map((b, i) => {
        const pos = b.kind === 'title' || b.kind === 'big' || b.kind === 'end' ? 'c' : (b.pos ?? 'c');
        return (
          <div key={i} ref={(e) => { els.current[i] = e; }} className={`beat beat-${pos}`} style={{ visibility: 'hidden' }}>
            <BeatView beat={b} n={c.n} era={c.era} />
          </div>
        );
      })}
    </div>
  );
}
