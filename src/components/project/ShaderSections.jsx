/**
 * ShaderSections.jsx — the middle of a shader's page (project.shader, from data/shaders.js):
 *   before/after slider, second scene, then breakdown video, film or palettes, materials and facts in one row.
 * ProjectDetailLayout passes its Label and the next section number, so numbering carries on.
 */
import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import LightboxGallery from '../ui/Lightbox';
import useInView from '../../hooks/useInView';
import './shaderCards.css';

const FULL = '(min-width: 1440px) 1344px, 94vw';

function Picture({ image, sizes = FULL, pixel = false, ...rest }) {
  return (
    <img src={image.src} srcSet={image.srcSet} sizes={image.srcSet && sizes} alt={image.alt} loading="lazy" decoding="async" className={pixel ? 'pixelated' : ''} {...rest} />
  );
}

// A close-up of the finished render, cut from the same file the slider shows. The picture is laid out at
// its own size (wide: 16 by 9) and moved so the spot sits in the middle of the window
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

// Numbers on the picture. Hover, focus or tap one and a card drawn in the page's own shader style says
// which shader is on that object (the styles are in shaderCards.css, picked by the project slug)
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
      {theme === 'gouache-paint-shader' && (
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="gouache-edge" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
      )}
      {pair.spots.map((s, i) => {
        const shown = side && !(s.finishedOnly && side === 'grey');
        const shader = s.shader ?? pair.shader;
        return (
          <div
            key={i}
            className={`absolute transition-[opacity,visibility] duration-300 ${shown ? 'visible opacity-100' : 'invisible opacity-0'} ${open === i ? 'z-10' : ''}`}
            style={{ left: `${s.x}%`, top: `${s.y}%` }}
          >
            <button
              type="button"
              data-spot
              aria-label={`${s.object}: ${shader} shader, ${s.material} material`}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
              onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(null)}
              onFocus={() => setOpen(i)}
              onBlur={() => setOpen(null)}
              onClick={() => setOpen(i)}
              className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-5 h-5 sm:w-7 sm:h-7 p-0 border-0 cursor-pointer font-mono text-[11px] sm:text-[13px] leading-none outline outline-1 outline-void-black transition-colors duration-200 ${open === i ? 'bg-ember-orange text-void-black' : 'bg-bone-white text-void-black'}`}
            >
              {i + 1}
            </button>
            {shown && open === i && (
              // Opens away from the nearer edge, and slides sideways by the spot's own x so it never leaves the picture
              <div
                aria-hidden="true"
                className={`absolute w-max ${s.y < 50 ? 'top-5 sm:top-6' : 'bottom-5 sm:bottom-6'}`}
                style={{ transform: `translateX(-${s.x}%)` }}
              >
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

// The grey model lies over the finished picture and is cut off at the handle. A range input covers
// the frame, so mouse, touch and arrow keys all work. Slid to either end, the numbers appear
function Compare({ pair, pixel, theme }) {
  const [at, setAt] = useState(50);
  const side = at >= 88 ? 'grey' : at <= 12 ? 'finished' : null;
  const tag = 'pointer-events-auto px-3 py-2 border-0 bg-void-black/70 hover:bg-bone-white hover:text-void-black text-bone-white t-label cursor-pointer transition-colors duration-300';
  return (
    <>
      <div className="relative">
        <div className="relative">
          <div className="frame aspect-video select-none">
            <Picture image={pair.final} pixel={pixel} style={{ position: 'absolute', inset: 0 }} />
            <Picture image={pair.grey} style={{ position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - at}% 0 0)` }} />
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={at}
              onChange={(e) => setAt(Number(e.target.value))}
              onKeyDown={(e) => {
                const d = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key];
                if (!d) return;
                e.preventDefault();
                setAt((v) => Math.min(100, Math.max(0, v + d)));
              }}
              aria-label="Compare the grey 3D model with the finished picture"
              aria-valuetext={`${Math.round(at)}% grey model`}
              className="compare-range peer"
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-bone-white peer-focus-visible:[&>span]:bg-ember-orange" style={{ left: `${at}%` }}>
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-bone-white text-void-black text-lg">↔</span>
            </div>
          </div>
          {/* Outside the frame, which clips: on a phone a card is taller than the picture */}
          <Spots pair={pair} side={side} theme={theme} pixel={pixel} />
        </div>
        {/* Under the picture while it is small, so the buttons never cover a number */}
        <div className="pointer-events-none flex justify-between mt-3 xl:mt-0 xl:absolute xl:inset-x-5 xl:bottom-5">
          <button type="button" onClick={() => setAt(100)} className={tag}>3D model</button>
          <button type="button" onClick={() => setAt(0)} className={tag}>Finished</button>
        </div>
      </div>
      <p className="t-body text-fog-light m-0 mt-6 max-w-[70ch]">{pair.how}</p>
      <ol className="list-none m-0 mt-6 p-0 grid grid-cols-1 sm:grid-cols-2 gap-x-[var(--col-gap)] xl:sr-only">
        {pair.spots.map((s, i) => (
          <li key={i} className="rule-t py-3 flex gap-4 items-baseline">
            <span className="t-label text-steel-mid tabular-nums shrink-0">{String(i + 1).padStart(2, '0')}</span>
            <span className="font-display text-[16px] leading-snug text-bone-white">
              {s.object}
              <span className="block font-mono text-[12px] text-fog-light mt-0.5">{s.shader ?? pair.shader} · {s.material}</span>
            </span>
          </li>
        ))}
      </ol>
    </>
  );
}

// Silent film without a control bar: it downloads and loops only while on screen, and a click pauses
// or resumes it. Visitors who ask for reduced motion get the poster and start it themselves
function SilentVideo({ src, poster, label, aspect }) {
  const [box, inView, seen] = useInView({ rootMargin: '0px' });
  const video = useRef(null);
  const reduceMotion = useReducedMotion();
  const [choice, setChoice] = useState(null); // what the visitor last asked for, if anything
  const playing = choice ?? !reduceMotion;

  useEffect(() => {
    const el = video.current;
    if (!el || !seen) return;
    if (inView && playing) el.play().catch(() => {});
    else el.pause();
  }, [inView, seen, playing]);

  return (
    <div ref={box} className={`frame ${aspect}`}>
      <video
        ref={video}
        src={seen ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <button
        type="button"
        onClick={() => setChoice(!playing)}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute inset-0 w-full h-full p-0 border-0 bg-transparent cursor-pointer flex items-center justify-center focus-visible:-outline-offset-2"
      >
        {!playing && (
          <span aria-hidden="true" className="w-14 h-14 flex items-center justify-center bg-void-black/60 border border-bone-white/40 text-bone-white">▶</span>
        )}
      </button>
    </div>
  );
}

// One piece of media in the closing row. Its share of the width follows its shape (width / height), so
// tall and square pieces side by side all end at the same height and fill the row
function Tile({ ratio, title, note, children }) {
  return (
    <figure className="m-0 min-w-0 w-full md:w-auto" style={{ flex: `${ratio} 1 0%` }}>
      {children}
      <figcaption className="flex justify-between gap-4 mt-4">
        <span className="font-display text-[17px] leading-snug text-bone-white">{title}</span>
        {note && <span className="t-label text-steel-mid shrink-0 pt-1">{note}</span>}
      </figcaption>
    </figure>
  );
}

function Section({ children }) {
  return (
    // "!": .section is unlayered CSS, so a plain pt-0 loses to it
    <section className="section !pt-0">
      <div className="shell">{children}</div>
    </section>
  );
}

export default function ShaderSections({ project, Label, start }) {
  let n = start;
  const next = () => String(n++).padStart(2, '0');
  const { main, second, breakdown, film, looks, materials, engine } = project.shader;
  const { pixel, title } = project;
  const extra = film || looks; // a third piece of media: the facts then run under the row, not beside it

  return (
    <>
      <Section>
        <Label index={next()} aside="Slide to either end, then pick a number">Before and after</Label>
        <div className="reveal">
          <Compare pair={main} pixel={pixel} theme={project.slug} />
        </div>
      </Section>

      {second && (
        <Section>
          <Label index={next()} aside="Slide to either end, then pick a number">Second scene</Label>
          <div className="reveal">
            <h3 className="t-h3 text-bone-white m-0 mb-6">{second.name}</h3>
            <Compare pair={second} pixel={pixel} theme={project.slug} />
          </div>
        </Section>
      )}

      <Section>
        <Label index={next()}>Breakdown and materials</Label>
        <div className={`reveal grid gap-[var(--col-gap)] gap-y-10 ${extra ? '' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,3.6fr)]'}`}>
          <dl className={`m-0 order-last ${extra ? 'grid sm:grid-cols-3 gap-x-[var(--col-gap)]' : 'lg:order-first lg:flex lg:flex-col'}`}>
            {[['Software', 'Blender'], ['Render engine', engine], ['My role', project.role]].map(([k, v]) => (
              <div key={k} className="rule-t py-4 flex-1">
                <dt className="t-label text-steel-mid mb-2">{k}</dt>
                <dd className="m-0 font-display text-[17px] leading-snug text-bone-white">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="min-w-0 flex flex-col md:flex-row gap-[var(--col-gap)] gap-y-10">
            <Tile ratio={0.8} title="Breakdown" note="8 sec">
              <SilentVideo {...breakdown} aspect="aspect-[4/5]" label={`${title}: the ${main.name.toLowerCase()} scene wiping between the finished picture and the grey 3D model`} />
            </Tile>
            {film && (
              <Tile ratio={1} title={film.context ?? 'Film'} note={film.duration}>
                <SilentVideo src={film.src} poster={film.poster} label={film.label} aspect="aspect-square" />
              </Tile>
            )}
            {looks && (
              <Tile ratio={0.8} title="Same scene, other palettes">
                <LightboxGallery>
                  <div className="frame aspect-[4/5]"><Picture image={looks} pixel={pixel} /></div>
                </LightboxGallery>
              </Tile>
            )}
            <Tile ratio={0.8} title="Material set" note="12">
              <LightboxGallery>
                <div className="frame aspect-[4/5]"><Picture image={materials} pixel={pixel} /></div>
              </LightboxGallery>
            </Tile>
          </div>
        </div>
      </Section>
    </>
  );
}
