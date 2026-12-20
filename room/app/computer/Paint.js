import { useEffect, useRef, useState } from 'react';

const W = 600, H = 380;
const TOOLS = [['pencil', 'Pencil'], ['brush', 'Brush'], ['spray', 'Spray'], ['rubber', 'Rubber'], ['fill', 'Fill'], ['pick', 'Pick colour'], ['line', 'Line'], ['rect', 'Box'], ['oval', 'Oval']];
const COLORS = ['#231f2e', '#6b6478', '#ffffff', '#d6cdb8', '#9c3b34', '#e8602c', '#ffb52e', '#ffe36e', '#3c7a3e', '#8cc152', '#1f6f78', '#58c4d0', '#27408b', '#5c7cfa', '#7a3fa0', '#f28cb1', '#7a4a2c', '#d99a6c'];
const ART = { pencil: 'M3 13l1-4 7-7 3 3-7 7z', brush: 'M9 9l5-7 1 1-5 7zM3 14c0-3 2-5 5-4 1 3-2 5-5 4z', spray: 'M6 6h5v9H6zM7 3h3v2H7zM3 3h1v1H3zM1 5h1v1H1zM3 7h1v1H3zM1 2h1v1H1z', rubber: 'M2 10l6-7 6 4-6 7H4z', fill: 'M3 8l5-5 6 6-5 5zM14 11c1 2 2 3 0 4-2-1-1-2 0-4z', pick: 'M2 14l1-3 6-6 2 2-6 6zM9 3l2-2 4 4-2 2z', line: 'M2 13L13 2l1 1L3 14z', rect: 'M2 3h12v10H2zM4 5v6h8V5z', oval: 'M8 2a6 6 0 1 1 0 12A6 6 0 1 1 8 2zM8 4a4 4 0 1 0 0 8 4 4 0 1 0 0-8z' };

export default function Paint({ ctx, active }) {
  const ref = useRef(null), undo = useRef([]);
  const [tool, setTool] = useState('brush'), [color, setColor] = useState(COLORS[4]), [size, setSize] = useState(6), [depth, setDepth] = useState(0);
  const g = () => ref.current.getContext('2d', { willReadFrequently: true });
  useEffect(() => { const c = g(); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); }, []);

  const keep = () => { undo.current.push(g().getImageData(0, 0, W, H)); if (undo.current.length > 15) undo.current.shift(); setDepth(undo.current.length); };
  const back = () => { const d = undo.current.pop(); if (d) g().putImageData(d, 0, 0); setDepth(undo.current.length); };
  useEffect(() => {
    if (!active) return;
    const key = (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); back(); } };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [active]);

  // Hard-edged pixels, so the fill tool reaches right up to every line
  const dot = (c, x, y, s) => {
    if (s < 3) { c.fillRect(Math.round(x), Math.round(y), s, s); return; }
    const r = s / 2;
    for (let j = -Math.floor(r); j <= r; j++) { const q = Math.floor(Math.sqrt(r * r - j * j)); c.fillRect(Math.round(x) - q, Math.round(y) + j, q * 2 + 1, 1); }
  };
  const line = (c, a, b, s) => { const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))); for (let i = 0; i <= n; i++) dot(c, a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n, s); };
  const flood = (c, x, y, hex) => {
    const d = c.getImageData(0, 0, W, H), p = new Uint32Array(d.data.buffer), want = p[y * W + x];
    const v = parseInt(hex.slice(1), 16), next = (255 << 24 | (v & 255) << 16 | (v & 0xff00) | v >> 16) >>> 0;
    if (want === next) return;
    const todo = [y * W + x];
    p[todo[0]] = next;
    while (todo.length) {
      const i = todo.pop(), q = i % W;
      for (const j of [q > 0 ? i - 1 : -1, q < W - 1 ? i + 1 : -1, i - W, i + W]) if (j >= 0 && j < p.length && p[j] === want) { p[j] = next; todo.push(j); }
    }
    c.putImageData(d, 0, 0);
  };

  const start = (e) => {
    if (e.button) return;
    const el = ref.current, c = g(), spot = (m) => { const b = el.getBoundingClientRect(); return [Math.floor(((m.clientX - b.left) / b.width) * W), Math.floor(((m.clientY - b.top) / b.height) * H)]; };
    const a = spot(e), inside = a[0] >= 0 && a[1] >= 0 && a[0] < W && a[1] < H;
    if (!inside) return;
    if (tool === 'pick') { const p = c.getImageData(a[0], a[1], 1, 1).data; setColor(`#${[p[0], p[1], p[2]].map((v) => v.toString(16).padStart(2, '0')).join('')}`); setTool('brush'); return; }
    keep();
    c.fillStyle = tool === 'rubber' ? '#fff' : color;
    if (tool === 'fill') { flood(c, a[0], a[1], color); return; }
    el.setPointerCapture(e.pointerId);
    let last = a, timer;
    const clean = undo.current.at(-1), s = tool === 'pencil' ? 1 : tool === 'rubber' ? size * 2 : size;
    const puff = () => { for (let i = 0; i < size * 4; i++) { const q = Math.random() * 7, r = Math.random() * size * 2.4; c.fillRect(last[0] + Math.cos(q) * r, last[1] + Math.sin(q) * r, 1, 1); } };
    const shape = (b) => {
      c.putImageData(clean, 0, 0);
      if (tool === 'line') line(c, a, b, s);
      if (tool === 'rect') [[a, [b[0], a[1]]], [[b[0], a[1]], b], [b, [a[0], b[1]]], [[a[0], b[1]], a]].forEach(([p, q]) => line(c, p, q, s));
      if (tool === 'oval') { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, rx = Math.abs(b[0] - a[0]) / 2, ry = Math.abs(b[1] - a[1]) / 2, n = Math.ceil((rx + ry) * 4) + 8; for (let i = 0; i < n; i++) dot(c, x + Math.cos((i / n) * 6.2832) * rx, y + Math.sin((i / n) * 6.2832) * ry, s); }
    };
    const free = ['pencil', 'brush', 'rubber'].includes(tool);
    if (free) dot(c, a[0], a[1], s);
    if (tool === 'spray') { puff(); timer = setInterval(puff, 30); }
    const move = (m) => { for (const q of m.getCoalescedEvents?.().length ? m.getCoalescedEvents() : [m]) { const b = spot(q); if (free) line(c, last, b, s); else if (tool !== 'spray') shape(b); last = b; } };
    const end = () => { clearInterval(timer); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) el.removeEventListener(k, end); el.removeEventListener('pointermove', move); };
    el.addEventListener('pointermove', move);
    for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(k, end);
  };
  const save = () => { const a = document.createElement('a'); a.download = 'masterpiece.png'; a.href = ref.current.toDataURL(); a.click(); };

  return (
    <div className="paint">
      <div className="tools" role="toolbar" aria-label="Tools">
        {TOOLS.map(([t, name]) => <button key={t} type="button" className={t === tool ? 'down' : ''} aria-pressed={t === tool} aria-label={name} title={name} onClick={() => setTool(t)}><svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fillRule="evenodd" d={ART[t]} /></svg></button>)}
      </div>
      <div className="easel"><canvas ref={ref} width={W} height={H} onPointerDown={start} aria-label="Drawing area" /></div>
      <div className="inks">
        <span className="now" style={{ background: color }} aria-hidden="true" />
        <div className="swatches">{COLORS.map((c) => <button key={c} type="button" style={{ background: c }} aria-label={`Colour ${c}`} aria-pressed={c === color} onClick={() => { setColor(c); if (tool === 'rubber' || tool === 'pick') setTool('brush'); }} />)}</div>
        <label>Size <input type="range" min="2" max="28" value={size} onChange={(e) => setSize(+e.target.value)} /></label>
      </div>
      <div className="acts">
        <button type="button" className="b" onClick={back} disabled={!depth}>Undo</button>
        <button type="button" className="b" onClick={() => { keep(); const c = g(); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); }}>Clear</button>
        <button type="button" className="b" onClick={save}>Save picture</button>
        <button type="button" className="b" onClick={() => ctx.useDrawing(ref.current.toDataURL())}>Use as wallpaper</button>
      </div>
    </div>
  );
}
