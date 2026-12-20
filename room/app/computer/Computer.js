'use client';
// The 3D desk, with the desktop laid over the monitor's glass so it is real, sharp and clickable.
import { useCallback, useEffect, useRef, useState } from 'react';
import { APPS } from '../../lib/programs';
import { SCREEN, VIEW } from '../../lib/screen';
import { early } from '../Stage';
import Desktop from './Desktop';

const loadEngine = early(() => import('../../lib/engine'));
const loadDesk = early(() => import('../../lib/desk'));
const IDS = new Set(['screen', ...APPS.map((a) => a.id)]);
const fromHash = () => { const h = window.location.hash.slice(1); return IDS.has(h) ? h : null; };
const isSmall = (w, h) => w <= 820 || h < 520;

export default function Computer() {
  const canvas = useRef(null), glass = useRef(null), engine = useRef(null), dots = useRef({}), os = useRef(null);
  const [state, setState] = useState('loading'); // loading | ready | failed
  const [inside, setInside] = useState(false); // sitting at the screen
  const [landed, setLanded] = useState(false); // ...and the camera has stopped
  const [hover, setHover] = useState(null);
  const [light, setLight] = useState(true);
  const [power, setPower] = useState(true);
  const [size, setSize] = useState({ w: 960, h: 720, small: false });
  const now = useRef({}); now.current = { inside, power, landed, size };

  const enter = useCallback((app) => {
    if (!now.current.power) setPower(true);
    if (now.current.inside) return;
    window.history.pushState(null, '', `#${app || 'screen'}`);
    setInside(true);
  }, []);
  const leave = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname);
    setInside(false);
  }, []);
  const press = useCallback((id) => {
    if (now.current.inside) { if (!id) leave(); else if (id === 'power') { setPower((p) => !p); leave(); } return; }
    if (id === 'screen') enter();
    if (id === 'power') setPower((p) => !p);
    if (id === 'light') setLight((l) => !l);
    if (id === 'disk') { enter('game'); os.current?.open('game'); }
  }, [enter, leave]);

  // Pin the page to the glass: the camera's own projection, written as a CSS matrix
  const pin = useCallback((p, cam, W, H, settled) => {
    for (const id in p) { const el = dots.current[id]; if (el) el.style.transform = `translate(${p[id][0]}px, ${p[id][1]}px)`; }
    const el = glass.current, { w, h, small } = now.current.size, at = engine.current?.glass;
    if (!el || !at) return;
    if (settled !== now.current.landed) { now.current.landed = settled; setLanded(settled); }
    if (settled && small) { el.style.transform = 'none'; return; }
    const sx = SCREEN.w / w, sy = SCREEN.h / h;
    const m = cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse), e = m.elements;
    const col = (x, y, z, o) => {
      const c = [0, 1, 3].map((r) => e[r] * x + e[r + 4] * y + e[r + 8] * z + (o ? e[r + 12] : 0));
      return [(W / 2) * (c[0] + c[2]), (H / 2) * (c[2] - c[1]), c[2]];
    };
    const a = col(sx, 0, 0), b = col(0, -sy, 0), c = col(at.x - SCREEN.w / 2, at.y + SCREEN.h / 2, at.z, true);
    if (settled) { el.style.transform = `translate(${Math.round(c[0] / c[2])}px, ${Math.round(c[1] / c[2])}px)`; return; } // whole pixels keep the text crisp
    const n = (v) => (v / c[2]).toFixed(9);
    el.style.transform = `matrix3d(${n(a[0])},${n(a[1])},0,${n(a[2])},${n(b[0])},${n(b[1])},0,${n(b[2])},0,0,1,0,${n(c[0])},${n(c[1])},0,1)`;
  }, []);

  useEffect(() => {
    let dead = false;
    const css = getComputedStyle(document.documentElement);
    const fonts = { display: css.getPropertyValue('--display'), body: css.getPropertyValue('--body') };
    (async () => {
      try {
        const [{ createEngine }, { buildDesk }] = await Promise.all([loadEngine(), loadDesk(), Promise.all([`40px ${fonts.display}`, `700 40px ${fonts.body}`].map((f) => document.fonts.load(f))).catch(() => {})]);
        if (dead) return;
        let room;
        const e = createEngine(canvas.current, (f) => (room = buildDesk(f)), {
          fonts, reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
          onPick: press, onHover: setHover, onMessy() {}, onFrame: pin,
        });
        e.glass = room.glass;
        engine.current = e;
        const h = fromHash();
        if (h) { setInside(true); if (h !== 'screen') os.current?.open(h); }
        setState('ready');
      } catch (err) {
        console.error(err);
        if (!dead) setState('failed');
      }
    })();
    const sync = () => { const h = fromHash(); setInside(!!h); if (h && h !== 'screen') os.current?.open(h); };
    window.addEventListener('popstate', sync);
    return () => { dead = true; window.removeEventListener('popstate', sync); engine.current?.dispose(); engine.current = null; };
  }, [press, pin]);

  // The page is laid out at exactly the size the glass has once you sit down, so it ends up 1:1
  useEffect(() => {
    const fit = () => {
      const W = canvas.current?.clientWidth || window.innerWidth, H = canvas.current?.clientHeight || window.innerHeight, small = isSmall(W, H);
      const unit = H / Math.max(VIEW.h, (VIEW.w * H) / W);
      if (small) setSize(landed && inside ? { w: W, h: H, small } : { w: Math.max(W, 360), h: Math.round(Math.max(W, 360) * 0.75), small });
      else setSize({ w: Math.round(SCREEN.w * unit), h: Math.round(SCREEN.h * unit), small });
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [landed, inside, state]);

  useEffect(() => { if (state === 'ready') engine.current?.focus(inside ? 'screen' : null); if (!inside) setLanded(false); }, [inside, state]);
  useEffect(() => { engine.current?.set('light', light); engine.current?.set('off', !power); }, [light, power, state]);

  const onTop = useCallback((id) => { if (now.current.inside) window.history.replaceState(null, '', `#${IDS.has(id) ? id : 'screen'}`); }, []);
  const full = size.small && landed && inside;
  const things = [['screen', power ? 'Use the computer' : 'Switch it on'], ['power', power ? 'Switch off' : 'Switch on'], ['light', light ? 'Light off' : 'Light on'], ['disk', 'Play Auto Rush']];

  return (
    <main className={`stage ${inside ? 'is-open' : ''} ${state}`}>
      {state !== 'failed' && <canvas ref={canvas} aria-hidden="true" />}
      <a className="home" href="/work">← Portfolio</a>
      <header className="title">
        <h1>The old<br />computer</h1>
        <p>Films and 3D work by Manas Upadhyay, installed as programs. Sit down and click around.</p>
      </header>
      <div ref={glass} className={`glass ${full ? 'full' : ''} ${state === 'failed' ? 'flat' : ''}`} style={full || state === 'failed' ? undefined : { width: size.w, height: size.h }} inert={!(inside && landed) && state !== 'failed'} hidden={state === 'loading'}>
        <Desktop ref={os} {...{ size, power, small: size.small, live: inside && landed }} full={full} onTop={onTop} onLeave={leave} onShutdown={() => { setPower(false); leave(); }} />
      </div>
      <nav className="dots" aria-label="Things on the desk" hidden={state !== 'ready'}>
        {things.map(([id, name]) => (
          <span key={id} ref={(el) => { dots.current[id] = el; }} className={hover === id ? 'dot on' : 'dot'}>
            <button
              type="button" onClick={() => press(id)} tabIndex={inside ? -1 : 0}
              onMouseEnter={() => engine.current?.hover(id)} onMouseLeave={() => engine.current?.hover(null)}
              onFocus={() => engine.current?.hover(id)} onBlur={() => engine.current?.hover(null)}
            >
              <i aria-hidden="true" /><b>{name}</b>
            </button>
          </span>
        ))}
      </nav>
      <button type="button" className="time" onClick={() => enter()} hidden={state !== 'ready'} tabIndex={inside ? -1 : 0}>Sit down</button>
      {inside && !size.small && <button type="button" className="stepback" onClick={leave}>← Step back</button>}
      <div className="veil" aria-hidden={state !== 'loading'}>{state === 'loading' && <p role="status">Setting up the desk…</p>}</div>
    </main>
  );
}
