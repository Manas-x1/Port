/**
 * The players who join the score. The first chapter has only the pads and the bells; every chapter after it brings
 * one more instrument and keeps the ones before. They share one theme. It asks, it reaches, and only in the last
 * chapter does it come home.
 *
 * Every note is a self-releasing one-shot on the audio clock. All notes of one chapter go through one bus, so a new
 * chapter can let the old one's last notes fade instead of cutting them.
 * OWNER: Audio & UI. Everything is synthesised.
 */
import { type AudioGraph, approach, burstNoise, filter, gain, osc, panner, pluckEnv, rand, releaseWhenDone, semitones } from './graph';
import type { Player, ScorePart } from './presets';

/** [scale degree, beats] */
type Line = readonly (readonly [number, number])[];
const ASK: Line = [[1, 2], [5, 3], [4, 1], [2, 4.5]];
const REACH: Line = [[1, 1], [5, 2], [7, 1], [6, 5]];
const HOME: Line = [[8, 2], [7, 1], [5, 2], [3, 1], [2, 2], [1, 6]];

const smooth = (a: number, b: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How loud each one is, how far to the side it stands, how much hall it gets, and how loud the music must be before it joins. */
const SEAT: Record<Player, { level: number; pan: number; hall: number; from: number }> = {
  flute: { level: 0.055, pan: -0.3, hall: 0.8, from: 0.28 },
  cello: { level: 0.17, pan: 0.32, hall: 0.55, from: 0.32 },
  piano: { level: 0.2, pan: -0.12, hall: 0.6, from: 0.3 },
  voices: { level: 0.19, pan: 0.1, hall: 0.95, from: 0.4 },
  drum: { level: 0.3, pan: 0, hall: 0.5, from: 0.36 },
  violins: { level: 0.12, pan: -0.2, hall: 0.85, from: 0.45 },
};

export class Players {
  private part: ScorePart | null = null;
  private root = 146.83;
  private bus: GainNode | null = null;
  private readonly seats = new Map<Player, GainNode>();
  private readonly timers = new Map<Player, number>();
  private themeTimer = 12;
  /** While the theme sounds, the others only hold long notes. */
  private themeLeft = 0;

  /** `bell` plucks the engine's own bell voice; `home` brings the pads back to the first chord and holds them there. */
  constructor(
    private readonly g: AudioGraph,
    private readonly bell: (frequency: number, at: number, velocity: number) => void,
    private readonly home: (seconds: number) => void,
  ) {}

  setPart(part: ScorePart | null, root: number): void {
    const now = this.g.ac.currentTime;
    const old = this.bus;
    if (old) {
      approach(old.gain, 0, now, 0.7);
      const seats = [...this.seats.values()];
      setTimeout(() => [old, ...seats].forEach((n) => n.disconnect()), 6000);
    }
    this.bus = null;
    this.seats.clear();
    this.timers.clear();
    this.part = part;
    this.root = root;
    this.themeTimer = rand(9, 13);
    this.themeLeft = 0;
    if (!part) return;
    this.bus = gain(this.g, 1);
    this.bus.connect(this.g.music);
    for (const player of part.players) {
      const s = SEAT[player];
      const seat = gain(this.g, 0);
      const place = panner(this.g, s.pan);
      const hall = gain(this.g, s.hall);
      seat.connect(place);
      place.connect(this.bus);
      place.connect(hall);
      hall.connect(this.g.musicVerb);
      this.seats.set(player, seat);
      this.timers.set(player, rand(2, 9));
    }
  }

  update(now: number, dt: number, level: number, chord: readonly number[]): void {
    const part = this.part;
    if (!part) return;
    for (const [player, seat] of this.seats) {
      const s = SEAT[player];
      const newest = player === part.players[part.players.length - 1];
      approach(seat.gain, s.level * smooth(s.from, s.from + 0.3, level) * (newest || player === part.lead ? 1 : 0.62), now, 0.8);
    }
    this.themeLeft = Math.max(0, this.themeLeft - dt);
    if (level > 0.42) {
      this.themeTimer -= dt;
      if (this.themeTimer <= 0) {
        const length = this.theme(now + 4.6, part);
        this.themeLeft = length + 5;
        this.themeTimer = this.themeLeft + rand(16, 28);
        this.home(length + 7);
      }
    }
    for (const [player, left] of this.timers) {
      if (level < SEAT[player].from) continue;
      const next = left - dt;
      this.timers.set(player, next > 0 ? next : this.accompany(player, now + 0.08, level, chord));
    }
  }

  // ------------------------------------------------------------- what is played

  /** Returns its length in seconds. */
  private theme(at: number, part: ScorePart): number {
    const lines = part.whole ? [ASK, REACH, HOME] : part.players.length === 0 ? [ASK] : [ASK, REACH];
    let t = at;
    for (const line of lines) {
      for (const [degree, beats] of line) {
        const length = beats * part.beat;
        const f = this.pitch(degree);
        const v = degree === 1 ? 0.8 : 1;
        for (const [who, octave] of part.carry) this.note(who, f * octave, t, length, v);
        t += length;
      }
      t += part.beat * 0.6;
    }
    return t - at;
  }

  /** What each one does when the theme is somebody else's. Returns seconds until its next entry. */
  private accompany(player: Player, at: number, level: number, chord: readonly number[]): number {
    const part = this.part as ScorePart;
    const busy = this.themeLeft > 0;
    const carries = part.carry.some(([who]) => who === player);
    if (busy && carries) return this.themeLeft + rand(3, 7);
    const tone = (i: number, octave = 1): number => this.root * semitones(chord[i]) * octave;
    switch (player) {
      case 'flute': {
        // two or three notes, thrown away over its shoulder
        if (busy) return 4;
        const start = Math.floor(rand(4, 7));
        const n = Math.random() < 0.5 ? 2 : 3;
        for (let i = 0; i < n; i++) this.note('flute', this.pitch(start - i) * 2, at + i * part.beat * 0.85, part.beat * (i === n - 1 ? 2.6 : 0.8), 0.6);
        return rand(13, 22);
      }
      case 'cello': {
        const length = rand(6, 9);
        this.note('cello', this.root * (Math.random() < 0.65 ? 0.5 : 0.75), at, length, 0.62);
        return length + rand(1, 5);
      }
      case 'piano': {
        const gap = part.beat * (busy ? 1 : 0.5);
        [0, 1, 2, 3].forEach((i) => this.note('piano', tone(i, i === 0 ? 0.5 : 1), at + i * gap, 3, 0.42 - i * 0.04));
        return rand(9, 15);
      }
      case 'voices': {
        const length = rand(6, 9);
        this.note('voices', tone(2), at, length, 0.55);
        this.note('voices', tone(3), at + 0.5, length - 0.4, 0.45);
        return length + rand(2, 6);
      }
      case 'drum': {
        this.note('drum', this.root / 2, at, 1.6, 0.9);
        this.note('drum', this.root / 2, at + 0.42, 1.2, 0.5);
        return part.beat * (level > 0.7 ? 4 : 8);
      }
      case 'violins': {
        const length = rand(7, 10);
        this.note('violins', tone(2, 2), at, length, 0.6);
        this.note('violins', tone(3, 2), at + 0.8, length - 0.6, 0.5);
        return length + rand(1, 4);
      }
    }
  }

  /** Degree 1 is the root, 8 the octave above it. */
  private pitch(degree: number): number {
    const mode = (this.part as ScorePart).mode;
    const i = degree - 1;
    return this.root * semitones(mode[((i % 7) + 7) % 7] + 12 * Math.floor(i / 7));
  }

  // ------------------------------------------------------------ how it is played

  private note(who: Player | 'bell', f: number, at: number, length: number, v: number): void {
    if (who === 'bell') return this.bell(f, at, v);
    const out = this.seats.get(who);
    if (!out) return;
    if (who === 'flute') this.flute(out, f, at, length, v);
    else if (who === 'cello') this.bowed(out, f, at, length, v, [-5, 1, 6], Math.min(1500, f * 6), 0.32, 270);
    else if (who === 'violins') this.bowed(out, f, at, length, v, [-11, -5, 0, 6, 10], Math.min(4200, f * 4.5), 0.5, 480);
    else if (who === 'piano') this.piano(out, f, at, v);
    else if (who === 'voices') this.voices(out, f, at, length, v);
    else this.drum(out, f, at, v);
  }

  /** A slow wobble that only comes in once the note has settled. */
  private vibrato(into: AudioParam[], at: number, end: number, hz: number, cents: number): { source: OscillatorNode; depth: GainNode } {
    const source = osc(this.g, 'sine', hz * rand(0.94, 1.06));
    const depth = gain(this.g, 0);
    depth.gain.setValueAtTime(0, at);
    depth.gain.setValueAtTime(0, at + 0.25);
    depth.gain.linearRampToValueAtTime(cents, at + 1.1);
    source.connect(depth);
    for (const p of into) depth.connect(p);
    source.start(at);
    source.stop(end);
    return { source, depth };
  }

  /** Breath in a wooden tube. */
  private flute(out: AudioNode, f: number, at: number, length: number, v: number): void {
    const g = this.g;
    const end = at + length + 0.5;
    const amp = gain(g, 0);
    const attack = Math.min(0.16, length * 0.3);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(v * 0.75, at + attack);
    amp.gain.linearRampToValueAtTime(v, at + Math.max(attack + 0.02, length * 0.55));
    amp.gain.linearRampToValueAtTime(v * 0.55, at + length * 0.96);
    amp.gain.linearRampToValueAtTime(0, end - 0.12);
    const tone = filter(g, 'lowpass', Math.min(5200, f * 5), 0.4);
    tone.connect(amp);
    amp.connect(out);
    const nodes: AudioNode[] = [amp, tone];
    const sources: AudioScheduledSourceNode[] = [];
    const tuned: AudioParam[] = [];
    for (const [ratio, level] of [[1, 1], [2, 0.16], [3, 0.11], [4, 0.025]] as const) {
      const o = osc(g, 'sine', f * ratio);
      // it finds the note from just below
      o.detune.setValueAtTime(-38, at);
      o.detune.linearRampToValueAtTime(0, at + 0.11);
      const l = gain(g, level);
      o.connect(l);
      l.connect(tone);
      o.start(at);
      o.stop(end);
      tuned.push(o.detune);
      sources.push(o);
      nodes.push(l);
    }
    const wobble = this.vibrato(tuned, at, end, 4.7, 9);
    const breath = burstNoise(g, 'pink', at, end);
    const band = filter(g, 'bandpass', f * 2, 2.4);
    const air = gain(g, 0);
    air.gain.setValueAtTime(0, at);
    air.gain.linearRampToValueAtTime(0.95, at + 0.05);
    air.gain.linearRampToValueAtTime(0.26, at + 0.24);
    breath.connect(band);
    band.connect(air);
    air.connect(amp);
    releaseWhenDone([...sources, wobble.source, breath], [...nodes, wobble.depth, band, air]);
  }

  /** Strings under a bow: a few slightly different ones, through a wooden body. */
  private bowed(out: AudioNode, f: number, at: number, length: number, v: number, spread: readonly number[], bright: number, slow: number, body: number): void {
    const g = this.g;
    const attack = Math.min(slow + length * 0.06, length * 0.45);
    const release = Math.min(1.3, 0.35 + length * 0.12);
    const end = at + length + release;
    const amp = gain(g, 0);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(v * 0.85, at + attack);
    amp.gain.linearRampToValueAtTime(v, at + length * 0.6);
    amp.gain.linearRampToValueAtTime(v * 0.7, at + length);
    amp.gain.linearRampToValueAtTime(0, end - 0.02);
    const tone = filter(g, 'lowpass', bright * 0.55, 0.5);
    tone.frequency.setValueAtTime(bright * 0.55, at);
    tone.frequency.linearRampToValueAtTime(bright, at + length * 0.5);
    tone.frequency.linearRampToValueAtTime(bright * 0.6, end);
    const wood = filter(g, 'peaking', body, 1.4);
    wood.gain.value = 5;
    const thin = filter(g, 'highpass', Math.min(180, f * 0.7), 0.5);
    tone.connect(wood);
    wood.connect(thin);
    thin.connect(amp);
    amp.connect(out);
    const nodes: AudioNode[] = [amp, tone, wood, thin];
    const sources: AudioScheduledSourceNode[] = [];
    for (const cents of spread) {
      const o = osc(g, 'sawtooth', f, cents + rand(-1.5, 1.5));
      const l = gain(g, 0.8 / spread.length);
      o.connect(l);
      l.connect(tone);
      o.start(at + rand(0, 0.03));
      o.stop(end);
      const wobble = this.vibrato([o.detune], at, end, 5, 7);
      sources.push(o, wobble.source);
      nodes.push(l, wobble.depth);
    }
    const bow = burstNoise(g, 'pink', at, end);
    const band = filter(g, 'bandpass', Math.min(2600, f * 7), 0.8);
    const rosin = gain(g, 0.05);
    bow.connect(band);
    band.connect(rosin);
    rosin.connect(amp);
    releaseWhenDone([...sources, bow], [...nodes, band, rosin]);
  }

  /** An old upright with felt over the strings. */
  private piano(out: AudioNode, f: number, at: number, v: number): void {
    const g = this.g;
    const tone = filter(g, 'lowpass', 900 + 1900 * v, 0.4);
    const amp = gain(g, v);
    tone.connect(amp);
    amp.connect(out);
    const nodes: AudioNode[] = [tone, amp];
    const sources: AudioScheduledSourceNode[] = [];
    const ring = Math.min(6.5, 3.6 * Math.pow(261 / f, 0.45));
    for (let n = 1; n <= 7; n++) {
      const partial = f * n * Math.sqrt(1 + 0.0005 * n * n);
      if (partial > 6500) break;
      for (const cents of n < 4 ? [-1.6, 1.6] : [0]) {
        const o = osc(g, 'sine', partial, cents + rand(-0.6, 0.6));
        const l = gain(g, 0);
        const decay = ring / (0.75 + 0.42 * n);
        pluckEnv(l.gain, at, (n < 4 ? 0.5 : 1) * [0, 1, 0.55, 0.34, 0.2, 0.12, 0.07, 0.05][n], 0.006, decay);
        o.connect(l);
        l.connect(tone);
        o.start(at);
        o.stop(at + decay + 0.06);
        sources.push(o);
        nodes.push(l);
      }
    }
    const knock = burstNoise(g, 'brown', at, at + 0.16);
    const thud = gain(g, 0);
    pluckEnv(thud.gain, at, 0.42, 0.003, 0.09);
    knock.connect(thud);
    thud.connect(tone);
    releaseWhenDone([...sources, knock], [...nodes, thud]);
  }

  /** People, far off, with their mouths nearly closed. */
  private voices(out: AudioNode, f: number, at: number, length: number, v: number): void {
    const g = this.g;
    const attack = Math.min(1.1, length * 0.4);
    const end = at + length + 1.1;
    const amp = gain(g, 0);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(v, at + attack);
    amp.gain.linearRampToValueAtTime(v * 0.85, at + length);
    amp.gain.linearRampToValueAtTime(0, end - 0.02);
    amp.connect(out);
    const throat = gain(g, 1);
    const nodes: AudioNode[] = [amp, throat];
    // "oo", opening a little towards "ah" and closing again
    for (const [from, to, q, level] of [[330, 520, 5, 1], [760, 960, 7, 0.5], [2500, 2700, 9, 0.1]] as const) {
      const formant = filter(g, 'bandpass', from, q);
      formant.frequency.setValueAtTime(from, at);
      formant.frequency.linearRampToValueAtTime(to, at + length * 0.55);
      formant.frequency.linearRampToValueAtTime(from, end);
      const l = gain(g, level);
      throat.connect(formant);
      formant.connect(l);
      l.connect(amp);
      nodes.push(formant, l);
    }
    const chest = filter(g, 'lowpass', f * 1.4, 0.5);
    const low = gain(g, 0.3);
    throat.connect(chest);
    chest.connect(low);
    low.connect(amp);
    nodes.push(chest, low);
    const sources: AudioScheduledSourceNode[] = [];
    for (let i = 0; i < 5; i++) {
      const o = osc(g, 'sawtooth', f, (i - 2) * 7 + rand(-3, 3));
      const l = gain(g, 0.26);
      const side = panner(g, (i - 2) * 0.3);
      o.connect(l);
      l.connect(side);
      side.connect(throat);
      const from = at + rand(0, 0.18);
      o.start(from);
      o.stop(end);
      const wobble = this.vibrato([o.detune], from, end, rand(4.4, 5.6), rand(9, 15));
      sources.push(o, wobble.source);
      nodes.push(l, side, wobble.depth);
    }
    releaseWhenDone(sources, nodes);
  }

  /** A very large skin, hit softly. */
  private drum(out: AudioNode, f: number, at: number, v: number): void {
    const g = this.g;
    const nodes: AudioNode[] = [];
    const sources: AudioScheduledSourceNode[] = [];
    for (const [ratio, level, decay] of [[1, 1, 1.5], [1.59, 0.34, 0.7], [2.14, 0.2, 0.45]] as const) {
      const o = osc(g, 'sine', f * ratio);
      o.frequency.setValueAtTime(f * ratio * 1.5, at);
      o.frequency.exponentialRampToValueAtTime(f * ratio, at + 0.09);
      const l = gain(g, 0);
      pluckEnv(l.gain, at, level * v, 0.008, decay);
      o.connect(l);
      l.connect(out);
      o.start(at);
      o.stop(at + decay + 0.1);
      sources.push(o);
      nodes.push(l);
    }
    const slap = burstNoise(g, 'brown', at, at + 0.3);
    const soft = filter(g, 'lowpass', 420, 0.5);
    const l = gain(g, 0);
    pluckEnv(l.gain, at, 0.8 * v, 0.006, 0.16);
    slap.connect(soft);
    soft.connect(l);
    l.connect(out);
    releaseWhenDone([...sources, slap], [...nodes, soft, l]);
  }

  dispose(): void {
    this.setPart(null, this.root);
  }
}
