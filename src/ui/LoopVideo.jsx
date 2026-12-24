/**
 * LoopVideo.jsx — muted clips that play only when someone is looking at them.
 *
 *   Mouse:          while the card (the nearest link or frame) is hovered or focused
 *   Touch screens:  once 60% of it has rested on screen for a moment
 *
 * So one or two videos decode at a time and nothing downloads until it is wanted. The video fades in
 * over the picture beneath it when frames are really playing, and visitors who ask for reduced motion
 * only ever see the picture. Several clips play one after the other.
 */
import React, { useEffect, useRef, useState } from 'react';

export default function LoopVideo({ clips, label, className = '' }) {
  const box = useRef(null);
  const video = useRef(null);
  const [wanted, setWanted] = useState(false);
  const [armed, setArmed] = useState(false); // latches: the video exists from the first time it is wanted
  const [playing, setPlaying] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const want = (yes) => {
      setWanted(yes);
      if (yes) setArmed(true);
    };

    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const target = box.current.closest('a, button, figure') ?? box.current;
      const events = { pointerenter: () => want(true), pointerleave: () => want(false), focusin: () => want(true), focusout: () => want(false) };
      for (const [name, fn] of Object.entries(events)) target.addEventListener(name, fn);
      return () => { for (const [name, fn] of Object.entries(events)) target.removeEventListener(name, fn); };
    }

    // A fast scroll past a stack of cards should not download every clip it flicks by
    let rest = 0;
    const io = new IntersectionObserver(([entry]) => {
      clearTimeout(rest);
      if (entry.intersectionRatio >= 0.6) rest = setTimeout(() => want(true), 600);
      else want(false);
    }, { threshold: [0, 0.6] });
    io.observe(box.current);
    return () => {
      clearTimeout(rest);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!video.current) return;
    if (wanted) video.current.play().catch(() => {});
    else video.current.pause();
  }, [wanted, armed, n]);

  return (
    <span ref={box} className={`absolute inset-0 block ${className}`}>
      {armed && (
        <video
          ref={video}
          src={clips[n % clips.length]}
          muted
          playsInline
          preload="auto"
          loop={clips.length === 1}
          aria-label={label}
          onPlaying={() => setPlaying(true)}
          onEnded={() => setN((v) => v + 1)}
          className={`w-full h-full object-cover transition-opacity duration-500 ${playing && wanted ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </span>
  );
}
