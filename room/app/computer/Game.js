// Auto Rush: steer an auto-rickshaw through traffic, pick up passengers.
import { useCallback, useEffect, useRef, useState } from 'react';
import { sound } from './sound';

const W = 180, H = 220, LANES = [45, 90, 135], CAR = 178;
const art = (g, list, x, y) => { for (const [c, a, b, w, h] of list) { g.fillStyle = c; g.fillRect(Math.round(x) + a, Math.round(y) + b, w, h); } };
const K = '#231f2e';
const AUTO = [[K, -11, -15, 22, 31], ['#2f8f5a', -10, 2, 20, 13], ['#e8b92e', -10, -11, 20, 18], ['#ffd65c', -8, -9, 16, 12], ['#bfe6f5', -8, -14, 16, 3], ['#ffe9a8', -2, -17, 4, 3], [K, -13, 5, 3, 8], [K, 10, 5, 3, 8], ['#d24b4b', -9, 13, 4, 2], ['#d24b4b', 5, 13, 4, 2]];
const THINGS = {
  hole: { h: 12, art: [['#2a2730', -14, -5, 28, 10], ['#2a2730', -10, -7, 20, 14], ['#15131a', -10, -3, 20, 7], ['#8a8694', -14, 4, 5, 2], ['#8a8694', 8, -7, 5, 2]] },
  cow: { h: 22, art: [[K, -9, -13, 18, 27], ['#f4ecd8', -8, -9, 16, 22], ['#7a4a2c', -8, -4, 7, 7], ['#7a4a2c', 2, 4, 6, 6], ['#f4ecd8', -5, -17, 10, 9], ['#f28cb1', -3, -18, 6, 3], ['#c5ccd8', -8, -17, 3, 2], ['#c5ccd8', 5, -17, 3, 2], [K, -1, 13, 2, 5]] },
  bus: { h: 46, art: [[K, -15, -25, 30, 50], ['#c0392f', -14, -24, 28, 48], ['#f4ecd8', -12, -14, 24, 30], ['#e6dbc0', -10, -11, 20, 24], ['#bfe6f5', -12, 17, 24, 5], ['#ffd047', -12, -24, 5, 2], ['#ffd047', 7, -24, 5, 2]] },
  cone: { h: 12, art: [[K, -13, -5, 26, 11], ['#ffd047', -12, -4, 24, 4], ['#231f2e', -8, -4, 4, 4], ['#231f2e', 0, -4, 4, 4], ['#231f2e', 8, -4, 4, 4], ['#e8602c', -12, 1, 24, 4]] },
  fare: { h: 16, art: [[K, -5, -12, 10, 11], ['#2f2436', -4, -11, 8, 4], ['#c98f6b', -4, -7, 8, 5], [K, -7, -2, 14, 12], ['#7a3fa0', -6, -1, 12, 10], ['#ffd047', 8, -14, 3, 8], ['#c98f6b', 7, -6, 4, 5]] },
};

export default function Game({ active }) {
  const ref = useRef(null), s = useRef(null), running = useRef(false);
  const [mode, setMode] = useState('ready'), [score, setScore] = useState(0), [best, setBest] = useState(0);
  useEffect(() => { try { setBest(+localStorage.getItem('auto-rush') || 0); } catch { /* private window */ } }, []);

  const reset = () => { s.current = { lane: 1, x: LANES[1], v: 95, y: 0, next: 60, free: 1, things: [], score: 0, over: 0 }; };
  const steer = useCallback((d) => { const g = s.current; if (!running.current || !g) return; const l = Math.max(0, Math.min(2, g.lane + d)); if (l !== g.lane) { g.lane = l; sound('turn'); } }, []);
  const begin = useCallback(() => { reset(); setScore(0); setMode('play'); running.current = true; }, []);

  const draw = useCallback((shake = 0) => {
    const g = ref.current?.getContext('2d'), q = s.current;
    if (!g) return;
    g.save(); g.translate(Math.round(shake), 0);
    const y = q?.y || 0;
    g.fillStyle = '#4f9a6a'; g.fillRect(-4, 0, W + 8, H);
    for (let i = -1; i < 9; i++) { const b = ((i * 32 + y) % (H + 64)) - 20; g.fillStyle = '#3c7a3e'; g.fillRect(4, b, 8, 3); g.fillRect(W - 11, b + 15, 8, 3); }
    g.fillStyle = '#55525f'; g.fillRect(21, 0, W - 42, H);
    for (let i = -1; i < 19; i++) { g.fillStyle = (i + 2000 - Math.floor(y / 12)) % 2 ? '#f4ecd8' : '#c0392f'; const b = i * 12 + (y % 12); g.fillRect(19, b, 4, 12); g.fillRect(W - 23, b, 4, 12); }
    g.fillStyle = '#e6dbc0'; for (const x of [67, 112]) for (let i = -1; i < 8; i++) g.fillRect(x, i * 34 + (y % 34), 2, 16);
    q?.things.forEach((t) => art(g, THINGS[t.k].art, LANES[t.lane], t.y));
    const lean = q ? Math.sign(LANES[q.lane] - q.x) : 0;
    art(g, AUTO, q ? q.x : LANES[1], CAR + (lean ? -1 : 0));
    g.restore();
  }, []);
  useEffect(() => { draw(); }, [draw]);

  useEffect(() => {
    if (mode !== 'play' || !active) return;
    let raf, last = performance.now();
    const frame = (now) => {
      const g = s.current, dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      g.v = Math.min(250, g.v + dt * 3.2); g.y += g.v * dt;
      const to = LANES[g.lane]; g.x += Math.sign(to - g.x) * Math.min(Math.abs(to - g.x), dt * 330);
      g.next -= g.v * dt;
      if (g.next <= 0) {
        // one lane always stays open, and never more than one lane from the last one
        g.free = Math.max(0, Math.min(2, g.free + Math.floor(Math.random() * 3) - 1));
        const shut = [0, 1, 2].filter((l) => l !== g.free).filter((_, i, a) => a.length === 1 || Math.random() < (i ? 0.45 : 0.8) + Math.min(0.2, g.score / 900));
        for (const lane of shut) g.things.push({ k: ['hole', 'cow', 'bus', 'cone', 'hole'][Math.floor(Math.random() * 5)], lane, y: -30 });
        if (Math.random() < 0.55) g.things.push({ k: 'fare', lane: g.free, y: -30 });
        g.next = 88 + g.v * 0.2 + Math.random() * 26;
      }
      let hit = false;
      for (const t of g.things) {
        t.y += g.v * dt * (t.k === 'bus' ? 0.94 : 1);
        if (Math.abs(LANES[t.lane] - g.x) < 19 && Math.abs(t.y - CAR) < THINGS[t.k].h / 2 + 11) { if (t.k === 'fare') { t.y = 999; g.score += 10; sound('coin'); } else hit = true; }
      }
      g.things = g.things.filter((t) => t.y < H + 40);
      g.score += dt * 2; setScore(Math.floor(g.score));
      draw();
      if (hit) {
        running.current = false; sound('crash'); setMode('over'); draw(3);
        const v = Math.floor(g.score);
        setBest((b) => { if (v > b) { try { localStorage.setItem('auto-rush', v); } catch { /* private window */ } } return Math.max(b, v); });
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [mode, active, draw]);

  useEffect(() => {
    if (!active) return;
    const key = (e) => {
      const d = { ArrowLeft: -1, a: -1, A: -1, ArrowRight: 1, d: 1, D: 1 }[e.key];
      if (d) { e.preventDefault(); steer(d); }
      if ((e.key === ' ' || e.key === 'Enter') && mode !== 'play' && e.target.tagName !== 'BUTTON') { e.preventDefault(); begin(); }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [active, mode, steer, begin]);

  return (
    <div className="game">
      <div className="score"><span>Fare ₹{score}</span><span>Best ₹{best}</span></div>
      <div className="road" onPointerDown={(e) => { if (mode !== 'play') return; const b = e.currentTarget.getBoundingClientRect(); steer(e.clientX < b.left + b.width / 2 ? -1 : 1); }}>
        <canvas ref={ref} width={W} height={H} aria-label="Road" />
        {mode !== 'play' && (
          <div className="sign" role="status">
            <h3>{mode === 'ready' ? 'Auto Rush' : `You earned ₹${score}`}</h3>
            <p>{mode === 'ready' ? 'Pick up passengers. Miss the potholes, cows and buses.' : score >= best && score > 0 ? 'Best shift so far.' : 'The auto needs a minute.'}</p>
            <button type="button" className="b" onClick={begin}>{mode === 'ready' ? 'Start the meter' : 'Drive again'}</button>
          </div>
        )}
      </div>
      <p className="how">Arrow keys, or tap the left or right side of the road</p>
    </div>
  );
}
