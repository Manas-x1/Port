// Toy versions of the two Blender generators: low-poly triangles sorted back to front on a 2D canvas.
import { useEffect, useRef, useState } from 'react';
import { GENERATORS } from '../../lib/programs';

const rng = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const CONTROLS = { river: [['a', 'Bends'], ['b', 'Width'], ['c', 'Trees']], cloud: [['a', 'Puffs'], ['b', 'Length'], ['c', 'Fluff']] };

function river({ a, b, c, seed }) {
  const r = rng(seed), N = 24, tris = [], p1 = r() * 6, p2 = r() * 6, bumps = Array.from({ length: 7 }, () => [r() * 2 - 1, r() * 2 - 1, 0.1 + r() * 0.2]);
  const mid = (z) => (Math.sin(z * (1.2 + a * 4) + p1) * 0.3 + Math.sin(z * 2.3 + p2) * 0.1) * (0.35 + a), wide = 0.07 + b * 0.2;
  const jit = Array.from({ length: (N + 1) ** 2 }, () => [(r() - 0.5) * 0.035, (r() - 0.5) * 0.04]);
  const at = (i, j) => {
    const [q, u] = jit[i * (N + 1) + j], edge = i === 0 || j === 0 || i === N || j === N;
    const x = (i / N) * 2 - 1 + (edge ? 0 : q), z = (j / N) * 2 - 1 + (edge ? 0 : q), d = Math.abs(x - mid(z)) / wide;
    const bank = Math.min(1, Math.max(0, (d - 0.75) / 0.7)), hill = bumps.reduce((s, [bx, bz, h]) => s + h * Math.exp(-((x - bx) ** 2 + (z - bz) ** 2) * 9), 0);
    return { p: [x, -0.1 + bank * (0.12 + hill * Math.min(1, Math.max(0, d - 1.2))) + (bank ? u * bank : 0), z], d };
  };
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const q = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)];
    for (const f of [[0, 2, 1], [0, 3, 2]]) {
      const v = f.map((k) => q[k]), d = (v[0].d + v[1].d + v[2].d) / 3, y = (v[0].p[1] + v[1].p[1] + v[2].p[1]) / 3;
      tris.push({ v: v.map((k) => k.p), c: d < 0.72 ? ((i * 7 + j * 3) % 11 === 0 ? [150, 216, 238] : [72, 160, 212]) : d < 1.25 ? [226, 200, 138] : y > 0.17 ? [168, 158, 140] : y > 0.09 ? [96, 152, 70] : [128, 184, 84] });
    }
  }
  for (let i = 0; i < N; i++) for (const side of [0, 1]) { // cut sides
    const s = side ? [at(N, i).p, at(N, i + 1).p] : [at(i, N).p, at(i + 1, N).p], low = s.map(([x, , z]) => [x, -0.34, z]);
    tris.push({ v: [s[0], s[1], low[1]], c: [138, 92, 62], flat: side ? 0.72 : 1 }, { v: [s[0], low[1], low[0]], c: [138, 92, 62], flat: side ? 0.72 : 1 });
  }
  for (let n = 0, k = 0; k < Math.round(c * 46) && n < 500; n++) {
    const x = r() * 1.84 - 0.92, z = r() * 1.84 - 0.92;
    if (Math.abs(x - mid(z)) < wide * 1.6) continue;
    k++;
    const y = at(Math.round(((x + 1) / 2) * N), Math.round(((z + 1) / 2) * N)).p[1], s = 0.65 + r() * 0.6, g = r() * 30;
    for (const [lo, hi, rad, col] of [[0, 0.06, 0.016, [110, 72, 48]], [0.05, 0.2, 0.075, [40 + g, 112 + g, 66]], [0.13, 0.27, 0.052, [54 + g, 134 + g, 74]]]) for (let i = 0; i < 6; i++) {
      const e = (m) => [x + Math.cos((m * Math.PI) / 3 + n) * rad * s, y + lo * s, z + Math.sin((m * Math.PI) / 3 + n) * rad * s];
      tris.push({ v: [e(i + 1), [x, y + hi * s, z], e(i)], c: col, two: true });
    }
  }
  return tris;
}

const ICO = (() => {
  const t = (1 + 5 ** 0.5) / 2, n = (v) => { const l = Math.hypot(...v); return v.map((q) => q / l); };
  const P = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(n);
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]].map((f) => f.map((i) => P[i]));
  const mid = (a, b) => n(a.map((v, i) => v + b[i]));
  return F.flatMap(([a, b, c]) => { const x = mid(a, b), y = mid(b, c), z = mid(c, a); return [[a, x, z], [x, b, y], [z, y, c], [x, y, z]]; });
})();
function cloud({ a, b, c, seed }) {
  const r = rng(seed), tris = [], balls = [], n = 3 + Math.round(a * 13), len = 0.25 + b * 0.75;
  for (let i = 0; i < n; i++) {
    const u = n > 1 ? (i / (n - 1)) * 2 - 1 : 0, big = (1 - Math.abs(u) ** 2 * 0.45) * (0.2 + c * 0.24) * (0.75 + r() * 0.5);
    balls.push([u * len + (r() - 0.5) * 0.1, big * 0.75 - 0.2 + r() * 0.1 * (1 - Math.abs(u)), (r() - 0.5) * 0.4, big]);
  }
  for (const [x, y, z, s] of balls) for (const f of ICO) {
    const v = f.map(([p, q, w]) => [x + p * s, Math.max(-0.2, y + q * s), z + w * s]);
    const m = [0, 1, 2].map((k) => (v[0][k] + v[1][k] + v[2][k]) / 3);
    if (balls.some(([X, Y, Z, S]) => S !== s && Math.hypot(m[0] - X, m[1] - Y, m[2] - Z) < S * 0.82)) continue;
    tris.push({ v, c: [255, 250, 244], soft: true });
  }
  return tris;
}

export default function Maker({ id }) {
  const ref = useRef(null), scene = useRef([]);
  const [p, setP] = useState({ a: 0.45, b: 0.45, c: 0.5, seed: 7 }), [yaw, setYaw] = useState(id === 'river' ? 0.7 : 0.35);

  useEffect(() => { scene.current = id === 'river' ? river(p) : cloud(p); }, [p, id]);
  useEffect(() => {
    const g = ref.current.getContext('2d'), W = 560, H = 340, cy = Math.cos(yaw), sy = Math.sin(yaw), tilt = id === 'river' ? 0.62 : 0.22, ct = Math.cos(tilt), st = Math.sin(tilt);
    const sky = g.createLinearGradient(0, 0, 0, H);
    (id === 'river' ? ['#f7e7c4', '#f2c99a'] : ['#4f9fd8', '#bfe2f2']).forEach((c, i) => sky.addColorStop(i, c));
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    const k = id === 'river' ? 182 : 205, draw = [];
    for (const t of scene.current) {
      const q = t.v.map(([x, y, z]) => { const X = x * cy - z * sy, Z = x * sy + z * cy; return [X, y * ct - Z * st, y * st + Z * ct]; });
      const u = [0, 1, 2].map((i) => q[1][i] - q[0][i]), v = [0, 1, 2].map((i) => q[2][i] - q[0][i]);
      let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
      const l = Math.hypot(...n) || 1;
      n = n.map((x) => x / l);
      if (n[2] <= 0) { if (id === 'cloud') continue; n = n.map((x) => -x); }
      const lum = Math.max(0, n[0] * -0.45 + n[1] * 0.75 + n[2] * 0.48);
      draw.push({ q, z: q[0][2] + q[1][2] + q[2][2], c: t.soft ? [0, 1, 2].map((i) => [150, 172, 214][i] + (t.c[i] - [150, 172, 214][i]) * Math.min(1, lum * 1.15)) : t.c.map((x) => x * (0.5 + 0.62 * lum)) });
    }
    draw.sort((a, b) => a.z - b.z);
    for (const { q, c } of draw) {
      g.fillStyle = g.strokeStyle = `rgb(${c.map((x) => Math.round(Math.min(255, x)))})`;
      g.beginPath(); q.forEach(([x, y]) => g.lineTo(W / 2 + x * k, H / 2 - y * k + (id === 'river' ? 4 : 0))); g.closePath(); g.fill(); g.stroke();
    }
  }, [p, yaw, id]);

  const turn = (e) => {
    const t = e.currentTarget, X = e.clientX, from = yaw;
    t.setPointerCapture(e.pointerId);
    const move = (m) => setYaw(from - (m.clientX - X) * 0.008), end = () => { t.removeEventListener('pointermove', move); t.removeEventListener('pointerup', end); t.removeEventListener('pointercancel', end); };
    t.addEventListener('pointermove', move); t.addEventListener('pointerup', end); t.addEventListener('pointercancel', end);
  };
  const [name, about] = GENERATORS[id];
  return (
    <div className="maker">
      <canvas ref={ref} width="560" height="340" onPointerDown={turn} role="img" aria-label={`A low-poly ${id}`} />
      <div className="knobs">
        {CONTROLS[id].map(([k, n]) => <label key={k}>{n}<input type="range" min="0" max="1" step="0.01" value={p[k]} onChange={(e) => setP({ ...p, [k]: +e.target.value })} /></label>)}
        <button type="button" className="b" onClick={() => setP({ ...p, seed: (p.seed * 31 + 11) % 9973 })}>New {id}</button>
      </div>
      <p className="fine"><b>{name}.</b> {about} This is a toy version for the desktop; drag to turn it.</p>
    </div>
  );
}
