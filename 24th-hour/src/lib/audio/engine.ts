import { lin, ramp, sat } from '@/lib/animation/math';

const hz = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

interface Pad {
  gain: GainNode;
  filter: BiquadFilterNode;
}

/**
 * The whole soundscape is synthesised: no audio files are downloaded. Each
 * layer is a small Web Audio graph whose level follows the timeline, so the
 * sound is as reversible as the picture.
 *
 *   rumble / riser / impact   the beginning and the Big Bang
 *   pads (four chords)        harmonic bed that warms, peaks at the present, thins out
 *   water / wind              the living Earth
 *   ticks                     civilisation: a clock that accelerates towards midnight
 *
 * In the final chapter the master level falls to nothing.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private bus!: GainNode;
  private reverb!: ConvolverNode;
  private white!: AudioBuffer;
  private brown!: AudioBuffer;
  private rumble!: GainNode;
  private riser!: GainNode;
  private riserFilter!: BiquadFilterNode;
  private riserOsc!: OscillatorNode;
  private water!: GainNode;
  private wind!: GainNode;
  private pads: Pad[] = [];
  private lastU = 0;
  private nextTick = 0;
  private muted = true;

  get running() {
    return !!this.ctx;
  }

  /** must be called from a user gesture */
  start() {
    if (this.ctx) return void this.ctx.resume();
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = (this.ctx = new Ctor());

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.ratio.value = 3;
    comp.connect(ctx.destination);
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(comp);
    this.bus = ctx.createGain();
    this.bus.connect(this.master);

    this.white = this.noise(2, false);
    this.brown = this.noise(4, true);
    this.reverb = ctx.createConvolver();
    this.reverb.buffer = this.impulse(5);
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    this.reverb.connect(wet).connect(this.bus);

    // rumble: filtered brown noise and a sub-bass tone
    this.rumble = ctx.createGain();
    this.rumble.gain.value = 0;
    this.rumble.connect(this.bus);
    this.loop(this.brown).connect(this.lowpass(90)).connect(this.rumble);
    const sub = this.osc('sine', 38);
    const subGain = ctx.createGain();
    subGain.gain.value = 0.5;
    sub.connect(subGain).connect(this.rumble);

    // riser: a band of noise and a tone that climb towards the Big Bang
    this.riser = ctx.createGain();
    this.riser.gain.value = 0;
    this.riser.connect(this.bus);
    this.riser.connect(this.reverb);
    this.riserFilter = ctx.createBiquadFilter();
    this.riserFilter.type = 'bandpass';
    this.riserFilter.Q.value = 3;
    this.loop(this.white).connect(this.riserFilter).connect(this.riser);
    this.riserOsc = this.osc('sawtooth', 55);
    const rg = ctx.createGain();
    rg.gain.value = 0.12;
    this.riserOsc.connect(this.lowpass(700)).connect(rg).connect(this.riser);

    // pads
    this.pads = [
      this.pad([33, 40, 45, 47, 52], 'sine', 700), // cosmic: open fifths
      this.pad([38, 45, 54, 57, 64], 'triangle', 900), // warm: D major 9
      this.pad([50, 57, 62, 66, 69, 76], 'triangle', 1800), // peak: the same chord, an octave up
      this.pad([33, 40, 48], 'sine', 420), // future: sparse and minor
    ];

    // water: slow, low-passed noise with a moving band
    this.water = ctx.createGain();
    this.water.gain.value = 0;
    this.water.connect(this.bus);
    const wf = this.lowpass(520);
    this.lfo(0.13, 240, wf.frequency);
    this.loop(this.brown).connect(wf).connect(this.water);
    const wb = ctx.createBiquadFilter();
    wb.type = 'bandpass';
    wb.frequency.value = 1400;
    wb.Q.value = 6;
    this.lfo(0.31, 600, wb.frequency);
    const wbg = ctx.createGain();
    wbg.gain.value = 0.06;
    this.loop(this.white).connect(wb).connect(wbg).connect(this.water);

    // wind: band-passed noise that wanders in pitch
    this.wind = ctx.createGain();
    this.wind.gain.value = 0;
    this.wind.connect(this.bus);
    this.wind.connect(this.reverb);
    const wn = ctx.createBiquadFilter();
    wn.type = 'bandpass';
    wn.frequency.value = 520;
    wn.Q.value = 0.9;
    this.lfo(0.07, 260, wn.frequency);
    this.loop(this.white).connect(wn).connect(this.wind);
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (!this.ctx) return;
    if (!muted) void this.ctx.resume();
    this.master.gain.setTargetAtTime(muted ? 0 : 0.85, this.ctx.currentTime, 0.4);
  }

  suspend(hidden: boolean) {
    if (!this.ctx) return;
    if (hidden) void this.ctx.suspend();
    else if (!this.muted) void this.ctx.resume();
  }

  /** called every frame with the timeline position in chapter units */
  update(u: number) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') {
      this.lastU = u;
      return;
    }
    const now = ctx.currentTime;
    const set = (g: GainNode, v: number, tc = 0.3) => g.gain.setTargetAtTime(v, now, tc);

    // the beginning: tension, then release
    const build = u < 1 ? lin(u, 0.05, 1) : 0;
    set(this.rumble, 0.35 * sat(build * 1.5) + 0.3 * ramp(u, 1, 1.02) * (1 - ramp(u, 1.3, 3)) + 0.12 * ramp(u, 14.5, 15.2) * (1 - ramp(u, 15.9, 16.2)));
    set(this.riser, 0.3 * build * build, 0.1);
    this.riserFilter.frequency.setTargetAtTime(180 + build * build * 3200, now, 0.1);
    this.riserOsc.frequency.setTargetAtTime(55 + build * build * 220, now, 0.1);
    if (this.lastU < 1 && u >= 1 && u < 1.2) this.impact();

    // harmonic bed
    const out = 1 - ramp(u, 15.3, 16.55);
    const levels = [
      0.2 * ramp(u, 1.05, 2) * (1 - ramp(u, 4, 6)) + 0.12 * ramp(u, 11.2, 12.5) * (1 - ramp(u, 14, 15.5)),
      0.2 * ramp(u, 3.6, 5) * (1 - ramp(u, 9.6, 10.2)) + 0.1 * ramp(u, 10.9, 11.4) * (1 - ramp(u, 11.8, 12.6)),
      0.07 * ramp(u, 9.2, 9.95) + 0.17 * ramp(u, 9.97, 10.15) * (1 - ramp(u, 10.85, 11.5)) - 0.07 * ramp(u, 10.85, 11.5),
      0.2 * ramp(u, 12.4, 13.4) * (1 - ramp(u, 15.2, 16.4)),
    ];
    this.pads.forEach((p, i) => set(p.gain, Math.max(0, levels[i]) * out, 0.6));
    this.pads[2].filter.frequency.setTargetAtTime(900 + 2600 * ramp(u, 9.9, 10.5), now, 0.5);

    // the living planet
    set(this.water, 0.5 * ramp(u, 6.6, 6.75) * (1 - ramp(u, 7.95, 8.1)) + 0.1 * ramp(u, 8, 8.1) * (1 - ramp(u, 8.25, 8.5)));
    set(this.wind, 0.05 * ramp(u, 6.3, 6.5) * (1 - ramp(u, 6.58, 6.64)) + 0.09 * ramp(u, 8.05, 8.3) * (1 - ramp(u, 9.5, 10)));
    if (this.lastU < 9 && u >= 9 && u < 9.2) this.impact(0.6);

    // civilisation: the clock becomes audible and speeds up
    if (u > 9.3 && u < 10 && now >= this.nextTick) {
      const k = lin(u, 9.3, 9.97);
      this.tick(0.05 + 0.1 * k);
      this.nextTick = now + 1 / (1 + k * k * 11);
    }

    this.bus.gain.setTargetAtTime(out, now, 0.5);
    this.lastU = u;
  }

  // ————— one-shots —————

  private impact(level = 1) {
    const ctx = this.ctx!, now = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(120, now);
    o.frequency.exponentialRampToValueAtTime(26, now + 2.8);
    g.gain.setValueAtTime(0.9 * level, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 5);
    o.connect(g).connect(this.bus);
    o.start(now);
    o.stop(now + 5.2);

    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), ng = ctx.createGain();
    n.buffer = this.white;
    n.loop = true;
    f.type = 'lowpass';
    f.frequency.setValueAtTime(6000, now);
    f.frequency.exponentialRampToValueAtTime(90, now + 3.5);
    ng.gain.setValueAtTime(0.55 * level, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 4.5);
    n.connect(f).connect(ng);
    ng.connect(this.bus);
    ng.connect(this.reverb);
    n.start(now);
    n.stop(now + 4.6);
  }

  private tick(level: number) {
    const ctx = this.ctx!, now = ctx.currentTime;
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    n.buffer = this.white;
    f.type = 'bandpass';
    f.frequency.value = 2600;
    f.Q.value = 9;
    g.gain.setValueAtTime(level, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    n.connect(f).connect(g);
    g.connect(this.bus);
    g.connect(this.reverb);
    n.start(now, Math.random());
    n.stop(now + 0.08);
  }

  // ————— building blocks —————

  private pad(notes: number[], type: OscillatorType, cutoff: number): Pad {
    const ctx = this.ctx!;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    const filter = this.lowpass(cutoff);
    this.lfo(0.05 + Math.random() * 0.05, cutoff * 0.3, filter.frequency);
    filter.connect(gain);
    gain.connect(this.bus);
    gain.connect(this.reverb);
    notes.forEach((n, i) => {
      const g = ctx.createGain();
      g.gain.value = 0.5 / notes.length;
      // each voice breathes at its own slow rate
      this.lfo(0.03 + i * 0.017, 0.25 / notes.length, g.gain);
      for (const cents of [-5, 6]) {
        const o = this.osc(type, hz(n));
        o.detune.value = cents;
        o.connect(g);
      }
      g.connect(filter);
    });
    return { gain, filter };
  }

  private osc(type: OscillatorType, freq: number) {
    const o = this.ctx!.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.start();
    return o;
  }

  private lfo(rate: number, depth: number, target: AudioParam) {
    const o = this.osc('sine', rate), g = this.ctx!.createGain();
    g.gain.value = depth;
    o.connect(g).connect(target);
  }

  private lowpass(freq: number) {
    const f = this.ctx!.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = freq;
    return f;
  }

  private loop(buffer: AudioBuffer) {
    const s = this.ctx!.createBufferSource();
    s.buffer = buffer;
    s.loop = true;
    s.start(0, Math.random() * buffer.duration);
    return s;
  }

  private noise(seconds: number, brown: boolean) {
    const ctx = this.ctx!, b = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate), d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (brown) {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      } else d[i] = w;
    }
    return b;
  }

  private impulse(seconds: number) {
    const ctx = this.ctx!, b = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = b.getChannelData(c);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.6);
    }
    return b;
  }
}

export const audio = new AudioEngine();
