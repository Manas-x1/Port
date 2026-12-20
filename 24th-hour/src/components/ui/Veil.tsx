'use client';

import { useRef } from 'react';
import { VEILS } from '@/data/timeline';
import { T } from '@/lib/animation/state';
import { ramp } from '@/lib/animation/math';
import { cut } from '@/lib/animation/scroll';
import { useTick } from '@/hooks/useScrollProgress';

/**
 * A full-frame colour wash between the picture and the text. It carries the
 * transitions defined in the timeline (a white-hot flash, a plunge into teal
 * water) and the dip to black used when jumping between chapters.
 */
export function Veil() {
  const wash = useRef<HTMLDivElement>(null);
  const black = useRef<HTMLDivElement>(null);
  const last = useRef({ color: '', a: -1, c: -1 });

  useTick(() => {
    let a = 0, color = '#000000';
    for (const v of VEILS) {
      const d = T.u - v.u;
      const k = d < 0 ? 1 - ramp(-d, 0, v.before) : 1 - ramp(d, 0, v.after);
      if (k > a) {
        a = k;
        color = v.color;
      }
    }
    const l = last.current;
    if (wash.current && (Math.abs(a - l.a) > 0.002 || color !== l.color)) {
      wash.current.style.opacity = a.toFixed(3);
      if (color !== l.color) wash.current.style.backgroundColor = color;
      l.a = a;
      l.color = color;
    }
    if (black.current && Math.abs(cut.value - l.c) > 0.002) {
      black.current.style.opacity = cut.value.toFixed(3);
      l.c = cut.value;
    }
  });

  return (
    <>
      {/* a soft scrim keeps text legible over bright scenes without boxing it in */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-10"
        style={{ background: 'linear-gradient(to top, rgb(0 0 0 / 0.5), transparent 42%), radial-gradient(60% 45% at 100% 0%, rgb(0 0 0 / 0.42), transparent 70%)' }}
      />
      <div ref={wash} aria-hidden className="pointer-events-none fixed inset-0 z-10 opacity-0" />
      <div ref={black} aria-hidden className="pointer-events-none fixed inset-0 z-[25] bg-black opacity-0" />
    </>
  );
}
