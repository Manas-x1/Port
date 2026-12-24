import { useEffect, useRef, useState } from 'react';

/**
 * Whether an element is near the screen: [ref, inView, seen]. `seen` stays true from the first time on,
 * so heavy content (videos, WebGL) can start late and then simply pause while it is away.
 */
export default function useInView({ rootMargin = '200px 0px', initial = false } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(initial);
  const [seen, setSeen] = useState(initial);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    }, { rootMargin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, inView, seen];
}
