export const sat = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** linear 0→1 as t goes a→b (works for a > b too) */
export const lin = (t: number, a: number, b: number) => sat((t - a) / (b - a));

/** smoothstep 0→1 as t goes a→b */
export const ramp = (t: number, a: number, b: number) => {
  const x = lin(t, a, b);
  return x * x * (3 - 2 * x);
};

/** rises over [a, a+f], holds, falls over [b-f, b] */
export const bell = (t: number, a: number, b: number, f: number) => ramp(t, a, a + f) * (1 - ramp(t, b - f, b));

/** frame-rate independent damping */
export const damp = (cur: number, target: number, lambda: number, dt: number) =>
  lerp(cur, target, 1 - Math.exp(-lambda * dt));

/** deterministic PRNG (mulberry32) */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** standard normal sample from a uniform generator */
export const gauss = (r: () => number) => Math.sqrt(-2 * Math.log(r() + 1e-9)) * Math.cos(6.28318 * r());

/** uniform random direction */
export function randDir(r: () => number): [number, number, number] {
  const z = r() * 2 - 1;
  const a = r() * 6.28318;
  const s = Math.sqrt(1 - z * z);
  return [s * Math.cos(a), z, s * Math.sin(a)];
}

function h2(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

/** 2D value noise, 0..1 */
export function noise2(x: number, y: number) {
  const ix = Math.floor(x), iy = Math.floor(y);
  let fx = x - ix, fy = y - iy;
  fx = fx * fx * (3 - 2 * fx);
  fy = fy * fy * (3 - 2 * fy);
  return lerp(lerp(h2(ix, iy), h2(ix + 1, iy), fx), lerp(h2(ix, iy + 1), h2(ix + 1, iy + 1), fx), fy);
}

export function fbm2(x: number, y: number, oct = 5) {
  let a = 0.5, s = 0;
  for (let i = 0; i < oct; i++) {
    s += a * noise2(x, y);
    x = x * 2.03 + 17.1;
    y = y * 2.03 + 9.3;
    a *= 0.5;
  }
  return s;
}
