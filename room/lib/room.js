// The room: every object is modelled in code. Units are roughly half-metres; the back corner is the origin.
import * as THREE from 'three';
import { makeCloth } from './cloth';
import { TOOLS } from './content';
import { makeFigure } from './figure';
import { V, makeKit, mix, pts, two } from './kit';
import { canvasTex, chalisaCover, picture, rng, rugTex, sakura, spine, wallpaper, wood } from './paint';

const D = 6.4, H = 4.5, DESK = 1.5;
const SUN = new THREE.Vector3(1, -0.75, 0.03).normalize();
export function buildRoom({ display, body }) {
  const root = new THREE.Group();
  const kit = makeKit(root);
  const { spots, ticks, mat, add, box, cyl, group, hot, ghost, sheet, film } = kit;

  // Puffy two-sided cushion with pinched corners
  const puff = (w, h, d, m, x, y, z, ry = 0, dent = 0) => {
    const g = new THREE.SphereGeometry(1, 48, 32), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const X = p.getX(i), Y = p.getY(i), Z = p.getZ(i);
      const q = Math.max(Math.abs(X), Math.abs(Z)) / (Math.hypot(X, Z) || 1) || 1;
      const u = X / q, v = Z / q, rr = Math.max(Math.abs(u), Math.abs(v));
      const pinch = 1 - 0.07 * (1 - Math.min(Math.abs(u), Math.abs(v)) ** 2) * rr ** 3;
      const tuft = 1 - dent * Math.exp(-(u * u + v * v) * 16);
      p.setXYZ(
        i,
        (u * pinch * w) / 2,
        Math.sign(Y) * Math.sqrt(Math.max(0, 1 - rr ** 3.2)) * (h / 2) * tuft + Math.sin(u * 4 + v * 3) * 0.012,
        (v * pinch * d) / 2,
      );
    }
    g.computeVertexNormals();
    return add(root, g, m, x, y, z, 0, ry);
  };

  const oak = mat('', wood('#a8693f', '#5a2f22', 3));
  const oakLight = mat('', wood('#d9a36c', '#8a5230', 9));
  const walnut = mat('', wood('#7d4a35', '#3a1f22', 14));
  const white = mat('#f7f3f6'), metal = mat('#c9d2e2'), ink = mat('#2c2a3c');

  /* ---------- shell ---------- */
  add(root, box(D, 0.2, D, 0), mat('', wood('#75483a', '#331c24', 33, 12)), D / 2, -0.1, D / 2);
  const W = { z0: 2.45, z1: 4.65, y0: 1.75, y1: 3.8 };
  const shape = new THREE.Shape(pts([[0, -0.2], [D, -0.2], [D, H], [0, H]]));
  shape.holes.push(new THREE.Path(pts([[W.z0, W.y0], [W.z0, W.y1], [W.z1, W.y1], [W.z1, W.y0]])));
  const wallA = wallpaper('#5f93b8', '#7fa9c6', 2), wallB = wallpaper('#6ba2c4', '#8ebbd2', 7);
  for (const t of [wallA, wallB]) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(1 / D, 1 / H);
  }
  const thick = { depth: 0.14, bevelEnabled: false };
  add(root, new THREE.ExtrudeGeometry(shape, thick), mat('', wallA), 0, 0, 0, 0, -Math.PI / 2);
  add(root, new THREE.ExtrudeGeometry(new THREE.Shape(pts([[-0.14, -0.2], [D, -0.2], [D, H], [-0.14, H]])), thick), mat('', wallB), 0, 0, -0.14);
  add(root, box(0.05, 0.2, D, 0), walnut, 0.025, 0.1, D / 2);
  add(root, box(D, 0.2, 0.05, 0), walnut, D / 2, 0.1, 0.025);
  // Keeps the sun from pouring over the open top of the wall
  const lid = add(root, new THREE.PlaneGeometry(12, 8), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, ...two }), -0.07, H + 4, D / 2, 0, Math.PI / 2);
  ghost(lid).castShadow = true;
  // ...and from slipping in behind the back wall, which it would otherwise graze
  const flank = add(root, new THREE.PlaneGeometry(3, H + 1), lid.material, -0.07, H / 2, -1.45, 0, Math.PI / 2);
  ghost(flank).castShadow = true;

  /* ---------- window ---------- */
  const wz = (W.z0 + W.z1) / 2, ww = W.z1 - W.z0, wh = W.y1 - W.y0, wy = (W.y0 + W.y1) / 2;
  for (const s of [-1, 1]) {
    add(root, box(0.24, wh + 0.2, 0.1), oakLight, 0, wy, wz + s * (ww / 2 + 0.02));
    add(root, box(0.24, 0.1, ww + 0.2), oakLight, 0, wy + s * (wh / 2 + 0.02), wz);
  }
  add(root, box(0.42, 0.07, ww + 0.4), oakLight, 0.1, W.y0 - 0.06, wz);
  // Two casements that swing into the room when the window is opened
  const win = group(0, 0, 0), sashes = [];
  const glass = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, ...two,
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec2 v; void main(){ float d=fract(v.x*.9+v.y*1.1); float a=smoothstep(.3,.34,d)*(1.-smoothstep(.42,.46,d))+.6*smoothstep(.5,.52,d)*(1.-smoothstep(.55,.57,d)); gl_FragColor=vec4(1.,1.,1.,.05+a*.2); }',
  });
  for (const s of [-1, 1]) {
    const sash = group(0.06, wy, wz - s * (ww / 2 - 0.05), 0, win), sw = ww / 2 - 0.08, sh = wh - 0.14;
    for (const a of [0, 0.5, 1]) add(sash, box(0.05, sh, a === 0.5 ? 0.04 : 0.08, 0.01), oakLight, 0, 0, s * (0.04 + a * (sw - 0.08)));
    for (let i = 0; i <= 4; i++) add(sash, box(0.05, i % 4 ? 0.04 : 0.08, sw, 0.01), oakLight, 0, -sh / 2 + (sh * i) / 4, (s * sw) / 2);
    const pane = add(sash, new THREE.PlaneGeometry(sw, sh), glass, 0, 0, (s * sw) / 2, 0, Math.PI / 2), cast = pane.raycast;
    ghost(pane).raycast = cast; // glass is clickable, just not inked
    for (const y of [-0.05, 0.05]) add(sash, box(0.05, 0.04, 0.04, 0.01), metal, 0.04, y, s * (sw - 0.06));
    sashes.push([sash, s]);
  }
  const sky = ghost(add(root, new THREE.PlaneGeometry(ww + 0.1, wh + 0.1), new THREE.ShaderMaterial({
    uniforms: { night: { value: 0 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float night; varying vec2 v;
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); }
      void main(){
        vec3 day = mix(vec3(1.5,1.02,.5), vec3(1.5,1.4,1.02), smoothstep(.0,.7,v.y));
        vec3 nt = mix(vec3(.09,.13,.36), vec3(.015,.025,.12), v.y);
        vec2 g=floor(v*34.); float st=step(.96,h(g))*smoothstep(.3,.0,length(fract(v*34.)-.5));
        nt += st*.9; float m=length(v-vec2(.5,.66)); nt += vec3(1.,.95,.8)*smoothstep(.092,.084,m)+vec3(.2,.25,.5)*exp(-m*7.);
        gl_FragColor=vec4(mix(day,nt,night),1.); }`,
  }), -0.12, wy, wz, 0, Math.PI / 2));

  // light shafts
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, ...two, blending: THREE.AdditiveBlending,
    uniforms: { k: { value: 1 }, t: { value: 0 }, c: { value: new THREE.Color('#ffd98a') } },
    vertexShader: 'varying vec2 v; varying float z; void main(){ v=uv; z=position.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `uniform float k,t; uniform vec3 c; varying vec2 v; varying float z;
      void main(){ float e=smoothstep(0.,.12,v.y)*(1.-smoothstep(.8,1.,v.y));
        float s=smoothstep(-.9,.7,sin(v.y*25.-1.57))*(.55+.45*sin(z*11.+t*.2));
        gl_FragColor=vec4(c, e*s*pow(clamp(1.-v.x,0.,1.),.8)*.2*k); }`,
  });
  for (let i = 0; i < 14; i++) {
    const z = W.z0 + 0.12 + (ww - 0.24) * (i / 13);
    const o = sheet(1, 1, (u, v) => [0.05 + SUN.x * u * 5.6, W.y0 + 0.05 + v * (wh - 0.1) + SUN.y * u * 5.6, z + SUN.z * u * 5.6], beamMat);
    ghost(o).renderOrder = 5;
  }

  // curtains
  add(root, cyl(0.035, 0.035, 3.9), oak, 0.26, 4.05, wz, Math.PI / 2);
  for (const s of [-1, 1]) add(root, new THREE.SphereGeometry(0.075, 16, 12), oak, 0.26, 4.05, wz + s * 1.97);
  hot('window', win, null, V(0.1, wy, wz), V(0, 0, 0));
  let shut = 0, lit = 0; // curtains drawn, lamp on
  const drapes = group();
  hot('curtains', drapes, null, V(0.32, 3.2, wz + ww / 2 + 0.4), V(0, 0, 0));
  let air = 0, gust = 0; // air: how far the window is open; gust: wind reaching the curtains
  const cloth = mat('#f6dfe4', null, two);
  let turn = 0, drawing = false;
  for (const s of [-1, 1]) {
    const c = sheet(54, 14, (u, v, t) => {
      const drop = 1 - v, outer = ww / 2 + 0.7 - 0.08 * Math.sin(v * 3) * (1 - shut) - 0.24 * shut;
      const inner = (ww / 2 + 0.1) * (1 - shut) - 0.05 * shut, z = wz + s * (inner + (s > 0 ? u : 1 - u) * (outer - inner)); // same winding on both, so both catch the light
      const sway = Math.sin(t * 0.8 + s + drop * 1.6) * 0.06 * drop;
      const blow = gust * drop * drop * (0.34 + 0.2 * Math.sin(t * 1.9 + s * 0.7 - drop * 2.2) + 0.07 * Math.sin(t * 4.3 + u * 5));
      return [0.27 + 0.17 * shut * Math.min(1, drop * 4) + Math.sin(u * 34 + drop * 0.8) * (0.035 + 0.045 * drop) * (1 - 0.35 * shut) + sway + blow, 4.03 - drop * 2.88, z + Math.sin(t * 0.6 + u * 2) * 0.02 * drop];
    }, cloth, drapes);
    // one curtain per frame is plenty at this speed
    ticks.push((t, still) => { if (drawing || (!still && (turn++ >> 1) % 2 === (s > 0 ? 1 : 0))) c.userData.fill(still ? 0 : t); });
  }

  /* ---------- bed ---------- */
  const BX = 0.36, BW = 2.2, BZ = 0.3, BL = 4.6, TOP = 1.05;
  add(root, box(BW + 0.16, 1.95, 0.16, 0.05), oak, BX + BW / 2, 0.98, 0.16);
  add(root, box(BW - 0.15, 0.85, 0.04, 0.02), oakLight, BX + BW / 2, 1.42, 0.25);
  add(root, box(BW + 0.06, 0.42, BL, 0.04), oak, BX + BW / 2, 0.36, BZ + BL / 2);
  add(root, box(BW - 0.04, 0.46, BL - 0.1, 0.12), white, BX + BW / 2, 0.76, BZ + BL / 2);
  // Run of cloth of length s over an edge at L: [horizontal travel, drop]
  const fold = (s, L, r = 0.13) => {
    if (s <= L) return [s, 0];
    const th = Math.min((s - L) / r, Math.PI / 2);
    return [L + r * Math.sin(th), r * (1 - Math.cos(th)) + Math.max(0, s - L - (r * Math.PI) / 2)];
  };
  const drape = (b0, b1, side, lift, m, nu, nv) => sheet(nu, nv, (u, v) => {
    const a = u * (BW + side), b = b0 + (1 - v) * (b1 - b0);
    const [x, da] = fold(a, BW - 0.02), [z, db] = fold(b, BL - 1.35), hang = Math.max(da, db), both = Math.min(da, db);
    const wr = 0.028 * Math.sin(a * 3.1 + b * 2.3) + 0.022 * Math.sin(a * 5.3 - b * 3.7 + 1) + 0.03 * Math.abs(Math.sin(a * 2.2 - b * 4.1));
    const rip = hang * 0.11;
    return [
      BX + x + (da > 0.05 ? rip * (1 + Math.sin(b * 7.5 + Math.sin(b * 3))) : 0) + both * 0.3,
      Math.max(0.05, TOP + lift + wr * (1 - Math.min(1, hang * 5)) - hang),
      BZ + 1.35 + z + (db > 0.05 ? rip * (1 + Math.sin(a * 8 + 1)) : 0) + both * 0.3,
    ];
  }, m);
  const CX = 60, CY = 84, quilt = drape(0, BL - 1.35 + 0.78, 0.74, 0.03, mat('', sakura(), two), CX, CY);
  quilt.geometry.boundingSphere = new THREE.Sphere(V(2, 1, 3.5), 5); // the cloth moves, so keep picking generous
  // Tucked in under the turned-down edge; free everywhere else
  const bed = makeCloth(quilt.geometry, CX, CY, (i) => i < (CX + 1) * 7, { x: BX + BW + 0.05, y: 1.03, z: BZ + BL + 0.02, r: 0.13 });
  hot('bed', quilt, null, V(1.9, TOP + 0.1, 3.7), V(0, 0, 0));
  drape(-0.12, 0.34, 0.6, 0.075, mat('#fbf7fb', null, two), 80, 12);
  puff(1.5, 0.5, 0.86, mat('#f4f0f8'), BX + BW / 2 + 0.05, 1.27, 0.86, 0.1).rotation.x = 0.28;

  // storage box at the foot of the bed
  const st = group(0.72, 0, 5.85, 0.1);
  add(st, box(0.95, 0.42, 0.6, 0.08), mat('#6a6f9c'), 0, 0.21, 0);
  add(st, box(1, 0.1, 0.65, 0.05), mat('#8c92c0'), 0, 0.45, 0);
  add(st, box(0.2, 0.05, 0.04, 0.02), metal, 0, 0.33, 0.32);

  /* ---------- rug & floor things ---------- */
  add(root, box(3.0, 0.05, 3.75, 0), mat('', rugTex()), 4.72, 0.026, 4.35);
  puff(0.92, 0.36, 0.92, mat('#d95f86'), 5.55, 0.22, 3.75, 0.35, 0.55);
  add(root, new THREE.SphereGeometry(0.05, 14, 10), mat('#a83a62'), 5.55, 0.31, 3.75);
  add(root, new THREE.SphereGeometry(0.3, 32, 24), mat('', canvasTex(512, 256, (g, w, h) => {
    g.fillStyle = '#e9edf7';
    g.fillRect(0, 0, w, h);
    ['#5a7fc0', '#e0708f', '#5a7fc0', '#eab04f'].forEach((c, i) => {
      g.fillStyle = c; g.fillRect(i * 128 + 24, 0, 40, h);
      g.fillStyle = '#2c2a3c'; g.fillRect(i * 128 + 22, 0, 2, h); g.fillRect(i * 128 + 64, 0, 2, h);
    });
  })), 3.75, 0.35, 5.45, 0.5, 0.2, 0.6);

  // Hanuman Chalisa AR book: a golden mace rises off the cover when you look at it
  const ar = group(5.1, 0.055, 5.3, 0.35);
  const cover = chalisaCover(display);
  const pages = mat('#f5ecd8'), orange = mat('#c85f20');
  add(ar, box(0.62, 0.1, 0.86, 0), pages, 0, 0.05, 0);
  add(ar, box(0.66, 0.025, 0.9, 0), orange, 0, 0.112, 0);
  add(ar, new THREE.PlaneGeometry(0.655, 0.895), mat('', cover), 0, 0.1265, 0, -Math.PI / 2);
  const holo = group(0, 0.75, 0, 0, ar);
  holo.visible = false;
  add(holo, new THREE.LatheGeometry(pts([[0, -0.5], [0.06, -0.46], [0.06, -0.42], [0.035, -0.4], [0.045, -0.09], [0.08, -0.07], [0.17, 0], [0.2, 0.1], [0.17, 0.2], [0.08, 0.27], [0.035, 0.28], [0.03, 0.34], [0, 0.36]]), 40), mat('#ffc23d', null, { emissive: '#8a4a08' }));
  const halo = ghost(add(holo, new THREE.RingGeometry(0.34, 0.37, 48), new THREE.MeshBasicMaterial({ color: '#ffd977', transparent: true, opacity: 0.8, depthWrite: false, ...two }), 0, -0.1, 0, -Math.PI / 2));
  ticks.push((t) => {
    const k = spots.arbook.amt;
    holo.visible = k > 0.02;
    holo.scale.setScalar(Math.max(0.001, k));
    holo.rotation.y = t * 0.9;
    holo.position.y = 0.25 + 0.5 * k + Math.sin(t * 1.6) * 0.03;
    halo.scale.setScalar(1 + 0.08 * Math.sin(t * 2.2));
  });
  hot('arbook', ar, { target: V(5.1, 0.5, 5.3), dir: V(0.35, 0.75, 1), w: 1.3, h: 1.5 }, V(5.1, 0.3, 5.3), V(0, 0.05, 0));

  /* ---------- desk ---------- */
  add(root, box(3.1, 0.1, 1.5, 0.03), oak, 4.75, DESK - 0.05, 0.85);
  add(root, box(0.1, DESK - 0.1, 1.35), oak, 3.3, (DESK - 0.1) / 2, 0.85);
  add(root, box(0.95, DESK - 0.1, 1.35), oak, 5.76, (DESK - 0.1) / 2, 0.85);
  add(root, box(1.95, 0.5, 0.06), oak, 4.3, 1.1, 0.25);
  for (let i = 0; i < 3; i++) {
    add(root, box(0.82, 0.38, 0.05, 0.02), oakLight, 5.76, 0.28 + i * 0.44, 1.54);
    add(root, new THREE.SphereGeometry(0.035, 12, 10), metal, 5.76, 0.28 + i * 0.44, 1.59);
  }

  // chair with a towel over its back
  const ch = group(3.95, 0, 2.15, -0.12);
  add(ch, box(0.78, 0.08, 0.72, 0.03), oak, 0, 0.85, 0);
  for (const x of [-0.33, 0.33]) {
    add(ch, box(0.07, 0.84, 0.07), oak, x, 0.42, -0.3);
    add(ch, box(0.07, 1.8, 0.07), oak, x, 0.9, 0.32);
    add(ch, box(0.05, 0.05, 0.6), oak, x, 0.35, 0);
  }
  add(ch, box(0.7, 0.16, 0.05), oak, 0, 1.7, 0.32);
  sheet(26, 40, (u, v) => {
    const s = (v - 0.5) * 1.75, q = Math.abs(s), f = Math.min(1, q * 2), side = Math.tanh(s * 9);
    return [(u - 0.5) * 0.62 + Math.sin(q * 3) * 0.02, 1.83 - q + 0.03 * Math.exp(-q * 12), 0.32 + side * (0.06 + 0.025 * f * Math.sin(u * 17 + s * 2))];
  }, mat('#eceff8', null, two), ch);

  // laptop
  const lap = group(3.85, DESK, 0.82, 0.06);
  const keys = canvasTex(512, 320, (g, w, h) => {
    g.fillStyle = '#cfd6e6'; g.fillRect(0, 0, w, h); g.fillStyle = '#3a3c54';
    for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) g.fillRect(34 + c * 37.5, 26 + r * 38, 31, 31);
    g.fillRect(140, 180, 232, 24); g.strokeStyle = '#8d97b3'; g.lineWidth = 3; g.strokeRect(176, 222, 160, 80);
  });
  add(lap, box(0.96, 0.035, 0.62, 0.015), metal, 0, 0.02, 0);
  add(lap, new THREE.PlaneGeometry(0.9, 0.56), mat('', keys), 0, 0.0385, 0, -Math.PI / 2);
  const lidG = group(0, 0.035, -0.3, 0, lap);
  lidG.rotation.x = -0.24;
  add(lidG, box(0.96, 0.62, 0.03, 0.012), metal, 0, 0.31, 0);
  add(lidG, new THREE.PlaneGeometry(0.91, 0.57), new THREE.MeshBasicMaterial({ color: '#08080d' }), 0, 0.31, 0.0165).castShadow = false;
  const { video, play } = film(lidG, 0.89, 0.55, 0, 0.31, 0.0185);
  hot('laptop', lap, { target: V(3.86, DESK + 0.27, 0.7), dir: V(0.12, 0.3, 1), w: 1.25, h: 0.95 }, V(3.86, DESK + 0.36, 0.62), V(0, 0.05, 0));

  // books: one spine per tool
  const bk = group(4.5, DESK, 0.36), r = rng(8);
  let bx = 0;
  for (const [name, tint] of TOOLS) {
    const w = 0.062 + r() * 0.01, h = 0.56 + r() * 0.12, side = mat(tint), pg = mat('#efe6d6');
    add(bk, box(w, h, 0.4, 0), [side, side, pg, side, mat('', spine(tint, name, body)), side], bx + w / 2, h / 2, r() * 0.02);
    bx += w + 0.002;
  }
  hot('books', bk, { target: V(4.5 + bx / 2, DESK + 0.32, 0.5), dir: V(0.1, 0.22, 1), w: 1.15, h: 0.85 }, V(4.5 + bx / 2, DESK + 0.74, 0.4), V(0, 0.06, 0.05));

  // open notebook
  const nb = group(5.12, DESK, 1.12, -0.12);
  add(nb, box(0.8, 0.02, 0.54, 0), mat('#3c5a94'), 0, 0.01, 0);
  const pageTex = picture(1024, 700, '/portrait.webp', [70, 80, 360, 440], (g, w, h) => {
    g.fillStyle = '#fbf6ea'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#25233a'; g.font = `46px ${display}`; g.fillText("Hi, I'm", 590, 130);
    g.font = `78px ${display}`; g.fillText('Manas', 586, 215);
    g.strokeStyle = '#7d8db3'; g.lineWidth = 4;
    const q = rng(4);
    for (let i = 0; i < 9; i++) {
      const end = 940 - q() * 140;
      g.beginPath();
      for (let x = 590; x < end; x += 12) g.lineTo(x, 285 + i * 38 + Math.sin(x * 0.4 + i) * 4);
      g.stroke();
    }
    const s = g.createLinearGradient(440, 0, 584, 0);
    s.addColorStop(0, 'rgba(90,80,120,0)'); s.addColorStop(0.5, 'rgba(90,80,120,.4)'); s.addColorStop(1, 'rgba(90,80,120,0)');
    g.fillStyle = s; g.fillRect(440, 0, 144, h);
  }, (g) => {
    g.strokeStyle = '#25233a'; g.lineWidth = 4; g.strokeRect(70, 80, 360, 440);
    g.fillStyle = '#25233a'; g.font = `30px ${body}`; g.fillText('3D, film, AI', 160, 575);
  });
  sheet(40, 2, (u, v) => {
    const q = Math.abs(u - 0.5) * 2;
    return [(u - 0.5) * 0.76, 0.025 + 0.055 * Math.sin((Math.min(1, q * 1.5) * Math.PI) / 2) * (1 - q * 0.75), (0.5 - v) * 0.5];
  }, mat('', pageTex, two), nb);
  add(nb, cyl(0.014, 0.014, 0.42, 8), mat('#e0a03a'), 0.5, 0.02, 0.02, Math.PI / 2, 0, 0.25);
  hot('about', nb, { target: V(5.12, DESK + 0.03, 1.12), dir: V(0, 1.25, 1), w: 1.0, h: 0.75 }, V(5.12, DESK + 0.12, 1.12), V(0, 0.07, 0));

  // phone
  const ph = group(4.52, DESK, 1.22, 0.25);
  add(ph, box(0.2, 0.025, 0.4, 0.012), ink, 0, 0.014, 0);
  add(ph, new THREE.PlaneGeometry(0.175, 0.37), new THREE.MeshBasicMaterial({ map: canvasTex(280, 592, (g, w, h) => {
    const a = g.createLinearGradient(0, 0, 0, h);
    a.addColorStop(0, '#2b4c86'); a.addColorStop(1, '#e58fa8');
    g.fillStyle = a; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = `52px ${display}`; g.fillText('Say hi', w / 2, 130);
    [[30, 210, 160, '#ffffff'], [90, 290, 160, '#ffd3de'], [30, 370, 120, '#ffffff']].forEach(([x, y, bw, c]) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, bw, 54, 24); g.fill(); });
  }) }), 0, 0.0275, 0, -Math.PI / 2).castShadow = false;
  hot('phone', ph, { target: V(4.52, DESK + 0.02, 1.22), dir: V(0.15, 1.4, 1), w: 0.62, h: 0.62 }, V(4.52, DESK + 0.1, 1.22), V(0, 0.08, 0));

  // pencil cup, mug
  const cup = group(5.62, DESK, 0.36);
  add(cup, cyl(0.1, 0.09, 0.24), mat('#6a5aa8'), 0, 0.12, 0);
  ['#e0a03a', '#d9546f', '#4a8fc0', '#57a06a', '#2c2a3c'].forEach((c, i) => {
    const cx = Math.cos(i * 1.26), sx = Math.sin(i * 1.26);
    add(cup, cyl(0.014, 0.014, 0.4, 8), mat(c), cx * 0.05, 0.3, sx * 0.05, sx * 0.18, 0, -cx * 0.18);
  });
  const mug = group(5.82, DESK, 1.1, -0.5);
  add(mug, new THREE.LatheGeometry(pts([[0, 0], [0.1, 0], [0.115, 0.03], [0.115, 0.22], [0.1, 0.22], [0.1, 0.17], [0, 0.17]]), 28), mat('#eef1f8', null, two));
  add(mug, new THREE.CircleGeometry(0.1, 24), mat('#5a3428'), 0, 0.175, 0, -Math.PI / 2);
  add(mug, new THREE.TorusGeometry(0.06, 0.016, 10, 20), mat('#eef1f8'), 0.135, 0.115, 0);
  const steam = ghost(add(mug, new THREE.PlaneGeometry(0.2, 0.5), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'uniform float t; varying vec2 v; void main(){ float x=v.x-.5+sin(v.y*8.-t*1.6)*.13*v.y; float a=smoothstep(.16,.0,abs(x))*smoothstep(0.,.2,v.y)*smoothstep(1.,.35,v.y); gl_FragColor=vec4(1.,.97,.95,a*.4); }',
  }), 0, 0.45, 0, 0, Math.PI / 4 + 0.5));

  // lamp: the light switch
  const lamp = group(6.08, DESK, 0.55, -0.5);
  add(lamp, cyl(0.15, 0.17, 0.05), white, 0, 0.025, 0);
  add(lamp, cyl(0.02, 0.02, 0.55, 10), metal, 0.07, 0.3, 0, 0, 0, -0.25);
  add(lamp, cyl(0.02, 0.02, 0.5, 10), metal, -0.06, 0.68, 0, 0, 0, 0.9);
  add(lamp, new THREE.SphereGeometry(0.035, 12, 10), ink, 0.14, 0.55, 0);
  const head = group(-0.27, 0.79, 0, 0, lamp);
  head.rotation.z = -0.55;
  add(head, new THREE.CylinderGeometry(0.06, 0.2, 0.22, 28, 1, true), mat('#f3f4fa', null, two));
  add(head, new THREE.SphereGeometry(0.065, 16, 10), white, 0, 0.11, 0);
  const bulbMat = new THREE.MeshBasicMaterial({ color: '#b9b4ab' });
  add(head, new THREE.SphereGeometry(0.075, 16, 12), bulbMat, 0, -0.05, 0).castShadow = false;
  hot('lamp', lamp, null, V(5.95, DESK + 0.98, 0.5), V(0, 0.05, 0));

  /* ---------- walls ---------- */
  // Title block at the foot of a picture: gradient for legibility, then lettering
  const plate = (g, w, h, from, rgb) => {
    const s = g.createLinearGradient(0, h * from, 0, h);
    s.addColorStop(0, `rgba(${rgb},0)`); s.addColorStop(0.65, `rgba(${rgb},.92)`);
    g.fillStyle = s; g.fillRect(0, 0, w, h); g.textAlign = 'center';
  };
  const plain = (c) => (g, w, h) => { g.fillStyle = c; g.fillRect(0, 0, w, h); };

  const po = group(0.02, 3.02, 1.02, Math.PI / 2);
  add(po, box(1.2, 1.72, 0.02, 0), white);
  add(po, new THREE.PlaneGeometry(1.14, 1.66), mat('', picture(720, 1048, '/projects/kaliya-daman/stills/13-dance-on-hoods.webp', [0, 0, 720, 1048], plain('#2f4a86'), (g, w, h) => {
    g.globalCompositeOperation = 'soft-light'; g.fillStyle = '#4a6cf0'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'source-over';
    plate(g, w, h, 0.62, '28,22,74');
    g.fillStyle = '#ffd34d'; g.font = `150px ${display}`; g.fillText('Kaliya', w / 2, h - 180, w - 70);
    g.fillStyle = '#fff'; g.fillText('Daman', w / 2, h - 50, w - 70);
  })), 0, 0, 0.0125);
  hot('kaliya', po, { target: V(0, 3.02, 1.02), dir: V(1, 0.02, 0.3), w: 1.5, h: 1.95 }, V(0.08, 3.5, 1.02), V(0.1, 0, 0));

  // shelf and figures
  const shelf = group(1.5, 3.2, 0);
  add(shelf, box(1.95, 0.09, 0.5, 0.02), oak, 0, 0, 0.26);
  for (const x of [-0.7, 0.7]) add(shelf, box(0.07, 0.26, 0.3, 0.02), oak, x, -0.16, 0.16);
  const figs = [];
  const chibi = (x, hair, iris, coat, style) => figs.push(makeFigure(kit, shelf, { x, y: 0.045, z: 0.28, ry: 0.5, hair, iris, coat, style }));
  chibi(-0.58, '#4a3f78', '#7a5ad0', '#33365a', 0);
  chibi(0, '#d8483f', '#d0553a', '#f0f1f6', 1);
  chibi(0.58, '#5b8a63', '#3f9a6a', '#3d3a52', 2);
  ticks.push((t) => {
    const k = spots.figures.amt;
    figs.forEach((f, i) => {
      f.position.y = 0.045 + Math.abs(Math.sin(t * 5 + i * 0.9)) * 0.07 * k;
      f.rotation.y = 0.5 + Math.sin(t * 2.5 + i) * 0.22 * k;
    });
  });
  hot('figures', shelf, { target: V(1.5, 3.53, 0.28), dir: V(0.32, 0.1, 1), w: 2.1, h: 1.05 }, V(1.5, 3.98, 0.28), V(0, 0, 0));

  // Shiv Mahapuran print
  const pr = group(0.98, 2.42, 0.015);
  add(pr, box(0.62, 0.8, 0.018, 0), white);
  add(pr, new THREE.PlaneGeometry(0.55, 0.73), mat('', picture(440, 584, '/projects/shiv-mahapuran/thumbnail.webp', [0, 0, 440, 584], plain('#3a2f45'), (g, w, h) => {
    plate(g, w, h, 0.7, '30,14,30');
    g.fillStyle = '#ffb35c'; g.font = `46px ${display}`; g.fillText('Shiv Mahapuran', w / 2, h - 34, w - 40);
  })), 0, 0, 0.0105);
  add(pr, new THREE.SphereGeometry(0.022, 10, 8), mat('#e0506e'), 0, 0.37, 0.02);
  hot('shiv', pr, { target: V(0.98, 2.42, 0), dir: V(0.25, 0.03, 1), w: 0.85, h: 1.05 }, V(0.98, 2.62, 0.05), V(0, 0, 0.07));

  // timeline note
  const nt = group(3.12, 2.62, 0.012);
  add(nt, new THREE.PlaneGeometry(0.62, 0.92), mat('', canvasTex(434, 644, (g, w, h) => {
    g.fillStyle = '#f7f2e6'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#25233a'; g.font = `44px ${display}`; g.fillText('2020 to 2026', 40, 76, w - 80);
    ['The Beginning', 'The Spark', 'The Awakening', 'Stepping Out', 'Learning to Walk', 'The Sprints', 'Flying'].forEach((n, i) => {
      const y = 148 + i * 68;
      g.fillStyle = i === 6 ? '#d9436a' : '#4a6fae'; g.beginPath(); g.arc(54, y - 10, 11, 0, 7); g.fill();
      if (i < 6) g.fillRect(52, y, 4, 50);
      g.fillStyle = '#25233a'; g.font = `700 32px ${body}`; g.fillText(n, 84, y, w - 110);
    });
  }), two));
  for (const s of [-1, 1]) add(nt, box(0.16, 0.05, 0.004, 0), mat('#f2b8c6'), s * 0.27, 0.43, 0.004, 0, 0, -s * 0.7);
  hot('timeline', nt, { target: V(3.12, 2.62, 0), dir: V(0.2, 0.03, 1), w: 0.9, h: 1.15 }, V(3.12, 2.98, 0.05), V(0, 0, 0.07));

  // Ramayan hanging scroll
  const sc = group(4.95, 3.02, 0.04), brass = mat('#d8b45c');
  add(sc, box(1.32, 1.9, 0.015, 0), mat('#3f7f88'));
  for (const s of [-1, 1]) {
    add(sc, box(1.32, 0.05, 0.018, 0), brass, 0, s * 0.72, 0.001);
    add(sc, cyl(0.04, 0.04, 1.5, 14), walnut, 0, s * 0.96, 0.01, 0, 0, Math.PI / 2);
    add(sc, cyl(0.014, 0.014, 0.72, 6), walnut, s * 0.33, 1.12, 0, 0, 0, s * 1.15);
  }
  add(sc, new THREE.PlaneGeometry(1.14, 1.34), mat('', picture(720, 846, '/projects/ramayan/clips/14-palace-dusk.webp', [0, 0, 720, 846], plain('#d99a4a'), (g, w, h) => {
    plate(g, w, h, 0.68, '70,24,20');
    g.fillStyle = '#fff0c8'; g.font = `110px ${display}`; g.fillText('Ramayan', w / 2, h - 46, w - 80);
  })), 0, 0, 0.0115);
  hot('ramayan', sc, { target: V(4.95, 3.02, 0), dir: V(0.22, 0.03, 1), w: 1.65, h: 2.15 }, V(4.95, 3.5, 0.06), V(0, 0, 0.08));

  /* ---------- dust in the light ---------- */
  const n = 90, pos = new Float32Array(n * 3), q = rng(12);
  for (let i = 0; i < n; i++) {
    const u = q() * 4.6;
    pos.set([u + 0.2, Math.max(0.2, W.y0 + q() * wh + (SUN.y / SUN.x) * u), W.z0 + q() * ww], i * 3);
  }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dustMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, s: { value: 1 }, k: { value: 1 } },
    vertexShader: 'uniform float t,s; varying float a; void main(){ vec3 p=position; float f=p.x*13.+p.z*7.; p+=vec3(sin(t*.21+f),sin(t*.17+f*1.7),cos(t*.19+f))*.18; a=.5+.5*sin(t*.9+f*3.); vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=.028*s/-m.z; }',
    fragmentShader: 'uniform float k; varying float a; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.9,.65,smoothstep(.5,.1,d)*a*.8*k); }',
  });
  const dust = ghost(new THREE.Points(dg, dustMat));
  dust.renderOrder = 6;
  dust.frustumCulled = false;
  root.add(dust);

  /* ---------- petals that blow in through the open window ---------- */
  const PET = 44, pg = new THREE.PlaneGeometry(0.085, 0.07, 2, 2), pq = pg.attributes.position;
  for (let i = 0; i < pq.count; i++) pq.setZ(i, (pq.getX(i) ** 2 + pq.getY(i) ** 2) * 6); // a slight cup
  const petalMat = new THREE.MeshBasicMaterial({ map: canvasTex(64, 64, (g) => {
    g.clearRect(0, 0, 64, 64); g.fillStyle = '#f9b4c9'; g.strokeStyle = '#b8476f'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(32, 61); g.bezierCurveTo(-2, 40, 8, 2, 28, 5); g.lineTo(32, 13); g.lineTo(36, 5); g.bezierCurveTo(56, 2, 66, 40, 32, 61); g.fill(); g.stroke();
  }), alphaTest: 0.4, ...two });
  const petals = ghost(new THREE.InstancedMesh(pg, petalMat, PET)), dummy = new THREE.Object3D();
  petals.frustumCulled = false;
  root.add(petals);
  const seeds = Array.from({ length: PET }, () => [q(), q(), q(), 7 + q() * 5]);
  function blowPetals(t, k, night) {
    petals.count = k > 0.01 ? PET : 0;
    petalMat.color.setScalar(1 - night * 0.55);
    if (!petals.count) return;
    seeds.forEach(([a, b, c, life], i) => {
      const f = (t / life + a) % 1, fly = Math.min(1, f / 0.62), x = 0.1 + fly * (1.6 + c * 4.1), z = W.z0 + 0.3 + b * (ww - 0.6) + Math.sin(fly * 5 + a * 9) * 0.45 + fly * (b - 0.4) * 1.8;
      const y0 = W.y0 + 0.3 + a * 1.5, land = x < 2.72 && z < 5 ? 1.17 : 0.085;
      const y = Math.max(land, y0 + (0.02 - y0) * fly ** 1.5 + Math.sin(fly * 9 + c * 6) * 0.16), down = y <= land + 0.001;
      dummy.position.set(x, y, z);
      if (down) dummy.rotation.set(-Math.PI / 2, 0, a * 6); else dummy.rotation.set(t * (1 + b) + a * 6, t * 0.8 + b * 6, t * (0.6 + c));
      dummy.scale.setScalar(k * Math.min(1, f * 14) * Math.min(1, (1 - f) * 10));
      dummy.updateMatrix();
      petals.setMatrixAt(i, dummy.matrix);
    });
    petals.instanceMatrix.needsUpdate = true;
  }

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight('#e2e6f6', '#7d6f94', 1);
  const fill = new THREE.DirectionalLight('#e4e5f2', 1); // gentle form light, no shadow
  fill.position.set(3.2, 5, 4.4);
  const sun = new THREE.DirectionalLight('#ffc566', 1);
  sun.target.position.set(2.4, 1.4, 3.4);
  sun.position.copy(sun.target.position).addScaledVector(SUN, -11);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.012;
  Object.assign(sun.shadow.camera, { left: -4.6, right: 4.6, top: 5, bottom: -5, near: 1, far: 20 });
  const glow = new THREE.PointLight('#ffc27a', 1, 7, 1.4);
  glow.position.set(1.1, 2.7, wz);
  const bounce = new THREE.PointLight('#ffc7a0', 1, 5, 1.5);
  bounce.position.set(2, 1.9, 3.5);
  const bulb = new THREE.PointLight('#ffb45e', 0, 8, 1.3);
  bulb.position.set(5.55, DESK + 0.95, 1.0);
  root.add(hemi, fill, sun, sun.target, glow, bounce, bulb);

  const tmp = new THREE.Color();
  const tint = (c, a, b, k) => c.set(a).lerp(tmp.set(b), k);
  function update(t, dt, { hover, focus, night, open, drawn, lamp: lampOn, pxScale, still }) {
    for (const id in spots) {
      const s = spots[id], stays = id === 'arbook' || id === 'figures';
      const want = focus ? (focus === id && stays ? 1 : 0) : hover === id ? 1 : 0;
      s.amt += (want - s.amt) * Math.min(1, dt * 9);
      s.group.position.copy(s.base).addScaledVector(s.lift, s.amt);
    }
    const goal = drawn ? 1 : 0;
    drawing = Math.abs(goal - shut) > 0.0005;
    shut = drawing && !still ? shut + (goal - shut) * Math.min(1, dt * 3) : goal;
    lit += ((lampOn ? 1 : 0) - lit) * (still ? 1 : Math.min(1, dt * 14));
    const sunIn = 1 - shut * 0.94;
    air += ((open ? 1 : 0) - air) * (still ? 1 : Math.min(1, dt * 2.6));
    gust += ((open ? 1 : 0) - gust) * Math.min(1, dt * 1.1);
    for (const [sash, s] of sashes) sash.rotation.y = s * (air * (1.2 + (still ? 0 : 0.03 * Math.sin(t * 1.7 + s))) + spots.window.amt * (open ? -0.1 : 0.1));
    bed.update(dt, still);
    blowPetals(t, still ? 0 : gust, night);
    ticks.forEach((f) => f(t, still));
    steam.material.uniforms.t.value = beamMat.uniforms.t.value = dustMat.uniforms.t.value = t;
    dustMat.uniforms.s.value = pxScale;
    dustMat.uniforms.k.value = (1 - night * 0.85) * sunIn;
    sky.material.uniforms.night.value = night;
    beamMat.uniforms.k.value = mix(1, 0.3, night) * sunIn;
    tint(beamMat.uniforms.c.value, '#fff0cf', '#7f9cff', night);
    sun.intensity = mix(3.5, 1.1, night);
    tint(sun.color, '#ffc566', '#8ea8ff', night);
    hemi.intensity = mix(1.5, 0.62, night) * (1 - shut * mix(0.62, 0.35, night));
    fill.intensity = mix(1.25, 0.4, night) * (1 - shut * mix(0.62, 0.35, night));
    glow.intensity = mix(2.2, 0.6, night) * mix(1, 0.45, shut);
    tint(glow.color, '#ffc27a', '#7f9cff', night);
    bounce.intensity = mix(1.3, 0, night) * sunIn;
    cloth.emissive.set('#d9713f').multiplyScalar(shut * mix(0.5, 0.03, night)); // daylight soaking through the fabric
    bulb.intensity = lit * mix(mix(7, 14, shut), 15, night);
    bulbMat.color.set('#b9b4ab').lerp(tmp.setRGB(3.2, 2.1, 1.1), lit);
  }
  return {
    root, spots, update, play, video,
    home: { target: V(2.85, 1.45, 2.85), dir: V(1, 0.88, 1).normalize(), w: 9.5, h: 9.9, fov: 20 },
    pull: { id: 'bed', cloth: bed }, // the sheet can be dragged
  };
}
