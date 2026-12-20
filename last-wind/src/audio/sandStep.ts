/**
 * Soft sand footsteps, synthesised sample by sample from noise grains and
 * gentle one-pole slopes: nothing pitched and nothing resonant, so no step can
 * ring. A small pool is rendered once per AudioContext and reused. OWNER: Audio.
 */
const SOFT = { low: 260, high: 2100, heel: 0.75, toe: 0.6, crackle: 0.25, thump: 0.5, grains: 90, grainMs: 5, length: 0.36, toeAt: 0.15 };

/** Raised-cosine rise to `at`, exponential fall after it. */
function lobe(t: number, at: number, rise: number, fall: number): number {
  if (t < at - rise) return 0;
  if (t < at) return 0.5 - 0.5 * Math.cos((Math.PI * (t - at + rise)) / rise);
  return Math.exp(-(t - at) / fall);
}

/** One step. `run` 0 = walking, 1 = running (shorter, harder, a little brighter). */
export function renderSandStep(run: number, rate: number, rng: () => number = Math.random): Float32Array<ArrayBuffer> {
  const v = SOFT;
  const speed = 1 - 0.28 * run;
  const n = Math.floor(v.length * speed * rate);
  const out = new Float32Array(n);
  const vary = 0.85 + 0.3 * rng();
  const toeAt = v.toeAt * speed * (0.9 + 0.2 * rng());
  const envelope = (t: number): number =>
    v.heel * lobe(t, 0.018, 0.016, 0.034 * speed) + v.toe * (0.8 + 0.5 * run) * lobe(t, toeAt, 0.06 * speed, 0.05 * speed);

  // Specks of sand knocking together, crowded where the boot presses.
  const specks = new Float32Array(n);
  const count = Math.floor(v.grains * (1 + 0.5 * run));
  for (let g = 0; g < count; g++) {
    const t = rng() * v.length * speed;
    const a = envelope(t) * Math.pow(rng(), 2.2) * 2.4;
    const length = Math.max(8, Math.floor((v.grainMs * (0.5 + rng()) * rate) / 1000));
    const at = Math.floor(t * rate);
    for (let i = 0; i < length && at + i < n; i++) {
      const w = Math.sin((Math.PI * i) / length);
      specks[at + i] += a * w * w * (rng() * 2 - 1);
    }
  }

  const slope = (hz: number): number => 1 - Math.exp((-2 * Math.PI * hz) / rate);
  const kHigh = slope(v.high * vary * (1 + 0.25 * run));
  const kLow = slope(v.low);
  const kThump = slope(95);
  let h1 = 0;
  let h2 = 0;
  let low = 0;
  let t1 = 0;
  let t2 = 0;
  for (let i = 0; i < n; i++) {
    const t = i / rate;
    const x = (rng() * 2 - 1) * envelope(t) * 0.8 + specks[i] * v.crackle * 1.6;
    h1 += kHigh * (x - h1);
    h2 += kHigh * (h1 - h2);
    low += kLow * (h2 - low);
    t1 += kThump * ((rng() * 2 - 1) * lobe(t, 0.016, 0.014, 0.045) - t1);
    t2 += kThump * (t1 - t2);
    out[i] = (h2 - low + t2 * v.thump * (5 + 2 * run)) * Math.min(1, (n - i) / (0.02 * rate));
  }
  return out;
}

interface Pool {
  readonly walk: AudioBuffer[];
  readonly run: AudioBuffer[];
  next: number;
}
const POOL_SIZE = 8;
const pools = new WeakMap<BaseAudioContext, Pool>();

/** A step from the pool, never the same one twice running. */
export function sandStepBuffer(ac: BaseAudioContext, running: boolean): AudioBuffer {
  let pool = pools.get(ac);
  if (!pool) {
    const render = (run: number): AudioBuffer[] =>
      Array.from({ length: POOL_SIZE }, () => {
        const data = renderSandStep(run, ac.sampleRate);
        const buffer = ac.createBuffer(1, data.length, ac.sampleRate);
        buffer.copyToChannel(data, 0);
        return buffer;
      });
    pool = { walk: render(0), run: render(1), next: 0 };
    pools.set(ac, pool);
  }
  pool.next = (pool.next + 1 + Math.floor(Math.random() * (POOL_SIZE - 1))) % POOL_SIZE;
  return (running ? pool.run : pool.walk)[pool.next];
}
