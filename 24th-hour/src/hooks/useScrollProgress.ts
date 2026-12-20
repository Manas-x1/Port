import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Runs a callback on every animation frame without causing React renders.
 * UI that follows the timeline (clock digits, text opacity, the progress bar)
 * reads the shared `T` state here and writes straight to the DOM.
 */
export function useTick(cb: (time: number, dt: number) => void) {
  const ref = useRef(cb);
  ref.current = cb;
  useEffect(() => {
    const fn = (time: number, deltaMs: number) => ref.current(time, Math.min(deltaMs / 1000, 0.1));
    gsap.ticker.add(fn);
    return () => gsap.ticker.remove(fn);
  }, []);
}
