/**
 * SilentVideo.jsx — a silent loop without a control bar. It downloads and plays only while on screen,
 * and a click pauses or resumes it. Visitors who ask for reduced motion start it themselves.
 */
import React, { useEffect, useRef, useState } from 'react';
import useInView from '../hooks/useInView';
import { useReducedMotion } from '../hooks/useMedia';
import { Play } from './icons';

export default function SilentVideo({ src, poster, label, className = '', style }) {
  const [box, inView, seen] = useInView({ rootMargin: '0px' });
  const video = useRef(null);
  const reduceMotion = useReducedMotion();
  const [choice, setChoice] = useState(null); // what the visitor last asked for, if anything
  const playing = choice ?? !reduceMotion;

  useEffect(() => {
    const el = video.current;
    if (!el || !seen) return;
    if (inView && playing) el.play().catch(() => {});
    else el.pause();
  }, [inView, seen, playing]);

  return (
    <div ref={box} data-plain="" className={`frame ${className}`} style={style}>
      {/* The poster is a picture of its own: a <video poster> can't wait until it is near the screen */}
      <img src={poster} alt="" loading="lazy" decoding="async" className="absolute inset-0" />
      <video ref={video} src={seen ? src : undefined} muted loop playsInline preload="none" aria-label={label} className="absolute inset-0" />
      <button
        type="button"
        onClick={() => setChoice(!playing)}
        aria-label={`${playing ? 'Pause' : 'Play'} video: ${label}`}
        className="absolute inset-0 w-full h-full flex items-center justify-center focus-visible:-outline-offset-4"
      >
        {!playing && <span className="w-16 h-16 flex items-center justify-center bg-bone text-black"><Play size={22} /></span>}
      </button>
    </div>
  );
}
