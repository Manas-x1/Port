/**
 * Minimal generative score. It should feel like the place humming to itself,
 * never like a soundtrack laid on top.
 *
 *   intensity 0        silence
 *   0 → 0.3            one sustained note, then its fifth, breathing in and out
 *   0.3 → 0.6          two colour voices join; the chord drifts slowly through the mode
 *   0.6 → 1            sparse plucked / bell notes with long echo + reverb tails
 *
 * Four persistent pad voices (no per-frame node creation); plucks are short
 * self-releasing one-shots scheduled a little ahead on the audio clock.
 * OWNER: Audio & UI.
 */
import {
  type AudioGraph,
  approach,
  filter,
  gain,
  osc,
  panner,
  pluckEnv,
  rand,
  releaseWhenDone,
  semitones,
} from './graph';
import { Players } from './Players';
import type { MusicPreset, ScorePart } from './presets';

interface PadVoice {
  readonly a: OscillatorNode;
  readonly b: OscillatorNode;
  readonly lp: BiquadFilterNode;
  readonly amp: GainNode;
  /** Frequency currently sounding. */
  frequency: number;
  /** Frequency this voice should move to (via a fade-out / fade-in, never a glide). */
  wanted: number;
  /** 0..1 crossfade used for note changes. */
  fade: number;
  /** Seconds to wait before starting a pending change (staggers the chord). */
  delay: number;
  readonly period: number;
  readonly phase: number;
}

const smooth = (edge0: number, edge1: number, x: number): number => {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

/** Intensity at which each pad voice enters / is fully present. */
const VOICE_ENTRY: readonly (readonly [number, number])[] = [
  [0, 0.14],
  [0.06, 0.3],
  [0.3, 0.52],
  [0.4, 0.66],
];
const VOICE_PAN = [-0.15, 0.2, -0.5, 0.5] as const;
const VOICE_LEVEL = [1, 0.8, 0.55, 0.5] as const;

export class MusicEngine {
  private readonly voices: PadVoice[] = [];
  private readonly nodes: AudioNode[] = [];
  private readonly sources: AudioScheduledSourceNode[] = [];
  private readonly padOut: GainNode;
  private readonly pluckOut: GainNode;
  private readonly echoIn: GainNode;

  private preset: MusicPreset | null = null;
  private readonly players: Players;

  /** Current / target intensity, moved linearly so a blend takes exactly `blendSeconds`. */
  intensity = 0;
  private target = 0;
  private rate = 1;

  private chord = 0;
  private chordTimer = 20;
  private phraseTimer = 4;
  /** Position of the melodic random walk in the expanded scale. */
  private step = 4;

  constructor(private readonly g: AudioGraph) {
    this.players = new Players(
      g,
      (frequency, at, velocity) => this.preset && this.pluck(frequency, at, velocity, rand(-0.25, 0.25), this.preset),
      (seconds) => {
        if (this.chord !== 0) {
          this.chord = 0;
          this.voiceChord(false);
        }
        this.chordTimer = Math.max(this.chordTimer, seconds);
        this.phraseTimer = Math.max(this.phraseTimer, seconds);
      },
    );
    this.padOut = gain(g, 1);
    this.padOut.connect(g.music);
    const padSend = gain(g, 0.55);
    this.padOut.connect(padSend);
    padSend.connect(g.musicVerb);

    for (let i = 0; i < 4; i++) {
      const a = osc(g, 'sine', 110);
      const b = osc(g, 'triangle', 110, i % 2 === 0 ? 7 : -6);
      const bLevel = gain(g, 0.32);
      const lp = filter(g, 'lowpass', 600, 0.5);
      const amp = gain(g, 0);
      const pan = panner(g, VOICE_PAN[i]);
      a.connect(lp);
      b.connect(bLevel);
      bLevel.connect(lp);
      lp.connect(amp);
      amp.connect(pan);
      pan.connect(this.padOut);
      a.start();
      b.start();
      this.sources.push(a, b);
      this.nodes.push(bLevel, lp, amp, pan);
      this.voices.push({
        a,
        b,
        lp,
        amp,
        frequency: 110,
        wanted: 110,
        fade: 0,
        delay: 0,
        period: 13 + i * 4.3,
        phase: i * 1.7,
      });
    }

    // Plucks: dry + ping-pong echo with a darkening feedback path + reverb.
    this.pluckOut = gain(g, 1);
    this.pluckOut.connect(g.music);
    const pluckSend = gain(g, 0.7);
    this.pluckOut.connect(pluckSend);
    pluckSend.connect(g.musicVerb);

    this.echoIn = gain(g, 0.5);
    this.pluckOut.connect(this.echoIn);
    const left = g.ac.createDelay(1.5);
    left.delayTime.value = 0.47;
    const right = g.ac.createDelay(1.5);
    right.delayTime.value = 0.69;
    const damp = filter(g, 'lowpass', 1900, 0.5);
    const feedback = gain(g, 0.46);
    const panL = panner(g, -0.65);
    const panR = panner(g, 0.65);
    const echoOut = gain(g, 0.6);
    this.echoIn.connect(left);
    left.connect(panL);
    left.connect(right);
    right.connect(panR);
    right.connect(damp);
    damp.connect(feedback);
    feedback.connect(left);
    panL.connect(echoOut);
    panR.connect(echoOut);
    echoOut.connect(g.music);
    const echoSend = gain(g, 0.5);
    echoOut.connect(echoSend);
    echoSend.connect(g.musicVerb);

    this.nodes.push(
      this.padOut,
      padSend,
      this.pluckOut,
      pluckSend,
      this.echoIn,
      left,
      right,
      damp,
      feedback,
      panL,
      panR,
      echoOut,
      echoSend,
    );
  }

  /** Root (Hz) of the current preset — other voices tune to it. */
  get root(): number {
    return this.preset ? this.preset.root : 146.83;
  }

  /** `part`: who plays besides the pads and the bells. Null for nobody. */
  setPreset(preset: MusicPreset, part: ScorePart | null = null): void {
    if (this.preset === preset) return;
    const first = this.preset === null;
    this.preset = preset;
    this.chord = 0;
    this.chordTimer = rand(preset.chordSeconds[0], preset.chordSeconds[1]);
    this.phraseTimer = Math.min(this.phraseTimer, rand(3, 6));
    this.step = preset.scale.length; // start an octave up, mid-range
    this.voiceChord(first);
    this.players.setPart(part, preset.root);
  }

  setIntensity(intensity: number, blendSeconds: number): void {
    this.target = Math.min(1, Math.max(0, intensity));
    const blend = Math.max(0.02, blendSeconds);
    this.rate = Math.abs(this.target - this.intensity) / blend;
    if (this.rate < 0.0001) this.rate = 1;
  }

  update(now: number, dt: number, time: number): void {
    const p = this.preset;
    if (!p) return;

    // Intensity blend.
    const diff = this.target - this.intensity;
    const stepSize = this.rate * dt;
    this.intensity = Math.abs(diff) <= stepSize ? this.target : this.intensity + Math.sign(diff) * stepSize;
    const level = this.intensity;

    // Chord drift (only once the colour voices are in).
    if (level > 0.3) {
      this.chordTimer -= dt;
      if (this.chordTimer <= 0) {
        this.chordTimer = rand(p.chordSeconds[0], p.chordSeconds[1]);
        // Mostly step onward, sometimes fall back home.
        this.chord = Math.random() < 0.3 ? 0 : (this.chord + 1 + Math.floor(Math.random() * 2)) % p.chords.length;
        this.voiceChord(false);
      }
    } else if (this.chord !== 0) {
      this.chord = 0;
      this.voiceChord(false);
    }

    // Pad voices.
    for (let i = 0; i < this.voices.length; i++) {
      const v = this.voices[i];
      const entry = VOICE_ENTRY[i];
      const presence = smooth(entry[0], entry[1], level);

      // Note changes: fade out, retune while silent, fade back in.
      if (v.wanted !== v.frequency) {
        if (presence < 0.001 || v.fade < 0.02) {
          v.frequency = v.wanted;
          v.a.frequency.setValueAtTime(v.frequency, now);
          v.b.frequency.setValueAtTime(v.frequency * 1.0007, now);
          v.fade = Math.min(v.fade, 0.02);
        } else if (v.delay > 0) {
          v.delay -= dt;
        } else {
          v.fade = Math.max(0, v.fade - dt / 2.6);
        }
      } else if (v.fade < 1) {
        v.fade = Math.min(1, v.fade + dt / 3.4);
      }

      const breath = 0.62 + 0.38 * Math.sin((time * Math.PI * 2) / v.period + v.phase);
      const fade = v.fade * v.fade * (3 - 2 * v.fade);
      // Calibrated by offline render: ≈ -38 dBFS for the lone opening note, ≈ -26 dBFS at full bloom.
      const padGain = (0.012 + 0.03 * level) * p.padLevel;
      approach(v.amp.gain, padGain * VOICE_LEVEL[i] * presence * breath * fade, now, 0.35);
      // Brightness opens with intensity and breathes a little on its own.
      const cut = (260 + (p.padCut - 260) * level) * (0.9 + 0.16 * Math.sin(time * 0.21 + i));
      approach(v.lp.frequency, cut, now, 0.5);
    }

    this.players.update(now, dt, level, p.chords[this.chord]);

    // Plucked voice.
    const pluckPresence = smooth(0.58, 0.85, level);
    if (pluckPresence > 0.01) {
      this.phraseTimer -= dt;
      if (this.phraseTimer <= 0) {
        // Sparser when the layer has only just entered.
        const stretch = 1 + (1 - pluckPresence) * 1.4;
        this.phraseTimer = rand(p.phraseSeconds[0], p.phraseSeconds[1]) * stretch;
        this.phrase(now + 0.06, p, pluckPresence);
      }
    } else {
      this.phraseTimer = Math.min(this.phraseTimer, 3);
    }
  }

  /** Assigns the current chord's notes to the pad voices (staggered so the harmony morphs). */
  private voiceChord(immediate: boolean): void {
    const p = this.preset;
    if (!p) return;
    const chord = p.chords[this.chord];
    let stagger = 0;
    for (let i = 0; i < this.voices.length; i++) {
      const v = this.voices[i];
      const wanted = p.root * semitones(chord[i]);
      if (Math.abs(wanted - v.wanted) < 0.01) continue;
      v.wanted = wanted;
      v.delay = immediate ? 0 : stagger;
      stagger += rand(1.2, 2.6);
      if (immediate) v.fade = 0;
    }
  }

  /** One to three notes, then silence. */
  private phrase(start: number, p: MusicPreset, presence: number): void {
    const span = p.scale.length * 2 + 1; // two octaves inclusive
    const count = Math.random() < 0.45 ? 1 : Math.random() < 0.7 ? 2 : 3;
    let at = start;
    for (let n = 0; n < count; n++) {
      // Small steps, biased back toward the middle of the range.
      const centre = p.scale.length;
      const pull = this.step > centre + 2 ? -1 : this.step < centre - 2 ? 1 : 0;
      const move = [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)] + (Math.random() < 0.5 ? pull : 0);
      this.step = Math.min(span - 1, Math.max(0, this.step + move));

      let semi = Math.floor(this.step / p.scale.length) * 12 + p.scale[this.step % p.scale.length];
      // Rarely, a colour tone from outside the pentatonic set.
      if (p.colour.length > 0 && Math.random() < 0.12) {
        semi = Math.floor(this.step / p.scale.length) * 12 + p.colour[Math.floor(Math.random() * p.colour.length)];
      }
      const frequency = p.root * p.pluckOctave * semitones(semi);
      const velocity = (0.5 + 0.5 * presence) * rand(0.55, 1) * (n === 0 ? 1 : 0.75);
      this.pluck(frequency, at, velocity, rand(-0.45, 0.45), p);
      at += rand(0.38, 1.05);
    }
  }

  private pluck(frequency: number, at: number, velocity: number, pan: number, p: MusicPreset): void {
    const g = this.g;
    const out = gain(g, 0.085 * p.pluckLevel * velocity);
    const place = panner(g, pan);
    // Softer notes are darker, like a string touched more gently.
    const tone = filter(g, 'lowpass', 1800 + 4200 * velocity, 0.5);
    tone.connect(out);
    out.connect(place);
    place.connect(this.pluckOut);

    const sources: OscillatorNode[] = [];
    const nodes: AudioNode[] = [out, place, tone];
    // Higher notes die sooner.
    const decay = p.pluckDecay * Math.min(1.3, Math.max(0.45, 520 / frequency + 0.35));
    for (const [ratio, level] of p.partials) {
      const partial = frequency * ratio;
      if (partial > 9000) continue;
      const o = osc(g, 'sine', partial, rand(-3, 3));
      const amp = gain(g, 0);
      o.connect(amp);
      amp.connect(tone);
      const partialDecay = decay / (0.6 + 0.4 * ratio);
      pluckEnv(amp.gain, at, level, 0.005 + 0.004 * Math.random(), partialDecay);
      o.start(at);
      o.stop(at + partialDecay + 0.08);
      sources.push(o);
      nodes.push(amp);
    }
    releaseWhenDone(sources, nodes);
  }

  dispose(): void {
    this.players.dispose();
    for (const source of this.sources) {
      try {
        source.stop();
      } catch {
        // already stopped
      }
      source.disconnect();
    }
    for (const node of this.nodes) node.disconnect();
  }
}
