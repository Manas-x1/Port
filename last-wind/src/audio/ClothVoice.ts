/**
 * The cloth's voice.
 *
 * 1. Flutter — shaped noise bursts whose rate and weight follow the cloth's
 *    flutter energy, panned and attenuated by where the cloth is.
 * 2. Shimmer — a faint, airy, pitched whistle (narrow-band noise around two
 *    notes of the chapter's mode). It carries further than the flutter and
 *    grows slightly MORE audible when the cloth is far away, hiding, or
 *    coming back for you: the ear's way of finding it when the eye cannot.
 *
 * All scheduling is AudioParam automation on persistent nodes.
 * OWNER: Audio & UI.
 */
import { type AudioGraph, approach, filter, gain, loopNoise, osc, panner, rand } from './graph';

export interface ClothListenerState {
  /** False until a route is running (voice stays silent). */
  active: boolean;
  /** ctx.cloth.energy, 0..1 */
  energy: number;
  /** -1..1 where the cloth sits across the screen. */
  pan: number;
  /** 0..1 distance attenuation for the flutter (1 = at the listener). */
  near: number;
  /** 0..1 how far away the cloth is (0 = close, 1 = at the edge of losing it). */
  far: number;
  /** True while HIDING or RETURNING. */
  calling: boolean;
}

export class ClothVoice {
  private readonly sources: AudioScheduledSourceNode[] = [];
  private readonly nodes: AudioNode[] = [];

  private readonly burstBP: BiquadFilterNode;
  private readonly burstGain: GainNode;
  private readonly rustleGain: GainNode;
  private readonly flutterLevel: GainNode;
  private readonly flutterPan: StereoPannerNode;

  private readonly whistleA: BiquadFilterNode;
  private readonly whistleB: BiquadFilterNode;
  private readonly toneA: OscillatorNode;
  private readonly toneB: OscillatorNode;
  private readonly shimmerGain: GainNode;
  private readonly shimmerPan: StereoPannerNode;

  private nextBurst = 0;
  /** Extra energy injected by a snap; decays over about a second. */
  private excite = 0;
  private calling = 0;
  private root = 146.83;

  constructor(g: AudioGraph) {
    // ---- flutter
    const out = gain(g, 1);
    out.connect(g.sfx);
    const send = gain(g, 0.1);
    out.connect(send);
    send.connect(g.sfxVerb);

    this.flutterLevel = gain(g, 0);
    this.flutterPan = panner(g, 0);
    this.flutterLevel.connect(this.flutterPan);
    this.flutterPan.connect(out);

    const burstSource = loopNoise(g, 'white', 0.9);
    this.burstBP = filter(g, 'bandpass', 1800, 0.9);
    const burstBody = filter(g, 'highpass', 500, 0.7);
    this.burstGain = gain(g, 0);
    burstSource.connect(this.burstBP);
    this.burstBP.connect(burstBody);
    burstBody.connect(this.burstGain);
    this.burstGain.connect(this.flutterLevel);

    // A continuous soft rustle underneath, so the flutter never sounds like isolated clicks.
    const rustleSource = loopNoise(g, 'pink', 1.21);
    const rustleBP = filter(g, 'bandpass', 900, 0.6);
    this.rustleGain = gain(g, 0);
    rustleSource.connect(rustleBP);
    rustleBP.connect(this.rustleGain);
    this.rustleGain.connect(this.flutterLevel);

    // ---- shimmer
    this.shimmerGain = gain(g, 0);
    this.shimmerPan = panner(g, 0);
    this.shimmerGain.connect(this.shimmerPan);
    this.shimmerPan.connect(g.sfx);
    const shimmerSend = gain(g, 0.5);
    this.shimmerPan.connect(shimmerSend);
    shimmerSend.connect(g.sfxVerb);

    const breath = loopNoise(g, 'pink', 1.33);
    this.whistleA = filter(g, 'bandpass', this.root * 8, 38);
    this.whistleB = filter(g, 'bandpass', this.root * 12, 46);
    const makeupA = gain(g, 1.1);
    const makeupB = gain(g, 0.7);
    breath.connect(this.whistleA);
    breath.connect(this.whistleB);
    this.whistleA.connect(makeupA);
    this.whistleB.connect(makeupB);
    makeupA.connect(this.shimmerGain);
    makeupB.connect(this.shimmerGain);

    // A barely-there sine core keeps the pitch readable through the breath.
    this.toneA = osc(g, 'sine', this.root * 8);
    this.toneB = osc(g, 'sine', this.root * 12, 4);
    const toneLevelA = gain(g, 0.0026);
    const toneLevelB = gain(g, 0.0015);
    this.toneA.connect(toneLevelA);
    this.toneB.connect(toneLevelB);
    toneLevelA.connect(this.shimmerGain);
    toneLevelB.connect(this.shimmerGain);
    this.toneA.start();
    this.toneB.start();

    this.sources.push(burstSource, rustleSource, breath, this.toneA, this.toneB);
    this.nodes.push(
      out,
      send,
      this.flutterLevel,
      this.flutterPan,
      this.burstBP,
      burstBody,
      this.burstGain,
      rustleBP,
      this.rustleGain,
      this.shimmerGain,
      this.shimmerPan,
      shimmerSend,
      this.whistleA,
      this.whistleB,
      makeupA,
      makeupB,
      toneLevelA,
      toneLevelB,
    );
  }

  /** Tune the shimmer to the chapter (root in Hz). */
  setRoot(root: number, now: number, blendSeconds: number): void {
    this.root = root;
    const tc = Math.max(0.05, blendSeconds / 3);
    approach(this.whistleA.frequency, root * 8, now, tc);
    approach(this.whistleB.frequency, root * 12, now, tc);
    approach(this.toneA.frequency, root * 8, now, tc);
    approach(this.toneB.frequency, root * 12, now, tc);
  }

  /** The fabric cracks taut: a second of dense, loud flutter follows the one-shot. */
  snap(): void {
    this.excite = 1;
  }

  update(now: number, dt: number, time: number, s: ClothListenerState): void {
    this.excite = Math.max(0, this.excite - dt * 1.1);
    const live = s.active ? 1 : 0;
    const energy = Math.min(1, Math.max(0, s.energy) + this.excite * 0.6) * live;

    // ---- flutter
    approach(this.flutterPan.pan, s.pan, now, 0.12);
    approach(this.flutterLevel.gain, s.near * live, now, 0.15);
    approach(this.rustleGain.gain, 0.05 * energy + 0.26 * energy * energy, now, 0.12);

    if (this.nextBurst < now) this.nextBurst = now + 0.01;
    while (this.nextBurst < now + 0.16) {
      const at = this.nextBurst;
      const decay = (0.1 - 0.05 * energy) * rand(0.8, 1.3);
      if (energy > 0.02) {
        const peak = (0.06 + 0.3 * energy) * rand(0.4, 1);
        const p = this.burstGain.gain;
        p.setValueAtTime(0.0001, at);
        p.exponentialRampToValueAtTime(peak, at + 0.006);
        p.exponentialRampToValueAtTime(0.0001, at + 0.006 + decay);
        this.burstBP.frequency.setValueAtTime(rand(1300, 2500) * (0.8 + 0.5 * energy), at);
      }
      const interval = (0.44 - 0.37 * energy) * rand(0.55, 1.5);
      this.nextBurst = at + Math.max(interval, decay + 0.02);
    }

    // ---- shimmer
    this.calling += ((s.calling ? 1 : 0) - this.calling) * Math.min(1, dt * 1.5);
    const tremolo = (0.72 + 0.28 * Math.sin(time * 1.9)) * (0.82 + 0.18 * Math.sin(time * 0.43 + 1));
    const level = (0.4 + 0.3 * s.far + 0.4 * this.calling) * (0.75 + 0.25 * energy) * tremolo * live;
    approach(this.shimmerGain.gain, level, now, 0.25);
    approach(this.shimmerPan.pan, s.pan, now, 0.2);
    // The whistle leans a few cents with the flutter, like breath across a reed.
    const bend = 1 + 0.003 * Math.sin(time * 0.8) + 0.004 * energy;
    approach(this.whistleA.frequency, this.root * 8 * bend, now, 0.3);
  }

  dispose(): void {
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
