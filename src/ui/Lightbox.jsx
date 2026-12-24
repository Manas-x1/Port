/**
 * Lightbox.jsx — wrap a gallery in it and every picture inside (or frame marked data-video) opens
 * full screen. Arrow keys or a swipe move on; Escape, the button or a click beside the picture closes.
 */
import React, { useEffect, useRef, useState } from 'react';
import Dialog from './Dialog';
import { Close, Next, Previous } from './icons';

const PIECES = '[data-video], img:not([data-video] img, [data-plain] img)';

// The largest version of a picture that its srcset lists
function largest(img) {
  const list = img.srcset.split(', ').filter(Boolean).map((s) => s.split(' '));
  return list.length ? list.reduce((a, b) => (parseInt(b[1], 10) > parseInt(a[1], 10) ? b : a))[0] : img.getAttribute('src');
}
const read = (el) => (el.dataset.video
  ? { video: el.dataset.video, alt: el.dataset.alt }
  : { src: largest(el), now: el.currentSrc, alt: el.alt, pixel: el.classList.contains('pixelated') });

function Viewer({ items, at, move }) {
  const touch = useRef(null);
  const item = items[at];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  // The neighbours load ahead, so moving on is instant
  useEffect(() => {
    for (const d of [1, -1]) {
      const near = items[(at + d + items.length) % items.length];
      if (near.src) new Image().src = near.src;
    }
  }, [items, at]);

  const fit = 'max-w-full max-h-full object-contain fade-in';
  return (
    <div
      className="relative flex-1 min-h-0 flex items-center justify-center px-3 sm:px-20"
      onTouchStart={(e) => { touch.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      {item.video
        ? <video key={item.video} src={item.video} aria-label={item.alt} autoPlay loop muted playsInline controls className={fit} />
        // The picture already on the page shows until the largest one is in
        : <img key={item.src} src={item.src} alt={item.alt} draggable={false} className={`${fit} ${item.pixel ? 'pixelated' : ''}`} style={{ background: `center / contain no-repeat url("${item.now}")` }} />}
      {items.length > 1 && [[-1, 'Previous', 'left-2', Previous], [1, 'Next', 'right-2', Next]].map(([d, name, side, Icon]) => (
        <button key={name} type="button" aria-label={name} onClick={() => move(d)} className={`hidden sm:flex absolute ${side} top-1/2 -translate-y-1/2 w-14 h-14 items-center justify-center text-fog hover:text-bone`}><Icon size={30} /></button>
      ))}
    </div>
  );
}

export default function Lightbox({ children, className = '' }) {
  const box = useRef(null);
  const [items, setItems] = useState([]);
  const [at, setAt] = useState(-1);
  const open = at >= 0;

  const show = (target) => {
    const els = [...box.current.querySelectorAll(PIECES)];
    const hit = target.closest('[data-video]') ?? target.closest('img');
    const i = els.indexOf(hit);
    if (i < 0) return;
    setItems(els.map(read));
    setAt(i);
  };

  // Pictures can be opened from the keyboard too
  useEffect(() => {
    box.current.querySelectorAll(PIECES).forEach((el) => {
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
    });
  }, [children]);

  return (
    <>
      <div
        ref={box}
        onClick={(e) => show(e.target)}
        onKeyDown={(e) => {
          if ((e.key !== 'Enter' && e.key !== ' ') || !e.target.matches(PIECES)) return;
          e.preventDefault();
          show(e.target);
        }}
        className={`[&_img:not([data-plain]_img)]:cursor-zoom-in [&_[data-video]]:cursor-zoom-in ${className}`}
      >
        {children}
      </div>
      <Dialog open={open} onClose={() => setAt(-1)} label="Picture viewer" onClick={(e) => { if (!e.target.closest('button, img, video')) setAt(-1); }}>
        {open && (
          <div className="h-dvh flex flex-col">
            <div className="shell flex items-center justify-between py-3 sm:py-4">
              <span className="t-label text-steel tabular-nums">{at + 1} of {items.length}</span>
              <button type="button" onClick={() => setAt(-1)} className="btn btn-ghost btn-small">Close <Close size={16} /></button>
            </div>
            <Viewer items={items} at={at} move={(d) => setAt((v) => (v + d + items.length) % items.length)} />
            <p className="shell py-4 t-label text-fog min-h-14 text-center">{items[at].alt}</p>
          </div>
        )}
      </Dialog>
    </>
  );
}
