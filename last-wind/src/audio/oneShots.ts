/**
 * Synthesised one-shots: every SoundId, footsteps per surface, and the sparse
 * incidental "ticks" of each chapter's ambience.
 * OWNER: Audio & UI.
 *
 * Each call builds a tiny throw-away graph that disconnects itself when its
 * last source ends (see releaseWhenDone).
 */
import type { SoundId, SurfaceType } from '../core/types';
import {
  type AudioGraph,
  type NoiseColour,
  burstNoise,
  filter,
  gain,
  osc,
  panner,
  pluckEnv,
  rand,
  releaseWhenDone,
  semitones,
  swellEnv,
} from './graph';
import type { TickKind } from './presets';
import { sandStepBuffer } from './sandStep';

interface Shot {
  readonly g: AudioGraph;
  /** Everything in the shot feeds this node. */
  readonly out: GainNode;
  readonly pan: StereoPannerNode;
  readonly nodes: AudioNode[];
  readonly sources: AudioScheduledSourceNode[];
}

function open(g: AudioGraph, bus: GainNode, volume: number, pan: number, wet: number): Shot {
  const out = gain(g, volume);
  const p = panner(g, pan);
  out.connect(p);
  p.connect(bus);
  const nodes: AudioNode[] = [out, p];
  if (wet > 0) {
    const send = gain(g, wet);
    p.connect(send);
    send.connect(g.sfxVerb);
    nodes.push(send);
  }
  return { g, out, pan: p, nodes, sources: [] };
}

function close(shot: Shot): void {
  releaseWhenDone(shot.sources, shot.nodes);
}

/** Oscillator → its own amp (gain 0) → target. Caller shapes `amp.gain`. */
function tone(
  shot: Shot,
  type: OscillatorType,
  frequency: number,
  start: number,
  stop: number,
  target: AudioNode = shot.out,
  detune = 0,
): { osc: OscillatorNode; amp: GainNode } {
  const o = osc(shot.g, type, frequency, detune);
  const amp = gain(shot.g, 0);
  o.connect(amp);
  amp.connect(target);
  o.start(start);
  o.stop(stop);
  shot.sources.push(o);
  shot.nodes.push(amp);
  return { osc: o, amp };
}

/** Noise → filters (in series) → its own amp (gain 0) → target. Caller shapes the returned amp. */
function noise(
  shot: Shot,
  colour: NoiseColour,
  start: number,
  stop: number,
  filters: readonly BiquadFilterNode[],
  target: AudioNode = shot.out,
  rate = 1,
): GainNode {
  const source = burstNoise(shot.g, colour, start, stop, rate);
  let node: AudioNode = source;
  for (const f of filters) {
    node.connect(f);
    node = f;
    shot.nodes.push(f);
  }
  const amp = gain(shot.g, 0);
  node.connect(amp);
  amp.connect(target);
  shot.sources.push(source);
  shot.nodes.push(amp);
  return amp;
}

/** A plucked sine partial: the smallest useful building block. */
function ping(shot: Shot, frequency: number, t: number, peak: number, decay: number, attack = 0.004): void {
  const end = t + attack + decay + 0.03;
  const { amp } = tone(shot, 'sine', frequency, t, end);
  pluckEnv(amp.gain, t, peak, attack, decay);
}

/** Anchors a param at its current value at `from`, then ramps to `to` by `at` (ramps need a starting event). */
function glide(param: AudioParam, from: number, kind: 'exp' | 'lin', to: number, at: number): void {
  param.setValueAtTime(param.value, from);
  if (kind === 'exp') param.exponentialRampToValueAtTime(to, at);
  else param.linearRampToValueAtTime(to, at);
}

export interface ShotOptions {
  /** 0..1+ linear volume. */
  volume: number;
  /** -1..1 */
  pan: number;
  /** Musical root of the current chapter in Hz (tonal one-shots tune themselves to it). */
  root: number;
  /** Transposition in semitones relative to the sound's natural pitch (melodies, chords). Default 0. */
  pitch?: number;
}

// ---------------------------------------------------------------- SoundIds

export function playOneShot(g: AudioGraph, id: SoundId, options: ShotOptions): void {
  const t = g.ac.currentTime + 0.012;
  // Transposition: every tonal sound derives its frequencies from `root` or from `k`.
  const pitch = options.pitch !== undefined && Number.isFinite(options.pitch) ? options.pitch : 0;
  const k = semitones(pitch < -36 ? -36 : pitch > 36 ? 36 : pitch);
  const o: Tuned = { volume: options.volume, pan: options.pan, root: options.root * k, k };
  switch (id) {
    case 'interact':
      interact(g, t, o);
      break;
    case 'resonate':
      resonate(g, t, o);
      break;
    case 'gust':
      gust(g, t, o);
      break;
    case 'cloth-snap':
      clothSnap(g, t, o);
      break;
    case 'cloth-release':
      clothRelease(g, t, o);
      break;
    case 'reveal':
      reveal(g, t, o);
      break;
    case 'chime':
      chime(g, t, o);
      break;
    case 'metal-creak':
      metalCreak(g, t, o.volume, o.pan, o.k);
      break;
    case 'ui-move':
      uiMove(g, t, o);
      break;
    case 'ui-select':
      uiSelect(g, t, o);
      break;
    case 'stone-grind':
      stoneGrind(g, t, o);
      break;
    case 'lamp':
      lamp(g, t, o);
      break;
    case 'door':
      door(g, t, o);
      break;
    case 'pipe':
      pipe(g, t, o);
      break;
    case 'vessel-wake':
      vesselWake(g, t, o);
      break;
    case 'launch':
      launch(g, t, o);
      break;
    case 'thunder':
      thunder(g, t, o);
      break;
    default: {
      // Compile-time proof that every SoundId has a voice.
      const unhandled: never = id;
      void unhandled;
    }
  }
}

/** Options after transposition: `root` is already shifted; `k` is the frequency ratio for untuned sounds. */
interface Tuned {
  volume: number;
  pan: number;
  root: number;
  k: number;
}

/** A soft touch: a small rising blip with a fingertip of noise. */
function interact(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 1.5, o.pan, 0.3);
  const a = tone(shot, 'sine', 587.3 * o.k, t, t + 0.3);
  glide(a.osc.frequency, t, 'exp', 784 * o.k, t + 0.07);
  pluckEnv(a.amp.gain, t, 0.15, 0.006, 0.18);
  ping(shot, 1174.7 * o.k, t + 0.02, 0.045, 0.24);
  const n = noise(shot, 'white', t, t + 0.08, [filter(g, 'bandpass', 2600, 1.2)]);
  pluckEnv(n.gain, t, 0.05, 0.002, 0.03);
  close(shot);
}

/**
 * The Listening Stones waking. A touch, then a deep bowed-stone fundamental
 * that slowly blooms upward through its harmonics while the ring of stones
 * answers one by one. ~7 s.
 */
function resonate(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.8, o.pan, 0.65);
  const f0 = o.root / 2;
  const total = 7.2;

  // Everything bowed passes through a lowpass that opens: the "bloom".
  const bloom = filter(g, 'lowpass', 320, 0.7);
  bloom.frequency.setValueAtTime(320, t);
  bloom.frequency.exponentialRampToValueAtTime(900, t + 1.6);
  bloom.frequency.exponentialRampToValueAtTime(4200, t + 4.6);
  bloom.frequency.exponentialRampToValueAtTime(1400, t + total);
  bloom.connect(shot.out);
  shot.nodes.push(bloom);

  // The touch: a low knock that sets the stone ringing.
  const knock = tone(shot, 'sine', f0 * 1.02, t, t + 2.2);
  glide(knock.osc.frequency, t, 'exp', f0, t + 0.25);
  pluckEnv(knock.amp.gain, t, 0.34, 0.018, 1.9);
  const thump = noise(shot, 'brown', t, t + 0.4, [filter(g, 'lowpass', 190, 0.7)]);
  pluckEnv(thump.gain, t, 0.5, 0.008, 0.3);

  // Bowed partials entering one after another, each a slowly beating pair.
  const partials = [1, 2, 3, 4, 5.02, 6, 8.03, 10.05];
  for (let i = 0; i < partials.length; i++) {
    const start = t + 0.2 + i * 0.5;
    const peak = 0.2 / (1 + i * 0.62);
    const attack = 1.5 - i * 0.06;
    const releaseAt = 4.3 + i * 0.12;
    const frequency = f0 * partials[i];
    const voices = i < 4 ? 2 : 1;
    for (let v = 0; v < voices; v++) {
      const part = tone(shot, i === 0 ? 'triangle' : 'sine', frequency, start, t + total + 0.1, bloom, v === 0 ? rand(-3, 3) : 0);
      if (v === 1) part.osc.frequency.value = frequency + rand(0.35, 0.9); // slow beating
      const level = peak / voices;
      part.amp.gain.setValueAtTime(0, start);
      part.amp.gain.linearRampToValueAtTime(level, start + attack);
      part.amp.gain.setValueAtTime(level, t + releaseAt);
      part.amp.gain.linearRampToValueAtTime(0, t + total);
    }
  }

  // Bow friction: narrow noise bands riding the harmonics.
  const bowA = noise(shot, 'pink', t, t + total, [filter(g, 'bandpass', f0 * 4, 16)], bloom);
  swellEnv(bowA.gain, t + 0.3, 0.5, 2.2, 1.6, 2.8);
  const bowB = noise(shot, 'pink', t + 1.2, t + total, [filter(g, 'bandpass', f0 * 6, 22)], bloom);
  swellEnv(bowB.gain, t + 1.2, 0.36, 2.2, 1.2, 2.4);
  const air = noise(shot, 'pink', t + 2, t + total, [filter(g, 'bandpass', f0 * 12, 9)], bloom);
  swellEnv(air.gain, t + 2, 0.12, 2, 0.8, 2.2);

  // The ring answers: seven soft tones, one per stone, walking around the listener.
  const answers = [12, 19, 24, 26, 31, 36, 38];
  for (let i = 0; i < answers.length; i++) {
    const at = t + 1.3 + i * 0.6 + rand(-0.05, 0.05);
    const frequency = f0 * semitones(answers[i]);
    const p = panner(g, Math.sin((i / answers.length) * Math.PI * 2 + 0.6) * 0.75);
    p.connect(shot.out);
    shot.nodes.push(p);
    const a = tone(shot, 'sine', frequency, at, at + 3.4, p);
    pluckEnv(a.amp.gain, at, 0.06, 0.12, 3.1);
    const b = tone(shot, 'sine', frequency * 2.005, at, at + 2.2, p);
    pluckEnv(b.amp.gain, at, 0.014, 0.1, 1.9);
  }
  close(shot);
}

/** A passing body of air: band-swept noise that crosses the stereo field. */
function gust(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume, o.pan, 0.14);
  const direction = Math.random() < 0.5 ? -1 : 1;
  shot.pan.pan.setValueAtTime(clampPan(o.pan - 0.55 * direction), t);
  shot.pan.pan.linearRampToValueAtTime(clampPan(o.pan + 0.55 * direction), t + 2.6);

  const band = filter(g, 'bandpass', 280, 0.9);
  band.frequency.setValueAtTime(280, t);
  band.frequency.exponentialRampToValueAtTime(rand(820, 1050), t + 0.95);
  band.frequency.exponentialRampToValueAtTime(360, t + 2.7);
  const body = noise(shot, 'pink', t, t + 2.9, [band]);
  swellEnv(body.gain, t, 0.55, 0.9, 0.15, 1.7);

  const low = noise(shot, 'brown', t, t + 2.9, [filter(g, 'lowpass', 220, 0.7)]);
  swellEnv(low.gain, t, 0.5, 1.1, 0.1, 1.6);

  const hiss = noise(shot, 'white', t + 0.3, t + 2.4, [filter(g, 'highpass', 3200, 0.7)]);
  swellEnv(hiss.gain, t + 0.3, 0.05, 0.6, 0.1, 1.2);
  close(shot);
}

/** Thunder a long way off, heard through blowing sand: no crack, only the roll, coming in three waves. */
function thunder(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume, o.pan, 0.4);
  const waves: readonly (readonly [number, number, number])[] = [[0, 1, 1.7], [rand(0.7, 1.1), 0.7, 2.1], [rand(1.9, 2.5), 0.42, 2.6]];
  for (const [at, peak, fall] of waves) {
    const from = t + at;
    const lid = filter(g, 'lowpass', 190, 0.6);
    lid.frequency.setValueAtTime(190, from);
    lid.frequency.exponentialRampToValueAtTime(62, from + fall);
    const roll = noise(shot, 'brown', from, from + fall + 0.4, [lid]);
    swellEnv(roll.gain, from, 1.25 * peak, 0.09, 0.1, fall);
  }
  const deep = tone(shot, 'sine', 47, t, t + 2.6);
  deep.osc.frequency.setValueAtTime(47, t);
  deep.osc.frequency.exponentialRampToValueAtTime(31, t + 2.4);
  swellEnv(deep.amp.gain, t, 0.35, 0.12, 0.2, 2);
  close(shot);
}

/** Fabric cracking taut as a gust takes it. */
function clothSnap(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume, o.pan, 0.12);
  const crack = noise(shot, 'white', t, t + 0.14, [filter(g, 'highpass', 1400, 0.7)]);
  pluckEnv(crack.gain, t, 0.5, 0.002, 0.075);
  const whump = noise(shot, 'pink', t, t + 0.25, [filter(g, 'bandpass', 320, 1)]);
  pluckEnv(whump.gain, t, 0.6, 0.004, 0.15);
  // Two after-flutters as the fabric settles into the stream.
  for (let i = 0; i < 2; i++) {
    const at = t + 0.09 + i * rand(0.06, 0.09);
    const flap = noise(shot, 'white', at, at + 0.1, [filter(g, 'bandpass', rand(1700, 2600), 0.8)]);
    pluckEnv(flap.gain, at, 0.18 - i * 0.07, 0.004, 0.05);
  }
  close(shot);
}

/** Fabric slipping free: an upward breath of air and the faintest sigh. */
function clothRelease(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume, o.pan, 0.32);
  const band = filter(g, 'bandpass', 700, 1.2);
  band.frequency.setValueAtTime(700, t);
  band.frequency.exponentialRampToValueAtTime(2600, t + 0.3);
  const air = noise(shot, 'pink', t, t + 0.5, [band]);
  swellEnv(air.gain, t, 0.42, 0.08, 0, 0.34);
  const sigh = tone(shot, 'sine', 660, t, t + 0.7);
  glide(sigh.osc.frequency, t, 'exp', 990, t + 0.35);
  pluckEnv(sigh.amp.gain, t, 0.035, 0.06, 0.55);
  close(shot);
}

/** A slow warm swell: the world showing you something. ~8 s. */
function reveal(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume, o.pan, 0.6);
  const total = 8;
  const warm = filter(g, 'lowpass', 340, 0.6);
  warm.frequency.setValueAtTime(340, t);
  warm.frequency.exponentialRampToValueAtTime(2200, t + 3.8);
  warm.frequency.exponentialRampToValueAtTime(520, t + total);
  warm.connect(shot.out);
  shot.nodes.push(warm);

  // Root, fifth, octave, ninth, a quiet major tenth, twelfth.
  const chord: readonly (readonly [number, number])[] = [
    [0, 1],
    [7, 0.8],
    [12, 0.7],
    [14, 0.5],
    [16, 0.3],
    [19, 0.4],
  ];
  for (let i = 0; i < chord.length; i++) {
    const [semi, level] = chord[i];
    const frequency = o.root * semitones(semi);
    const start = t + i * 0.22;
    const a = tone(shot, 'triangle', frequency, start, t + total + 0.1, warm, rand(-5, 5));
    swellEnv(a.amp.gain, start, 0.075 * level, 3, 1, total - 4 - i * 0.22);
    const b = tone(shot, 'sine', frequency * 2, start, t + total + 0.1, warm, rand(-6, 6));
    swellEnv(b.amp.gain, start, 0.03 * level, 3.4, 0.6, total - 4 - i * 0.22);
  }
  const air = noise(shot, 'pink', t, t + total, [filter(g, 'bandpass', 1300, 0.6)]);
  swellEnv(air.gain, t, 0.045, 3.2, 0.8, 3.6);
  close(shot);
}

/** A small glassy discovery tone: two notes, a fifth apart. */
function chime(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume, o.pan, 0.5);
  const base = o.root * 8;
  const notes: readonly (readonly [number, number, number])[] = [
    [base, 0, 1],
    [base * 1.5, 0.13, 0.7],
  ];
  for (const [frequency, delay, level] of notes) {
    const at = t + delay;
    ping(shot, frequency, at, 0.15 * level, 1.8, 0.003);
    ping(shot, frequency * 2.76, at, 0.045 * level, 0.9, 0.002);
    ping(shot, frequency * 5.4, at, 0.016 * level, 0.4, 0.002);
  }
  close(shot);
}

/** Stressed metal: a stick-slip groan through two hull resonances. */
function metalCreak(g: AudioGraph, t: number, volume: number, pan: number, k = 1): void {
  const shot = open(g, g.sfx, volume, pan, 0.4);
  const duration = rand(0.7, 1.25);
  const base = rand(62, 96) * k;

  const envelope = gain(g, 0);
  swellEnv(envelope.gain, t, 0.5, 0.09, duration - 0.4, 0.31);
  envelope.connect(shot.out);

  // Stick-slip: the friction rate slows as the groan runs out.
  const stutter = gain(g, 0.5);
  stutter.connect(envelope);
  const lfo = osc(g, 'square', rand(24, 34));
  glide(lfo.frequency, t, 'exp', rand(8, 12), t + duration);
  const depth = gain(g, 0.45);
  lfo.connect(depth);
  depth.connect(stutter.gain);
  lfo.start(t);
  lfo.stop(t + duration + 0.05);

  const saw = osc(g, 'sawtooth', base);
  saw.frequency.setValueAtTime(base, t);
  saw.frequency.linearRampToValueAtTime(base * rand(0.82, 0.9), t + duration * 0.6);
  saw.frequency.linearRampToValueAtTime(base * rand(1.02, 1.12), t + duration);
  const r1 = filter(g, 'bandpass', rand(520, 780) * k, 9);
  const r2 = filter(g, 'bandpass', rand(1500, 2300) * k, 12);
  const r2Level = gain(g, 0.6);
  saw.connect(r1);
  saw.connect(r2);
  r1.connect(stutter);
  r2.connect(r2Level);
  r2Level.connect(stutter);
  saw.start(t);
  saw.stop(t + duration + 0.05);

  shot.sources.push(lfo, saw);
  shot.nodes.push(envelope, stutter, depth, r1, r2, r2Level);

  // It ends with a tiny tink as the panel settles.
  ping(shot, rand(2200, 3400), t + duration * rand(0.75, 0.95), 0.03, 0.09, 0.002);
  close(shot);
}

function uiMove(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.ui, o.volume, o.pan, 0);
  ping(shot, 1046.5 * o.k, t, 0.07, 0.055, 0.003);
  ping(shot, 1568 * o.k, t, 0.018, 0.04, 0.003);
  close(shot);
}

function uiSelect(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.ui, o.volume, o.pan, 0.2);
  ping(shot, 784 * o.k, t, 0.06, 0.16, 0.004);
  ping(shot, 1174.7 * o.k, t + 0.075, 0.055, 0.34, 0.004);
  ping(shot, 2349.3 * o.k, t + 0.075, 0.008, 0.2, 0.004);
  close(shot);
}

// ------------------------------------------------- later-chapter one-shots

/** Heavy stone sliding / a mechanism turning: low gritty noise with a slow pitch drift. ~2.6 s. */
function stoneGrind(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.5, o.pan, 0.35);
  const total = 2.6;
  const k = o.k;

  const envelope = gain(g, 0);
  swellEnv(envelope.gain, t, 1, 0.28, 1.55, 0.7);
  envelope.connect(shot.out);

  // Grit: the slab catches and slips many times a second, slowing as it seats.
  const grit = gain(g, 0.62);
  grit.connect(envelope);
  const slip = osc(g, 'sawtooth', rand(15, 21));
  glide(slip.frequency, t, 'exp', rand(6, 9), t + total);
  const slipDepth = gain(g, 0.34);
  slip.connect(slipDepth);
  slipDepth.connect(grit.gain);
  const wobble = osc(g, 'sine', rand(2.3, 3.4));
  const wobbleDepth = gain(g, 0.16);
  wobble.connect(wobbleDepth);
  wobbleDepth.connect(grit.gain);
  slip.start(t);
  wobble.start(t);
  slip.stop(t + total + 0.05);
  wobble.stop(t + total + 0.05);
  shot.sources.push(slip, wobble);
  shot.nodes.push(envelope, grit, slipDepth, wobbleDepth);

  // Two body resonances that drift slowly downward — mass moving.
  const lowBand = filter(g, 'bandpass', 118 * k, 2.6);
  glide(lowBand.frequency, t, 'exp', 82 * k, t + total);
  const low = noise(shot, 'brown', t, t + total, [lowBand], grit);
  low.gain.setValueAtTime(2.6, t);
  const midBand = filter(g, 'bandpass', 430 * k, 3.4);
  glide(midBand.frequency, t, 'exp', 300 * k, t + total);
  const mid = noise(shot, 'pink', t, t + total, [midBand], grit);
  mid.gain.setValueAtTime(0.75, t);
  // Sand and chips dragged along under the slab.
  const scrape = noise(shot, 'white', t, t + total, [filter(g, 'bandpass', 2400 * k, 0.9)], grit);
  scrape.gain.setValueAtTime(0.07, t);
  // The weight itself.
  const mass = tone(shot, 'sine', 52 * k, t, t + total + 0.05, envelope);
  glide(mass.osc.frequency, t, 'exp', 40 * k, t + total);
  mass.amp.gain.setValueAtTime(0.3, t);

  // It seats with a dull knock.
  const knockAt = t + total - 0.42;
  const knock = tone(shot, 'sine', 74 * k, knockAt, knockAt + 0.6);
  glide(knock.osc.frequency, knockAt, 'exp', 46 * k, knockAt + 0.18);
  pluckEnv(knock.amp.gain, knockAt, 0.5, 0.006, 0.45);
  const clack = noise(shot, 'pink', knockAt, knockAt + 0.12, [filter(g, 'bandpass', 620 * k, 1.4)]);
  pluckEnv(clack.gain, knockAt, 0.4, 0.003, 0.07);
  close(shot);
}

/** A small warm light igniting: a soft, pitched, bell-like bloom. ~1.6 s. Made to be played as a melody. */
function lamp(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.85, o.pan, 0.5);
  const f = o.root * 4;
  // Rounded attack rather than a strike: the note "catches" like a flame.
  const partials: readonly (readonly [number, number, number, number])[] = [
    [1, 0.17, 0.035, 1.45],
    [2, 0.05, 0.03, 0.95],
    [3.01, 0.022, 0.02, 0.6],
    [4.2, 0.008, 0.012, 0.32],
  ];
  for (const [ratio, peak, attack, decay] of partials) {
    if (f * ratio > 12000) continue;
    ping(shot, f * ratio, t, peak, decay, attack);
  }
  // Warmth underneath, an octave down, arriving a moment late.
  ping(shot, f / 2, t + 0.02, 0.05, 1.0, 0.09);
  // The faintest breath of ignition.
  const breath = noise(shot, 'pink', t, t + 0.2, [filter(g, 'bandpass', Math.min(9000, f * 4), 1.2)]);
  pluckEnv(breath.gain, t, 0.035, 0.01, 0.1);
  close(shot);
}

/** A great door opening: a deep groan, air equalising through the gap, and the leaf coming to rest. ~4.2 s. */
function door(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.5, o.pan, 0.6);
  const total = 4.2;
  const k = o.k;

  // The groan: a very low reed driving two large resonances.
  const envelope = gain(g, 0);
  swellEnv(envelope.gain, t, 1, 0.45, 2.1, 1.2);
  envelope.connect(shot.out);
  const stick = gain(g, 0.7);
  stick.connect(envelope);
  const slip = osc(g, 'triangle', rand(10, 13));
  glide(slip.frequency, t, 'exp', rand(4, 5.5), t + 3.6);
  const slipDepth = gain(g, 0.26);
  slip.connect(slipDepth);
  slipDepth.connect(stick.gain);
  slip.start(t);
  slip.stop(t + total);
  const base = rand(41, 49) * k;
  const reed = osc(g, 'sawtooth', base);
  reed.frequency.setValueAtTime(base, t);
  reed.frequency.linearRampToValueAtTime(base * 0.86, t + 2.2);
  reed.frequency.linearRampToValueAtTime(base * 0.95, t + 3.7);
  const bodyA = filter(g, 'bandpass', 132 * k, 5);
  const bodyB = filter(g, 'bandpass', 318 * k, 7);
  const bodyBLevel = gain(g, 0.5);
  const reedLevel = gain(g, 0.9);
  reed.connect(reedLevel);
  reedLevel.connect(bodyA);
  reedLevel.connect(bodyB);
  bodyA.connect(stick);
  bodyB.connect(bodyBLevel);
  bodyBLevel.connect(stick);
  reed.start(t);
  reed.stop(t + total);
  shot.sources.push(slip, reed);
  shot.nodes.push(envelope, stick, slipDepth, reedLevel, bodyA, bodyB, bodyBLevel);

  // Stone on stone under the groan.
  const drag = noise(shot, 'brown', t, t + 3.8, [filter(g, 'bandpass', 150 * k, 1.8)], envelope);
  drag.gain.setValueAtTime(1.5, t);
  const sub = tone(shot, 'sine', 43 * k, t, t + total, envelope);
  sub.amp.gain.setValueAtTime(0.26, t);

  // Air release: the pressure of a sealed place letting go.
  const breathBand = filter(g, 'bandpass', 2600, 0.5);
  breathBand.frequency.setValueAtTime(2600, t + 0.9);
  breathBand.frequency.exponentialRampToValueAtTime(700, t + total);
  const breath = noise(shot, 'pink', t + 0.9, t + total, [breathBand]);
  swellEnv(breath.gain, t + 0.9, 0.34, 0.55, 0.5, 2.2);
  const hiss = noise(shot, 'white', t + 0.9, t + 3.2, [filter(g, 'highpass', 4200, 0.7)]);
  swellEnv(hiss.gain, t + 0.9, 0.03, 0.4, 0.2, 1.6);

  // The leaf reaches its stop.
  const restAt = t + 3.25;
  const boom = tone(shot, 'sine', 58 * k, restAt, restAt + 1);
  glide(boom.osc.frequency, restAt, 'exp', 36 * k, restAt + 0.3);
  pluckEnv(boom.amp.gain, restAt, 0.5, 0.01, 0.85);
  const thud = noise(shot, 'brown', restAt, restAt + 0.3, [filter(g, 'lowpass', 260, 0.7)]);
  pluckEnv(thud.gain, restAt, 0.7, 0.006, 0.22);
  close(shot);
}

/** One breathy organ-pipe / flute-stone note: air first, then the tone speaks. ~3 s. Pitched. */
function pipe(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.55, o.pan, 0.5);
  const f = o.root * 2;
  const total = 3;
  const speak = 0.14;

  const body = gain(g, 0);
  body.gain.setValueAtTime(0, t);
  body.gain.linearRampToValueAtTime(1, t + speak);
  body.gain.setValueAtTime(1, t + 1.7);
  body.gain.linearRampToValueAtTime(0, t + total);
  body.connect(shot.out);
  shot.nodes.push(body);

  // A stopped pipe: strong fundamental, odd harmonics, a little second.
  const harmonics: readonly (readonly [number, number])[] = [
    [1, 0.15],
    [2, 0.022],
    [3, 0.036],
    [5, 0.009],
  ];
  for (const [ratio, level] of harmonics) {
    if (f * ratio > 11000) continue;
    const h = tone(shot, 'sine', f * ratio, t, t + total + 0.05, body);
    // The note scoops up into pitch as the air column settles.
    h.osc.detune.setValueAtTime(-28, t);
    h.osc.detune.linearRampToValueAtTime(0, t + speak * 1.2);
    h.amp.gain.setValueAtTime(level, t);
  }
  // Slow breath-pressure wavering.
  const waver = osc(g, 'sine', rand(4.2, 5));
  const waverDepth = gain(g, 0);
  waverDepth.gain.setValueAtTime(0, t + 0.5);
  waverDepth.gain.linearRampToValueAtTime(0.07, t + 1.4);
  waver.connect(waverDepth);
  waverDepth.connect(body.gain);
  waver.start(t);
  waver.stop(t + total + 0.05);
  shot.sources.push(waver);
  shot.nodes.push(waverDepth);

  // Air: a chiff at the mouth, then breath riding the note.
  const chiff = noise(shot, 'white', t, t + 0.25, [filter(g, 'bandpass', Math.min(9000, f * 5), 1.5)]);
  pluckEnv(chiff.gain, t, 0.09, 0.012, 0.13);
  const breath = noise(shot, 'pink', t, t + total, [filter(g, 'bandpass', Math.min(8000, f * 2), 2.4)]);
  swellEnv(breath.gain, t, 0.3, 0.07, 1.6, 1.25);
  const airy = noise(shot, 'white', t, t + total, [filter(g, 'highpass', 3000, 0.7)]);
  swellEnv(airy.gain, t, 0.012, 0.08, 1.5, 1.3);
  close(shot);
}

/**
 * The vessel coming alive: a harmonic stack that climbs out of a sub pulse and
 * opens upward into light. Awe, not menace — every partial belongs to one
 * major-flavoured overtone series. ~8.5 s.
 */
function vesselWake(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.62, o.pan, 0.65);
  const total = 8.5;
  const f0 = o.root / 2;
  /** The whole stack leans upward into pitch over the first five seconds. */
  const riseFrom = 0.944; // one semitone flat
  const riseEnd = t + 5.2;

  const open1 = filter(g, 'lowpass', 220, 0.6);
  open1.frequency.setValueAtTime(220, t);
  open1.frequency.exponentialRampToValueAtTime(900, t + 3);
  open1.frequency.exponentialRampToValueAtTime(6200, t + 6);
  open1.frequency.exponentialRampToValueAtTime(2400, t + total);
  open1.connect(shot.out);
  shot.nodes.push(open1);

  // Sub pulse: a slow heartbeat that quickens, then dissolves into the swell.
  const pulse = gain(g, 0.5);
  pulse.connect(shot.out);
  const beat = osc(g, 'sine', 0.9);
  glide(beat.frequency, t, 'exp', 2.4, t + 5.5);
  const beatDepth = gain(g, 0.5);
  beat.connect(beatDepth);
  beatDepth.connect(pulse.gain);
  beat.start(t);
  beat.stop(t + total);
  shot.sources.push(beat);
  shot.nodes.push(pulse, beatDepth);
  const sub = tone(shot, 'sine', f0, t, t + total, pulse);
  swellEnv(sub.amp.gain, t, 0.36, 1.2, 3.6, 2.6);
  const subOctave = tone(shot, 'sine', f0 * 2, t, t + total, pulse);
  swellEnv(subOctave.amp.gain, t, 0.12, 1.6, 3.4, 2.6);

  // The overtone series, entering from the bottom up.
  const partials = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12];
  for (let i = 0; i < partials.length; i++) {
    const start = t + 0.5 + i * 0.46;
    const frequency = f0 * partials[i];
    const peak = 0.15 / (1 + i * 0.5);
    for (let v = 0; v < 2; v++) {
      const part = tone(shot, i < 2 ? 'triangle' : 'sine', frequency, start, t + total + 0.1, open1, v === 0 ? -4 : 5);
      part.osc.frequency.setValueAtTime(frequency * riseFrom, start);
      part.osc.frequency.exponentialRampToValueAtTime(frequency, Math.max(start + 0.5, riseEnd));
      const level = peak / 2;
      part.amp.gain.setValueAtTime(0, start);
      part.amp.gain.linearRampToValueAtTime(level, Math.min(start + 2.6, t + 6));
      part.amp.gain.setValueAtTime(level, t + 6.3);
      part.amp.gain.linearRampToValueAtTime(0, t + total);
    }
  }

  // Air moving through it for the first time in an age.
  const airBand = filter(g, 'bandpass', 380, 0.8);
  airBand.frequency.setValueAtTime(380, t);
  airBand.frequency.exponentialRampToValueAtTime(3400, t + 6);
  const air = noise(shot, 'pink', t, t + total, [airBand]);
  swellEnv(air.gain, t, 0.16, 5.2, 0.8, 2.4);

  // Lights along the hull: high clear tones at the crest.
  const lights = [24, 28, 31, 36, 40];
  for (let i = 0; i < lights.length; i++) {
    const at = t + 4.6 + i * 0.36;
    const frequency = f0 * semitones(lights[i]) * 2;
    if (frequency > 9000) continue;
    const p = panner(g, (i % 2 === 0 ? -1 : 1) * (0.25 + i * 0.12));
    p.connect(shot.out);
    shot.nodes.push(p);
    const a = tone(shot, 'sine', frequency, at, at + 2.9, p);
    pluckEnv(a.amp.gain, at, 0.05, 0.06, 2.7);
  }
  close(shot);
}

/** Departure: a long rising roar of wind and tone that climbs, thins, and leaves silence behind. ~10.5 s. */
function launch(g: AudioGraph, t: number, o: Tuned): void {
  const shot = open(g, g.sfx, o.volume * 0.62, o.pan, 0.5);
  const total = 10.5;
  const k = o.k;

  // Everything passes through a highpass that rises at the end: the sound thins out as it goes.
  const thin = filter(g, 'highpass', 30, 0.5);
  thin.frequency.setValueAtTime(30, t);
  thin.frequency.setValueAtTime(30, t + 4.2);
  thin.frequency.exponentialRampToValueAtTime(380, t + 7);
  thin.frequency.exponentialRampToValueAtTime(3600, t + total);
  thin.connect(shot.out);
  shot.nodes.push(thin);

  // Ground roar: felt first.
  const roarCut = filter(g, 'lowpass', 140, 0.7);
  roarCut.frequency.setValueAtTime(140, t);
  roarCut.frequency.exponentialRampToValueAtTime(520, t + 4);
  const roar = noise(shot, 'brown', t, t + 7.5, [roarCut], thin);
  swellEnv(roar.gain, t, 1.3, 2.8, 0.9, 3.4);

  // The wind, climbing.
  const windBand = filter(g, 'bandpass', 210, 0.8);
  windBand.frequency.setValueAtTime(210, t);
  windBand.frequency.exponentialRampToValueAtTime(1500, t + 4.5);
  windBand.frequency.exponentialRampToValueAtTime(5200, t + total);
  const wind = noise(shot, 'pink', t, t + total, [windBand], thin);
  swellEnv(wind.gain, t, 0.85, 3.6, 0.7, 6.1);
  const hiss = noise(shot, 'white', t + 2, t + total, [filter(g, 'highpass', 4500, 0.7)], thin);
  swellEnv(hiss.gain, t + 2, 0.05, 2.5, 0.5, 5.4);

  // The vessel's own voice: an open fifth rising a full octave, warm at first, then only a thread.
  const voiceCut = filter(g, 'lowpass', 500, 0.6);
  voiceCut.frequency.setValueAtTime(500, t);
  voiceCut.frequency.exponentialRampToValueAtTime(3800, t + 5.5);
  voiceCut.connect(thin);
  shot.nodes.push(voiceCut);
  const chord: readonly (readonly [number, number])[] = [
    [0, 1],
    [7, 0.7],
    [12, 0.6],
    [16, 0.28],
  ];
  for (const [semi, level] of chord) {
    const frequency = (o.root / 2) * semitones(semi);
    for (let v = 0; v < 2; v++) {
      const voice = tone(shot, v === 0 ? 'triangle' : 'sine', frequency, t, t + total + 0.1, voiceCut, v === 0 ? -6 : 6);
      voice.osc.frequency.setValueAtTime(frequency, t);
      voice.osc.frequency.setValueAtTime(frequency, t + 1.2);
      voice.osc.frequency.exponentialRampToValueAtTime(frequency * 2, t + 8.5);
      swellEnv(voice.amp.gain, t, 0.07 * level, 3.2, 1.2, 5.2);
    }
  }
  // The last thing heard: one high, clear line going up out of hearing.
  const line = tone(shot, 'sine', o.root * 4, t + 3, t + total + 0.1, thin);
  line.osc.frequency.setValueAtTime(o.root * 4, t + 3);
  line.osc.frequency.exponentialRampToValueAtTime(o.root * 12, t + total);
  swellEnv(line.amp.gain, t + 3, 0.035, 3, 1, total - 7 - 0.05);
  // k keeps the untuned layers in step with a transposed call.
  if (k !== 1) {
    roarCut.detune.setValueAtTime(1200 * Math.log2(k), t);
    windBand.detune.setValueAtTime(1200 * Math.log2(k), t);
  }
  close(shot);
}

const clampPan = (pan: number): number => (pan < -1 ? -1 : pan > 1 ? 1 : pan);

// --------------------------------------------------------------- footsteps

/** Per-surface trim so every surface sits at the same perceived level. */
const FOOT_LEVEL: Record<SurfaceType, number> = { sand: 1.75, stone: 2.6, metal: 1.7, grass: 1.4 };

export function playFootstep(g: AudioGraph, surface: SurfaceType, intensity: number, pan: number): void {
  const t = g.ac.currentTime + 0.005;
  const drive = intensity < 0 ? 0 : intensity > 1 ? 1 : intensity;
  const volume = (0.4 + 0.6 * drive) * rand(0.78, 1.08) * FOOT_LEVEL[surface];
  const pitch = rand(0.88, 1.14);
  const shot = open(g, g.sfx, volume, pan, 0.05);

  switch (surface) {
    case 'sand': {
      const source = g.ac.createBufferSource();
      source.buffer = sandStepBuffer(g.ac, drive > 0.8);
      source.playbackRate.value = rand(0.94, 1.06);
      source.connect(shot.out);
      source.start(t);
      shot.sources.push(source);
      break;
    }
    case 'stone': {
      // Dry tap with a little grit under the sole.
      const tap = noise(shot, 'white', t, t + 0.09, [filter(g, 'bandpass', 1900 * pitch, 1.6)]);
      pluckEnv(tap.gain, t, 0.42, 0.002, 0.045);
      const heel = tone(shot, 'sine', 190 * pitch, t, t + 0.08);
      glide(heel.osc.frequency, t, 'exp', 115, t + 0.05);
      pluckEnv(heel.amp.gain, t, 0.13, 0.002, 0.05);
      const grit = noise(shot, 'white', t + 0.015, t + 0.14, [filter(g, 'highpass', 4200, 0.7)]);
      pluckEnv(grit.gain, t + 0.015, 0.04, 0.006, 0.09);
      break;
    }
    case 'metal': {
      // Dull ring: a damped plate, not a bell.
      const dull = filter(g, 'lowpass', 2300, 0.6);
      dull.connect(shot.out);
      shot.nodes.push(dull);
      const base = rand(255, 325);
      const partials: readonly (readonly [number, number, number])[] = [
        [1, 0.1, 0.28],
        [1.83, 0.06, 0.21],
        [2.71, 0.04, 0.15],
        [4.1, 0.02, 0.08],
      ];
      for (const [ratio, peak, decay] of partials) {
        const p = tone(shot, 'sine', base * ratio, t, t + decay + 0.05, dull);
        pluckEnv(p.amp.gain, t, peak, 0.003, decay);
      }
      const thud = noise(shot, 'pink', t, t + 0.08, [filter(g, 'bandpass', 850 * pitch, 1)]);
      pluckEnv(thud.gain, t, 0.3, 0.002, 0.035);
      break;
    }
    case 'grass': {
      // Brushy: two soft swishes of stems against the leg.
      const band = filter(g, 'bandpass', 3400 * pitch, 0.6);
      const swish = noise(shot, 'white', t, t + 0.32, [band]);
      const a = swish.gain;
      a.setValueAtTime(0, t);
      a.linearRampToValueAtTime(0.16, t + 0.03);
      a.linearRampToValueAtTime(0.05, t + 0.09);
      a.linearRampToValueAtTime(0.1, t + 0.13);
      a.linearRampToValueAtTime(0, t + 0.29);
      const foot = noise(shot, 'pink', t, t + 0.14, [filter(g, 'lowpass', 520, 0.7)]);
      pluckEnv(foot.gain, t, 0.22, 0.008, 0.09);
      break;
    }
  }
  close(shot);
}

// ------------------------------------------------------- ambience incidentals

export function playTick(g: AudioGraph, kind: TickKind, level: number, pan: number, root: number): void {
  const t = g.ac.currentTime + 0.02;
  switch (kind) {
    case 'metal': {
      // The wreck cooling: bright little pings, now and then a tired creak.
      if (Math.random() < 0.14) {
        metalCreak(g, t, level * 0.6, pan);
        return;
      }
      const shot = open(g, g.sfx, level * 2.2, pan, 0.45);
      const count = Math.random() < 0.3 ? 2 : 1;
      let at = t;
      for (let i = 0; i < count; i++) {
        const frequency = rand(2100, 4800);
        const peak = 0.05 / (1 + i);
        ping(shot, frequency, at, peak, rand(0.04, 0.13), 0.001);
        ping(shot, frequency * 1.47, at, peak * 0.4, 0.05, 0.001);
        const click = noise(shot, 'white', at, at + 0.03, [filter(g, 'bandpass', frequency, 6)]);
        pluckEnv(click.gain, at, peak * 1.2, 0.001, 0.012);
        at += rand(0.09, 0.32);
      }
      close(shot);
      return;
    }
    case 'pebble': {
      // A few stones letting go somewhere up the wall.
      const shot = open(g, g.sfx, level * 3, pan, 0.6);
      const count = 2 + Math.floor(Math.random() * 3);
      let at = t;
      for (let i = 0; i < count; i++) {
        const clack = noise(shot, 'white', at, at + 0.06, [filter(g, 'bandpass', rand(1100, 2600), 3.5)]);
        pluckEnv(clack.gain, at, 0.16 / (1 + i * 0.6), 0.002, 0.03);
        at += rand(0.07, 0.26);
      }
      close(shot);
      return;
    }
    case 'drip': {
      // Something small falling in a very large room.
      const shot = open(g, g.sfx, level * 2, pan, 0.9);
      const frequency = rand(850, 1500);
      const d = tone(shot, 'sine', frequency, t, t + 0.25);
      glide(d.osc.frequency, t, 'exp', frequency * 1.28, t + 0.045);
      pluckEnv(d.amp.gain, t, 0.06, 0.003, 0.14);
      close(shot);
      return;
    }
    case 'groan': {
      // A far structure shifting in the fog.
      const shot = open(g, g.sfx, level, pan, 0.7);
      const base = rand(46, 68);
      const body = filter(g, 'bandpass', rand(150, 210), 6);
      body.connect(shot.out);
      shot.nodes.push(body);
      const a = tone(shot, 'sawtooth', base, t, t + 2.8, body);
      glide(a.osc.frequency, t, 'lin', base * 0.93, t + 2.6);
      swellEnv(a.amp.gain, t, 0.3, 0.9, 0.2, 1.6);
      close(shot);
      return;
    }
    case 'rustle': {
      // A swathe of stems leaning over together.
      const shot = open(g, g.sfx, level, pan, 0.1);
      shot.pan.pan.setValueAtTime(pan, t);
      shot.pan.pan.linearRampToValueAtTime(clampPan(pan + rand(-0.6, 0.6)), t + 1);
      const swish = noise(shot, 'white', t, t + 1.1, [filter(g, 'bandpass', rand(3400, 5200), 0.5)]);
      swellEnv(swish.gain, t, 0.06, 0.3, 0.1, 0.6);
      close(shot);
      return;
    }
    case 'pulse': {
      // The structure breathing: a slow, soft pressure wave.
      const shot = open(g, g.sfx, level, pan * 0.3, 0.6);
      const frequency = (root / 2) * (Math.random() < 0.5 ? 1 : 1.5);
      const a = tone(shot, 'sine', frequency, t, t + 3);
      swellEnv(a.amp.gain, t, 0.16, 0.7, 0.2, 1.9);
      const b = tone(shot, 'sine', frequency * 3, t, t + 3);
      swellEnv(b.amp.gain, t, 0.016, 0.9, 0.1, 1.6);
      close(shot);
      return;
    }
    case 'glint': {
      // A high, clear mote of tone in the rising air.
      const shot = open(g, g.sfx, level, pan, 0.8);
      const steps = [0, 7, 12, 14, 19];
      const frequency = root * 4 * semitones(steps[Math.floor(Math.random() * steps.length)]);
      ping(shot, frequency, t, 0.045, 1.5, 0.02);
      ping(shot, frequency * 2, t, 0.01, 0.8, 0.02);
      close(shot);
      return;
    }
  }
}
