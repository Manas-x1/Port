'use client';

import { useRef } from 'react';
import { T } from '@/lib/animation/state';
import { STARTS } from '@/lib/animation/timeline';
import { useTick } from '@/hooks/useScrollProgress';

const NOW = STARTS[10];

/**
 * The whole journey as one line. Ticks mark the chapters; the accented mark
 * is midnight, the present, which is nowhere near the end.
 */
export function TimelineProgress() {
  const fill = useRef<HTMLDivElement>(null);
  useTick(() => {
    if (fill.current) fill.current.style.transform = `scaleX(${T.progress.toFixed(4)})`;
  });
  return (
    <div className="relative mt-4 ml-auto h-3 w-[min(46vw,210px)]" aria-hidden>
      <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
      <div ref={fill} className="absolute inset-x-0 top-1/2 h-px origin-left bg-white/80" style={{ transform: 'scaleX(0)' }} />
      {STARTS.slice(1, -1).map((s, i) => (
        <div key={i} className="absolute top-1/2 h-[5px] w-px -translate-y-1/2 bg-white/25" style={{ left: `${s * 100}%` }} />
      ))}
      <div className="absolute top-0 h-3 w-px" style={{ left: `${NOW * 100}%`, background: 'var(--accent)' }} />
    </div>
  );
}
