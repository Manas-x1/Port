import type Lenis from 'lenis';
import gsap from 'gsap';
import { uToProgress } from './timeline';
import { T } from './state';

/** opacity of the black overlay used when cutting between distant chapters */
export const cut = { value: 0 };

/** Imperative handle on the scroll system, shared by navigation and controls. */
export const scroller = {
  lenis: null as Lenis | null,
  /** forces the scrubbed timeline to catch up with the scroll position at once */
  settle: () => {},
  /** scrollable distance in pixels */
  max: () => Math.max(1, document.documentElement.scrollHeight - window.innerHeight),

  toProgress(p: number, immediate = false) {
    const y = p * scroller.max();
    const l = scroller.lenis;
    if (!l) return window.scrollTo(0, y);
    l.scrollTo(y, {
      immediate: immediate || T.reduced,
      force: true,
      duration: 1.6,
      easing: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
    });
  },

  /**
   * Travel to a position in chapter units. Nearby positions are scrolled to;
   * distant ones are reached with a dip to black, the way a film would cut,
   * so the reader is never dragged through a dozen scenes at speed.
   */
  toU(u: number) {
    const p = uToProgress(u);
    if (Math.abs(u - T.u) < 0.9) return scroller.toProgress(p);
    gsap.killTweensOf(cut);
    gsap.to(cut, {
      value: 1,
      duration: T.reduced ? 0.01 : 0.5,
      ease: 'power2.in',
      onComplete: () => {
        scroller.toProgress(p, true);
        scroller.settle();
        gsap.to(cut, { value: 0, duration: 0.9, delay: 0.35, ease: 'power2.out' });
      },
    });
  },
};
