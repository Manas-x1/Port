/**
 * The wind itself: three layers of filtered noise (low body, mid whoosh, high
 * hiss) plus a pitched resonance the wind excites in whatever stands in it.
 * Gains and cutoffs follow the wind strength; near silence when the air is still.
 * OWNER: Audio & UI.
 */
import { type AudioGraph, approach, filter, gain, loopNoise, panner } from './graph';
import type { AmbiencePreset } from './presets';

type WindVoicing = AmbiencePreset['wind'];

export class WindBed {
  private readonly sources: AudioBufferSourceNode[] = [];
  private readonly nodes: AudioNode[] = [];

  private readonly bodyLP: BiquadFilterNode;
  private readonly bodyGain: GainNode;
  private readonly bodyPan: StereoPannerNode;
  private readonly midBP: BiquadFilterNode;
  private readonly midGain: GainNode;
  private readonly midPan: StereoPannerNode;
  private readonly hissHP: BiquadFilterNode;
  private readonly hissGain: GainNode;
  private readonly hissPan: StereoPannerNode;
  private readonly resBP: BiquadFilterNode;
  private readonly resGain: GainNode;
  private readonly resPan: StereoPannerNode;
  private readonly send: GainNode;

  /** Current voicing, eased toward the chapter preset. */
  private voice: WindVoicing = { body: 1, mid: 1, hiss: 1, resonance: 0, resHz: 400, resQ: 6 };
  private target: WindVoicing = { ...this.voice };
  private blendRate = 1;

  /** Deliberate gust envelope (from 'wind:gust'), layered over the wind system's own gust value. */
  private gustPower = 0;
  private gustDuration = 1;
  private gustAge = Infinity;

  /** Smoothed level, exposed so other voices (cloth) can lean on it. */
  level = 0;

  constructor(private readonly g: AudioGraph) {
    const out = gain(g, 1);
    out.connect(g.sfx);
    this.send = gain(g, 0.08);
    out.connect(this.send);
    this.send.connect(g.sfxVerb);

    const layer = (
      colour: 'white' | 'pink' | 'brown',
      rate: number,
      filters: BiquadFilterNode[],
    ): { level: GainNode; pan: StereoPannerNode } => {
      const source = loopNoise(g, colour, rate);
      let node: AudioNode = source;
      for (const f of filters) {
        node.connect(f);
        node = f;
      }
      const level = gain(g, 0);
      const pan = panner(g, 0);
      node.connect(level);
      level.connect(pan);
      pan.connect(out);
      this.sources.push(source);
      this.nodes.push(...filters, level, pan);
      return { level, pan };
    };

    this.bodyLP = filter(g, 'lowpass', 90, 0.6);
    const body = layer('brown', 1, [this.bodyLP]);
    this.bodyGain = body.level;
    this.bodyPan = body.pan;

    this.midBP = filter(g, 'bandpass', 300, 0.8);
    const mid = layer('pink', 0.93, [this.midBP]);
    this.midGain = mid.level;
    this.midPan = mid.pan;

    this.hissHP = filter(g, 'highpass', 5200, 0.6);
    const hiss = layer('white', 1.07, [this.hissHP, filter(g, 'lowpass', 9500, 0.5)]);
    this.hissGain = hiss.level;
    this.hissPan = hiss.pan;

    this.resBP = filter(g, 'bandpass', 400, 6);
    const res = layer('pink', 1.11, [this.resBP]);
    this.resGain = res.level;
    this.resPan = res.pan;

    this.nodes.push(out, this.send);
  }

  setVoicing(voicing: WindVoicing, blendSeconds: number): void {
    this.target = { ...voicing };
    this.blendRate = 1 / Math.max(0.05, blendSeconds);
  }

  setSend(amount: number, now: number, blendSeconds: number): void {
    approach(this.send.gain, amount, now, Math.max(0.05, blendSeconds / 3));
  }

  /** A deliberate gust: the whole bed swells and brightens, then falls away. */
  triggerGust(power: number, duration: number): void {
    this.gustPower = Math.max(0, Math.min(1, power));
    this.gustDuration = Math.max(0.8, duration);
    this.gustAge = 0;
  }

  /**
   * @param now       audio clock
   * @param dt        seconds since the last call (audio clock)
   * @param time      free-running seconds, for slow modulation
   * @param strength  ctx.wind.strength, 0..1
   * @param gust      ctx.wind.gust, 0..1
   */
  update(now: number, dt: number, time: number, strength: number, gust: number): void {
    // Ease the voicing toward the chapter preset.
    const k = Math.min(1, dt * this.blendRate * 3);
    const v = this.voice;
    const tg = this.target;
    v.body += (tg.body - v.body) * k;
    v.mid += (tg.mid - v.mid) * k;
    v.hiss += (tg.hiss - v.hiss) * k;
    v.resonance += (tg.resonance - v.resonance) * k;
    v.resHz += (tg.resHz - v.resHz) * k;
    v.resQ += (tg.resQ - v.resQ) * k;

    // Scripted gust envelope: quick swell, long exhale.
    let swell = 0;
    if (this.gustAge < this.gustDuration * 2.6) {
      this.gustAge += dt;
      const x = this.gustAge / this.gustDuration;
      const rise = x < 0.28 ? x / 0.28 : 1;
      swell = this.gustPower * (x < 0.28 ? rise * rise * (3 - 2 * rise) : Math.exp(-(x - 0.28) * 2.4));
    }

    const raw = Math.max(0, strength) + Math.max(gust, swell) * 0.75;
    // Wind is never perfectly steady: slow irregular breathing, deeper when it blows harder.
    const breath =
      1 + 0.16 * Math.sin(time * 0.37) + 0.11 * Math.sin(time * 0.93 + 1.3) + 0.06 * Math.sin(time * 2.31 + 0.4);
    const e = Math.min(1.7, raw * breath);
    this.level += (e - this.level) * Math.min(1, dt * 4);
    const e1 = Math.min(1, e);

    const tc = 0.14;
    approach(this.bodyGain.gain, v.body * 0.5 * Math.pow(e, 1.25), now, tc);
    approach(this.midGain.gain, v.mid * 0.36 * Math.pow(e, 1.6), now, tc);
    approach(this.hissGain.gain, v.hiss * 0.085 * Math.pow(e, 2.1), now, tc);
    approach(this.resGain.gain, v.resonance * 0.55 * Math.pow(e, 1.4), now, tc);

    approach(this.bodyLP.frequency, 70 + 260 * e, now, tc);
    approach(this.midBP.frequency, 240 + 760 * e + 60 * Math.sin(time * 0.53), now, tc);
    approach(this.midBP.Q, 0.65 + 0.5 * e1, now, tc);
    approach(this.hissHP.frequency, 5600 - 2200 * e1, now, tc);
    // The resonance bends very slightly sharp as the wind leans on it — it "sings".
    approach(this.resBP.frequency, v.resHz * (1 + 0.012 * e + 0.004 * Math.sin(time * 0.71)), now, tc);
    approach(this.resBP.Q, v.resQ, now, 0.5);

    // Slow stereo movement, each layer on its own orbit.
    approach(this.bodyPan.pan, 0.22 * Math.sin(time * 0.11), now, 0.3);
    approach(this.midPan.pan, 0.5 * Math.sin(time * 0.17 + 1.1), now, 0.3);
    approach(this.hissPan.pan, 0.62 * Math.sin(time * 0.23 + 2.4), now, 0.3);
    approach(this.resPan.pan, 0.4 * Math.sin(time * 0.07 + 4), now, 0.3);
  }

  dispose(): void {
    for (const source of this.sources) {
      try {
        source.stop();
      } catch {
        // not started / already stopped
      }
      source.disconnect();
    }
    for (const node of this.nodes) node.disconnect();
  }
}
