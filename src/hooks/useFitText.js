import { useLayoutEffect, useRef, useState } from 'react';

const applyCase = (s, transform) => (transform === 'uppercase' ? s.toUpperCase() : transform === 'lowercase' ? s.toLowerCase() : s);

// How far the first letter sits inside its text box, and how much narrower the visible
// letters are than that box, both in em. Measured from the font at a large size.
function measureInk(el) {
  const cs = getComputedStyle(el);
  const text = applyCase(el.textContent.trim(), cs.textTransform);
  const ctx = document.createElement('canvas').getContext('2d');
  if (!text || !ctx) return { left: 0, trim: 0 };
  ctx.font = `${cs.fontStyle} ${cs.fontWeight} 1000px ${cs.fontFamily}`;
  const first = ctx.measureText(text[0]);
  const last = ctx.measureText(text[text.length - 1]);
  const left = -first.actualBoundingBoxLeft / 1000;
  const right = (last.width - last.actualBoundingBoxRight) / 1000;
  // Tracking is also added after the last letter, so the box ends that much early
  const tracking = (parseFloat(cs.letterSpacing) || 0) / parseFloat(cs.fontSize);
  return { left, trim: left + right + tracking };
}

/**
 * Sizes a line of text so it spans exactly the width of its container.
 * Width scales linearly with font-size, so one measurement is enough.
 * Re-runs on resize and whenever a web font finishes loading.
 * With `fitHeight`, also caps the size to the box height (box must get its height from layout).
 * `inkTrimEm`: how much narrower the visible letters are than the text box, in em
 * (side bearings minus overhangs), so the ink rather than the box spans the width.
 * `ink`: measures that from the font instead, for text that isn't known ahead; set the
 * returned `inkOffset` (em) as the line's left margin to bring its first letter to the edge.
 */
export default function useFitText({ fitHeight = false, inkTrimEm = 0, ink = false } = {}) {
  const boxRef = useRef(null);
  const textRef = useRef(null);
  const [fontSize, setFontSize] = useState(null);
  const [inkOffset, setInkOffset] = useState(0);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;

    const fit = () => {
      const current = parseFloat(getComputedStyle(text).fontSize);
      const natural = text.getBoundingClientRect().width;
      if (!natural || !current || !box.clientWidth) return; // hidden at this breakpoint
      const measured = ink ? measureInk(text) : { left: 0, trim: inkTrimEm };
      // natural width is proportional to size; the ink is `trim` em narrower than it
      let size = box.clientWidth / (natural / current - measured.trim);
      if (fitHeight && box.clientHeight) {
        const naturalH = text.getBoundingClientRect().height;
        if (naturalH) size = Math.min(size, (box.clientHeight / naturalH) * current);
      }
      setFontSize((prev) => (prev && Math.abs(prev - size) < 0.1 ? prev : Math.floor(size * 100) / 100));
      setInkOffset(-measured.left || 0);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    document.fonts?.addEventListener?.('loadingdone', fit);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', fit);
      document.fonts?.removeEventListener?.('loadingdone', fit);
    };
  }, [fitHeight, inkTrimEm, ink]);

  return { boxRef, textRef, fontSize, inkOffset };
}
