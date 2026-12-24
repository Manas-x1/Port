/**
 * Compare.jsx — the plain grey 3D model over the finished picture, cut off at a handle.
 *
 * A range input covers the picture, so mouse, touch and arrow keys all work. Slid to either end, numbers
 * appear where the scene has them: each one opens a card, drawn in the page's own shader style, that says
 * which shader and material is on that object (styles in shaderCards.css, picked by the project's slug).
 */
import React, { useEffect, useRef, useState } from 'react';
import { Sides } from '../../ui/icons';
import './shaderCards.css';

const FULL = '(min-width: 1700px) 1600px, 94vw';

// A close-up of the finished picture, cut from the same file the slider shows: laid out at its own size
// (16 by 9) and moved so the spot sits in the middle of the window
const CROP = { w: 208, h: 104 };
function cropStyle({ src, width }, { x, y }) {
  const place = (at, full, box) => Math.min(0, Math.max(box - full, box / 2 - (at / 100) * full));
  const height = (width * 9) / 16;
  return {
    height: CROP.h,
    backgroundImage: `url(${src})`,
    backgroundSize: `${width}px ${height}px`,
    backgroundPosition: `${place(x, width, CROP.w)}px ${place(y, height, CROP.h)}px`,
  };
}

function Spots({ pair, side, theme, pixel }) {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    if (open === null) return undefined;
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !e.target.closest?.('[data-spot]')) setOpen(null);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {pair.spots.map((s, i) => {
        const shown = side && !(s.finishedOnly && side === 'grey');
        const shader = s.shader ?? pair.shader;
        return (
          <div key={i} className={`absolute transition-[opacity,visibility] duration-300 ${shown ? 'visible opacity-100' : 'invisible opacity-0'} ${open === i ? 'z-10' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}>
            <button
              type="button"
              data-spot
              aria-label={`${s.object}: ${shader} shader, ${s.material} material`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
              onFocus={() => setOpen(i)}
              onBlur={() => setOpen(null)}
              onClick={() => setOpen(i)}
              className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full text-[12px] sm:text-[14px] font-medium leading-none tabular-nums text-black shadow-[0_0_0_2px_#000] after:absolute after:-inset-1.5 after:content-[''] transition-colors duration-200 ${open === i ? 'bg-accent' : 'bg-bone'}`}
            >
              {i + 1}
            </button>
            {shown && open === i && (
              // Opens away from the nearer edge, and slides sideways by the spot's own x so it never leaves the picture
              <div aria-hidden="true" className={`absolute w-max ${s.y < 50 ? 'top-6 sm:top-7' : 'bottom-6 sm:bottom-7'}`} style={{ transform: `translateX(-${s.x}%)` }}>
                <div className="shader-card" data-style={theme}>
                  <div className={`shader-card-crop ${pixel ? 'pixelated' : ''}`} style={cropStyle(pair.final, s)} />
                  <div className="shader-card-text">
                    <span className="shader-card-object">{s.object}</span>
                    <span className="shader-card-name">{shader}</span>
                    <span className="shader-card-material">Material: {s.material}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

const Side = ({ image, pixel, style }) => (
  <img src={image.src} srcSet={image.srcSet} sizes={FULL} alt={image.alt} loading="lazy" decoding="async" className={`absolute inset-0 ${pixel ? 'pixelated' : ''}`} style={style} />
);

export default function Compare({ pair, ratio = 16 / 9, pixel, theme }) {
  const box = useRef(null);
  const range = useRef(null);
  const [side, setSide] = useState(null);

  // The handle follows a CSS variable, so dragging redraws the two layers and nothing else
  const moveTo = (value) => {
    const at = Math.min(100, Math.max(0, value));
    range.current.value = at;
    range.current.setAttribute('aria-valuetext', `${Math.round(at)}% grey model`);
    box.current.style.setProperty('--at', `${at}%`);
    setSide(at >= 88 ? 'grey' : at <= 12 ? 'finished' : null);
  };

  const tag = 'btn btn-small btn-ghost bg-black/70';
  return (
    <div className="mx-auto" style={{ width: ratio < 1.4 ? `min(100%, ${Math.round(ratio * 88)}svh)` : undefined }}>
      <div ref={box} className="relative" style={{ '--at': '50%' }}>
        <div className="frame select-none" style={{ aspectRatio: ratio }}>
          <Side image={pair.final} pixel={pixel} />
          <Side image={pair.grey} style={{ clipPath: 'inset(0 calc(100% - var(--at)) 0 0)' }} />
          <input
            ref={range}
            type="range"
            min="0"
            max="100"
            step="0.1"
            defaultValue="50"
            onInput={(e) => moveTo(Number(e.target.value))}
            onKeyDown={(e) => {
              const d = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
              if (!d) return;
              e.preventDefault();
              moveTo(Number(e.currentTarget.value) + d);
            }}
            aria-label="Compare the grey 3D model with the finished picture"
            aria-valuetext="50% grey model"
            className="compare-range peer"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 will-change-transform peer-focus-visible:[&>span>span]:bg-accent" style={{ transform: 'translateX(var(--at))' }}>
            <span className="absolute inset-y-0 left-0 w-[2px] -ml-px bg-bone">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center bg-bone text-black"><Sides size={22} /></span>
            </span>
          </div>
        </div>
        {/* Outside the frame, which clips: on a phone a card is taller than the picture */}
        {pair.spots && <Spots pair={pair} side={side} theme={theme} pixel={pixel} />}
      </div>
      <div className="flex justify-between gap-4 mt-3">
        <button type="button" onClick={() => moveTo(100)} className={tag}>3D model</button>
        <button type="button" onClick={() => moveTo(0)} className={tag}>Finished</button>
      </div>
      {(pair.how || pair.spots) && (
        <div className="grid-12 gap-y-6 mt-8">
          {pair.how && <p className="col-span-4 lg:col-span-5 t-body text-fog">{pair.how}</p>}
          {pair.spots && (
            <details className="col-span-4 lg:col-start-7 lg:col-span-6 group">
              <summary className="min-h-11 inline-flex items-center cursor-pointer link-line">All {pair.spots.length} numbers as a list</summary>
              <ol className="mt-3 sm:columns-2 gap-x-[var(--gap)]">
                {pair.spots.map((s, i) => (
                  <li key={i} className="flex gap-3 pb-3 break-inside-avoid t-label">
                    <span className="text-steel tabular-nums w-5 shrink-0">{i + 1}</span>
                    <span>{s.object}<span className="block text-steel">{s.shader ?? pair.shader}, {s.material}</span></span>
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>
      )}
    </div>
  );
}
