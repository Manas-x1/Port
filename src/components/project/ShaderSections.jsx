/**
 * ShaderSections.jsx — the middle of a shader's page (project.shader, from data/shaders.js):
 *   before/after slider, breakdown video, second scene, longer film, materials, facts.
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

// The grey model lies over the finished picture and is cut off at the handle. A range input covers
// the frame, so mouse, touch and arrow keys all work without any code of our own
function Compare({ pair, pixel }) {
  const [at, setAt] = useState(50);
  return (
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
      <span aria-hidden="true" className={`pointer-events-none absolute left-3 bottom-3 sm:left-5 sm:bottom-5 px-3 py-2 bg-void-black/70 t-label transition-opacity duration-300 ${at < 18 ? 'opacity-0' : ''}`}>3D model</span>
      <span aria-hidden="true" className={`pointer-events-none absolute right-3 bottom-3 sm:right-5 sm:bottom-5 px-3 py-2 bg-void-black/70 t-label transition-opacity duration-300 ${at > 82 ? 'opacity-0' : ''}`}>Finished</span>
    </div>
  );
}

// Silent film with controls: downloads and runs only near the screen, and never by itself for
// visitors who ask for reduced motion. A pause pressed by the visitor is respected
function SilentVideo({ src, poster, label, aspect }) {
  const [box, inView, seen] = useInView({ rootMargin: '0px' });
  const video = useRef(null);
  const stopped = useRef(false);
  const ours = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = video.current;
    if (!el || reduceMotion || !seen) return;
    if (inView) {
      if (!stopped.current) el.play().catch(() => {});
    } else if (!el.paused) {
      ours.current = true;
      el.pause();
    }
  }, [inView, seen, reduceMotion]);

  return (
    <div ref={box} className={`frame ${aspect}`}>
      <video
        ref={video}
        src={seen ? src : undefined}
        poster={poster}
        muted
        loop
        playsInline
        controls
        preload="none"
        aria-label={label}
        onPlay={() => { stopped.current = false; }}
        onPause={() => {
          if (!ours.current) stopped.current = true;
          ours.current = false;
        }}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
  );
}

// Words on the left, a tall or square piece of media on the right (as in the Scenes list)
function Row({ title, text, children }) {
  return (
    <div className="reveal grid-12 gap-y-6 items-start">
      <div className="col-span-4 lg:sticky lg:top-28">
        <h3 className="t-h3 text-bone-white m-0">{title}</h3>
        {text && <p className="t-body text-fog-light m-0 mt-4 max-w-[46ch]">{text}</p>}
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
        <Label index={next()} aside="Drag to compare">Before and after</Label>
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
          <Label index={next()}>Second scene</Label>
          <LightboxGallery className="flex flex-col gap-[var(--col-gap)]">
            {[[second.final, second.name], [second.grey, '3D model']].map(([image, caption], i) => (
              <figure key={image.src} className="reveal m-0">
                <div className="frame aspect-video">
                  <Picture image={image} />
                </div>
                <figcaption className="t-label text-steel-mid mt-3 flex gap-3">
                  <span className="tabular-nums text-bone-white">0{i + 1}</span>
                  <span>{caption}</span>
                </figcaption>
              </figure>
            ))}
          </LightboxGallery>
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
        <Row title="Material set">
          <LightboxGallery>
            <div className="frame aspect-[4/5]"><Picture image={materials} pixel={pixel} /></div>
          </LightboxGallery>
        </Row>
      </Section>

      <Section>
        <Label index={next()}>Facts</Label>
        <dl className="reveal m-0 rule-b">
          {[['Software', 'Blender'], ['Render engine', engine], ['My role', project.role]].map(([k, v]) => (
            <div key={k} className="rule-t py-4 grid-12 gap-y-2">
              <dt className="col-span-4 t-label text-steel-mid pt-1">{k}</dt>
              <dd className="col-span-4 lg:col-start-6 lg:col-span-7 m-0 font-display text-[17px] leading-snug text-bone-white">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
