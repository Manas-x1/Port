// Verlet cloth for the bedsheet. It starts asleep in its made-up shape and only simulates once touched.
const STEP = 1 / 60, GRAVITY = -16, DAMP = 0.972, ITER = 6, REACH = 1.7;

// nx, ny: grid segments. pinned(i) -> true for points held in place. box: the mattress {x, y, z, r} (it runs off to -infinity).
export function makeCloth(geometry, nx, ny, pinned, box) {
  const attr = geometry.attributes.position, pos = attr.array, n = attr.count, w = nx + 1;
  const home = pos.slice(), old = pos.slice(), from = pos.slice();
  const free = new Uint8Array(n).map((_, i) => (pinned(i) ? 0 : 1));

  const pairs = [], rest = [], stiff = [];
  const link = (a, b, k) => {
    pairs.push(a, b);
    rest.push(Math.hypot(home[a * 3] - home[b * 3], home[a * 3 + 1] - home[b * 3 + 1], home[a * 3 + 2] - home[b * 3 + 2]));
    stiff.push(k);
  };
  for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) {
    const i = y * w + x;
    if (x < nx) link(i, i + 1, 1);
    if (y < ny) link(i, i + w, 1);
    if (x < nx && y < ny) { link(i, i + w + 1, 0.5); link(i + 1, i + w, 0.5); }
    if (x < nx - 1) link(i, i + 2, 0.12);
    if (y < ny - 1) link(i, i + 2 * w, 0.12);
  }
  const P = Uint32Array.from(pairs), R = Float32Array.from(rest), K = Float32Array.from(stiff);

  let awake = false, quiet = 0, acc = 0, held = null, making = 0, messy = false;
  const target = [0, 0, 0];

  // Keep a point outside the rounded mattress, above the floor and off the wall
  const collide = (i) => {
    const a = i * 3, r = box.r;
    const qx = pos[a] - box.x + r, qy = pos[a + 1] - box.y + r, qz = pos[a + 2] - box.z + r;
    let hit = false;
    if (qx < r && qy < r && qz < r) {
      const mx = Math.max(qx, 0), my = Math.max(qy, 0), mz = Math.max(qz, 0), len = Math.hypot(mx, my, mz);
      if (len > 0) {
        if (len < r) { const s = (r - len) / len; pos[a] += mx * s; pos[a + 1] += my * s; pos[a + 2] += mz * s; hit = true; }
      } else {
        const m = Math.max(qx, qy, qz);
        if (m === qy) pos[a + 1] += r - qy; else if (m === qx) pos[a] += r - qx; else pos[a + 2] += r - qz;
        hit = true;
      }
    }
    if (pos[a + 1] < 0.075) { pos[a + 1] = 0.075; hit = true; }
    if (pos[a] < 0.3) pos[a] = 0.3;
    if (hit) for (let c = 0; c < 3; c++) old[a + c] += (pos[a + c] - old[a + c]) * 0.45; // friction
  };

  const step = () => {
    let most = 0;
    for (let i = 0; i < n; i++) {
      if (!free[i]) continue;
      const a = i * 3;
      for (let c = 0; c < 3; c++) {
        const v = Math.max(-0.12, Math.min(0.12, (pos[a + c] - old[a + c]) * DAMP));
        old[a + c] = pos[a + c];
        pos[a + c] += v + (c === 1 ? GRAVITY * STEP * STEP : 0);
      }
    }
    for (let it = 0; it < ITER; it++) {
      if (held) for (const h of held) for (let c = 0; c < 3; c++) pos[h.i * 3 + c] += (target[c] + h.off[c] - pos[h.i * 3 + c]) * h.k;
      for (let k = 0; k < R.length; k++) {
        const i = P[k * 2], j = P[k * 2 + 1], wi = free[i], wj = free[j], sum = wi + wj;
        if (!sum) continue;
        const a = i * 3, b = j * 3, dx = pos[b] - pos[a], dy = pos[b + 1] - pos[a + 1], dz = pos[b + 2] - pos[a + 2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, f = ((d - R[k]) / d / sum) * K[k];
        if (wi) { pos[a] += dx * f; pos[a + 1] += dy * f; pos[a + 2] += dz * f; }
        if (wj) { pos[b] -= dx * f; pos[b + 1] -= dy * f; pos[b + 2] -= dz * f; }
      }
      for (let i = 0; i < n; i++) if (free[i]) collide(i);
    }
    for (let i = 0; i < n; i++) {
      const a = i * 3;
      most = Math.max(most, Math.abs(pos[a] - old[a]) + Math.abs(pos[a + 1] - old[a + 1]) + Math.abs(pos[a + 2] - old[a + 2]));
    }
    quiet = held || most > 0.006 ? 0 : quiet + 1;
    if (quiet > 30) awake = false;
  };

  const flush = () => { attr.needsUpdate = true; geometry.computeVertexNormals(); };
  const wake = () => { awake = true; quiet = 0; making = 0; };

  return {
    get messy() { return messy; },
    grab(p) {
      const near = [];
      let best = 0, bd = 1e9;
      for (let i = 0; i < n; i++) {
        const d = Math.hypot(pos[i * 3] - p.x, pos[i * 3 + 1] - p.y, pos[i * 3 + 2] - p.z);
        if (free[i] && d < bd) { bd = d; best = i; }
        if (free[i] && d < 0.2) near.push({ i, k: 1 - 0.75 * (d / 0.2) });
      }
      if (bd > 0.4) return false;
      if (!near.length) near.push({ i: best, k: 1 });
      for (const h of near) h.off = [pos[h.i * 3] - p.x, pos[h.i * 3 + 1] - p.y, pos[h.i * 3 + 2] - p.z];
      held = near;
      held.anchor = [home[best * 3], home[best * 3 + 1], home[best * 3 + 2]];
      target[0] = p.x; target[1] = p.y; target[2] = p.z;
      return true;
    },
    drag(p) {
      if (!held) return;
      // never further than the cloth could really be pulled
      const h = held.anchor, dx = p.x - h[0], dy = p.y - h[1], dz = p.z - h[2], k = Math.min(1, REACH / (Math.hypot(dx, dy, dz) || 1));
      target[0] = Math.max(0.35, h[0] + dx * k); target[1] = Math.max(0.12, h[1] + dy * k); target[2] = h[2] + dz * k;
      messy = true;
      wake();
    },
    release() { held = null; quiet = 0; },
    // A tap: pluck the cloth upwards so a ripple runs through it
    poke(p) {
      held = null;
      for (let i = 0; i < n; i++) {
        if (!free[i]) continue;
        const d = Math.hypot(pos[i * 3] - p.x, pos[i * 3 + 2] - p.z);
        old[i * 3 + 1] -= 0.11 * Math.exp(-d * d * 7);
      }
      messy = true;
      wake();
    },
    make() { from.set(pos); held = null; awake = false; making = 1e-6; messy = false; },
    update(dt, instant) {
      if (making) {
        making = instant ? 1 : Math.min(1, making + dt / 0.9);
        const e = 1 - (1 - making) ** 3, puff = Math.sin(e * Math.PI) * 0.35;
        for (let i = 0; i < n * 3; i++) pos[i] = from[i] + (home[i] - from[i]) * e + (i % 3 === 1 && free[(i / 3) | 0] ? puff : 0);
        if (making === 1) { pos.set(home); making = 0; }
        old.set(pos);
        return flush();
      }
      if (!awake) return;
      acc = Math.min(acc + dt, STEP * 3);
      while (acc >= STEP) { step(); acc -= STEP; }
      flush();
    },
  };
}
