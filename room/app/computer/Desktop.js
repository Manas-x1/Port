'use client';
// The desktop: start-up, icons, windows, taskbar. Each window's contents are in Apps.js, Player.js, Paint.js, Game.js and Maker.js.
import { useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { APPS, WALLPAPERS } from '../../lib/programs';
import { About, Bin, Book, Display, Mail, Picture, Web, Welcome } from './Apps';
import { DRAFTS } from './drafts';
import Game from './Game';
import Icon from './icons';
import Maker from './Maker';
import Paint from './Paint';
import Player from './Player';
import { sound } from './sound';

const BODY = { welcome: Welcome, kaliya: Player, shiv: Player, ramayan: Player, motion: Player, river: Maker, cloud: Maker, web: Web, book: Book, about: About, mail: Mail, paint: Paint, game: Game, bin: Bin, display: Display };
const BAR = 38;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const find = (id) => APPS.find((a) => a.id === id) || (id.startsWith('draft-') ? { id, name: DRAFTS.find((d) => `draft-${d.id}` === id)?.file, icon: 'pic', w: 430, h: 400 } : null);

// A photo brought down to a few colours with an ordered dither, as a 90s screen would have shown it
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
function dither(canvas, src, w, h, px = 3) {
  const img = new Image();
  img.onload = () => {
    const W = Math.ceil(w / px), H = Math.ceil(h / px), g = canvas.getContext('2d', { willReadFrequently: true });
    canvas.width = W; canvas.height = H;
    const k = Math.max(W / img.width, H / img.height);
    g.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
    const d = g.getImageData(0, 0, W, H), p = d.data, n = 5;
    for (let i = 0; i < p.length; i += 4) {
      const q = i / 4, t = (BAYER[(q % W % 4) + (((q / W) | 0) % 4) * 4] + 0.5) / 16 - 0.5;
      for (let c = 0; c < 3; c++) p[i + c] = (clamp(Math.round((p[i + c] / 255) * n + t), 0, n) / n) * 255;
    }
    g.putImageData(d, 0, 0);
  };
  img.src = src;
}

export default function Desktop({ ref, size, power, small, live, full, onTop, onLeave, onShutdown }) {
  const { w: W, h: H } = size;
  const [phase, setPhase] = useState('bios'); // bios | logo | ready
  const [wins, setWins] = useState([]); // back to front
  const [menu, setMenu] = useState(false);
  const [paper, setPaper] = useState('palace');
  const [drawing, setDrawing] = useState(null); // a wallpaper made in Paint
  const [lines, setLines] = useState(true);
  const [loud, setLoud] = useState(false);
  const [restored, setRestored] = useState([]);
  const [saver, setSaver] = useState(false);
  const [clock, setClock] = useState('');
  const wall = useRef(null), root = useRef(null), count = useRef(0);

  const open = useCallback((id) => {
    const app = find(id);
    if (!app) return;
    setMenu(false);
    sound('open');
    setWins((list) => {
      const at = list.find((x) => x.id === id);
      if (at) return [...list.filter((x) => x !== at), { ...at, min: false }];
      const n = count.current++ % 5;
      return [...list, { id, x: null, n, w: app.w, h: app.h, max: false, min: false }];
    });
  }, []);
  const close = useCallback((id) => { sound('close'); setWins((l) => l.filter((x) => x.id !== id)); }, []);
  const front = useCallback((id) => setWins((l) => (l.at(-1)?.id === id ? l : [...l.filter((x) => x.id !== id), l.find((x) => x.id === id)].filter(Boolean))), []);
  const change = useCallback((id, v) => setWins((l) => l.map((x) => (x.id === id ? { ...x, ...v } : x))), []);
  useImperativeHandle(ref, () => ({ open }), [open]);

  // Start up whenever the power comes on
  useEffect(() => {
    if (!power) { setWins([]); setMenu(false); setSaver(false); return; }
    const quick = window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash.length > 1;
    setPhase(quick ? 'ready' : 'bios');
    if (quick) return;
    const a = setTimeout(() => setPhase('logo'), 1500), b = setTimeout(() => setPhase('ready'), 3300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, [power]);
  const greeted = useRef(false);
  useEffect(() => {
    if (phase !== 'ready' || !power || small || greeted.current || window.location.hash.length > 1) return;
    greeted.current = true;
    open('welcome');
  }, [phase, power, small, open]);

  const top = wins.filter((x) => !x.min).at(-1)?.id;
  useEffect(() => { onTop(top); }, [top, onTop, live]);
  useEffect(() => { sound.on = loud; }, [loud]);
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    tick();
    const t = setInterval(tick, 5000);
    return () => clearInterval(t);
  }, []);
  const choice = WALLPAPERS.find((p) => p.id === paper);
  useEffect(() => { if (choice?.src && wall.current) dither(wall.current, choice.src, W, H); }, [choice, W, H, phase]);

  // Screensaver, unless something is being watched or played
  useEffect(() => {
    if (!live || saver) return;
    let t;
    const wait = () => { clearTimeout(t); if (!['kaliya', 'shiv', 'ramayan', 'motion', 'game'].includes(top)) t = setTimeout(() => setSaver(true), 75000); };
    wait();
    const ev = ['pointermove', 'pointerdown', 'keydown'];
    ev.forEach((e) => window.addEventListener(e, wait));
    return () => { clearTimeout(t); ev.forEach((e) => window.removeEventListener(e, wait)); };
  }, [live, saver, top]);
  useEffect(() => {
    if (!saver) return;
    const wake = () => setSaver(false), t = setTimeout(() => ['pointermove', 'pointerdown', 'keydown'].forEach((e) => window.addEventListener(e, wake)), 600);
    return () => { clearTimeout(t); ['pointermove', 'pointerdown', 'keydown'].forEach((e) => window.removeEventListener(e, wake)); };
  }, [saver]);

  useEffect(() => {
    if (!live) return;
    const key = (e) => {
      if (e.key !== 'Escape' || saver) return;
      if (menu) setMenu(false); else if (top) close(top); else onLeave();
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [live, menu, top, close, onLeave, saver]);

  const ctx = useMemo(() => ({
    open, small, paper, setPaper, drawing, lines, setLines, loud, setLoud, restored,
    showSaver: () => setSaver(true),
    useDrawing: (url) => { setDrawing(url); setPaper('drawing'); },
    restore: (id) => setRestored((r) => (r.includes(id) ? r : [...r, id])),
  }), [open, small, paper, drawing, lines, loud, restored]);

  const icons = APPS.filter((a) => a.desk);
  const button = (id, name, icon) => (
    <button key={id} type="button" className="ico" onClick={() => open(id)}><Icon name={icon} size={small ? 40 : 36} /><span>{name}</span></button>
  );

  return (
    <div ref={root} className={`os ${power ? 'on' : 'off'} ${small ? 'small' : ''} ${full ? 'is-full' : ''} ${lines ? 'lines' : ''}`} style={paper === 'plain' ? { background: choice.color } : undefined}>
      {phase === 'bios' && (
        <pre className="bios">{`MXZ BIOS v4.86   (C) 1996

CPU  : 486DX2 at 66 MHz
RAM  : 16384 KB OK
DISK : 540 MB, mostly renders

Detecting mouse ...... found
Detecting chai ....... still warm
Starting desktop`}<i>_</i></pre>
      )}
      {phase === 'logo' && <div className="logo"><b>manasxz</b><p>Starting up</p><div><i /></div></div>}
      {phase === 'ready' && (
        <>
          {choice?.src && <canvas ref={wall} className="wall" aria-hidden="true" />}
          {paper === 'drawing' && drawing && <img className="wall" src={drawing} alt="" />}
          <nav className="icons" aria-label="Programs">
            {icons.filter((a) => a.desk === 1).map((a) => button(a.id, a.name, a.icon))}
            {small && icons.filter((a) => a.desk === 2).map((a) => button(a.id, a.name, a.icon))}
            {restored.map((id) => { const d = DRAFTS.find((x) => x.id === id); return button(`draft-${id}`, d.file, 'pic'); })}
          </nav>
          {!small && <nav className="icons right" aria-label="More programs">{icons.filter((a) => a.desk === 2).map((a) => button(a.id, a.name, a.icon))}</nav>}

          {wins.map((x, i) => {
            const app = find(x.id), Body = BODY[x.id] || Picture;
            return (
              <Win key={x.id} {...{ app, x, small, W, H: H - BAR - (small ? 8 : 0), z: i + 1, active: x.id === top, front, change, close }}>
                <Body id={x.id} ctx={ctx} active={x.id === top && live} close={() => close(x.id)} />
              </Win>
            );
          })}

          {menu && (
            <>
              <button type="button" className="shade" aria-label="Close menu" onClick={() => setMenu(false)} />
              <div className="menu" id="start-menu">
                <div className="strip" aria-hidden="true">manasxz</div>
                <div className="list">
                  {['Films', '3D and web', 'Manas', 'Fun'].map((k) => (
                    <section key={k} aria-label={k}>{APPS.filter((a) => a.kind === k).map((a) => <button key={a.id} type="button" onClick={() => open(a.id)}><Icon name={a.icon} size={22} />{a.name}</button>)}</section>
                  ))}
                  <section>
                    <button type="button" onClick={() => open('display')}><Icon name="screen" size={22} />Display</button>
                    <button type="button" onClick={() => { setMenu(false); onLeave(); }}><Icon name="person" size={22} />Step back from the desk</button>
                    <button type="button" onClick={onShutdown}><Icon name="mute" size={22} />Shut down</button>
                  </section>
                </div>
              </div>
            </>
          )}
          <footer className="bar">
            <button type="button" className={`start ${menu ? 'down' : ''}`} aria-expanded={menu} aria-controls="start-menu" onClick={() => setMenu((m) => !m)}><Icon name="screen" size={20} />Start</button>
            <div className="tasks">
              {[...wins].sort((a, b) => APPS.findIndex((p) => p.id === a.id) - APPS.findIndex((p) => p.id === b.id)).map((x) => {
                const a = find(x.id);
                return <button key={x.id} type="button" className={x.id === top ? 'down' : ''} title={a.name} onClick={() => (x.id === top ? change(x.id, { min: true }) : open(x.id))}><Icon name={a.icon} size={18} /><span>{a.name}</span></button>;
              })}
            </div>
            <button type="button" className="tray" onClick={() => setLoud((l) => !l)} aria-label={loud ? 'Turn sound off' : 'Turn sound on'} aria-pressed={loud}><Icon name={loud ? 'speaker' : 'mute'} size={20} /></button>
            {small ? <button type="button" className="tray" onClick={onLeave}>Exit</button> : <time>{clock}</time>}
          </footer>
        </>
      )}
      {saver && <div className="saver" aria-hidden="true"><div><b>manasxz</b></div></div>}
      <div className="tube" aria-hidden="true" />
    </div>
  );
}

function Win({ app, x, small, W, H, z, active, front, change, close, children }) {
  const box = useRef(null), max = small || x.max;
  const w = Math.min(x.w, W - 16), h = Math.min(x.h, H - 10);
  const left = clamp(x.x ?? (W - w) / 2 + (x.n - 1) * 26, Math.min(0, 90 - w), W - 60), top = clamp(x.y ?? (H - h) / 2 + (x.n - 1) * 20, 0, H - 34);
  useEffect(() => { box.current?.focus({ preventScroll: true }); }, []);
  const drag = (kind) => (e) => {
    if (max || e.button || e.target.closest('.ctl')) return;
    const { clientX: X, clientY: Y, currentTarget: t, pointerId } = e;
    t.setPointerCapture(pointerId);
    const move = (m) => {
      const dx = m.clientX - X, dy = m.clientY - Y;
      change(app.id, kind === 'move' ? { x: left + dx, y: top + dy } : { x: left, y: top, w: clamp(w + dx, 280, W - left), h: clamp(h + dy, 200, H - top) });
    };
    const end = () => { t.removeEventListener('pointermove', move); t.removeEventListener('pointerup', end); t.removeEventListener('pointercancel', end); };
    t.addEventListener('pointermove', move); t.addEventListener('pointerup', end); t.addEventListener('pointercancel', end);
  };
  return (
    <section
      ref={box} tabIndex={-1} aria-label={app.name} className={`win ${active ? 'active' : ''} ${max ? 'max' : ''}`} hidden={x.min} onPointerDownCapture={() => front(app.id)}
      style={max ? { zIndex: z, height: H } : { zIndex: z, width: w, height: h, transform: `translate(${Math.round(left)}px, ${Math.round(top)}px)` }}
    >
      <header onPointerDown={drag('move')} onDoubleClick={() => !small && change(app.id, { max: !x.max })}>
        <Icon name={app.icon} size={18} /><h2>{app.name}</h2>
        <div className="ctl">
          <button type="button" aria-label="Minimise" onClick={() => change(app.id, { min: true })}><i className="mn" /></button>
          {!small && <button type="button" aria-label={x.max ? 'Restore size' : 'Maximise'} onClick={() => change(app.id, { max: !x.max })}><i className="mx" /></button>}
          <button type="button" aria-label={`Close ${app.name}`} onClick={() => close(app.id)}><i className="cl" /></button>
        </div>
      </header>
      <div className="body">{children}</div>
      {!max && <span className="grip" onPointerDown={drag('size')} aria-hidden="true" />}
    </section>
  );
}
