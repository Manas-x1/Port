// Canvas-painted textures: wood, wallpaper, the sakura blanket, posters, book spines.
import * as THREE from 'three';

export function rng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d');
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.userData = { g, w, h };
  return t;
}

// soft watercolour blotches
function wash(g, w, h, r, n, color, size) {
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = size * (0.4 + r());
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    gr.addColorStop(0, color); gr.addColorStop(1, 'transparent');
    g.fillStyle = gr; g.fillRect(x - s, y - s, s * 2, s * 2);
  }
}

export const wood = (base, dark, seed, planks = 0) => canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(seed);
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  const n = planks || 1, ph = h / n;
  for (let p = 0; p < n; p++) {
    g.globalAlpha = r() * 0.28; g.fillStyle = dark; g.fillRect(0, p * ph, w, ph);
    for (let i = 0; i < 90 / n + 5; i++) {
      const y = (p + r()) * ph, a = r() * 5, f = 0.002 + r() * 0.006, o = r() * 9;
      g.globalAlpha = 0.07 + r() * 0.2; g.strokeStyle = r() > 0.75 ? '#fff0d8' : dark; g.lineWidth = 0.6 + r() * 2.2;
      g.beginPath();
      const x0 = r() * w * 0.5, x1 = x0 + w * (0.2 + r() * 0.8);
      for (let x = x0; x < x1; x += 16) g.lineTo(x, y + Math.sin(x * f + o) * a);
      g.stroke();
    }
    if (planks) {
      g.globalAlpha = 0.85; g.strokeStyle = '#1c1420'; g.lineWidth = 4;
      g.strokeRect(-9, p * ph, w + 18, ph);
      const x = r() * w; g.beginPath(); g.moveTo(x, p * ph); g.lineTo(x, (p + 1) * ph); g.stroke();
    }
  }
  g.globalAlpha = 1;
});

export const wallpaper = (a, b, seed) => canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(seed), gr = g.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, a); gr.addColorStop(1, b);
  g.fillStyle = gr; g.fillRect(0, 0, w, h);
  wash(g, w, h, r, 40, 'rgba(255,255,255,.05)', 220);
  wash(g, w, h, r, 40, 'rgba(30,40,110,.06)', 240);
});

export const rugTex = () => canvasTex(1024, 1024, (g, w, h) => {
  const r = rng(5);
  g.fillStyle = '#a5aec6'; g.fillRect(0, 0, w, h);
  wash(g, w, h, r, 30, 'rgba(255,255,255,.12)', 200);
  for (let i = 0; i < 26000; i++) {
    g.globalAlpha = 0.1 + r() * 0.16; g.strokeStyle = r() > 0.5 ? '#5d7199' : '#c6d5e8';
    const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 8 - 4, y + 3 + r() * 6); g.stroke();
  }
  g.globalAlpha = 0.75; g.strokeStyle = '#dfe8f3'; g.lineWidth = 10; g.strokeRect(44, 44, w - 88, h - 88);
  g.lineWidth = 3; g.strokeRect(64, 64, w - 128, h - 128);
});

function blossom(g, x, y, s, r) {
  g.save(); g.translate(x, y); g.rotate(r() * 7);
  const tone = ['#f7a9c0', '#fbc3d2', '#f48fb0'][Math.floor(r() * 3)];
  for (let i = 0; i < 5; i++) {
    g.rotate((Math.PI * 2) / 5);
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(s * 0.62, -s * 0.35, s * 0.5, -s * 1.1, s * 0.08, -s * 0.92);
    g.lineTo(0, -s * 0.8); g.lineTo(-s * 0.08, -s * 0.92);
    g.bezierCurveTo(-s * 0.5, -s * 1.1, -s * 0.62, -s * 0.35, 0, 0);
    g.fillStyle = tone; g.fill(); g.lineWidth = 1.6; g.strokeStyle = 'rgba(176,66,108,.75)'; g.stroke();
  }
  g.fillStyle = '#c23b63'; g.beginPath(); g.arc(0, 0, s * 0.16, 0, 7); g.fill();
  g.restore();
}

export const sakura = () => canvasTex(2048, 2048, (g, w, h) => {
  const r = rng(21);
  g.fillStyle = '#f1ecf6'; g.fillRect(0, 0, w, h);
  wash(g, w, h, r, 40, 'rgba(246,170,200,.16)', 330);
  wash(g, w, h, r, 30, 'rgba(150,160,225,.12)', 330);
  const spots = [];
  const branch = (x, y, a, len, wd) => {
    if (wd < 2 || len < 34) return;
    let px = x, py = y;
    const steps = 6;
    g.lineCap = 'round'; g.strokeStyle = '#3d2838';
    for (let i = 0; i < steps; i++) {
      a += (r() - 0.5) * 0.55;
      const nx = px + Math.cos(a) * len / steps, ny = py + Math.sin(a) * len / steps;
      g.lineWidth = wd * (1 - i / steps * 0.4);
      g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke();
      if (r() > 0.42) spots.push([nx + (r() - 0.5) * 70, ny + (r() - 0.5) * 70]);
      px = nx; py = ny;
    }
    branch(px, py, a + 0.3 + r() * 0.5, len * 0.72, wd * 0.62);
    branch(px, py, a - 0.3 - r() * 0.5, len * 0.66, wd * 0.56);
  };
  // u runs across the bed (folds over the side near 1), v runs to the foot (near 0)
  branch(w * 1.0, h * 0.98, -2.5, 420, 22);
  branch(w * 0.02, h * 0.99, -0.8, 400, 22);
  branch(w * 1.0, h * 0.5, -2.8, 360, 18);
  branch(w * 0.55, h * 1.0, -1.3, 330, 17);
  branch(0, h * 0.42, -0.25, 260, 13);
  spots.forEach(([x, y]) => { for (let i = 0; i < 2; i++) blossom(g, x + (r() - 0.5) * 60, y + (r() - 0.5) * 60, 24 + r() * 26, r); });
  for (let i = 0; i < 90; i++) blossom(g, r() * w, h * (0.3 + r() * 0.7), 10 + r() * 14, r);
});

// Kuwahara filter: turns stills into flat brush dabs so they belong in a drawn room
function painterly(g, w, h, R = 3) {
  const src = g.getImageData(0, 0, w, h), d = src.data, out = g.createImageData(w, h), o = out.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    let best = 1e9, br = 0, bg = 0, bb = 0;
    for (let q = 0; q < 4; q++) {
      const sx = q & 1 ? 0 : -R, sy = q & 2 ? 0 : -R;
      let R1 = 0, G1 = 0, B1 = 0, L = 0, L2 = 0, n = 0;
      for (let j = 0; j <= R; j++) for (let i = 0; i <= R; i++) {
        const X = Math.min(w - 1, Math.max(0, x + sx + i)), Y = Math.min(h - 1, Math.max(0, y + sy + j)), k = (Y * w + X) * 4;
        const l = d[k] + d[k + 1] + d[k + 2];
        R1 += d[k]; G1 += d[k + 1]; B1 += d[k + 2]; L += l; L2 += l * l; n++;
      }
      const v = L2 / n - (L / n) ** 2;
      if (v < best) { best = v; br = R1 / n; bg = G1 / n; bb = B1 / n; }
    }
    const k = (y * w + x) * 4; o[k] = br; o[k + 1] = bg; o[k + 2] = bb; o[k + 3] = 255;
  }
  g.putImageData(out, 0, 0);
}

// Cover-crop an image into a rect, repaint it, then draw lettering on top.
export function picture(w, h, url, [x, y, iw, ih], before, after, focusX = 0.5) {
  const t = canvasTex(w, h, (g) => before(g, w, h));
  const img = new Image();
  img.onload = () => {
    const c = document.createElement('canvas'); c.width = iw; c.height = ih;
    const cg = c.getContext('2d', { willReadFrequently: true }), s = Math.max(iw / img.width, ih / img.height);
    cg.filter = 'saturate(1.25) contrast(1.05) brightness(1.12)';
    cg.drawImage(img, (iw - img.width * s) * focusX, (ih - img.height * s) / 2, img.width * s, img.height * s);
    painterly(cg, iw, ih);
    t.userData.g.drawImage(c, x, y);
    after?.(t.userData.g, w, h);
    t.needsUpdate = true;
  };
  img.src = url;
  return t;
}

export const face = (iris, skin = '#ffe3d3') => canvasTex(512, 256, (g, w, h) => {
  g.fillStyle = skin; g.fillRect(0, 0, w, h);
  for (const s of [-1, 1]) {
    const x = 128 + s * 27, y = 136;
    g.fillStyle = 'rgba(245,130,130,.4)'; g.beginPath(); g.ellipse(x + s * 9, y + 27, 9, 5, 0, 0, 7); g.fill();
    g.fillStyle = '#2b2030'; g.beginPath(); g.ellipse(x, y, 13, 20, 0, 0, 7); g.fill();
    g.fillStyle = iris; g.beginPath(); g.ellipse(x, y + 6, 9, 11, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x - 4, y - 8, 5, 6, 0, 0, 7); g.fill();
    g.beginPath(); g.arc(x + 4, y + 11, 2.5, 0, 7); g.fill();
    g.strokeStyle = '#2b2030'; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 13, y - 30); g.quadraticCurveTo(x, y - 36, x + 13, y - 30); g.stroke();
  }
  g.strokeStyle = '#a8434f'; g.lineWidth = 3; g.beginPath(); g.moveTo(121, 170); g.quadraticCurveTo(128, 176, 135, 170); g.stroke();
});

export const spine = (color, label, font) => canvasTex(64, 512, (g, w, h) => {
  g.fillStyle = color; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, 26, w, 5); g.fillRect(0, h - 34, w, 5);
  g.save(); g.translate(w / 2, h / 2); g.rotate(Math.PI / 2);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 38px ${font}`; g.fillText(label, 0, 2, h - 90); g.restore();
});

export const chalisaCover = (display) => canvasTex(512, 704, (g, w, h) => {
  g.fillStyle = '#e2762c'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#ffe2a0'; g.lineWidth = 8; g.strokeRect(26, 26, w - 52, h - 52);
  g.lineWidth = 3; g.strokeRect(42, 42, w - 84, h - 84);
  g.fillStyle = '#ffcf57'; g.beginPath(); g.arc(w / 2, 300, 128, 0, 7); g.fill();
  g.save(); g.translate(w / 2, 300); g.rotate(0.6); g.fillStyle = '#9c2f20';
  g.fillRect(-9, -20, 18, 130); g.beginPath(); g.ellipse(0, -48, 50, 46, 0, 0, 7); g.fill(); g.fillRect(-7, -112, 14, 24); g.restore();
  g.fillStyle = '#fff4d8'; g.textAlign = 'center'; g.font = `64px ${display}`;
  g.fillText('Hanuman', w / 2, 540, 400); g.fillText('Chalisa', w / 2, 612, 400);
});
