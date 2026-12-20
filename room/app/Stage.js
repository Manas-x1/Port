'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Panel from './Panel';

// Start on the 3D code as soon as this file runs, not after React has taken over the page
const early = (f) => { if (typeof window === 'undefined') return f; const p = f(); p.catch(() => {}); return () => p; };
const loadEngine = early(() => import('../lib/engine'));

// Full-screen 3D scene you explore by clicking things. A scene is described by:
//   load()    -> the function that builds it (kept out of the first download)
//   objects   -> what can be opened, see lib/content.js
//   switches  -> things that change the scene instead: { id, label(flags), press(flags, engine) -> flag changes }
//   corner    -> the same, for the button in the corner
export { early };
export default function Stage({ load, objects: OBJECTS, switches, corner, flags: start, title, name, intro, back, loading, hindi }) {
  const IDS = useMemo(() => OBJECTS.map((o) => o.id), [OBJECTS]);
  const fromHash = useCallback(() => { const h = window.location.hash.slice(1); return IDS.includes(h) ? h : null; }, [IDS]);
  const canvas = useRef(null), engine = useRef(null), dots = useRef({});
  const [open, setOpen] = useState(null);
  const [hover, setHover] = useState(null);
  const [flags, setFlags] = useState(start), now = useRef(flags);
  const [film, setFilm] = useState(0);
  const [state, setState] = useState('loading'); // loading | ready | failed

  // The open object lives in the URL, so Back closes it and links can point at it
  const press = useCallback((s) => {
    const change = s.press(now.current, engine.current);
    if (change) setFlags((now.current = { ...now.current, ...change }));
  }, []);
  const go = useCallback((id) => {
    const s = switches.find((o) => o.id === id);
    if (s) return press(s);
    const at = fromHash();
    if (id === at) return;
    if (id) window.history[at ? 'replaceState' : 'pushState'](null, '', `#${id}`);
    else window.history.replaceState(null, '', window.location.pathname);
    setOpen(id);
  }, [switches, press, fromHash]);

  useEffect(() => {
    let dead = false;
    const css = getComputedStyle(document.documentElement);
    const fonts = { display: css.getPropertyValue('--display'), body: css.getPropertyValue('--body'), hindi: css.getPropertyValue('--hindi') };
    (async () => {
      try {
        // Fonts are painted into the textures, so they have to be here first; fetch them alongside the code
        const faces = [[`40px ${fonts.display}`], [`700 40px ${fonts.body}`], ...(hindi ? [[`40px ${fonts.hindi}`, 'चाय']] : [])];
        const [{ createEngine }, build] = await Promise.all([loadEngine(), load(), Promise.all(faces.map((f) => document.fonts.load(...f))).catch(() => {})]);
        if (dead) return;
        engine.current = createEngine(canvas.current, build, {
          fonts,
          reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onPick: go,
          onHover: setHover,
          onMessy: (messy) => setFlags((now.current = { ...now.current, messy })),
          onFrame: (p) => { for (const id in p) { const el = dots.current[id]; if (el) el.style.transform = `translate(${p[id][0]}px, ${p[id][1]}px)`; } },
        });
        engine.current.play(OBJECTS.find((o) => o.films).films[0].src);
        setOpen(fromHash());
        setState('ready');
      } catch (e) {
        console.error(e);
        if (!dead) setState('failed');
      }
    })();
    const sync = () => setOpen(fromHash());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      dead = true;
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
      engine.current?.dispose();
      engine.current = null;
    };
  }, [go, load, hindi, OBJECTS, fromHash]);

  useEffect(() => { if (state === 'ready') engine.current?.focus(open); }, [open, state]);
  useEffect(() => { for (const k in flags) engine.current?.set(k, flags[k]); }, [flags, state]);
  useEffect(() => {
    const key = (e) => {
      if (!open) return;
      if (e.key === 'Escape') go(null);
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) go(IDS[(IDS.indexOf(open) + step + IDS.length) % IDS.length]);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [open, go, IDS]);

  const pickFilm = (i) => { setFilm(i); engine.current?.play(OBJECTS.find((o) => o.films).films[i].src); };
  const item = OBJECTS.find((o) => o.id === open);
  const things = [...OBJECTS, ...switches.map((s) => ({ id: s.id, title: s.label(flags) }))];
  const step = (d) => go(IDS[(IDS.indexOf(open) + d + IDS.length) % IDS.length]);

  if (state === 'failed') {
    return (
      <main className="plain">
        <h1>Manas Upadhyay</h1>
        <p>Your browser couldn’t draw the 3D scene, so here is everything in it as a list.</p>
        {OBJECTS.map((o) => <Panel key={o.id} item={o} objects={OBJECTS} flat film={film} onFilm={setFilm} />)}
      </main>
    );
  }

  return (
    <main className={`stage ${open ? 'is-open' : ''}`}>
      <canvas ref={canvas} aria-hidden="true" />
      <a className="home" href="/work">← Portfolio</a>
      <header className="title">
        <h1>{title}</h1>
        <p>{intro}</p>
      </header>
      <nav className="dots" aria-label={name} hidden={state !== 'ready'}>
        {things.map((o) => (
          <span key={o.id} ref={(el) => { dots.current[o.id] = el; }} className={hover === o.id ? 'dot on' : 'dot'}>
            <button
              type="button" onClick={() => go(o.id)} tabIndex={open ? -1 : 0}
              onMouseEnter={() => engine.current?.hover(o.id)} onMouseLeave={() => engine.current?.hover(null)}
              onFocus={() => engine.current?.hover(o.id)} onBlur={() => engine.current?.hover(null)}
            >
              <i aria-hidden="true" /><b>{o.title}</b>
            </button>
          </span>
        ))}
      </nav>
      <button type="button" className="time" onClick={() => press(corner)} hidden={state !== 'ready'} tabIndex={open ? -1 : 0}>
        {corner.label(flags)}
      </button>
      {item && <Panel key={item.id} item={item} objects={OBJECTS} back={back} film={film} onFilm={pickFilm} onClose={() => go(null)} onStep={step} />}
      <div className="veil" aria-hidden={state !== 'loading'}>{state === 'loading' && <p role="status">{loading}</p>}</div>
    </main>
  );
}
