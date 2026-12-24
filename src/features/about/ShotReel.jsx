/**
 * ShotReel.jsx — a slow reel of Manas's own shots behind the About text. Each clip dissolves into the
 * next; at least three others play before one comes back. It stops while it is off screen.
 */
import React, { useEffect, useRef, useState } from 'react';

// 540p, 6 seconds, no sound: about 250 KB each, fetched one at a time
const SHOTS = Array.from({ length: 15 }, (_, i) => `/videos/about-${String(i + 1).padStart(2, '0')}.mp4`);
const DISSOLVE = 1.4; // seconds

export default function ShotReel({ playing }) {
  const videos = [useRef(null), useRef(null)];
  const recent = useRef([]);
  const [front, setFront] = useState(0);
  const [started, setStarted] = useState(false);

  const load = (el) => {
    const fresh = SHOTS.filter((s) => !recent.current.includes(s));
    const shot = fresh[Math.floor(Math.random() * fresh.length)];
    recent.current = [...recent.current, shot].slice(-4);
    el.src = shot;
    el.load();
  };

  useEffect(() => { load(videos[0].current); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (playing) videos[front].current.play().catch(() => {});
    else videos.forEach((v) => v.current.pause());
  }, [playing, front]); // eslint-disable-line react-hooks/exhaustive-deps

  const onTime = (i) => (e) => {
    const { currentTime, duration } = e.currentTarget;
    if (i !== front || !duration) return;
    const next = videos[1 - i].current;
    // The next clip is fetched halfway through this one, and starts as this one runs out
    if (currentTime > duration / 2 && next.dataset.for !== recent.current.at(-1)) {
      load(next);
      next.dataset.for = recent.current.at(-1);
    }
    if (currentTime > duration - DISSOLVE && next.readyState >= 3) setFront(1 - i);
  };

  return (
    <div aria-hidden="true" className={`absolute inset-0 transition-opacity duration-1000 ${started ? 'opacity-100' : 'opacity-0'}`}>
      {videos.map((ref, i) => (
        <video
          key={i}
          ref={ref}
          muted
          playsInline
          preload="auto"
          onPlaying={() => setStarted(true)}
          onTimeUpdate={onTime(i)}
          // A clip that reaches its end while the next one is still loading simply plays again
          onEnded={(e) => i === front && playing && e.currentTarget.play().catch(() => {})}
          className="absolute inset-0 w-full h-full object-cover transition-opacity ease-in-out"
          style={{ transitionDuration: `${DISSOLVE}s`, opacity: i === front ? 1 : 0 }}
        />
      ))}
    </div>
  );
}
