// A rainy bazaar corner at night, modelled in code like the room. One unit is a bit over a metre;
// the cinema cuts across the back corner, shops run along both sides, and the open corner faces the camera.
import * as THREE from 'three';
import { TOOLS } from './content';
import { makeFigure } from './figure';
import { V, makeKit, mix, pts, two } from './kit';
import { canvasTex, chalisaCover, picture, rng, spine, wallpaper, wood } from './paint';

const S = 10, WALL = 1.8, KERB = 3, UP = 0.14; // block size, shop fronts, kerb line, pavement height

export function buildStreet({ display, body, hindi }) {
  const root = new THREE.Group(), kit = makeKit(root);
  const { spots, ticks, mat, add, box, cyl, group, hot, ghost, sheet, film, bake } = kit;
  const live = (o) => { o.userData.live = true; return o; };
  const memo = new Map();
  const m = (c, extra) => { const k = c + JSON.stringify(extra || ''); if (!memo.has(k)) memo.set(k, mat(c, null, extra)); return memo.get(k); };
  const ball = (r, a = 16, b = 12) => new THREE.SphereGeometry(r, a, b);
  const plane = (w, h) => new THREE.PlaneGeometry(w, h);
  const tau = Math.PI * 2;

  // Everything that glows goes dark together in a power cut
  const glows = [];
  const glow = (color, k = 1, { map = null, emissive = false, always = false, ...extra } = {}) => {
    const g = emissive ? mat(color, null, { emissive: color, ...extra }) : new THREE.MeshBasicMaterial({ color, map, ...extra });
    glows.push({ g: emissive ? g.emissive : g.color, c: new THREE.Color(color), k, always, off: emissive ? 0.02 : 0.07, dim: 1 });
    return Object.assign(g, { userData: { glow: glows.at(-1) } });
  };
  const bulbs = glow('#ffd9a0', 2.4), tube = glow('#eaf6ff', 2);
  const flames = [];
  const flame = (parent, x, y, z, s = 1) => {
    const f = live(ghost(add(parent, new THREE.LatheGeometry(pts([[0, 0], [0.03, 0.03], [0.034, 0.06], [0.015, 0.12], [0, 0.17]]), 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.5, 0.4) }), x, y, z)));
    f.userData.s = s;
    flames.push(f);
    return f;
  };

  const steel = m('#aeb9cd'), dark = m('#2b2a3d'), white = m('#eef0f7'), rust = m('#8a4f3c'), brass = m('#d8a84a');
  const teak = mat('', wood('#8a5436', '#40222a', 3)), pine = mat('', wood('#c08a58', '#7a4630', 9));
  const plaster = (a, b, seed) => mat('', wallpaper(a, b, seed));

  /* ---------- lettering ---------- */
  const px = 300;
  const panel = (w, h, draw) => canvasTex(Math.round(w * px), Math.round(h * px), draw);
  const write = (g, text, x, y, size, color, font = display, max, weight = 400) => {
    g.font = `${weight} ${size}px ${font}`; g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, x, y, max);
  };
  // A painted shop board: border, drop shadow on the letters, Hindi beside the English
  const board = (bg, edge, hi, en, hiC, enC) => (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = edge; g.lineWidth = 9; g.strokeRect(12, 12, w - 24, h - 24);
    const split = w * 0.42;
    write(g, hi, split * 0.5 + 18 + 3, h * 0.57 + 4, h * 0.74, 'rgba(0,0,0,.3)', hindi, split - 44);
    write(g, hi, split * 0.5 + 18, h * 0.57, h * 0.74, hiC, hindi, split - 44);
    write(g, en, split + (w - split) / 2 - 10 + 4, h * 0.53 + 4, h * 0.42, 'rgba(0,0,0,.45)', display, w - split - 50);
    write(g, en, split + (w - split) / 2 - 10, h * 0.53, h * 0.42, enC, display, w - split - 50);
  };

  /* ---------- ground ---------- */
  // Prism standing on y=0 from a footprint of [x, z] corners
  const prism = (corners, h) => new THREE.ExtrudeGeometry(new THREE.Shape(corners.map(([x, z]) => new THREE.Vector2(x, -z))), { depth: h, bevelEnabled: false }).rotateX(-Math.PI / 2);
  const slab = add(root, box(S, 0.34, S, 0), m('#232338'), S / 2, -0.172, S / 2);
  const U = { map: { value: null }, res: { value: new THREE.Vector2(1, 1) }, t: { value: 0 }, rain: { value: 1 } };
  const road = mat('', canvasTex(2048, 2048, (g, w, h) => {
    const r = rng(4);
    g.fillStyle = '#3b3d57'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) {
      const x = r() * w, y = r() * h, s = 80 + r() * 260, q = g.createRadialGradient(x, y, 0, x, y, s);
      q.addColorStop(0, r() > 0.5 ? 'rgba(90,94,130,.25)' : 'rgba(22,22,44,.3)'); q.addColorStop(1, 'transparent');
      g.fillStyle = q; g.fillRect(x - s, y - s, s * 2, s * 2);
    }
    for (let i = 0; i < 16000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(130,134,170,.28)' : 'rgba(14,14,30,.35)'; g.fillRect(r() * w, r() * h, 2 + r() * 3, 2 + r() * 2); }
    // patched asphalt and cracks
    g.strokeStyle = 'rgba(14,14,30,.7)'; g.lineWidth = 4;
    for (let i = 0; i < 12; i++) {
      let x = (0.35 + r() * 0.6) * w, y = (0.35 + r() * 0.6) * h, a = r() * 7;
      g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 9; j++) { a += (r() - 0.5) * 1.4; x += Math.cos(a) * 36; y += Math.sin(a) * 36; g.lineTo(x, y); }
      g.stroke();
    }
    g.fillStyle = 'rgba(24,24,46,.75)'; g.fillRect(w * 0.43, h * 0.74, w * 0.15, h * 0.09);
    // worn zebra stripes along the near right edge
    for (let i = 0; i < 6; i++) { g.fillStyle = 'rgba(214,216,232,.62)'; g.fillRect(w * 0.83, h * (0.69 + i * 0.05), w * 0.15, h * 0.026); }
    g.globalCompositeOperation = 'destination-over';
  }));
  road.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { tRefl: U.map, uRes: U.res, uT: U.t, uRain: U.rain });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vW; uniform sampler2D tRefl; uniform vec2 uRes; uniform float uT,uRain;
        float hh(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
        float ns(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }
        // rings from raindrops: one drop per cell, each with its own place and moment
        vec3 rings(vec2 p, float n){ vec2 c=floor(p); float b=uT*.95+hh(c+n)*9., age=fract(b); vec2 o=vec2(hh(c+floor(b)+n),hh(c-floor(b)-n))*.5+.25;
          vec2 d=fract(p)-o; float l=length(d), w=smoothstep(.07,.0,abs(l-age*.4))*(1.-age)*smoothstep(0.,.08,age); return vec3(d/(l+1e-3)*w,w); }`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>
        { vec2 uv=gl_FragCoord.xy/uRes; float f=ns(vW.xz*.62+3.)*.62+ns(vW.xz*1.7)*.28+ns(vW.xz*5.)*.1;
          float pud=smoothstep(.46,.56,f);
          vec3 r1=rings(vW.xz*2.3,1.), r2=rings(vW.xz*3.1+7.,5.); vec3 rg=(r1+r2)*uRain;
          vec2 wob=(vec2(ns(vW.xz*7.+uT*.25),ns(vW.xz*7.+9.-uT*.2))-.5)*.004+rg.xy*.008;
          vec3 sharp=textureLod(tRefl,uv+wob,.6).rgb, soft=vec3(0.);
          for(int i=0;i<7;i++){ float k=(float(i)-3.)/3.; soft+=textureLod(tRefl,uv+vec2((ns(vW.xz*26.+float(i))-.5)*.012,k*.045),2.5).rgb; } soft/=7.;
          vec3 base=gl_FragColor.rgb*mix(.8,.42,pud);
          gl_FragColor.rgb=base+min(soft,vec3(1.6))*(1.-pud)*.42+min(sharp,vec3(2.))*pud*.72+rg.z*pud*vec3(.09,.1,.15); }`);
  };
  const ground = live(add(root, plane(S, S), road, S / 2, 0, S / 2, -Math.PI / 2));
  ground.castShadow = false;

  const C = WALL + 2.5, K = KERB + 1.95; // where the cinema's diagonal meets the two rows, at the wall and at the kerb
  const tiles = mat('', canvasTex(1024, 1024, (g, w, h) => {
    const r = rng(9);
    for (let y = 0; y < 20; y++) for (let x = 0; x < 20; x++) {
      g.fillStyle = ['#8a7f93', '#948a9c', '#7f7690', '#9a8f98'][Math.floor(r() * 4)]; g.fillRect(x * 51.2, y * 51.2, 51.2, 51.2);
      g.strokeStyle = 'rgba(34,28,54,.5)'; g.lineWidth = 3; g.strokeRect(x * 51.2, y * 51.2, 51.2, 51.2);
    }
  }));
  tiles.map.wrapS = tiles.map.wrapT = THREE.RepeatWrapping;
  tiles.map.repeat.set(0.2, 0.2);
  add(root, prism([[0, 0], [S, 0], [S, KERB], [K, KERB], [KERB, K], [KERB, S], [0, S]], UP), tiles);
  // painted kerb stones
  const kerb = (x0, z0, x1, z1) => {
    const n = Math.round(Math.hypot(x1 - x0, z1 - z0) / 0.42), a = Math.atan2(z1 - z0, x1 - x0), l = Math.hypot(x1 - x0, z1 - z0) / n;
    for (let i = 0; i < n; i++) add(root, box(l, 0.17, 0.12, 0), i % 2 ? m('#d9b545') : dark, x0 + ((x1 - x0) * (i + 0.5)) / n, 0.085, z0 + ((z1 - z0) * (i + 0.5)) / n, 0, -a);
  };
  kerb(S, KERB, K, KERB); kerb(K, KERB, KERB, K); kerb(KERB, K, KERB, S);

  /* ---------- buildings ---------- */
  const lits = [glow('#ffce7d', 0.95), glow('#ff9d5c', 0.8), glow('#8fd0e8', 0.7)], unlit = m('#2f3555');
  const windowAt = (g, x, y, trim, lit, shutter) => {
    add(g, plane(0.56, 0.86), lit < 0 ? unlit : lits[lit], x, y, 0.012);
    for (const s of [-1, 1]) {
      add(g, box(0.07, 1, 0.1, 0.01), trim, x + s * 0.31, y, 0.04);
      add(g, box(0.36, 0.9, 0.035, 0.01), shutter, x + s * 0.47, y, 0.12, 0, s * -0.55);
      for (let i = 0; i < 5; i++) add(g, box(0.28, 0.025, 0.05, 0), dark, x + s * 0.47, y - 0.32 + i * 0.16, 0.13, 0, s * -0.55);
    }
    add(g, box(0.76, 0.08, 0.16, 0.01), trim, x, y - 0.49, 0.06);
    add(g, box(0.76, 0.08, 0.2, 0.01), trim, x, y + 0.49, 0.08);
    add(g, box(0.03, 0.86, 0.03, 0), trim, x, y, 0.03);
    add(g, box(0.56, 0.03, 0.03, 0), trim, x, y + 0.12, 0.03);
  };
  const stripes = (a, b, n) => canvasTex(512, 64, (g, w, h) => { for (let i = 0; i < n; i++) { g.fillStyle = i % 2 ? b : a; g.fillRect((i * w) / n, 0, w / n + 1, h); } });

  // One shop with a floor above it. Local axes: +z faces the street, x runs along the front.
  const shop = (x, z, ry, { w = 2.6, h, wall, inner, trim, sign, awning, wins, shutter }) => {
    const g = group(x, 0, z, ry), t = m(trim);
    for (const s of [-1, 1]) {
      add(g, box(0.16, 2.1, 0.3, 0.01), wall, s * (w / 2 - 0.08), 1.05, -0.15);
      add(g, box(0.05, 2.1, 1.1, 0), inner, s * (w / 2 - 0.07), 1.05, -0.6);
      add(g, box(0.05, 2.1, 1.8, 0), wall, s * (w / 2 - 0.022), 1.05, -0.901);
    }
    add(g, box(w - 0.1, 2.1, 0.69, 0), inner, 0, 1.05, -1.45);
    add(g, box(w - 0.06, 0.08, 1.15, 0), teak, 0, UP + 0.04, -0.58);
    add(g, box(w, h - 2, 1.8, 0.01), wall, 0, (h + 2) / 2, -0.9);
    add(g, box(w + 0.04, 0.12, 1.9, 0.02), t, 0, 2.78, -0.87);
    add(g, box(w + 0.06, 0.16, 0.16, 0.02), t, 0, h + 0.06, -0.02);
    add(g, box(0.16, 0.16, 1.8, 0.02), t, w / 2 - 0.05, h + 0.06, -0.9);
    for (let i = 0; i < 9; i++) add(g, box(0.12, 0.14, 0.12, 0.01), t, -w / 2 + 0.16 + (i * (w - 0.32)) / 8, h - 0.1, 0.04);
    add(g, plane(w - 0.4, 0.3), tube, 0, 1.97, -0.6, Math.PI / 2); // ceiling tube light
    wins.forEach((lit, i) => windowAt(g, (i - (wins.length - 1) / 2) * 1.2, 3.62, t, lit, m(shutter)));
    add(g, box(w - 0.14, 0.6, 0.1, 0.02), dark, 0, 2.4, 0.06);
    add(g, plane(w - 0.22, 0.52), glow('#ffffff', 1.05, { map: panel(w - 0.22, 0.52, sign) }), 0, 2.4, 0.113);
    if (awning) {
      const n = 13, half = w / 2 - 0.06, cloth = mat('', stripes(...awning, n), two);
      sheet(n * 4, 8, (u, v) => {
        const d = 1 - v, fall = Math.max(0, d - 0.72) / 0.28, out = Math.min(1, d / 0.72);
        return [(u - 0.5) * 2 * half, 2.08 - out * 0.2 - fall * (0.1 + 0.05 * Math.abs(Math.sin(u * n * Math.PI))) - 0.015 * Math.sin(u * 9), 0.03 + out * 0.46];
      }, cloth, g);
    }
    return g;
  };

  const roofTank = (x, z, y, c) => {
    const g = group(x, y, z);
    for (const a of [-1, 1]) for (const b of [-1, 1]) add(g, box(0.05, 0.3, 0.05, 0), rust, a * 0.24, 0.15, b * 0.24);
    add(g, cyl(0.36, 0.36, 0.56, 24), m(c), 0, 0.58, 0);
    for (let i = 0; i < 3; i++) add(g, new THREE.TorusGeometry(0.365, 0.02, 6, 24), m(c), 0, 0.4 + i * 0.17, 0, Math.PI / 2);
    add(g, cyl(0.14, 0.36, 0.14, 24), m(c), 0, 0.93, 0);
  };
  const dish = (x, z, y, ry) => {
    const g = group(x, y, z, ry);
    add(g, cyl(0.025, 0.025, 0.4, 8), steel, 0, 0.2, 0);
    add(g, new THREE.SphereGeometry(0.34, 24, 8, 0, tau, 0, 0.9), mat('#dfe3ee', null, two), 0, 0.38, -0.2, Math.PI / 2 + 2.6);
    add(g, cyl(0.01, 0.01, 0.34, 6), steel, 0, 0.5, 0.1, 1.2);
  };
  const aerial = (x, z, y, ry) => {
    const g = group(x, y, z, ry);
    add(g, cyl(0.015, 0.02, 1, 6), steel, 0, 0.5, 0);
    for (let i = 0; i < 5; i++) add(g, cyl(0.009, 0.009, 0.5 - i * 0.07, 5), steel, 0, 0.94, i * 0.11 - 0.2, 0, 0, Math.PI / 2);
    add(g, cyl(0.011, 0.011, 0.6, 5), steel, 0, 0.94, 0, Math.PI / 2);
  };

  const q4 = Math.PI / 2, mid = [C + 0.05 + 1.35, C + 0.05 + 1.35 + 2.7];
  const tv = shop(WALL, mid[0], q4, {
    h: 4.7, w: 2.7, wall: plaster('#3f7f8c', '#2f5f78', 3), inner: plaster('#4d5b93', '#3a4478', 5), trim: '#d9cdb8', shutter: '#b0574a', wins: [0, -1],
    sign: board('#191b3d', '#5ff0ff', 'टीवी', 'Pixel TV', '#ff6fa8', '#8ff6ff'),
  });
  const lan = shop(WALL, mid[1], q4, {
    h: 4.35, w: 2.7, wall: plaster('#b0607a', '#8a4468', 6), inner: plaster('#5b3560', '#43264f', 8), trim: '#f0d3a8', shutter: '#3f8f82', wins: [-1, 1],
    sign: board('#4b1742', '#ffc45c', 'रोशनी', 'Lanterns', '#ffd25e', '#ffe9c4'),
  });
  const fix = shop(mid[0], WALL, 0, {
    h: 4.5, w: 2.7, wall: plaster('#d19a52', '#b0743f', 4), inner: plaster('#c9a271', '#a67c55', 2), trim: '#f2e6cf', shutter: '#3d7a9a', wins: [1, 0],
    sign: board('#f0b52f', '#8c2f24', 'मरम्मत', 'Fix-It', '#a52a22', '#2b2a4a'), awning: ['#c8463f', '#f2e4cd'],
  });
  const shelf = shop(mid[1], WALL, 0, {
    h: 4.85, w: 2.7, wall: plaster('#5f8f76', '#3f6f66', 7), inner: plaster('#8a5a48', '#6b4340', 1), trim: '#efdcb4', shutter: '#c0703f', wins: [0, 2],
    sign: board('#14463f', '#ffd98a', 'किताबें', 'Book Stall', '#ffd98a', '#f6f3e4'), awning: ['#2f8f7a', '#f4ead2'],
  });
  roofTank(0.8, 8.6, 4.35, '#3a3c52'); roofTank(6.1, 0.7, 4.5, '#3f6fa8');
  dish(1.2, 5.4, 4.7, 0.8); aerial(0.7, 6.5, 4.7, 0.4); aerial(8.9, 0.8, 4.85, 1.2); dish(8, 1.1, 4.85, 0.6);
  // window air conditioners and drainpipes
  for (const [g, x] of [[tv, 0.62], [shelf, -0.05]]) {
    add(g, box(0.5, 0.34, 0.3, 0.03), white, x, 3, 0.16);
    for (let i = 0; i < 5; i++) add(g, box(0.4, 0.02, 0.02, 0), steel, x, 2.9 + i * 0.05, 0.315);
  }
  for (const [g, x, h] of [[tv, -1.31, 4.6], [fix, 1.31, 4.4]]) add(g, cyl(0.045, 0.045, h, 10), rust, x, h / 2, 0.07);

  /* ---------- cinema ---------- */
  const cin = group(C - 1.25, 0, C - 1.25, Math.PI / 4), CW = 3.54, CH = 5.35;
  add(root, prism([[0, 0], [C, 0], [C, WALL], [WALL, C], [0, C]], CH), plaster('#e6b48c', '#c9787a', 11));
  const cream = m('#f6dfba'), maroon = m('#8c2f4a'), teal = m('#2f8f94');
  for (const s of [-1, 1]) {
    for (let i = 0; i < 3; i++) add(cin, box(0.14, CH - 2.2 + 0.5 - i * 0.18, 0.2, 0.03), i % 2 ? teal : cream, s * (CW / 2 - 0.1 - i * 0.17), 2.4 + (CH - 1.9 - i * 0.18) / 2, 0.06);
  }
  add(cin, box(CW, 0.2, 0.3, 0.03), cream, 0, CH, 0);
  add(cin, box(2.5, 0.34, 0.36, 0.03), maroon, 0, CH + 0.25, -0.05);
  add(cin, box(1.7, 0.24, 0.36, 0.03), cream, 0, CH + 0.5, -0.05);
  add(cin, box(CW, 2, 0.06, 0), maroon, 0, 1.1, 0.01);
  for (let i = 0; i < 3; i++) add(cin, box(1.9 - i * 0.16, 0.08, 0.6 - i * 0.16, 0.01), cream, 0, UP + 0.04 + i * 0.07, 0.3 - i * 0.06);
  // doors
  const lobby = glow('#ffffff', 1.1, { map: canvasTex(256, 512, (g, w, h) => {
    const a = g.createLinearGradient(0, 0, 0, h);
    a.addColorStop(0, '#ffd990'); a.addColorStop(0.55, '#ffac5a'); a.addColorStop(1, '#b8503f');
    g.fillStyle = a; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(120,30,40,.5)'; g.fillRect(w * 0.3, h * 0.45, w * 0.4, h * 0.55);
    g.fillStyle = '#fff3cf'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(w / 2 + (i - 2) * 26, 70 + Math.abs(i - 2) * -9, 10, 0, 7); g.fill(); }
  }) });
  add(cin, box(1.62, 1.62, 0.12, 0.02), brass, 0, 1.15, 0.05);
  for (const s of [-1, 1]) {
    add(cin, plane(0.7, 1.42), lobby, s * 0.38, 1.12, 0.115);
    add(cin, box(0.05, 0.5, 0.05, 0.02), brass, s * 0.08, 1.1, 0.14);
    add(cin, box(0.7, 0.05, 0.03, 0), brass, s * 0.38, 0.72, 0.125);
  }
  // marquee
  const now = panel(2.9, 0.46, (g, w, h) => {
    g.fillStyle = '#fff4d6'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c23a3a'; g.lineWidth = 8; g.strokeRect(9, 9, w - 18, h - 18);
    write(g, 'NOW SHOWING', w * 0.27, h * 0.54, 52, '#c23a3a', display, w * 0.42);
    write(g, 'Films by Manas', w * 0.73, h * 0.54, 56, '#2b2a4a', display, w * 0.46);
  });
  add(cin, box(3.06, 0.56, 0.86, 0.03), maroon, 0, 2.3, 0.44);
  add(cin, plane(2.9, 0.46), glow('#ffffff', 1.05, { map: now }), 0, 2.3, 0.876);
  add(cin, plane(2.9, 0.75), glow('#ffcf8a', 1.2), 0, 2.015, 0.45, Math.PI / 2);
  const chase = [0, 1, 2].map(() => glow('#ffc766', 2.2));
  for (let i = 0; i < 27; i++) for (const y of [2, 2.6]) ghost(add(cin, ball(0.034, 10, 8), chase[i % 3], -1.5 + (i * 3) / 26, y, 0.88));
  ticks.push((t, still) => chase.forEach((c, i) => { c.userData.glow.dim = still || Math.floor(t * 4) % 3 === i ? 1 : 0.35; }));

  const plate = (g, w, h, from, rgb) => {
    const s = g.createLinearGradient(0, h * from, 0, h);
    s.addColorStop(0, `rgba(${rgb},0)`); s.addColorStop(0.65, `rgba(${rgb},.92)`);
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  };
  const plain = (c) => (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };
  // Camera pose for something inside a group, given in that group's own axes
  const pose = (g, [x, y, z], [a, b, c], w, h) => {
    g.updateWorldMatrix(true, false);
    return { target: g.localToWorld(V(x, y, z)), dir: V(a, b, c).transformDirection(g.matrixWorld), w, h };
  };
  const spotAt = (g, x, y, z) => { g.updateWorldMatrix(true, false); return g.localToWorld(V(x, y, z)); };

  // painted hoarding over the marquee
  const ho = group(0, 3.82, 0.16, 0, cin);
  add(ho, box(2.36, 1.86, 0.08, 0.02), brass);
  add(ho, plane(2.24, 1.74), glow('#ffffff', 0.92, { map: picture(1024, 796, '/projects/kaliya-daman/stills/13-dance-on-hoods.webp', [0, 0, 1024, 796], plain('#2f4a86'), (g, w, h) => {
    plate(g, w, h, 0.55, '28,22,74');
    g.fillStyle = '#ffd34d'; g.font = `128px ${display}`; g.fillText('Kaliya Daman', w / 2, h - 54, w - 70);
  }) }), 0, 0, 0.042);
  for (const s of [-1, 1]) { add(ho, cyl(0.016, 0.016, 0.42, 6), dark, s * 0.7, 1.02, 0.18, 1.1); ghost(add(ho, ball(0.06), bulbs, s * 0.7, 1.1, 0.36)); }
  hot('kaliya', ho, pose(cin, [0, 3.82, 0.2], [0.12, 0.06, 1], 2.7, 2.15), spotAt(cin, 0, 4.1, 0.3), V(0, 0, 0.1));
  // poster cases by the doors
  const poster = (id, s, url, label, color, rgb) => {
    const g = group(s * 1.3, 1.12, 0.08, 0, cin);
    add(g, box(0.8, 1.2, 0.08, 0.02), brass);
    add(g, plane(0.7, 1.1), glow('#ffffff', 0.95, { map: picture(448, 704, url, [0, 0, 448, 704], plain('#3a2f45'), (c, w, h) => {
      plate(c, w, h, 0.66, rgb);
      c.fillStyle = color; c.font = `78px ${display}`; c.fillText(label, w / 2, h - 40, w - 44);
    }) }), 0, 0, 0.042);
    hot(id, g, pose(cin, [s * 1.3, 1.12, 0.1], [s > 0 ? -0.3 : 0.14, 0.05, 1], 1, 1.4), spotAt(cin, s * 1.3, 1.5, 0.2), V(0, 0, 0.08));
  };
  poster('shiv', -1, '/projects/shiv-mahapuran/thumbnail.webp', 'Shiv Mahapuran', '#ffb35c', '30,14,30');
  poster('ramayan', 1, '/projects/ramayan/clips/14-palace-dusk.webp', 'Ramayan', '#fff0c8', '70,24,20');

  // neon on the roof
  const neon = (text, font, color, w, h, k) => glow(color, k, { transparent: true, depthWrite: false, map: canvasTex(w * 360, h * 360, (g, W, H) => {
    g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${H * 0.74}px ${font}`;
    g.strokeStyle = '#fff';
    g.shadowColor = '#fff'; g.shadowBlur = 26; g.globalAlpha = 0.55; g.lineWidth = 11; g.strokeText(text, W / 2, H * 0.56, W - 60);
    g.shadowBlur = 0; g.globalAlpha = 1; g.lineWidth = 8; g.strokeText(text, W / 2, H * 0.56, W - 60);
  }) });
  for (const x of [-1, -0.35, 0.35, 1]) add(cin, box(0.04, 1.15, 0.04, 0), dark, x, CH + 0.85, -0.1);
  for (const y of [0.85, 1.35]) add(cin, box(2.7, 0.03, 0.03, 0), dark, 0, CH + y, -0.1);
  const roofNeon = neon('मानस टॉकीज़', hindi, '#ff5c93', 3.3, 0.95, 2.6);
  ghost(add(cin, plane(3.3, 0.95), roofNeon, 0, CH + 1.16, -0.04));
  ticks.push((t, still) => { roofNeon.userData.glow.dim = !still && Math.sin(t * 1.3) > 0.96 && Math.sin(t * 47) > 0 ? 0.35 : 1; }); // a tired transformer

  /* ---------- TV shop ---------- */
  const tubeMat = (kind) => new THREE.ShaderMaterial({
    uniforms: { t: U.t, p: { value: 1 }, kind: { value: kind } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float t,p,kind; varying vec2 v; float h(vec2 q){ return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5); }
      void main(){ vec3 c; float i=floor(v.x*7.);
        if(kind<.5){ c=vec3(mod(floor(i/2.),2.)<.5?1.:.1, i<4.?1.:.12, mod(i,2.)<.5?1.:.12)*.8; if(v.y<.22) c=vec3(.12+.8*step(4.5,i)); }
        else if(kind<1.5){ c=vec3(.75,.85,1.)*h(floor(v*vec2(64.,48.))+floor(t*14.)); }
        else if(kind<2.5){ float b=.2+.6*abs(sin(t*(1.+i*.37)+i*2.)); c=mix(vec3(.08,.05,.25),mix(vec3(.2,1.,.7),vec3(1.,.3,.6),v.y),step(v.y,b)*step(.16,fract(v.x*7.))); }
        else { vec2 q=v-.5; float r=length(q*vec2(1.3,1.)); c=.5+.5*cos(vec3(0.,2.1,4.2)+r*16.-t*2.5); }
        c*=.82+.18*sin(v.y*150.); gl_FragColor=vec4(c*1.05*p+.02,1.); }`,
  });
  const tubes = [0, 1, 2, 3].map(tubeMat);
  const crt = (x, y, z, s, ry, kind, shell) => {
    const g = group(x, y, z, ry, tv);
    g.scale.setScalar(s);
    add(g, box(0.64, 0.52, 0.34, 0.06), m(shell), 0, 0.26, 0);
    add(g, box(0.42, 0.36, 0.2, 0.06), dark, 0, 0.27, -0.22);
    add(g, box(0.46, 0.4, 0.02, 0.05), dark, -0.06, 0.27, 0.165);
    add(g, plane(0.41, 0.34), tubes[kind], -0.06, 0.27, 0.178);
    for (let i = 0; i < 2; i++) add(g, cyl(0.032, 0.032, 0.03, 12), steel, 0.24, 0.4 - i * 0.1, 0.175, Math.PI / 2);
    for (let i = 0; i < 4; i++) add(g, box(0.07, 0.012, 0.012, 0), dark, 0.24, 0.18 - i * 0.03, 0.172);
    if (ry >= 0) for (const a of [-1, 1]) add(g, cyl(0.007, 0.007, 0.44, 5), steel, a * 0.1, 0.7, -0.05, 0, 0, -a * 0.5);
  };
  add(tv, box(2.36, 0.42, 0.62, 0.02), teak, 0, UP + 0.21, 0.28);
  add(tv, box(2.4, 0.06, 0.34, 0.01), pine, 0, 1.28, -0.85);
  [[-0.85, 0], [-0.1, 3], [0.7, 2]].forEach(([x, k], i) => crt(x, 1.31, -0.85, 0.95, 0, k, ['#a8553f', '#d8cdb8', '#4a7f8a'][i]));
  crt(-0.93, 0.56, 0.28, 0.74, 0.2, 1, '#d8b04a'); crt(-0.93, 0.95, 0.24, 0.7, 0.06, 2, '#b34b52');
  crt(0.93, 0.56, 0.28, 0.74, -0.16, 3, '#5a8f7a'); crt(0.93, 0.95, 0.24, 0.7, -0.05, 0, '#c9c2d4');
  // the big set in the middle plays the films
  add(tv, box(1.28, 0.86, 0.42, 0.06), mat('', wood('#9a5a38', '#4a2622', 21)), 0, 0.99, 0.27);
  add(tv, box(1.16, 0.7, 0.03, 0.05), dark, 0, 1.03, 0.485);
  for (let i = 0; i < 3; i++) add(tv, cyl(0.022, 0.022, 0.03, 12), brass, 0.36 + i * 0.1, 0.62, 0.485, Math.PI / 2);
  const { video, play, screen } = film(tv, 1.08, 0.61, 0, 1.03, 0.503);
  glows.push({ g: screen.material.color, c: new THREE.Color('#ffffff'), k: 1, off: 0.02, dim: 1 });
  hot('laptop', tv, pose(tv, [0, 1.06, 0.3], [0.16, 0.12, 1], 1.95, 1.25), spotAt(tv, 0, 1.55, 0.5), V(0, 0, 0));

  /* ---------- lantern shop ---------- */
  const shade = new THREE.LatheGeometry(pts([[0.05, -0.2], [0.1, -0.19], [0.165, -0.08], [0.175, 0.02], [0.14, 0.12], [0.07, 0.19], [0.045, 0.21]]), 10).toNonIndexed();
  shade.computeVertexNormals(); // faceted, like cut glass
  const glass = ['#ff5a3c', '#ffb02e', '#25c4b4', '#9a5cff', '#58c84a', '#ff5fa2', '#3d8bff'].map((c) => glow(c, 0.72, { emissive: true }));
  const swing = [];
  const lantern = (x, y, z, s, c, hang) => {
    const g = live(group(x, y + (hang || 0), z, 0, lan)), o = group(0, -(hang || 0), 0, x * 3, g);
    o.scale.setScalar(s);
    add(o, shade, glass[c]);
    add(o, cyl(0.05, 0.11, 0.07, 10), brass, 0, 0.23, 0);
    add(o, cyl(0.1, 0.055, 0.05, 10), brass, 0, -0.22, 0);
    add(o, new THREE.TorusGeometry(0.176, 0.012, 6, 10), brass, 0, 0, 0, Math.PI / 2);
    add(o, new THREE.TorusGeometry(0.035, 0.01, 6, 12), brass, 0, 0.3, 0);
    if (hang) { add(g, cyl(0.006, 0.006, hang - 0.3 * s, 5), dark, 0, -(hang - 0.3 * s) / 2, 0); swing.push([g, x * 5 + z * 9]); }
  };
  // two poles jut out over the pavement to carry the hanging ones
  for (const z of [0.2, 0.52]) add(lan, cyl(0.02, 0.02, 2.6, 8), teak, 0, 2.06, z, 0, 0, Math.PI / 2);
  for (const x of [-1.2, 0, 1.2]) add(lan, cyl(0.016, 0.016, 0.62, 8), teak, x, 2.06, 0.26, Math.PI / 2);
  [[-1.12, 1.62, 0.52, 1, 0], [-0.74, 1.4, 0.52, 1.15, 1], [-0.36, 1.66, 0.52, 0.85, 2], [0, 1.36, 0.52, 1.25, 5], [0.38, 1.64, 0.52, 0.9, 3], [0.74, 1.44, 0.52, 1.1, 4], [1.12, 1.6, 0.52, 1, 1],
    [-0.92, 1.1, 0.2, 0.9, 3], [-0.52, 1.02, 0.2, 1, 6], [-0.18, 1.62, 0.2, 0.9, 1], [0.2, 1.02, 0.2, 0.95, 0], [0.56, 1.1, 0.2, 1, 2], [0.94, 1.02, 0.2, 0.95, 5],
    [-0.8, 1.6, -0.5, 1.1, 5], [0, 1.5, -0.6, 1.2, 4], [0.8, 1.6, -0.5, 1.1, 0]].forEach(([x, y, z, s, c]) => lantern(x, y, z, s, c, 2.05 - y));
  add(lan, box(2.3, 0.26, 0.5, 0.02), teak, 0, UP + 0.13, 0.26);
  [[-0.95, 1.1, 1], [-0.55, 0.85, 4], [-0.1, 1.25, 6], [0.36, 0.9, 0], [0.72, 0.8, 3], [1.02, 1, 2]].forEach(([x, s, c]) => lantern(x, 0.4 + 0.25 * s, 0.28, s, c));
  ticks.push((t, still) => { if (!still) swing.forEach(([g, a]) => { const k = 0.05 + 0.12 * spots.figures.amt; g.rotation.set(Math.sin(t * 1.5 + a) * k, 0, Math.sin(t * 1.2 + a * 2) * k); }); });
  hot('figures', lan, pose(lan, [0, 1.16, 0.3], [0.58, 0.1, 1], 2.6, 1.8), spotAt(lan, 0, 1.75, 0.6), V(0, 0, 0));

  /* ---------- repair shop: one drawer per tool ---------- */
  const cab = group(0, 0.94, -0.98, 0, fix);
  add(cab, box(2.3, 1.02, 0.24, 0.02), teak, 0, 0.51, 0);
  TOOLS.forEach(([name, tint], i) => {
    const x = -0.96 + (i % 5) * 0.48, y = 0.84 - Math.floor(i / 5) * 0.33;
    add(cab, box(0.44, 0.29, 0.05, 0.015), m(tint), x, y, 0.13);
    add(cab, plane(0.38, 0.12), mat('', canvasTex(304, 96, (g, w, h) => { g.fillStyle = '#f7efdc'; g.fillRect(0, 0, w, h); write(g, name, w / 2, h / 2 + 2, 50, '#25233a', body, w - 20, 700); })), x, y + 0.04, 0.157);
    add(cab, ball(0.022, 10, 8), brass, x, y - 0.085, 0.165);
  });
  add(fix, box(2.24, 0.07, 0.62, 0.02), pine, 0, 0.82, 0.24);
  for (const x of [-1.02, 1.02]) add(fix, box(0.1, 0.68, 0.5, 0.01), teak, x, 0.48, 0.24);
  add(fix, box(2.1, 0.5, 0.04, 0), teak, 0, 0.52, 0.04);
  // on the bench: an opened radio, a vice, a soldering iron, a table fan on test
  const bench = 0.856;
  add(fix, box(0.5, 0.3, 0.18, 0.03), m('#c0564a'), -0.62, bench + 0.15, 0.24, 0, 0.25);
  add(fix, cyl(0.085, 0.085, 0.02, 20), dark, -0.7, bench + 0.15, 0.345, Math.PI / 2, 0, -0.25);
  add(fix, box(0.16, 0.1, 0.02, 0), glow('#ffd27a', 1), -0.5, bench + 0.2, 0.31, 0, 0.25);
  add(fix, cyl(0.006, 0.006, 0.4, 5), steel, -0.82, bench + 0.46, 0.26, 0, 0, 0.3);
  add(fix, box(0.14, 0.14, 0.22, 0.02), m('#4a6f9a'), -0.12, bench + 0.07, 0.3);
  add(fix, box(0.2, 0.08, 0.06, 0.01), steel, -0.12, bench + 0.17, 0.38); add(fix, box(0.2, 0.08, 0.06, 0.01), steel, -0.12, bench + 0.17, 0.26);
  for (let i = 0; i < 5; i++) add(fix, cyl(0.02, 0.02, 0.05, 8), m(['#d8483f', '#e0a03a', '#3f9a78', '#4a78c4', '#8a5ac0'][i]), 0.12 + (i % 3) * 0.07, bench + 0.025, 0.36 + (i % 2) * 0.08);
  const fan = group(0.8, bench, 0.24, 0.15, fix);
  fan.scale.setScalar(0.72);
  add(fan, cyl(0.11, 0.13, 0.04), teal, 0, 0.02, 0); add(fan, cyl(0.02, 0.02, 0.26, 8), steel, 0, 0.15, -0.04); add(fan, cyl(0.06, 0.05, 0.14, 14), teal, 0, 0.32, -0.05, Math.PI / 2);
  for (const r of [0.1, 0.17, 0.235]) add(fan, new THREE.TorusGeometry(r, 0.006, 5, 28), steel, 0, 0.32, 0.07);
  for (let i = 0; i < 8; i++) add(fan, cyl(0.004, 0.004, 0.47, 4), steel, 0, 0.32, 0.07, 0, 0, (i * Math.PI) / 8);
  const blades = live(group(0, 0.32, 0.04, 0, fan));
  for (let i = 0; i < 3; i++) add(blades, ball(1, 12, 8), m('#e8d27a'), Math.cos((i * tau) / 3) * 0.1, Math.sin((i * tau) / 3) * 0.1, 0, 0, 0.35, (i * tau) / 3).scale.set(0.1, 0.055, 0.008);
  let spin = 0, power = 1;
  ticks.push((t, still, dt) => { if (!still) { spin += dt * 16 * power; blades.rotation.z = spin; } });
  // spanners on the side wall, tyres outside
  const rack = group(-1.28, 0, -0.45, Math.PI / 2, fix);
  for (let i = 0; i < 5; i++) {
    const x = -0.3 + i * 0.16, l = 0.2 + i * 0.035;
    add(rack, box(0.03, l, 0.015, 0), steel, x, 1.62 - l / 2, 0.06); add(rack, new THREE.TorusGeometry(0.03, 0.012, 6, 14, 5), steel, x, 1.62 - l - 0.02, 0.06, 0, 0, 2.2); add(rack, new THREE.TorusGeometry(0.022, 0.009, 6, 14), steel, x, 1.635, 0.06);
  }
  for (let i = 0; i < 3; i++) add(fix, new THREE.TorusGeometry(0.24, 0.07, 10, 28), dark, 1.06, UP + 0.08 + i * 0.14, 0.78, Math.PI / 2);
  hot('books', fix, pose(fix, [0, 1.34, -0.3], [0.08, -0.02, 1], 2.5, 1.55), spotAt(fix, 0, 1.4, 0.4), V(0, 0, 0));

  // bicycle against the kerb side of the repair shop
  const bike = group(5.75, UP, 2.7, 0.06), bm = m('#d24b4b');
  bike.rotation.x = -0.12;
  const rod = (p, ax, ay, bx, by, r, mt, z = 0) => add(p, cyl(r, r, Math.hypot(bx - ax, by - ay), 8), mt, (ax + bx) / 2, (ay + by) / 2, z, 0, 0, Math.atan2(by - ay, bx - ax) - Math.PI / 2);
  for (const x of [-0.48, 0.48]) {
    add(bike, new THREE.TorusGeometry(0.31, 0.022, 8, 32), dark, x, 0.33, 0);
    for (let i = 0; i < 7; i++) add(bike, cyl(0.004, 0.004, 0.6, 4), steel, x, 0.33, 0, 0, 0, (i * Math.PI) / 7);
  }
  [[-0.48, 0.33, -0.08, 0.33], [-0.48, 0.33, -0.2, 0.76], [-0.08, 0.33, -0.22, 0.84], [-0.2, 0.74, 0.34, 0.78], [-0.08, 0.33, 0.35, 0.7], [0.48, 0.33, 0.32, 0.92]].forEach((a) => rod(bike, ...a, 0.018, bm));
  add(bike, box(0.24, 0.05, 0.12, 0.02), teak, -0.23, 0.87, 0); add(bike, cyl(0.012, 0.012, 0.44, 8), steel, 0.3, 0.95, 0, Math.PI / 2);
  add(bike, cyl(0.07, 0.07, 0.015, 18), steel, -0.08, 0.33, 0.04, Math.PI / 2); add(bike, box(0.3, 0.02, 0.14, 0.005), steel, -0.55, 0.7, 0);

  /* ---------- book stall ---------- */
  const r = rng(8), tints = ['#b0413e', '#33567f', '#3f7a5a', '#c98a2b', '#6a4a8f', '#2f6f86', '#a8553f', '#d8c9a8'];
  const row = (y, z, x0, x1, big) => {
    for (let x = x0; x < x1;) { const w = 0.045 + r() * 0.045, h = big * (0.72 + r() * 0.28); add(shelf, box(w - 0.004, h, 0.2, 0), m(tints[Math.floor(r() * 8)]), x + w / 2, y + h / 2, z, 0, 0, r() > 0.9 ? 0.12 : 0); x += w; }
  };
  for (let i = 0; i < 3; i++) { add(shelf, box(2.5, 0.05, 0.3, 0.01), teak, 0, 0.62 + i * 0.46, -0.95); row(0.645 + i * 0.46, -0.95, -1.2, 1.18, 0.36); }
  add(shelf, box(2.3, 0.08, 0.6, 0.02), pine, 0, 0.66, 0.26); add(shelf, box(2.2, 0.5, 0.5, 0.01), mat('', stripes('#2f6f66', '#2a5f5c', 9)), 0, 0.38, 0.24);
  const stack = (x, z, n) => { let y = 0.7; for (let i = 0; i < n; i++) { const h = 0.04 + r() * 0.035, w = 0.28 + r() * 0.06; add(shelf, box(w, h, 0.22, 0), m(tints[Math.floor(r() * 8)]), x, y + h / 2, z, 0, (r() - 0.5) * 0.5); add(shelf, box(w - 0.02, h * 0.7, 0.225, 0), m('#efe6d6'), x, y + h / 2, z, 0, 0); y += h; } };
  stack(0.02, 0.14, 7); stack(0.3, 0.36, 3); stack(-1, 0.14, 9); stack(0.36, 0.1, 5); stack(1.04, 0.12, 4);
  const ar = group(-0.5, 0.7, 0.32, 0.12, shelf);
  ar.rotation.x = -0.32;
  add(ar, box(0.42, 0.58, 0.06, 0), m('#f5ecd8'), 0, 0.3, 0); add(ar, box(0.44, 0.6, 0.02, 0), m('#c85f20'), 0, 0.3, 0.034);
  add(ar, plane(0.435, 0.595), mat('', chalisaCover(display)), 0, 0.3, 0.0455); add(ar, box(0.5, 0.04, 0.16, 0.01), teak, 0, 0, 0.04);
  hot('arbook', ar, pose(shelf, [-0.5, 1.02, 0.3], [0.12, 0.3, 1], 1.15, 0.95), spotAt(shelf, -0.5, 1.36, 0.3), V(0, 0.06, 0.04));
  const news = group(0.72, 0.7, 0.36, -0.1, shelf);
  news.rotation.x = -0.28;
  add(news, plane(0.5, 0.66), mat('', canvasTex(550, 726, (g, w, h) => {
    g.fillStyle = '#efe7d3'; g.fillRect(0, 0, w, h);
    write(g, 'The Bazaar Times', w / 2, 58, 56, '#25233a', display, w - 60);
    g.fillStyle = '#25233a'; g.fillRect(30, 98, w - 60, 4); g.fillRect(30, 154, w - 60, 2);
    write(g, '2020 to 2026', w / 2, 129, 34, '#a52a22', display, w - 60);
    ['The Beginning', 'The Spark', 'The Awakening', 'Stepping Out', 'Learning to Walk', 'The Sprints', 'Flying'].forEach((n, i) => {
      const x = i % 2 ? 290 : 34, y = 196 + Math.floor(i / 2) * 132;
      g.textAlign = 'left'; g.fillStyle = '#25233a'; g.font = `700 29px ${body}`; g.fillText(n, x, y, 226);
      g.fillStyle = 'rgba(37,35,58,.35)'; for (let j = 0; j < 5; j++) g.fillRect(x, y + 24 + j * 15, j === 4 ? 130 : 220, 5);
    });
  }), two), 0, 0.34, 0);
  add(news, box(0.56, 0.05, 0.05, 0.01), teak, 0, 0.69, 0); add(news, box(0.56, 0.04, 0.1, 0.01), teak, 0, 0, 0.02);
  hot('timeline', news, pose(shelf, [0.72, 1.04, 0.3], [0.1, 0.3, 1], 1.05, 0.95), spotAt(shelf, 0.72, 1.36, 0.36), V(0, 0.05, 0.04));

  /* ---------- chai stall ---------- */
  const chai = group(5.95, 0, 6.15, 0.62), blue = m('#2f6fa8'), roofC = mat('', stripes('#e0584a', '#f6e7c8', 10), two);
  add(chai, box(1.9, 0.56, 0.86, 0.02), blue, 0, 0.66, 0); add(chai, box(2.04, 0.06, 1, 0.02), steel, 0, 0.97, 0);
  add(chai, plane(1.78, 0.48), mat('', panel(1.78, 0.48, (g, w, h) => {
    g.fillStyle = '#f2c23e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#b5332d'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20);
    write(g, 'गरम चाय', w * 0.3, h * 0.58, h * 0.78, '#b5332d', hindi, w * 0.48); write(g, 'Manas’s Chai', w * 0.76, h * 0.54, h * 0.32, '#1f3f6f', display, w * 0.4);
  })), 0, 0.66, 0.437);
  add(chai, plane(0.8, 0.48), m('#f2c23e'), 0.957, 0.66, 0, 0, q4);
  for (const x of [-0.62, 0.62]) for (const z of [-0.44, 0.44]) {
    add(chai, new THREE.TorusGeometry(0.25, 0.035, 8, 28), dark, x, 0.285, z);
    for (let i = 0; i < 4; i++) add(chai, cyl(0.012, 0.012, 0.48, 5), m('#d9b545'), x, 0.285, z, 0, 0, (i * Math.PI) / 4);
  }
  for (const x of [-0.95, 0.95]) for (const z of [-0.45, 0.45]) add(chai, cyl(0.022, 0.022, 1.2, 8), steel, x, 1.58, z);
  sheet(40, 24, (u, v) => {
    const x = (u - 0.5) * 2.3, z = (0.5 - v) * 1.5, e = Math.max(Math.abs(u - 0.5), Math.abs(v - 0.5)) * 2, fall = Math.max(0, e - 0.9) * 1.2;
    return [x, 2.42 - Math.abs(z) * 0.3 - fall * (1 + 0.4 * Math.abs(Math.sin(u * 10 * Math.PI))) + 0.03 * Math.sin(u * 7), z];
  }, roofC, chai);
  // stove, kettle, pan of milk, glasses, jars
  add(chai, box(0.62, 0.1, 0.4, 0.02), dark, -0.5, 1.05, 0.05);
  const kettle = group(-0.64, 1.11, 0.05, 0.5, chai), alu = m('#c8ccd8');
  add(kettle, new THREE.LatheGeometry(pts([[0, 0], [0.15, 0], [0.17, 0.05], [0.15, 0.16], [0.08, 0.22], [0.08, 0.24], [0, 0.26]]), 24), alu); add(kettle, ball(0.022, 10, 8), dark, 0, 0.275, 0);
  add(kettle, cyl(0.018, 0.035, 0.2, 10), alu, 0.2, 0.16, 0, 0, 0, -0.8); add(kettle, new THREE.TorusGeometry(0.13, 0.013, 6, 20, Math.PI), dark, 0, 0.22, 0);
  add(chai, cyl(0.13, 0.1, 0.1, 20), alu, -0.33, 1.16, 0.06); add(chai, cyl(0.12, 0.12, 0.01, 20), m('#c98a5a'), -0.33, 1.2, 0.06); add(chai, cyl(0.01, 0.01, 0.28, 6), dark, -0.15, 1.19, 0.12, 0, 0, 1.5);
  const tea = m('#b5652f', { emissive: '#4a2008' });
  for (let i = 0; i < 8; i++) { const x = 0 + (i % 4) * 0.095, z = 0.2 + Math.floor(i / 4) * 0.1; add(chai, cyl(0.034, 0.026, 0.085, 10), tea, x, 1.05, z); add(chai, cyl(0.036, 0.035, 0.02, 10), white, x, 1.1, z); }
  [['#d98a3a', 0.5], ['#e8c98a', 0.68], ['#b5533f', 0.86]].forEach(([c, x]) => { add(chai, cyl(0.075, 0.075, 0.2, 16), m(c), x, 1.1, 0.16); add(chai, cyl(0.08, 0.08, 0.04, 16), m('#c23a3a'), x, 1.22, 0.16); });
  add(chai, cyl(0.004, 0.004, 0.3, 4), dark, 0.1, 2.2, 0.1); ghost(add(chai, ball(0.07), bulbs, 0.1, 2.02, 0.1));
  flame(chai, -0.64, 1.06, 0.16, 0.8); flame(chai, -0.33, 1.06, 0.16, 0.8);
  const steamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { t: U.t },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float t; varying vec2 v; void main(){ float x=v.x-.5+sin(v.y*7.-t*1.5)*.16*v.y; float a=smoothstep(.22,.0,abs(x))*smoothstep(0.,.15,v.y)*smoothstep(1.,.3,v.y); gl_FragColor=vec4(1.,.95,.9,a*.45); }',
  });
  ghost(add(chai, plane(0.4, 0.8), steamMat, -0.36, 1.62, 0.1, 0, 0.17)); ghost(add(chai, plane(0.3, 0.6), steamMat, -0.64, 1.72, 0.02, 0, 0.17));
  // stools, and the chaiwala behind the counter
  for (const [x, z, c] of [[-0.75, 1.02, '#c8463f'], [0.2, 1.15, '#3f8f82']]) { add(chai, cyl(0.17, 0.17, 0.05, 20), m(c), x, 0.42, z); for (let i = 0; i < 3; i++) add(chai, cyl(0.016, 0.02, 0.42, 6), dark, x + Math.cos(i * 2.1) * 0.11, 0.21, z + Math.sin(i * 2.1) * 0.11); }
  const brown = '#c98f6b', seller = live(makeFigure(kit, chai, { x: 0.22, y: 0.35, z: -0.74, hair: '#2a2233', iris: '#6a4a2a', coat: '#f0ead8', style: 9, skin: brown, stand: false }));
  seller.scale.setScalar(2.1);
  ticks.push((t, still) => { if (!still) seller.rotation.set(0, Math.sin(t * 0.6) * 0.35, Math.sin(t * 2) * 0.02); });
  hot('about', chai, pose(chai, [0, 1.35, 0], [-0.12, 0.26, 1], 2.6, 2.3), spotAt(chai, 0, 2.62, 0), V(0, 0, 0));

  // a street dog asleep by the stall
  const dog = group(6.95, 0.02, 7.95, -0.55), fur = m('#c99058'), pale = m('#ecd2a4'), chest = live(add(dog, ball(0.24, 20, 14), fur, 0, 0.15, 0));
  chest.scale.set(1.35, 0.62, 0.85);
  add(dog, ball(0.135), fur, 0.3, 0.13, 0.14).scale.set(1.1, 0.85, 0.95); add(dog, ball(0.07), pale, 0.4, 0.1, 0.21).scale.set(1.2, 0.8, 0.9); add(dog, ball(0.022, 8, 6), dark, 0.47, 0.12, 0.25);
  for (const s of [0.05, 0.23]) add(dog, new THREE.ConeGeometry(0.05, 0.11, 6), m('#8a5a38'), 0.26, 0.25, s, 0.2, 0, 0.4);
  add(dog, new THREE.TorusGeometry(0.24, 0.032, 8, 20, 2.2), fur, -0.06, 0.06, 0.04, Math.PI / 2, 0, 1.4); add(dog, new THREE.CapsuleGeometry(0.035, 0.2, 4, 8), pale, 0.16, 0.05, 0.26, 0, 0, Math.PI / 2);
  ticks.push((t, still) => { if (!still) chest.scale.y = 0.62 + 0.025 * Math.sin(t * 1.6); });

  /* ---------- phone booth ---------- */
  const pco = group(4.55, 0, 8.75, 0.95), yellow = m('#e8b92e');
  add(pco, box(0.98, 0.1, 0.98, 0.02), dark, 0, 0.05, 0);
  for (const x of [-0.44, 0.44]) for (const z of [-0.44, 0.44]) add(pco, box(0.08, 1.95, 0.08, 0.01), yellow, x, 1.05, z);
  add(pco, box(0.9, 0.62, 0.05, 0.01), yellow, 0, 0.41, -0.44); for (const s of [-1, 1]) add(pco, box(0.05, 0.62, 0.84, 0.01), yellow, s * 0.44, 0.41, 0);
  add(pco, box(0.86, 1.3, 0.04, 0), m('#f3e2a8'), 0, 1.36, -0.44);
  add(pco, box(1.08, 0.4, 1.08, 0.03), yellow, 0, 2.2, 0); add(pco, box(1.16, 0.06, 1.16, 0.02), m('#b5332d'), 0, 2.42, 0);
  const call = glow('#ffffff', 1.05, { map: panel(0.98, 0.32, (g, w, h) => { g.fillStyle = '#fff6da'; g.fillRect(0, 0, w, h); write(g, 'STD · ISD · PCO', w / 2, h * 0.55, 58, '#b5332d', display, w - 24); }) });
  add(pco, plane(0.98, 0.32), call, 0, 2.2, 0.545); add(pco, plane(0.98, 0.32), call, 0.545, 2.2, 0, 0, q4);
  add(pco, plane(0.8, 0.8), tube, 0, 1.99, 0, Math.PI / 2);
  add(pco, box(0.8, 0.05, 0.36, 0.01), teak, 0, 0.98, -0.25); add(pco, box(0.36, 0.14, 0.26, 0.04), m('#d0342c'), -0.08, 1.07, -0.22, 0.1);
  add(pco, cyl(0.075, 0.075, 0.02, 20), white, -0.08, 1.12, -0.1, 1.2);
  const hand = live(group(-0.08, 1.17, -0.25, 0, pco));
  add(hand, box(0.34, 0.05, 0.06, 0.02), m('#d0342c')); for (const s of [-1, 1]) add(hand, cyl(0.045, 0.045, 0.06, 14), m('#d0342c'), s * 0.15, -0.03, 0);
  add(pco, plane(0.6, 0.42), mat('', canvasTex(420, 294, (g, w, h) => { g.fillStyle = '#23406e'; g.fillRect(0, 0, w, h); write(g, 'Get in touch', w / 2, 90, 58, '#ffd34d', display, w - 40); write(g, 'Calls, mail, chai', w / 2, 190, 40, '#fff', body, w - 40, 700); })), 0, 1.6, -0.415);
  const pane = new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.08, depthWrite: false, ...two });
  for (const s of [-1, 1]) ghost(add(pco, plane(0.8, 1.2), pane, s * 0.44, 1.36, 0, 0, q4));
  ticks.push((t, still) => { const k = spots.phone.amt * (still ? 0 : 1); hand.position.y = 1.17 + 0.05 * spots.phone.amt; hand.rotation.z = Math.sin(t * 34) * 0.09 * k; }); // it rings
  hot('phone', pco, pose(pco, [0, 1.35, 0], [0.1, 0.14, 1], 1.5, 1.9), spotAt(pco, 0, 2.62, 0), V(0, 0, 0));

  /* ---------- auto rickshaw ---------- */
  const auto = group(8.55, 0, 6.05, -1.2), rick = live(group(0, 0, 0, 0, auto)), green = m('#2f8f5a'), top = m('#e8b92e');
  const side = (p, w, mt, z = 0) => add(rick, new THREE.ExtrudeGeometry(new THREE.Shape(pts(p)), { depth: w, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2 }), mt, 0, 0, z - w / 2);
  side([[-1, 0.26], [-1.02, 0.78], [-0.22, 0.78], [-0.14, 0.34], [0.5, 0.32], [0.68, 0.86], [0.86, 0.82], [1.02, 0.42], [0.95, 0.26]], 1, green);
  side([[-1.02, 0.78], [-1.08, 1.5], [-0.94, 1.66], [0.46, 1.66], [0.64, 1.54], [0.6, 1.47], [0.42, 1.56], [-0.86, 1.56], [-0.94, 1.46], [-0.9, 0.78]], 1.04, top);
  for (const s of [-1, 1]) {
    side([[-1.02, 0.78], [-1.06, 1.5], [-0.94, 1.6], [-0.5, 1.6], [-0.5, 1.35], [-0.72, 0.78]], 0.02, top, s * 0.49);
    add(rick, box(0.05, 0.78, 0.05, 0.01), dark, 0.71, 1.18, s * 0.46, 0, 0, 0.2);
    add(rick, new THREE.TorusGeometry(0.2, 0.07, 10, 24), dark, -0.66, 0.26, s * 0.46); add(rick, cyl(0.1, 0.1, 0.1, 14), steel, -0.66, 0.26, s * 0.48, Math.PI / 2);
    add(rick, box(0.06, 0.1, 0.16, 0.02), dark, 0.76, 1, s * 0.6);
  }
  add(rick, new THREE.TorusGeometry(0.2, 0.065, 10, 24), dark, 0.82, 0.25, 0); add(rick, box(0.42, 0.06, 0.3, 0.03), green, 0.84, 0.5, 0);
  add(rick, box(0.05, 0.05, 0.98, 0.01), dark, 0.64, 1.53, 0); add(rick, box(0.42, 0.14, 0.9, 0.04), maroon, -0.46, 0.84, 0); add(rick, box(0.12, 0.5, 0.9, 0.04), maroon, -0.74, 1.06, 0);
  add(rick, box(0.3, 0.12, 0.4, 0.04), maroon, 0.12, 0.74, 0); add(rick, box(0.26, 0.36, 0.34, 0.02), green, 0.12, 0.5, 0);
  add(rick, cyl(0.016, 0.016, 0.62, 8), dark, 0.5, 1.02, 0, Math.PI / 2); add(rick, cyl(0.02, 0.02, 0.4, 8), dark, 0.56, 0.85, 0, 0, 0, 0.3);
  const lampM = glow('#fff0c0', 3, { always: true }), tail = glow('#ff3b2e', 1.6, { always: true });
  add(rick, cyl(0.1, 0.08, 0.1, 18), steel, 0.95, 0.72, 0, 0, 0, -q4); add(rick, cyl(0.085, 0.085, 0.02, 18), lampM, 1.005, 0.72, 0, 0, 0, -q4);
  for (const s of [-1, 1]) add(rick, box(0.02, 0.08, 0.12, 0), tail, -1.05, 0.62, s * 0.4);
  const tag = mat('', canvasTex(360, 100, (g, w, h) => { g.fillStyle = '#f2c23e'; g.fillRect(0, 0, w, h); write(g, 'HORN OK PLEASE', w / 2, h / 2 + 4, 44, '#25233a', display, w - 24); }));
  add(rick, plane(0.72, 0.17), tag, 0.665, 1.61, 0, 0, q4); add(rick, plane(0.52, 0.14), tag, -0.6, 0.55, 0.53);
  const beam = ghost(add(auto, new THREE.CylinderGeometry(0.08, 0.75, 2.6, 24, 1, true), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ...two, uniforms: { k: { value: 0 } },
    vertexShader: 'varying vec2 v; varying vec3 n,e; void main(){ v=uv; vec4 p=modelViewMatrix*vec4(position,1.); n=normalMatrix*normal; e=-p.xyz; gl_Position=projectionMatrix*p; }',
    fragmentShader: 'uniform float k; varying vec2 v; varying vec3 n,e; void main(){ float f=abs(dot(normalize(n),normalize(e))); gl_FragColor=vec4(1.,.9,.6,k*.5*v.y*v.y*f); }',
  }), 2.28, 0.6, 0, 0, 0, q4 + 0.1));
  let gear = 0;
  ticks.push((t, still, dt, { engine }) => {
    gear += ((engine ? 1 : 0) - gear) * Math.min(1, dt * 8);
    rick.position.y = still ? 0 : Math.sin(t * 46) * 0.007 * gear;
    rick.rotation.z = still ? 0 : Math.sin(t * 31) * 0.004 * gear;
    lampM.userData.glow.dim = Math.max(0.12, gear); tail.userData.glow.dim = Math.max(0.2, gear);
    beam.material.uniforms.k.value = gear;
  });
  hot('auto', auto, null, spotAt(auto, 0, 1.78, 0), V(0, 0, 0));

  /* ---------- poles, wires, strings of bulbs ---------- */
  const pole = (x, z) => {
    const g = group(x, UP, z);
    add(g, cyl(0.05, 0.075, 4.7, 10), m('#6b6f88'), 0, 2.35, 0);
    for (const y of [4.2, 4.5]) { add(g, box(0.8, 0.07, 0.07, 0.01), teak, 0, y, 0, 0, Math.PI / 4); for (const s of [-1, 0, 1]) add(g, cyl(0.03, 0.04, 0.1, 8), white, s * 0.24, y + 0.08, -s * 0.24); }
    return g;
  };
  const p1 = pole(9.86, 1.98), p2 = pole(1.98, 9.86);
  const boxG = group(0, 1.2, 0.02, 0.5, p1);
  add(boxG, box(0.42, 0.56, 0.2, 0.02), m('#7f8fa8'), 0, 0, 0.12); add(boxG, plane(0.3, 0.2), mat('', canvasTex(180, 120, (g, w, h) => { g.fillStyle = '#ffd34d'; g.fillRect(0, 0, w, h); write(g, 'खतरा', w / 2, h / 2 + 6, 70, '#b5332d', hindi, w - 20); })), 0, 0.13, 0.223);
  const lever = live(group(0.06, -0.12, 0.23, 0, boxG));
  add(lever, box(0.05, 0.2, 0.04, 0.01), m('#d0342c'), 0, 0.09, 0.02);
  hot('power', boxG, null, spotAt(p1, 0, 1.62, 0.2), V(0, 0, 0));

  const cable = new THREE.MeshBasicMaterial({ color: '#15142a' }), colours = ['#ffcf70', '#ff6f7f', '#6fe0c8', '#ffcf70', '#8fa8ff'].map((c) => glow(c, 2));
  const wire = (a, b, sag, rad = 0.009, lamps = 0) => {
    const at = (u) => V(mix(a[0], b[0], u), mix(a[1], b[1], u) - sag * 4 * u * (1 - u), mix(a[2], b[2], u));
    ghost(add(root, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => at(i / 12))), 36, rad, 5), cable));
    for (let i = 1; i <= lamps; i++) { const p = at(i / (lamps + 1)); ghost(add(root, ball(0.05, 10, 8), colours[i % 5], p.x, p.y - 0.07, p.z)); }
  };
  wire([C - 0.1, 5, WALL + 0.1], [9.86, 4.75, 1.98], 0.5, 0.009, 15); wire([WALL + 0.1, 5, C - 0.1], [1.98, 4.75, 9.86], 0.5, 0.009, 15);
  for (let i = 0; i < 4; i++) { wire([9.86 - i * 0.1, 4.75 - (i % 2) * 0.3, 1.98], [5 + i * 1.3, 4.6, 1.3], 0.25 + i * 0.1); wire([1.98, 4.75 - (i % 2) * 0.3, 9.86 - i * 0.1], [1.3, 4.75 - i * 0.07, 5 + i * 1.1], 0.22 + i * 0.1); }

  /* ---------- people with umbrellas ---------- */
  const walk = [V(2.66, UP, 9), V(2.66, UP, 5.3), V(3.5, UP, 3.95), V(3.95, UP, 3.5), V(5.1, UP, 2.72), V(8.9, UP, 2.72)].map((p, i) => (i === 4 ? V(4.55, UP, 2.9) : p));
  const path = new THREE.CatmullRomCurve3(walk, false, 'catmullrom', 0.2), tmpV = V(0, 0, 0);
  const people = [['#3a2a44', '#3f78c8', 1, '#e8c04a', 0.1, 21], ['#2a2233', '#c8507a', 0, '#e0554a', 0.62, 26]].map(([hair, coat, style, brolly, from, life]) => {
    const f = live(makeFigure(kit, root, { hair, coat, style, iris: '#5a3a2a', skin: brown, stand: false }));
    f.userData.size = 1.55;
    const u = group(0.06, 0.95, 0.02, 0, f);
    add(u, cyl(0.008, 0.008, 0.75, 6), dark, 0, -0.32, 0); add(u, ball(0.014, 8, 6), steel, 0, 0.07, 0);
    const g = new THREE.SphereGeometry(0.4, 32, 8, 0, tau, 0, 1.15), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), e = Math.hypot(p.getX(i), p.getZ(i)) / 0.365; p.setY(i, (p.getY(i) - 0.4) * 0.72 + 0.03 * Math.abs(Math.sin(a * 4)) * e * e); }
    g.computeVertexNormals();
    add(u, g, mat(brolly, null, two), 0, 0.05, 0);
    return { f, from, life };
  });
  let gone = 0; // they step out of the way of the camera, and while you look at a shop front
  ticks.push((t, still, dt, { focus, flying }) => people.forEach(({ f, from, life }) => {
    gone += ((flying || (focus && focus !== 'about' && focus !== 'phone') ? 1 : 0) - gone) * Math.min(1, dt * 4);
    f.scale.setScalar(f.userData.size * Math.max(0.001, 1 - gone));
    f.visible = gone < 0.97;
    const c = (t / life + from) % 2, there = c < 1, k = there ? c : 2 - c;
    path.getPointAt(k, f.position); path.getTangentAt(k, tmpV);
    f.rotation.y = Math.atan2(tmpV.x, tmpV.z) + (there ? 0 : Math.PI);
    f.position.y += Math.abs(Math.sin(t * 6 + from * 9)) * 0.035;
  }));

  /* ---------- rain ---------- */
  const N = 1500, rq = rng(77), drop = new Float32Array(N * 4), rg = new THREE.InstancedBufferGeometry();
  for (let i = 0; i < N; i++) drop.set([rq() * (S + 1.2) - 0.2, rq() * S, rq(), 0.7 + rq() * 0.6], i * 4);
  rg.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0]), 3));
  rg.setAttribute('d', new THREE.InstancedBufferAttribute(drop, 4));
  const rainMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: U.t, k: U.rain },
    vertexShader: `attribute vec4 d; uniform float t; varying float a; void main(){ float y=7.4*(1.-fract(d.z+t*1.25*d.w)); vec3 r=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
      vec3 p=vec3(d.x-y*.1,y,d.y)+r*position.x*.0065+vec3(-.1,1.,0.)*position.y*.42*d.w; a=position.y*(.5+.5*d.w); if(p.x<0.||p.x>10.) a=0.; vec4 e=viewMatrix*modelMatrix*vec4(p,1.); a*=smoothstep(3.,7.,-e.z); gl_Position=projectionMatrix*e; /* drops right at the lens would be fat bars */ }`,
    fragmentShader: 'uniform float k; varying float a; void main(){ gl_FragColor=vec4(.62,.72,1.,a*.34*k); }',
  });
  const rain = ghost(new THREE.Mesh(rg, rainMat));
  rain.frustumCulled = false;
  rain.renderOrder = 8;
  root.add(rain);

  // candles that come out when the power goes
  const candles = [[tv, 0.58, 1.43, 0.3], [lan, -0.32, 0.4, 0.42], [fix, 0.36, bench, 0.4], [shelf, 0.1, 0.98, 0.14], [pco, 0.28, 1, -0.2], [cin, 0.72, 0.36, 0.42], [cin, -0.72, 0.36, 0.42]].map(([g, x, y, z]) => {
    const c = live(group(x, y, z, 0, g));
    add(c, cyl(0.026, 0.028, 0.14, 10), m('#f7efdc'), 0, 0.07, 0);
    flame(c, 0, 0.15, 0, 0.7);
    return c;
  });

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight('#7f8fd0', '#4a3560', 1), moon = new THREE.DirectionalLight('#8ea2ff', 1);
  moon.target.position.set(4.6, 1, 4.6);
  moon.position.set(8.4, 12, 11.5);
  moon.castShadow = true;
  moon.shadow.mapSize.set(2048, 2048);
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.03;
  Object.assign(moon.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 26 });
  root.add(hemi, moon, moon.target);
  const lamps = [
    ['#ff9f62', 12, 6.5, spotAt(cin, 0, 1.75, 1.3), 0.12], ['#ff5c93', 5, 5, spotAt(cin, 0, 6.2, 1.3), 0], ['#62d4ff', 6, 4.5, spotAt(tv, 0, 1.35, 1.3), 0.1], ['#ff8f4a', 8, 5, spotAt(lan, 0, 1.2, 1.35), 0.1],
    ['#ffe2a4', 6, 4.5, spotAt(fix, 0.1, 1.35, 1.25), 0.1], ['#ffcf90', 6, 4.5, spotAt(shelf, 0, 1.35, 1.25), 0.1], ['#ffb466', 6, 4.5, spotAt(chai, 0.1, 1.85, 0.5), 0.5], ['#e8ffdc', 3, 3, spotAt(pco, 0, 1.7, 0.2), 0.2],
  ].map(([c, k, d, p, cut]) => { const l = new THREE.PointLight(c, k, d, 1.4); l.position.copy(p); root.add(l); return { l, k, cut }; });
  const head = new THREE.PointLight('#ffe2a0', 0, 4.5, 1.3);
  head.position.copy(spotAt(auto, 2.1, 0.5, 0));
  root.add(head);

  bake();
  const heat = new THREE.Color(), warm = new THREE.Color('#ffb05a');
  lamps.forEach((o) => { o.c = o.l.color.clone(); });

  function update(t, dt, { hover, focus, rain: raining, cut, engine, flying, still }) {
    for (const id in spots) {
      const s = spots[id], want = !focus && hover === id ? 1 : 0;
      s.amt += (want - s.amt) * Math.min(1, dt * 9);
      s.group.position.copy(s.base).addScaledVector(s.lift, s.amt);
    }
    U.t.value = t;
    U.rain.value += ((raining ? 1 : 0) - U.rain.value) * (still ? 1 : Math.min(1, dt * 1.6));
    rain.visible = U.rain.value > 0.01;
    const goal = cut ? 0 : 1;
    power = still || Math.abs(goal - power) < 0.004 ? goal : power + (goal - power) * Math.min(1, dt * (cut ? 9 : 3));
    // the mains stutter on their way back
    const p = power * (power > 0.03 && power < 0.96 && !still ? 0.45 + 0.55 * (Math.sin(t * 61) * Math.sin(t * 23) > -0.1) : 1);
    ticks.forEach((f) => f(t, still, dt, { engine, focus, flying }));
    for (const o of glows) o.g.copy(o.c).multiplyScalar(o.always ? o.k * o.dim : mix(o.off, o.k * o.dim, p));
    for (const s of tubes) s.uniforms.p.value = p;
    for (const { l, k, cut: low, c } of lamps) {
      l.intensity = k * mix(low, 1, p) * (still ? 1 : 1 + (1 - p) * 0.12 * Math.sin(t * 9 + k));
      l.color.copy(heat.copy(c).lerp(warm, 1 - p));
    }
    head.intensity = 7 * gear;
    hemi.intensity = mix(0.75, 0.95, p);
    moon.intensity = mix(1.05, 0.8, p);
    lever.rotation.x = mix(2.4, 0.3, power);
    candles.forEach((c) => { c.visible = power < 0.5; });
    flames.forEach((f, i) => f.scale.set(f.userData.s, f.userData.s * (still ? 1 : 1 + 0.2 * Math.sin(t * 11 + i * 2)), f.userData.s));
  }

  // What the camera has to fly around, as boxes in each thing's own axes
  root.updateMatrixWorld(true);
  const solid = (g, a, b) => ({ inv: g.matrixWorld.clone().invert(), min: V(...a), max: V(...b) });
  const solids = [
    solid(chai, [-1.15, 0, -1.15], [1.15, 2.45, 0.78]), solid(pco, [-0.58, 0, -0.58], [0.58, 2.46, 0.58]), solid(auto, [-1.12, 0, -0.62], [1.1, 1.7, 0.62]),
    solid(cin, [-1.55, 2, 0], [1.55, 2.6, 0.9]), { ...solid(bike, [-0.85, 0, -0.25], [0.85, 1, 0.25]), low: true }, ...[p1, p2].map((g) => solid(g, [-0.1, 0, -0.1], [0.1, 4.7, 0.1])),
  ];

  return {
    root, spots, update, play, video, solids,
    home: { target: V(4.7, 1.9, 4.7), dir: V(1, 0.86, 1).normalize(), w: 15.6, h: 14.5, fov: 20 },
    mirror: { hide: [ground, slab, rain], map: U.map, res: U.res },
  };
}
