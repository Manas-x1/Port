// The old computer: a 90s desk in the corner of a two-tone painted room. Units are roughly half-metres.
// The picture on the monitor is a real page (app/computer/), laid over the glass by Computer.js.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeFigure } from './figure';
import { V, makeKit, mix, pts, two } from './kit';
import { canvasTex, rng, wood } from './paint';
import { SCREEN, VIEW } from './screen';

const X = 3.1, Z = 2.1, H = 5.1, TOP = 1.55;

export function buildDesk({ display, body }) {
  const root = new THREE.Group(), kit = makeKit(root);
  const { spots, ticks, mat, add, box, cyl, group, hot, ghost, bake } = kit;
  const teak = mat('', wood('#b5713f', '#5f3222', 5)), dark = mat('#2b2a38'), steel = mat('#c5ccd8');
  const putty = mat('#e0d5bb'), shade = mat('#c4b799'), key = mat('#f1ead6'), cream = mat('#f4ecd8');
  const lit = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
  const label = (w, h, s, draw) => mat('', canvasTex(w * s, h * s, draw));

  /* ---------- the room: oil paint to shoulder height, distemper above ---------- */
  const floor = canvasTex(1024, 720, (g, w, h) => {
    const r = rng(4), n = 8, a = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j * a < h; j++) {
      g.fillStyle = (i + j) % 2 ? '#b9584a' : '#ead9b4'; g.fillRect(i * a, j * a, a, a);
      for (let q = 0; q < 46; q++) { g.fillStyle = ['rgba(255,255,255,.35)', 'rgba(60,30,30,.22)', 'rgba(120,80,60,.25)'][q % 3]; g.beginPath(); g.arc((i + r()) * a, (j + r()) * a, 1 + r() * 4, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(70,40,40,.5)'; g.lineWidth = 3; g.strokeRect(i * a, j * a, a, a);
    }
  });
  add(root, box(X * 2, 0.2, Z * 2, 0), mat('#8a4a40'), 0, -0.1, 0);
  add(root, new THREE.PlaneGeometry(X * 2, Z * 2), mat('', floor), 0, 0.003, 0, -Math.PI / 2);
  const paint = (w, seed) => canvasTex(w * 170, H * 170, (g, cw, ch) => {
    const r = rng(seed), line = ch * 0.5;
    g.fillStyle = '#f0dfb2'; g.fillRect(0, 0, cw, ch);
    g.fillStyle = '#3f8f86'; g.fillRect(0, line, cw, ch);
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(${i % 2 ? '255,255,255' : '90,70,50'},.05)`; g.beginPath(); g.ellipse(r() * cw, r() * ch, 30 + r() * 110, 12 + r() * 50, r() * 3, 0, 7); g.fill(); }
    g.fillStyle = '#a8443c'; g.fillRect(0, line - 9, cw, 16);
  });
  add(root, box(X * 2 + 0.14, H, 0.14, 0), mat('#d9c79c'), -0.07, H / 2, -Z - 0.07);
  add(root, box(0.14, H, Z * 2, 0), mat('#d9c79c'), -X - 0.07, H / 2, 0);
  add(root, new THREE.PlaneGeometry(X * 2, H), mat('', paint(X * 2, 1)), 0, H / 2, -Z + 0.004);
  add(root, new THREE.PlaneGeometry(Z * 2, H), mat('', paint(Z * 2, 2)), -X + 0.004, H / 2, 0, 0, Math.PI / 2);
  add(root, box(X * 2, 0.22, 0.05, 0), mat('#7a3b34'), 0, 0.11, -Z + 0.03);
  add(root, box(0.05, 0.22, Z * 2, 0), mat('#7a3b34'), -X + 0.03, 0.11, 0);

  /* ---------- table with a sliding keyboard tray ---------- */
  const table = group(0.1, 0, -1.02);
  add(table, box(4.3, 0.1, 1.95, 0.03), teak, 0, TOP - 0.05, 0);
  for (const s of [-1, 1]) add(table, box(0.09, TOP - 0.1, 1.75, 0.02), teak, s * 2.05, (TOP - 0.1) / 2, 0);
  add(table, box(4.02, 0.5, 0.06, 0.01), teak, 0, 1.05, -0.8);
  add(table, box(2.5, 0.06, 0.85, 0.02), teak, -0.15, 1.16, 0.83);
  for (const s of [-1, 1]) add(table, box(0.05, 0.26, 1.2, 0.01), steel, -0.15 + s * 1.28, 1.32, 0.3);
  add(table, box(1.1, 0.05, 1.5, 0.02), teak, 1.46, 0.5, 0);

  /* ---------- the computer ---------- */
  const PC = { x: -0.05, z: -1.12 }, SY = TOP + 0.5 + 0.12 + 0.86, FZ = PC.z + 0.82;
  const unit = group(PC.x, TOP, PC.z);
  add(unit, new RoundedBoxGeometry(2.25, 0.46, 1.6, 3, 0.04), putty, 0, 0.26, 0);
  for (const a of [-1, 1]) for (const b of [-1, 1]) add(unit, cyl(0.07, 0.07, 0.05), dark, a * 0.95, 0.02, b * 0.62);
  const front = 0.803;
  add(unit, box(0.82, 0.14, 0.03, 0.015), shade, 0.02, 0.36, front);
  add(unit, box(0.76, 0.03, 0.03, 0), dark, 0.02, 0.36, front + 0.008);
  add(unit, box(0.07, 0.04, 0.04, 0.01), putty, 0.36, 0.31, front + 0.01);
  add(unit, box(0.82, 0.12, 0.03, 0.015), shade, 0.02, 0.19, front);
  add(unit, box(0.5, 0.02, 0.03, 0), dark, 0.02, 0.2, front + 0.008);
  for (let i = 0; i < 11; i++) add(unit, box(0.022, 0.26, 0.02, 0), shade, -0.98 + i * 0.045, 0.26, front);
  add(unit, new THREE.PlaneGeometry(0.4, 0.1), label(0.4, 0.1, 900, (g, w, h) => {
    g.fillStyle = '#34405e'; g.fillRect(0, 0, w, h); g.fillStyle = '#f5ead0'; g.font = `58px ${display}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MXZ 486', w / 2, h * 0.54);
  }), 0.79, 0.4, front + 0.004);
  // power button
  const power = group(0.92, 0.2, front, 0, unit);
  add(power, box(0.17, 0.17, 0.04, 0.02), shade);
  const knob = add(power, box(0.11, 0.11, 0.06, 0.02), mat('#c94a3e'), 0, 0, 0.025);
  knob.userData.live = true;
  const led = add(unit, box(0.06, 0.03, 0.02, 0), lit('#6dff8a', 1.6), 0.67, 0.25, front + 0.006), disk = add(unit, box(0.06, 0.03, 0.02, 0), lit('#ffb03a', 1.6), 0.67, 0.17, front + 0.006);
  led.userData.live = disk.userData.live = true;
  root.updateMatrixWorld(true);
  hot('power', power, { target: V(0, 0, 0), dir: V(0, 0, 1), w: 1, h: 1 }, power.localToWorld(V(0, 0, 0.1)), V(0, 0, 0));

  const crt = group(PC.x, SY, PC.z);
  const rr = (w, h, r) => { const s = new THREE.Shape(), a = w / 2, b = h / 2; s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return s; };
  const bezel = rr(2, 1.72, 0.09), lipIn = rr(SCREEN.w + 0.005, SCREEN.h + 0.005, 0.07);
  lipIn.getPoints(); bezel.holes.push(rr(SCREEN.w + 0.14, SCREEN.h + 0.14, 0.1));
  const raise = (g) => { g.translate(0, 0.07, 0); return g; };
  const face = new THREE.ExtrudeGeometry(bezel, { depth: 0.3, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 10 });
  add(crt, face, putty, 0, -0.07, 0.49);
  const lip = rr(SCREEN.w + 0.15, SCREEN.h + 0.15, 0.1);
  lip.holes.push(rr(SCREEN.w, SCREEN.h, 0.07));
  add(crt, raise(new THREE.ExtrudeGeometry(lip, { depth: 0.04, bevelEnabled: false, curveSegments: 10 })), mat('#4a4654'), 0, -0.07, 0.765);
  add(crt, new THREE.PlaneGeometry(SCREEN.w + 0.02, SCREEN.h + 0.02), lit('#0b0d12'), 0, 0, 0.79);
  // the tube's back tapers away
  const back = new THREE.BoxGeometry(1.96, 1.68, 1.15, 6, 6, 6), bp = back.attributes.position;
  for (let i = 0; i < bp.count; i++) {
    const k = Math.min(1, Math.max(0, 0.5 - bp.getZ(i) / 1.15)), f = 1 - 0.36 * k ** 1.6;
    bp.setXYZ(i, bp.getX(i) * f, bp.getY(i) * f - 0.1 * k, bp.getZ(i));
  }
  back.computeVertexNormals();
  add(crt, back, putty, 0, -0.07, -0.05);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
    const z = 0.36 - i * 0.075, k = Math.max(0, 0.5 - (z + 0.05) / 1.15);
    add(crt, box(0.03, 0.46, 0.035, 0), shade, s * 0.977 * (1 - 0.36 * k ** 1.6), 0.02, z);
  }
  add(crt, cyl(0.62, 0.72, 0.12, 40), shade, 0, -0.95, 0.1);
  // controls under the glass
  for (let i = 0; i < 4; i++) add(crt, box(0.09, 0.05, 0.04, 0.015), shade, 0.42 + i * 0.13, -0.79, 0.82);
  const eye = add(crt, box(0.05, 0.03, 0.03, 0), lit('#6dff8a', 1.6), 0.28, -0.79, 0.82);
  eye.userData.live = true;
  add(crt, new THREE.PlaneGeometry(0.52, 0.085), mat('', canvasTex(520, 85, (g, w, h) => {
    g.fillStyle = '#e0d5bb'; g.fillRect(0, 0, w, h); g.fillStyle = '#6a5f4c'; g.font = `50px ${display}`; g.textBaseline = 'middle'; g.fillText('manasxz', 8, h * 0.52);
  })), -0.66, -0.79, 0.822);
  root.updateMatrixWorld(true);
  const glass = crt.localToWorld(V(0, 0, 0.795));
  hot('screen', crt, { target: glass, dir: V(0, 0, 1), w: VIEW.w, h: VIEW.h, full: true }, crt.localToWorld(V(0, 0.96, 0.6)), V(0, 0, 0));

  // crochet cloth every screen in the house had to wear, and a friend on top of it
  const lace = canvasTex(512, 512, (g, w) => {
    g.clearRect(0, 0, w, w); g.translate(w / 2, w / 2); g.strokeStyle = g.fillStyle = '#fffaf0';
    for (let i = 0; i < 16; i++) { g.save(); g.rotate((i * Math.PI) / 8); g.beginPath(); g.arc(0, -206, 42, 0, 7); g.fill(); g.restore(); }
    g.beginPath(); g.arc(0, 0, 212, 0, 7); g.fill(); g.globalCompositeOperation = 'destination-out';
    for (const [n, r, s] of [[16, 206, 17], [16, 158, 20], [12, 106, 17], [8, 58, 13]]) for (let i = 0; i < n; i++) { const a = (i * 2 * Math.PI) / n; g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, s, 0, 7); g.fill(); }
  });
  ghost(add(crt, new THREE.PlaneGeometry(1.2, 0.95), mat('', lace, { transparent: true, alphaTest: 0.5, ...two }), -0.16, 0.812, 0.24, -Math.PI / 2)).receiveShadow = true;
  const pal = makeFigure(kit, crt, { x: -0.2, y: 0.815, z: 0.26, ry: 0.35, hair: '#3a2a44', iris: '#3f8f86', coat: '#e0a33e', style: 2, skin: '#c98f6b' });
  pal.scale.setScalar(0.85);

  /* ---------- keyboard, mouse, speakers ---------- */
  const kb = group(-0.3, 1.2, 0);
  add(kb, box(1.66, 0.09, 0.56, 0.03), putty, 0, 0.04, 0, 0.06);
  const rows = [[15, 0], [15, 0.1], [14, 0.15], [13, 0.2]], keys = [];
  rows.forEach(([n, o], r) => { for (let i = 0; i < n; i++) keys.push([-0.72 + o * 0.4 + i * 0.083, -0.17 + r * 0.095, 0.07]); });
  for (const [x, z, w] of keys) add(kb, box(w, 0.05, 0.075, 0.012), (x * 100 | 0) % 7 === 0 ? shade : key, x, 0.105 - z * 0.06, z, 0.06);
  add(kb, box(0.55, 0.05, 0.075, 0.012), key, -0.2, 0.09, 0.21, 0.06);
  for (let r = 0; r < 5; r++) for (let i = 0; i < 2; i++) add(kb, box(0.07, 0.05, 0.075, 0.012), r ? key : shade, 0.64 + i * 0.083, 0.105 - (-0.17 + r * 0.095) * 0.06, -0.17 + r * 0.095, 0.06);
  add(root, box(0.62, 0.015, 0.5, 0), label(0.62, 0.5, 500, (g, w, h) => { g.fillStyle = '#2f4a86'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd47a'; g.font = `120px ${display}`; g.textAlign = 'center'; g.fillText('MU', w / 2, h * 0.64); }), 0.82, 1.2, 0.02);
  const ms = add(root, new THREE.SphereGeometry(0.13, 24, 16), key, 0.86, 1.22, 0.02, 0, 0.2); ms.scale.set(0.75, 0.6, 1.2);
  add(root, box(0.006, 0.02, 0.12, 0), shade, 0.85, 1.297, -0.04, 0.15);
  const cord = (list, r, m) => add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(list.map((p) => V(...p))), 40, r, 6), m);
  cord([[0.84, 1.23, -0.12], [0.8, 1.21, -0.35], [1.1, 1.22, -0.62], [1.3, 1.3, -1.6]], 0.014, shade);
  for (const s of [-1, 1]) {
    const sp = group(PC.x + s * 1.5, TOP, -1.05, -s * 0.22);
    add(sp, box(0.46, 0.92, 0.5, 0.05), putty, 0, 0.46, 0);
    add(sp, box(0.38, 0.72, 0.03, 0.03), dark, 0, 0.54, 0.25);
    for (const [y, r] of [[0.72, 0.09], [0.42, 0.15]]) { add(sp, cyl(r, r, 0.02, 28), shade, 0, y, 0.27, Math.PI / 2); add(sp, cyl(r * 0.8, r * 0.55, 0.03, 28), dark, 0, y, 0.278, Math.PI / 2); }
    if (s > 0) add(sp, cyl(0.04, 0.04, 0.04, 16), shade, 0.1, 0.09, 0.26, Math.PI / 2);
  }

  /* ---------- floppies: the one sticking out is the game ---------- */
  const COL = ['#d24b4b', '#3f78c8', '#e8b92e', '#4f9a6a', '#8a5bb0', '#33384f'];
  const floppy = (parent, color, text, x, y, z, rx, ry, rz) => {
    const f = group(0, 0, 0, 0, parent); f.position.set(x, y, z); f.rotation.set(rx, ry, rz);
    add(f, box(0.4, 0.42, 0.025, 0.01), mat(color));
    add(f, box(0.2, 0.13, 0.032, 0), steel, 0.02, 0.145, 0);
    add(f, new THREE.PlaneGeometry(0.31, 0.2), label(0.31, 0.2, 800, (g, w, h) => {
      g.fillStyle = '#fff8e6'; g.fillRect(0, 0, w, h); g.fillStyle = color; g.fillRect(0, 0, w, 26); g.strokeStyle = 'rgba(60,60,90,.3)'; g.lineWidth = 3;
      for (let i = 0; i < 2; i++) { g.beginPath(); g.moveTo(14, 78 + i * 46); g.lineTo(w - 14, 78 + i * 46); g.stroke(); }
      g.fillStyle = '#2b2a38'; g.font = `700 44px ${body}`; g.textAlign = 'center'; text.split('|').forEach((s, i) => g.fillText(s, w / 2, 70 + i * 46));
    }), 0, -0.08, 0.014);
    return f;
  };
  const bx = group(1.78, TOP, -0.46, -0.12);
  add(bx, box(0.52, 0.3, 0.62, 0.03), mat('#5d6f9a'), 0, 0.15, 0);
  for (let i = 0; i < 5; i++) floppy(bx, COL[(i + 1) % 6], ['BACKUP', 'SONGS', 'C++|NOTES', 'BACKUP|2', 'PHOTOS'][i], (i % 2) * 0.02, 0.33, 0.2 - i * 0.1, -0.14, 0, 0);
  const game = floppy(root, '#d24b4b', 'AUTO|RUSH', 1.36, TOP + 0.02, -0.28, -Math.PI / 2, 0, 0.3);
  game.updateWorldMatrix(true, false);
  hot('disk', game, { target: V(0, 0, 0), dir: V(0, 0, 1), w: 1, h: 1 }, V(1.36, TOP + 0.1, -0.28), V(0, 0.12, 0));
  floppy(root, '#33384f', 'DO NOT|DELETE', -1.2, TOP + 0.02, -0.3, -Math.PI / 2, 0, -0.25);

  /* ---------- chai, stabiliser, stool ---------- */
  const cup = group(-1.72, TOP, -0.34);
  add(cup, cyl(0.13, 0.095, 0.3, 28), steel, 0, 0.15, 0); add(cup, cyl(0.135, 0.135, 0.02, 28), steel, 0, 0.3, 0); add(cup, cyl(0.12, 0.12, 0.01, 28), mat('#a8683c'), 0, 0.312, 0);
  add(cup, cyl(0.2, 0.17, 0.025, 28), steel, 0, 0.012, 0);
  const stab = group(1.52, 0.53, -0.9, -0.1);
  add(stab, box(0.8, 0.5, 0.7, 0.04), mat('#5b6472'), 0, 0.27, 0); add(stab, box(0.3, 0.2, 0.02, 0.01), cream, -0.18, 0.34, 0.35); add(stab, box(0.012, 0.13, 0.02, 0), mat('#c94a3e'), -0.16, 0.34, 0.365, 0, 0, -0.4);
  add(stab, box(0.05, 0.05, 0.02, 0.01), lit('#ff5a48', 1.5), 0.2, 0.38, 0.352); add(stab, cyl(0.05, 0.05, 0.05), dark, 0.2, 0.2, 0.36, Math.PI / 2);
  // comics and manuals on the lower shelf's end
  for (let i = 0; i < 6; i++) add(root, box(0.7 - (i % 3) * 0.05, 0.06, 0.5, 0.01), mat(COL[(i * 2 + 1) % 6]), 1.56, 0.03 + i * 0.062, -0.9, 0, 0.12 * (i % 3 - 1));
  const stool = group(-1.35, 0, 0.95, 0.5);
  add(stool, cyl(0.46, 0.46, 0.09, 40), mat('#c94a3e'), 0, 0.98, 0);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; add(stool, cyl(0.035, 0.035, 0.98, 10), steel, Math.cos(a) * 0.36, 0.48, Math.sin(a) * 0.36, Math.sin(a) * 0.1, 0, -Math.cos(a) * 0.1); }
  add(stool, new THREE.TorusGeometry(0.4, 0.025, 8, 40), steel, 0, 0.34, 0, Math.PI / 2);

  /* ---------- on the walls ---------- */
  const cal = group(1.95, 3.35, -Z + 0.03);
  add(cal, box(0.9, 0.05, 0.05, 0.01), dark, 0, 0.64, 0); add(cal, cyl(0.02, 0.02, 0.08), steel, 0, 0.74, 0, Math.PI / 2);
  add(cal, new THREE.PlaneGeometry(0.86, 1.24), label(0.86, 1.24, 600, (g, w, h) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, h);
    const s = g.createLinearGradient(0, 0, 0, h * 0.5); s.addColorStop(0, '#f0744e'); s.addColorStop(1, '#ffd47a'); g.fillStyle = s; g.fillRect(18, 18, w - 36, h * 0.46);
    g.fillStyle = '#fff3cf'; g.beginPath(); g.arc(w / 2, h * 0.3, 62, 0, 7); g.fill();
    g.fillStyle = '#4a3a6a'; g.beginPath(); g.moveTo(18, h * 0.484); for (let i = 0; i <= 8; i++) g.lineTo(18 + (i * (w - 36)) / 8, h * (0.38 - 0.05 * ((i * 7) % 3))); g.lineTo(w - 18, h * 0.484); g.fill();
    const d = new Date(), first = new Date(d.getFullYear(), d.getMonth(), 1).getDay(), days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), cell = (i) => [58 + ((i + first - 1) % 7) * 66, h * 0.65 + Math.floor((i + first - 1) / 7) * 46];
    g.fillStyle = '#c23a3a'; g.font = `46px ${display}`; g.textAlign = 'center'; g.fillText(d.toLocaleString('en', { month: 'long' }).toUpperCase(), w / 2, h * 0.565);
    g.font = `700 29px ${body}`;
    for (let i = 1; i <= days; i++) { const [x, y] = cell(i); g.fillStyle = (i + first - 1) % 7 ? '#34405e' : '#c23a3a'; g.fillText(i, x, y); }
    const [tx, ty] = cell(d.getDate());
    g.strokeStyle = '#c23a3a'; g.lineWidth = 5; g.beginPath(); g.arc(tx, ty - 10, 25, 0, 6); g.stroke();
  }), 0, 0, 0.012);
  // wall clock on the side wall
  const ck = group(-X + 0.05, 3.9, 0.15, Math.PI / 2);
  add(ck, cyl(0.46, 0.46, 0.09, 48), mat('#a8443c'), 0, 0, 0, Math.PI / 2);
  add(ck, new THREE.CircleGeometry(0.4, 48), label(0.8, 0.8, 480, (g, w) => {
    g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); g.fillStyle = '#2b2a38'; g.font = `44px ${display}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) g.fillText(i, Math.sin((i * Math.PI) / 6) * 148, -Math.cos((i * Math.PI) / 6) * 148);
  }), 0, 0, 0.05);
  const hand = (w, l) => { const g = group(0, 0, 0.065, 0, ck); add(g, box(w, l, 0.015, 0), dark, 0, l / 2 - 0.03, 0); g.userData.live = true; g.children[0].userData.live = true; return g; };
  const hh = hand(0.035, 0.22), mh = hand(0.025, 0.32);
  // shelf of cassettes
  const sh = group(-X + 0.26, 2.95, -1.15, Math.PI / 2);
  add(sh, box(1.5, 0.07, 0.46, 0.02), teak);
  for (const s of [-1, 1]) add(sh, box(0.05, 0.22, 0.3, 0.01), teak, s * 0.6, -0.13, -0.05);
  for (let i = 0; i < 11; i++) add(sh, box(0.075, 0.46, 0.3, 0.01), mat(COL[(i * 5 + (i >> 2)) % 6]), -0.62 + i * 0.083, 0.265, -0.02, 0, 0, i === 10 ? -0.2 : 0);
  add(sh, box(0.42, 0.28, 0.26, 0.03), dark, 0.48, 0.18, 0); for (const s of [-1, 1]) add(sh, cyl(0.08, 0.08, 0.02, 20), steel, 0.48 + s * 0.11, 0.18, 0.135, Math.PI / 2);

  /* ---------- tube light ---------- */
  const tube = group(-0.35, 4.45, -Z + 0.1);
  add(tube, box(2.5, 0.12, 0.12, 0.02), cream, 0, 0, 0);
  for (const s of [-1, 1]) add(tube, box(0.07, 0.17, 0.17, 0.02), shade, s * 1.2, 0, 0.07);
  const tm = lit('#ffffff'), rod = add(tube, cyl(0.045, 0.045, 2.34, 16), tm, 0, 0, 0.12, 0, 0, Math.PI / 2);
  rod.castShadow = false; rod.userData.live = true;
  add(tube, cyl(0.035, 0.035, 0.09, 12), steel, 0.9, 0.09, 0.02);
  root.updateMatrixWorld(true);
  hot('light', tube, { target: V(0, 0, 0), dir: V(0, 0, 1), w: 1, h: 1 }, tube.localToWorld(V(0, 0, 0.2)), V(0, 0, 0));

  // wires down to a switchboard
  const sw = group(2.72, 2.3, -Z + 0.03);
  add(sw, box(0.46, 0.6, 0.05, 0.02), cream); for (let i = 0; i < 4; i++) add(sw, box(0.11, 0.17, 0.05, 0.015), mat('#3a3444'), -0.1 + (i % 2) * 0.2, 0.13 - (i >> 1) * 0.26, 0.03);
  const wire = mat('#3a3444');
  cord([[0.3, 2.3, -1.75], [0.9, 1.75, -2], [1.7, 1.66, -1.98], [2.4, 1.8, -2.02], [2.72, 2.1, -2.03]], 0.022, wire);
  cord([[2.72, 2.6, -2.07], [2.72, 4.45, -2.07], [0.95, 4.46, -2.05]], 0.014, cream);
  cord([[1.6, 0.9, -1.3], [2.1, 1, -1.9], [2.6, 1.5, -2.03], [2.78, 2.1, -2.03]], 0.02, wire);

  /* ---------- light ---------- */
  const hemi = new THREE.HemisphereLight('#f3f1ff', '#8a6a6a', 1), sun = new THREE.DirectionalLight('#fff0dc', 1), front2 = new THREE.DirectionalLight('#e8ecff', 1);
  sun.position.set(2.6, 8.5, 4.6); sun.target.position.set(0, 1.4, -0.6); front2.position.set(5, 3, 8);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.02; sun.shadow.radius = 2;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 18 });
  const lamp = new THREE.PointLight('#f2f6ff', 1, 7, 1.2); lamp.position.set(-0.35, 4.2, -1.6);
  const glow = new THREE.PointLight('#8fc8e0', 1, 5, 1.2); glow.position.copy(glass).add(V(0, 0.05, 0.55));
  root.add(hemi, sun, sun.target, front2, lamp, glow);
  // Keeps the ceiling light off the walls' top edges and stops the sun reaching behind them
  bake();

  let on = 1, lum = 1, flick = 0;
  const day = new THREE.Color('#fff0dc'), blue = new THREE.Color('#5a6cff');
  function update(t, dt, { hover, focus, light = true, off = false, busy = false, still }) {
    for (const id in spots) {
      const s = spots[id];
      s.amt += ((!focus && hover === id ? 1 : 0) - s.amt) * Math.min(1, dt * 9);
      s.group.position.copy(s.base).addScaledVector(s.lift, s.amt);
    }
    if ((lum > 0.5) !== light) { lum = light ? 1 : 0; flick = light && !still ? 0.75 : 0; }
    flick = Math.max(0, flick - dt);
    const k = flick > 0 ? (Math.sin(flick * 60) * Math.sin(flick * 23) > 0.15 ? 0.75 : 0.08) : lum; // tube lights never start first time
    on += ((off ? 0 : 1) - on) * Math.min(1, dt * 12);
    tm.color.setScalar(mix(0.32, 2.1, k));
    hemi.intensity = mix(0.3, 1.5, k); hemi.color.set(k > 0.5 ? '#f3f1ff' : '#6a78d8');
    sun.intensity = mix(0.35, 2.1, k); sun.color.copy(blue).lerp(day, k);
    front2.intensity = mix(0.12, 0.75, k); lamp.intensity = k * 5;
    glow.intensity = on * mix(7, 1.2, k) * (still ? 1 : 0.97 + 0.03 * Math.sin(t * 19));
    led.material.color.set('#6dff8a').multiplyScalar(mix(0.12, 1.6, on)); eye.material.color.copy(led.material.color);
    disk.material.color.set('#ffb03a').multiplyScalar(on > 0.5 && (busy || Math.sin(t * 2.1) * Math.sin(t * 7.7) > 0.72) ? 1.6 : 0.12);
    knob.position.z = mix(0.025, 0.012, on) - spots.power.amt * 0.008;
    const d = new Date(), m = d.getMinutes() + d.getSeconds() / 60;
    mh.rotation.z = (-m * Math.PI) / 30; hh.rotation.z = (-(d.getHours() + m / 60) * Math.PI) / 6;
    ticks.forEach((f) => f(t, still));
  }
  return {
    root, spots, update, glass, play() {}, video: { pause() {}, removeAttribute() {} },
    home: { target: V(-0.12, 2.3, -0.4), dir: V(0.62, 0.42, 1).normalize(), w: 8.4, h: 8.5, fov: 20 },
  };
}
