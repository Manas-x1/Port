/**
 * Audio graph + small synthesis helpers shared by every audio module.
 * OWNER: Audio & UI. Everything here is synthesised — no audio files.
 *
 * Routing
 *
 *   sfx ─────────────┐
 *   music ───────────┤
 *   sfxVerb ─┐       ├─► mix ─► duckFilter ─► duckGain ─┐
 *   musicVerb┴► convolver ─► reverbTone ─► reverbReturn ┘│
 *                                                        ├─► compressor ─► master ─► destination
 *   ui (never ducked by pause) ──────────────────────────┘
 *
 * `sfx`/`sfxVerb` carry the effects volume, `music`/`musicVerb` the music
 * volume, so one shared convolver can serve both buses.
 */

export interface AudioGraph {
  readonly ac: AudioContext;
  /** Dry effects input (wind, ambience, cloth, footsteps, one-shots). */
  readonly sfx: GainNode;
  /** Reverb send for effects. */
  readonly sfxVerb: GainNode;
  /** Dry music input. */
  readonly music: GainNode;
  /** Reverb send for music. */
  readonly musicVerb: GainNode;
  /** Menu sounds: follow the effects volume but bypass the pause duck. */
  readonly ui: GainNode;
  readonly duckFilter: BiquadFilterNode;
  readonly duckGain: GainNode;
  readonly reverbTone: BiquadFilterNode;
  readonly reverbReturn: GainNode;
  readonly compressor: DynamicsCompressorNode;
  readonly master: GainNode;
  readonly white: AudioBuffer;
  readonly pink: AudioBuffer;
  readonly brown: AudioBuffer;
}

export type NoiseColour = 'white' | 'pink' | 'brown';

/** Seconds of tail crossfaded into the head of every noise buffer (loops end this much early). */
const LOOP_FADE = 0.05;

export const rand = (min: number, max: number): number => min + (max - min) * Math.random();
export const pick = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];
export const semitones = (n: number): number => Math.pow(2, n / 12);

/** Exponential approach of an AudioParam toward `value` (click-free, safe to call often). */
export function approach(param: AudioParam, value: number, now: number, timeConstant = 0.12): void {
  if (!Number.isFinite(value)) return;
  param.setTargetAtTime(value, now, Math.max(0.001, timeConstant));
}

/** Hard set that also drops any scheduled automation. */
export function setNow(param: AudioParam, value: number, now: number): void {
  if (!Number.isFinite(value)) return;
  param.cancelScheduledValues(now);
  param.setValueAtTime(value, now);
}

/**
 * Attack / exponential-decay envelope on a gain param starting at `t`.
 * Returns the time at which the envelope has effectively ended.
 */
export function pluckEnv(param: AudioParam, t: number, peak: number, attack: number, decay: number): number {
  const p = Math.max(0.00012, peak);
  param.setValueAtTime(0.0001, t);
  param.exponentialRampToValueAtTime(p, t + Math.max(0.001, attack));
  param.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  return t + attack + decay;
}

/** Slow swell: rise, hold, fall (linear segments). Returns the end time. */
export function swellEnv(
  param: AudioParam,
  t: number,
  peak: number,
  attack: number,
  hold: number,
  release: number,
): number {
  param.setValueAtTime(0, t);
  param.linearRampToValueAtTime(peak, t + attack);
  param.setValueAtTime(peak, t + attack + hold);
  param.linearRampToValueAtTime(0, t + attack + hold + release);
  return t + attack + hold + release;
}

export function createNoiseBuffer(ac: BaseAudioContext, seconds: number, colour: NoiseColour): AudioBuffer {
  const length = Math.max(1, Math.floor(ac.sampleRate * seconds));
  const buffer = ac.createBuffer(1, length, ac.sampleRate);
  const data = buffer.getChannelData(0);

  if (colour === 'white') {
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  } else if (colour === 'pink') {
    // Paul Kellet's economy pink filter.
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362;
      b6 = w * 0.115926;
    }
  } else {
    let last = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      data[i] = last;
    }
  }

  // Remove DC, normalise, and crossfade the tail into the head so the loop is seamless.
  let mean = 0;
  for (let i = 0; i < length; i++) mean += data[i];
  mean /= length;
  let peak = 0;
  for (let i = 0; i < length; i++) {
    data[i] -= mean;
    const a = Math.abs(data[i]);
    if (a > peak) peak = a;
  }
  const norm = peak > 0 ? 0.9 / peak : 1;
  for (let i = 0; i < length; i++) data[i] *= norm;

  const fade = Math.min(Math.floor(ac.sampleRate * LOOP_FADE), Math.floor(length / 4));
  for (let i = 0; i < fade; i++) {
    const k = i / fade;
    data[i] = data[i] * k + data[length - fade + i] * (1 - k);
  }
  return buffer;
}

/** Generated stereo impulse response: decorrelated decaying noise that darkens as it fades. */
export function createImpulse(ac: BaseAudioContext, seconds: number, decay: number): AudioBuffer {
  const rate = ac.sampleRate;
  const length = Math.floor(rate * seconds);
  const buffer = ac.createBuffer(2, length, rate);
  const predelay = Math.floor(rate * 0.018);
  for (let channel = 0; channel < 2; channel++) {
    const data = buffer.getChannelData(channel);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      if (i < predelay) {
        data[i] = 0;
        continue;
      }
      const t = (i - predelay) / (length - predelay);
      const env = Math.pow(1 - t, decay);
      // One-pole lowpass whose cutoff falls over the tail (air absorption).
      const coeff = 0.08 + 0.72 * Math.pow(1 - t, 2.2);
      lp += ((Math.random() * 2 - 1) - lp) * coeff;
      // A few early reflections thicken the onset.
      const early = i < rate * 0.09 && Math.random() < 0.004 ? (Math.random() * 2 - 1) * 0.6 : 0;
      data[i] = (lp + early) * env;
    }
  }
  return buffer;
}

/** Looping noise source, started at a random offset so layers never correlate. */
export function loopNoise(g: AudioGraph, colour: NoiseColour, rate = 1): AudioBufferSourceNode {
  const source = g.ac.createBufferSource();
  source.buffer = colour === 'white' ? g.white : colour === 'pink' ? g.pink : g.brown;
  source.loop = true;
  source.loopEnd = source.buffer.duration - LOOP_FADE;
  source.playbackRate.value = rate;
  source.start(0, Math.random() * (source.buffer.duration - 0.2));
  return source;
}

/** One-shot noise burst: plays from a random offset between `start` and `stop`. */
export function burstNoise(
  g: AudioGraph,
  colour: NoiseColour,
  start: number,
  stop: number,
  rate = 1,
): AudioBufferSourceNode {
  const source = g.ac.createBufferSource();
  source.buffer = colour === 'white' ? g.white : colour === 'pink' ? g.pink : g.brown;
  source.loop = true;
  source.loopEnd = source.buffer.duration - LOOP_FADE;
  source.playbackRate.value = rate;
  source.start(start, Math.random() * (source.buffer.duration - 0.2));
  source.stop(stop);
  return source;
}

export function gain(g: AudioGraph, value: number): GainNode {
  const node = g.ac.createGain();
  node.gain.value = value;
  return node;
}

export function filter(g: AudioGraph, type: BiquadFilterType, frequency: number, q = 0.707): BiquadFilterNode {
  const node = g.ac.createBiquadFilter();
  node.type = type;
  node.frequency.value = frequency;
  node.Q.value = q;
  return node;
}

export function panner(g: AudioGraph, pan: number): StereoPannerNode {
  const node = g.ac.createStereoPanner();
  node.pan.value = pan < -1 ? -1 : pan > 1 ? 1 : pan;
  return node;
}

export function osc(g: AudioGraph, type: OscillatorType, frequency: number, detuneCents = 0): OscillatorNode {
  const node = g.ac.createOscillator();
  node.type = type;
  node.frequency.value = frequency;
  node.detune.value = detuneCents;
  return node;
}

/** Disconnects every node of a finished one-shot once its last source has ended. */
export function releaseWhenDone(sources: readonly AudioScheduledSourceNode[], nodes: readonly AudioNode[]): void {
  let remaining = sources.length;
  if (remaining === 0) return;
  const done = (): void => {
    remaining--;
    if (remaining > 0) return;
    for (const source of sources) {
      source.onended = null;
      try {
        source.disconnect();
      } catch {
        // already disconnected
      }
    }
    for (const node of nodes) {
      try {
        node.disconnect();
      } catch {
        // already disconnected
      }
    }
  };
  for (const source of sources) source.onended = done;
}

export function buildGraph(ac: AudioContext): AudioGraph {
  const master = ac.createGain();
  master.gain.value = 0;
  master.connect(ac.destination);

  // Gentle bus compression that doubles as a safety limiter.
  const compressor = ac.createDynamicsCompressor();
  compressor.threshold.value = -15;
  compressor.knee.value = 10;
  compressor.ratio.value = 9;
  compressor.attack.value = 0.004;
  compressor.release.value = 0.28;
  compressor.connect(master);

  const duckGain = ac.createGain();
  duckGain.connect(compressor);
  const duckFilter = ac.createBiquadFilter();
  duckFilter.type = 'lowpass';
  duckFilter.frequency.value = 20000;
  duckFilter.Q.value = 0.5;
  duckFilter.connect(duckGain);

  const mix = ac.createGain();
  mix.connect(duckFilter);

  const sfx = ac.createGain();
  sfx.connect(mix);
  const music = ac.createGain();
  music.connect(mix);
  const ui = ac.createGain();
  ui.connect(compressor);

  const convolver = ac.createConvolver();
  convolver.normalize = true;
  convolver.buffer = createImpulse(ac, 4.2, 2.6);
  const reverbTone = ac.createBiquadFilter();
  reverbTone.type = 'lowpass';
  reverbTone.frequency.value = 5200;
  reverbTone.Q.value = 0.4;
  const reverbReturn = ac.createGain();
  reverbReturn.gain.value = 0.8;
  convolver.connect(reverbTone);
  reverbTone.connect(reverbReturn);
  reverbReturn.connect(mix);

  const sfxVerb = ac.createGain();
  sfxVerb.connect(convolver);
  const musicVerb = ac.createGain();
  musicVerb.connect(convolver);

  return {
    ac,
    sfx,
    sfxVerb,
    music,
    musicVerb,
    ui,
    duckFilter,
    duckGain,
    reverbTone,
    reverbReturn,
    compressor,
    master,
    white: createNoiseBuffer(ac, 3.7, 'white'),
    pink: createNoiseBuffer(ac, 5.3, 'pink'),
    brown: createNoiseBuffer(ac, 6.1, 'brown'),
  };
}
