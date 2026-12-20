'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { T } from '@/lib/animation/state';
import { TOTAL } from '@/lib/animation/timeline';
import { scroller } from '@/lib/animation/scroll';
import { useUI } from '@/lib/store';

gsap.registerPlugin(ScrollTrigger);

/** seconds of autoplay per viewport of scroll */
const AUTOPLAY_PACE = 10;
/** fastest sustained scroll, in viewports per second, and the most that can be spent at once */
const MAX_SPEED = 1.25;
const BURST = 0.45;

/**
 * Owns scrolling. Lenis smooths the input; a single GSAP timeline, scrubbed
 * by ScrollTrigger, turns scroll position into `T.progress`. Everything else
 * in the experience is derived from that one number, which is why scrolling
 * backwards reverses the whole film.
 */
export function ScrollController() {
  const track = useRef<HTMLDivElement>(null);
  const entered = useUI((s) => s.entered);
  const paused = useUI((s) => s.paused);
  const locked = useUI((s) => s.overview || s.fact !== null);

  useEffect(() => {
    let allowance = BURST, refilled = performance.now();
    const lenis = new Lenis({
      lerp: 0.075,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.2,
      smoothWheel: !T.reduced,
      // A speed limit, so a hard flick of the wheel cannot throw the reader past a
      // whole passage. Input draws on a small allowance that refills over time.
      virtualScroll: (e) => {
        // touch scrolling is native and already bounded by the finger
        if (e.event.type.includes('touch')) return true;
        const now = performance.now(), vh = window.innerHeight;
        allowance = Math.min(BURST, allowance + ((now - refilled) / 1000) * MAX_SPEED);
        refilled = now;
        const take = Math.min(Math.abs(e.deltaY) / vh, allowance);
        allowance -= take;
        if (take < 1e-4) {
          if (e.event.cancelable) e.event.preventDefault();
          return false;
        }
        e.deltaY = Math.sign(e.deltaY) * take * vh;
        return true;
      },
    });
    scroller.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const master = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
    master.to(T, { progress: 1, duration: 1 }, 0);
    const st = ScrollTrigger.create({
      trigger: track.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: T.reduced ? true : 0.55,
      animation: master,
    });
    scroller.settle = () => {
      ScrollTrigger.update();
      st.getTween()?.progress(1);
      master.progress(st.progress);
    };

    const tick = (time: number, deltaMs: number) => {
      const ui = useUI.getState();
      if (ui.autoplay && !ui.paused) {
        const max = scroller.max();
        const y = lenis.scroll + (window.innerHeight / AUTOPLAY_PACE) * Math.min(deltaMs / 1000, 0.1);
        if (y >= max - 1) ui.set({ autoplay: false });
        else lenis.scrollTo(y, { immediate: true, force: true });
      }
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const onPointer = (e: PointerEvent) => {
      T.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      T.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointer);
      gsap.ticker.remove(tick);
      st.kill();
      master.kill();
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);

  // the journey cannot be scrolled before it begins, while frozen, or behind a panel
  useEffect(() => {
    const l = scroller.lenis;
    if (!l) return;
    if (entered && !paused && !locked) l.start();
    else l.stop();
  }, [entered, paused, locked]);

  return <div ref={track} aria-hidden style={{ height: `${(TOTAL + 1) * 100}vh` }} />;
}
