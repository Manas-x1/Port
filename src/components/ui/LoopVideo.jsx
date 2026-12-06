/**
 * LoopVideo.jsx — muted shot that plays only when someone is looking at it.
 *
 *   Mouse/trackpad: plays while hovered (or focused), poster otherwise.
 *   Touch screens:  plays while at least 60% of it is on screen.
 *
 * So at most one or two videos decode at a time instead of every clip in view,
 * which is what kept scrolling smooth. Nothing downloads until first needed,
 * and visitors who ask for reduced motion only ever see the poster.
 */
import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// fade: the video stays invisible until frames are actually playing, then fades in over
// whatever sits beneath it (thumbnail, brand backdrop) and back out when it stops.
// srcs: a playlist instead of one src; each clip plays through, then the next one starts.
export default function LoopVideo({ src, srcs, poster, className = '', label, hoverTarget, fade = false }) {
  const list = srcs?.length ? srcs : [src];
  const [idx, setIdx] = useState(0);
  const current = list[idx % list.length];
  const multi = list.length > 1;
  const ref = useRef(null);
  const [armed, setArmed] = useState(false); // source attached (latches)
  const [wantPlay, setWantPlay] = useState(false);
  const [playing, setPlaying] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;

    if (finePointer()) {
      const target = (hoverTarget && el.closest(hoverTarget)) || el;
      const on = () => {
        setArmed(true);
        setWantPlay(true);
      };
      const off = () => setWantPlay(false);
      target.addEventListener('pointerenter', on);
      target.addEventListener('pointerleave', off);
      target.addEventListener('focusin', on);
      target.addEventListener('focusout', off);
      return () => {
        target.removeEventListener('pointerenter', on);
        target.removeEventListener('pointerleave', off);
        target.removeEventListener('focusin', on);
        target.removeEventListener('focusout', off);
      };
    }

    // Touch: only start once the video has rested on screen a moment, so a fast scroll
    // past a stack of cards doesn't download every clip it flicks by.
    let dwell = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(dwell);
        if (entry.intersectionRatio >= 0.6) {
          dwell = setTimeout(() => {
            setArmed(true);
            setWantPlay(true);
          }, 600);
        } else {
          setWantPlay(false);
        }
      },
      { threshold: [0, 0.6] }
    );
    io.observe(el);
    return () => {
      clearTimeout(dwell);
      io.disconnect();
    };
  }, [reduceMotion, hoverTarget]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !armed) return;
    if (wantPlay) el.play().catch(() => {});
    else el.pause();
  }, [armed, wantPlay, current]);

  return (
    <video
      ref={ref}
      className={fade ? `${className} transition-opacity duration-700 ${playing && wantPlay ? 'opacity-100' : 'opacity-0'}` : className}
      onPlaying={() => setPlaying(true)}
      onPause={(e) => { if (!e.currentTarget.ended) setPlaying(false); }}
      poster={poster}
      muted
      loop={!multi}
      onEnded={multi ? () => setIdx((i) => (i + 1) % list.length) : undefined}
      playsInline
      preload="none"
      aria-label={label}
      src={armed ? current : undefined}
    />
  );
}
