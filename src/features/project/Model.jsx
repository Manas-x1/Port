/**
 * Model.jsx — a project's own 3D model, to turn, move and look into. A picture of it stands there first.
 * On computers the model loads as it comes near; on phones and slow or saving connections only when asked.
 */
import React, { useEffect, useRef, useState } from 'react';
import useIdle from '../../hooks/useIdle';
import useInView from '../../hooks/useInView';
import { useReducedMotion } from '../../hooks/useMedia';

const isSmall = () => window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches;
const saves = () => navigator.connection?.saveData || /2g|3g/.test(navigator.connection?.effectiveType ?? '');

function Choice({ on, children, ...props }) {
  return <button type="button" aria-pressed={on} className={`btn btn-small ${on ? 'bg-bone text-black' : 'btn-ghost'}`} {...props}>{children}</button>;
}

/** Four buttons to hold: steering under the left thumb, forward and back under the right */
function DrivePad({ hold }) {
  const pad = (key, label, turn) => {
    const press = (yes) => (e) => { if (yes) e.currentTarget.setPointerCapture?.(e.pointerId); hold(key, yes); };
    const enter = (yes) => (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hold(key, yes); } };
    return (
      <button
        type="button"
        aria-label={label}
        className="drive-key"
        onPointerDown={press(true)}
        onPointerUp={press(false)}
        onPointerCancel={press(false)}
        onContextMenu={(e) => e.preventDefault()}
        onKeyDown={enter(true)}
        onKeyUp={enter(false)}
        onBlur={() => hold(key, false)}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style={{ transform: `rotate(${turn}deg)` }}><path d="M12 5v14M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    );
  };
  return (
    <div className="drive-pad">
      <div className="flex gap-2.5">{pad('left', 'Steer left', -90)}{pad('right', 'Steer right', 90)}</div>
      <p className="drive-hint">Arrow keys or WASD to drive, drag to look around</p>
      <div className="flex gap-2.5">{pad('down', 'Reverse', 180)}{pad('up', 'Forward', 0)}</div>
    </div>
  );
}

export default function Model({ model, title, accent }) {
  const [box, inView] = useInView({ rootMargin: '300px 0px' });
  const canvas = useRef(null);
  const scene = useRef(null);
  const still = useReducedMotion();
  const idle = useIdle();
  const [asked, setAsked] = useState(false);
  const [state, setState] = useState('picture'); // picture, loading, ready, failed
  const [loaded, setLoaded] = useState(0);
  const [view, setView] = useState(0);
  const [open, setOpen] = useState(false);
  const [drive, setDrive] = useState(false);
  const [crab, setCrab] = useState(false);
  const [bones, setBones] = useState(false);

  useEffect(() => {
    if (inView && idle && !asked && !isSmall() && !saves()) setAsked(true);
  }, [inView, idle, asked]);

  useEffect(() => {
    if (!asked) return undefined;
    let gone = false;
    setState('loading');
    import('./modelScene')
      .then((m) => m.createModelScene({ canvas: canvas.current, model: { ...model, accent }, small: isSmall(), still, onProgress: (p) => !gone && setLoaded(p) }))
      .then((made) => {
        if (gone) return made.dispose();
        scene.current = made;
        return setState('ready');
      })
      .catch(() => !gone && setState('failed'));
    return () => {
      gone = true;
      scene.current?.dispose();
      scene.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asked]);

  useEffect(() => { scene.current?.setAwake(inView); }, [inView, state]);

  const ready = state === 'ready';
  const { poster } = model;
  return (
    <div ref={box}>
      <div className="frame model-frame" data-ready={ready || undefined}>
        <canvas
          ref={canvas}
          tabIndex={ready ? 0 : -1}
          role="img"
          aria-label={`${title} in 3D. Drag or use the arrow keys to turn it, plus and minus to come closer.`}
          onPointerDown={() => setView(null)}
        />
        <picture>
          <source media="(max-width: 639px)" srcSet={poster.tall} />
          <img src={poster.src} srcSet={poster.srcSet} sizes="(min-width: 1700px) 1600px, 94vw" alt={poster.alt} loading="lazy" decoding="async" />
        </picture>
        {ready && drive && <DrivePad hold={scene.current.hold} />}
        {!ready && (
          <div className="absolute inset-x-0 bottom-0 flex justify-center pb-6 sm:pb-8">
            {state === 'picture' && <button type="button" onClick={() => setAsked(true)} className="btn btn-primary">See it in 3D</button>}
            {state === 'loading' && <p role="status" className="btn btn-small bg-black/70 text-bone">Loading {Math.round(loaded * 100)}%</p>}
            {state === 'failed' && <p role="status" className="btn btn-small bg-black/70 text-bone">This browser could not show the 3D model</p>}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2.5 mt-5" inert={!ready} style={{ opacity: ready ? 1 : 0.35, transition: 'opacity .4s' }}>
        {model.openAt && (
          <Choice on={open} onClick={() => { scene.current.setOpen(!open); setOpen(!open); setDrive(false); }}>{open ? 'Close it up' : 'Open it up'}</Choice>
        )}
        {model.speed && (
          <Choice
            on={drive}
            onClick={() => {
              scene.current.setDrive(!drive);
              if (!drive) { scene.current.look(model.chase); setView(null); }
              setDrive(!drive);
              setOpen(false);
            }}
          >
            {drive ? 'Stop driving' : 'Drive it'}
          </Choice>
        )}
        {drive && <Choice on={crab} onClick={() => { scene.current.setCrab(!crab); setCrab(!crab); }}>Crab steering</Choice>}
        <Choice on={bones} onClick={() => { scene.current.setSkeleton(!bones); setBones(!bones); }}>Skeleton</Choice>
        <span aria-hidden="true" className="w-3 sm:w-6" />
        {model.views.map((v, i) => (
          <Choice key={v.name} on={view === i} onClick={() => { scene.current.look(v); setView(i); }}>{v.name}</Choice>
        ))}
      </div>
    </div>
  );
}
