import { useSyncExternalStore } from 'react';

/** Whether a media query matches. Always false in the HTML written at build time */
export default function useMedia(query) {
  return useSyncExternalStore(
    (changed) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', changed);
      return () => mq.removeEventListener('change', changed);
    },
    () => window.matchMedia(query).matches,
    () => false
  );
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/** Large screen with a mouse: the only place the heavier, cursor-driven effects run */
export const useDesktopPointer = () => useMedia('(min-width: 1024px) and (hover: hover) and (pointer: fine)');
