/**
 * ShaderSections.jsx — the middle of a shader's page (project.shader, from data/shaders.js):
 *   before/after slider, breakdown video, second scene, longer film, materials with the facts beside them.
 * ProjectDetailLayout passes its Label and the next section number, so numbering carries on.
 */
import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import LightboxGallery from '../ui/Lightbox';
import useInView from '../../hooks/useInView';

const FULL = '(min-width: 1440px) 1344px, 94vw';

function Picture({ image, sizes = FULL, pixel = false, ...rest }) {
  return (
    <img src={image.src} srcSet={image.srcSet} sizes={image.srcSet && sizes} alt={image.alt} loading="lazy" decoding="async" className={pixel ? 'pixelated' : ''} {...rest} />
  );
}

// Which material is on which object. On wide screens each spot carries its label; below that there is
// no room, so the picture shows numbers and the list under it explains them
function Spots({ spots, side }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${side ? 'opacity-100' : 'opacity-0'}`}>
      {spots.map((s, i) => (
        <div
          key={i}
          className={`absolute transition-opacity duration-300 ${s.finishedOnly && side === 'grey' ? 'opacity-0' : ''}`}
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
        >
          <span className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-5 h-5 xl:w-2.5 xl:h-2.5 bg-bone-white text-void-black font-mono text-[11px] leading-none outline outline-1 outline-void-black">
            <span className="xl:hidden">{i + 1}</span>
          </span>
          <span className={`hidden xl:block absolute top-0 -translate-y-1/2 px-2.5 py-1.5 bg-void-black/85 whitespace-nowrap ${s.left ? 'right-3' : 'left-3'}`}>
            <span className="block font-display text-[14px] leading-tight text-bone-white">{s.object}</span>
            <span className="block font-mono text-[11px] leading-tight text-fog-light mt-0.5">{s.material}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

// The grey model lies over the finished picture and is cut off at the handle. A range input covers
// the frame, so mouse, touch and arrow keys all work. Slid to either end, the picture is labelled
function Compare({ pair, pixel }) {
  const [at, setAt] = useState(50);
  const side = at >= 88 ? 'grey' : at <= 12 ? 'finished' : null;
  const tag = 'pointer-events-auto px-3 py-2 border-0 bg-void-black/70 hover:bg-bone-white hover:text-void-black text-bone-white t-label cursor-pointer transition-colors duration-300';
  return (
    <>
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
          <Spots spots={pair.spots} side={side} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-px bg-bone-white peer-focus-visible:[&>span]:bg-ember-orange" style={{ left: `${at}%` }}>
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-bone-white text-void-black text-lg">↔</span>
          </div>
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
              <span className="block font-mono text-[12px] text-fog-light mt-0.5">{s.material}</span>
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

// Words on the left, a tall or square piece of media on the right (as in the Scenes list)
function Row({ title, text, below, children }) {
  return (
    <div className="reveal grid-12 gap-y-6 items-start">
      <div className="col-span-4 lg:sticky lg:top-28">
        <h3 className="t-h3 text-bone-white m-0">{title}</h3>
        {text && <p className="t-body text-fog-light m-0 mt-4 max-w-[46ch]">{text}</p>}
        {below}
      </div>
      <div className="col-span-4 lg:col-start-6 lg:col-span-7">{children}</div>
    </div>
  );
}

function Section({ children }) {
  return (
    <section className="section pt-0">
      <div className="shell">{children}</div>
    </section>
  );
}

export default function ShaderSections({ project, Label, start }) {
  let n = start;
  const next = () => String(n++).padStart(2, '0');
  const { main, second, breakdown, film, looks, materials, engine } = project.shader;
  const { pixel, title } = project;

  return (
    <>
      <Section>
        <Label index={next()} aside="Slide to either end for the materials">Before and after</Label>
        <div className="reveal">
          <Compare pair={main} pixel={pixel} />
        </div>
      </Section>

      <Section>
        <Label index={next()} aside="8 sec · loop">Breakdown</Label>
        <Row title={main.name} text="The finished picture wipes to the plain grey model behind it, and back.">
          <SilentVideo {...breakdown} aspect="aspect-[4/5]" label={`${title}: the ${main.name.toLowerCase()} scene wiping between the finished picture and the grey 3D model`} />
        </Row>
      </Section>

      {second && (
        <Section>
          <Label index={next()} aside="Slide to either end for the materials">Second scene</Label>
          <div className="reveal">
            <h3 className="t-h3 text-bone-white m-0 mb-6">{second.name}</h3>
            <Compare pair={second} pixel={pixel} />
          </div>
        </Section>
      )}

      {film && (
        <Section>
          <Label index={next()} aside={film.duration}>Film</Label>
          <Row title={film.caption} text={film.context}>
            <SilentVideo src={film.src} poster={film.poster} label={film.label} aspect="aspect-square" />
          </Row>
        </Section>
      )}

      {looks && (
        <Section>
          <Label index={next()}>Palettes</Label>
          <Row title="Same scene, other palettes">
            <LightboxGallery>
              <div className="frame aspect-[4/5]"><Picture image={looks} pixel={pixel} /></div>
            </LightboxGallery>
          </Row>
        </Section>
      )}

      <Section>
        <Label index={next()}>Materials</Label>
        <Row
          title="Material set"
          below={
            <dl className="m-0 mt-8 lg:mt-12 rule-b">
              {[['Software', 'Blender'], ['Render engine', engine], ['My role', project.role]].map(([k, v]) => (
                <div key={k} className="rule-t py-4">
                  <dt className="t-label text-steel-mid mb-2">{k}</dt>
                  <dd className="m-0 font-display text-[17px] leading-snug text-bone-white">{v}</dd>
                </div>
              ))}
            </dl>
          }
        >
          <LightboxGallery>
            <div className="frame aspect-[4/5]"><Picture image={materials} pixel={pixel} /></div>
          </LightboxGallery>
        </Row>
      </Section>
    </>
  );
}
