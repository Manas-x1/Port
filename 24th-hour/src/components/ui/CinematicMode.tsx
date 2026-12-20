'use client';

import { useEffect, useRef, useState } from 'react';
import { T, setQuality } from '@/lib/animation/state';
import { toggleSound } from '@/hooks/useAudio';
import { useTick } from '@/hooks/useScrollProgress';
import { useUI } from '@/lib/store';
import { AudioController } from './AudioController';

const Icon = ({ d, fill }: { d: string; fill?: boolean }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

/**
 * The control cluster and its keyboard shortcuts:
 *   M sound · A autoplay · P freeze · C cinematic mode · I science notes · T timeline
 */
export function Controls() {
  const { entered, sound, autoplay, paused, cinematic, quality, fact, set } = useUI();
  const [wake, setWake] = useState(false);
  const hint = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const s = useUI.getState();
      if (!s.entered) return;
      switch (e.key.toLowerCase()) {
        case 'm': toggleSound(); break;
        case 'a': s.set({ autoplay: !s.autoplay, paused: false }); break;
        case 'p': s.set({ paused: !s.paused }); break;
        case 'c': s.set({ cinematic: !s.cinematic }); break;
        case 'i': s.set({ fact: s.fact ? null : 'list', overview: false }); break;
        case 't': s.set({ overview: !s.overview, fact: null }); break;
        case 'escape': s.set({ fact: null, overview: false, cinematic: false }); break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // in cinematic mode the way out appears briefly when the pointer moves
  useEffect(() => {
    if (!cinematic) return;
    let timer = 0;
    const onMove = () => {
      setWake(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setWake(false), 2200);
    };
    onMove();
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.clearTimeout(timer);
    };
  }, [cinematic]);

  useTick(() => {
    if (hint.current) hint.current.style.opacity = entered && T.progress < 0.004 && !autoplay ? '1' : '0';
  });

  const state = paused ? 'Frozen' : autoplay ? 'Playing' : sound ? 'Sound on' : 'Sound off';

  return (
    <>
      <div className="chrome fixed bottom-5 left-5 z-30 flex items-center gap-2 transition-opacity duration-1000 md:bottom-8 md:left-7" style={{ opacity: entered ? 1 : 0, pointerEvents: entered ? 'auto' : 'none' }}>
        <AudioController />
        <button className="icon-btn" onClick={() => set({ autoplay: !autoplay, paused: false })} aria-pressed={autoplay} aria-label={autoplay ? 'Stop autoplay' : 'Play the journey automatically'} title="Autoplay (A)">
          <Icon d={autoplay ? 'M4.5 4.5h7v7h-7z' : 'M5 3.5v9l7.5-4.5z'} fill={autoplay} />
        </button>
        <button className="icon-btn" onClick={() => set({ paused: !paused })} aria-pressed={paused} aria-label={paused ? 'Resume the animation' : 'Pause the animation'} title="Freeze (P)">
          <Icon d="M5.5 3.5v9M10.5 3.5v9" />
        </button>
        <button className="icon-btn" onClick={() => set({ cinematic: true })} aria-label="Cinematic mode: hide the interface" title="Cinematic mode (C)">
          <Icon d="M2.5 6V3.5H5M11 3.5h2.5V6M13.5 10v2.5H11M5 12.5H2.5V10" />
        </button>
        <button className="icon-btn" onClick={() => set({ fact: fact ? null : 'list', overview: false })} aria-pressed={!!fact} aria-label="Scientific notes for this chapter" title="Science notes (I)">
          <Icon d="M8 7.2v4M8 4.7v.1" />
        </button>
        <button
          className="icon-btn !w-auto px-3 font-mono text-[10px] tracking-[0.18em]"
          onClick={() => {
            const next = quality === 'high' ? 'low' : 'high';
            setQuality(next);
            set({ quality: next });
          }}
          aria-label={`Graphics quality: ${quality}. Applies as new scenes load.`}
          title="Graphics quality"
        >
          {quality === 'high' ? 'HQ' : 'LQ'}
        </button>
        <span className="label ml-2 hidden opacity-50 sm:inline" aria-live="polite">
          {state}
        </span>
      </div>

      <div ref={hint} aria-hidden className="chrome pointer-events-none fixed bottom-7 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-3 opacity-0 transition-opacity duration-700">
        <span className="label opacity-70">Scroll</span>
        <span className="block h-10 w-px bg-white/70" style={{ animation: 'hint 2.4s ease-in-out infinite' }} />
      </div>

      {cinematic && (
        <button
          className="label fixed bottom-6 left-6 z-30 border-b border-white/30 pb-1 transition-opacity duration-500"
          style={{ opacity: wake ? 0.7 : 0 }}
          onClick={() => set({ cinematic: false })}
        >
          Exit cinematic mode · C
        </button>
      )}
    </>
  );
}
