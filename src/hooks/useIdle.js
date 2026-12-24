import { useEffect, useState } from 'react';

/** True once the page has loaded and the browser has a quiet moment, for extras that can wait */
export default function useIdle(enabled = true) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    if (!enabled) return undefined;
    let id = 0;
    const ask = () => {
      id = window.requestIdleCallback ? requestIdleCallback(() => setIdle(true), { timeout: 2500 }) : setTimeout(() => setIdle(true), 600);
    };
    if (document.readyState === 'complete') ask();
    else window.addEventListener('load', ask, { once: true });
    return () => {
      window.removeEventListener('load', ask);
      if (window.cancelIdleCallback) cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, [enabled]);
  return idle;
}
