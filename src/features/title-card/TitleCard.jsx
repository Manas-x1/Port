/**
 * TitleCard.jsx — the opening card: "A portfolio by / Manas Upadhyay" over the earthrise halftone.
 *
 * Shown once per visit, on the home page only. The script in index.html decides that before anything is
 * drawn (html.carded), and the card itself is part of the page's HTML, so it is the first thing on screen.
 * A click, a scroll or a key lets the visitor in, and the name behind it rises as the card fades.
 */
import React, { useEffect, useRef, useState } from 'react';
import HalftoneBackground from './HalftoneBackground';

const Rise = ({ i, className = '', children }) => (
  // Side padding, pulled back with a negative margin, so the italic's overhang isn't clipped
  <span className={`rise pt-[0.12em] -mt-[0.12em] pb-[0.06em] px-[0.12em] -mx-[0.12em] ${className}`} style={{ '--i': i }}>
    <span>{children}</span>
  </span>
);

export default function TitleCard() {
  const [state, setState] = useState('up'); // up, leaving, gone
  const [scene, setScene] = useState(false);
  const card = useRef(null);

  const enter = () => {
    try { sessionStorage.setItem('portfolio_entered', 'true'); } catch { /* storage blocked */ }
    document.documentElement.classList.remove('carded');
    setState('leaving');
  };

  useEffect(() => {
    if (!document.documentElement.classList.contains('carded')) return setState('gone');
    setScene(true);
    card.current.focus({ preventScroll: true });
    return undefined;
  }, []);

  useEffect(() => {
    if (state === 'leaving') {
      const timer = setTimeout(() => setState('gone'), 950);
      return () => clearTimeout(timer);
    }
    if (state !== 'up') return undefined;

    let touchY = null;
    const on = {
      wheel: (e) => { if (Math.abs(e.deltaY) > 20) enter(); },
      touchstart: (e) => { touchY = e.touches[0].clientY; },
      touchmove: (e) => { if (touchY !== null && Math.abs(touchY - e.touches[0].clientY) > 40) enter(); },
      keydown: (e) => {
        if (!['Enter', 'Space', 'ArrowDown', 'PageDown', 'Escape'].includes(e.code)) return;
        e.preventDefault();
        enter();
      },
    };
    for (const [name, fn] of Object.entries(on)) window.addEventListener(name, fn, { passive: name !== 'keydown' });
    return () => { for (const [name, fn] of Object.entries(on)) window.removeEventListener(name, fn); };
  }, [state]);

  if (state === 'gone') return null;
  return (
    <div ref={card} role="button" tabIndex={0} aria-label="Enter the portfolio" onClick={state === 'up' ? enter : undefined} className={`title-card focus-visible:outline-none ${state === 'leaving' ? 'leaving' : ''}`}>
      <div aria-hidden="true" className="absolute inset-0">
        {scene && <HalftoneBackground />}
        {/* keep the title readable over the lit ground */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
      </div>
      <div className="relative shell h-full flex flex-col justify-end gap-14 pb-10 sm:pb-14">
        {/* Both lines are nudged so their ink, not their boxes, starts on the column edge
            (the italic A leans 0.083em out; Inter Tight's M sits 0.037em in) */}
        <div>
          <Rise i={2} className="t-voice text-bone text-3xl sm:text-5xl mb-2 sm:mb-3 indent-[0.083em]">A portfolio by</Rise>
          <p className="font-title font-extrabold uppercase leading-[0.9] tracking-[-0.035em] [font-kerning:normal] indent-[-0.037em] text-[clamp(52px,14vw,190px)]">
            <Rise i={4}>Manas</Rise>
            <Rise i={6}>Upadhyay</Rise>
          </p>
        </div>
        <p className="t-label text-fog fade-in" style={{ '--i': 16 }}>Tap, scroll or press Enter</p>
      </div>
    </div>
  );
}
