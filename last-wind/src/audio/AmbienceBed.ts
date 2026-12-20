/**
 * The air of each place: a hollow resonant room tone, a rumble at the edge of
 * hearing, an optional tonal drone, and sparse incidental sounds.
 * OWNER: Audio & UI.
 */
import { type AudioGraph, approach, filter, gain, loopNoise, osc, panner, rand } from './graph';
import { playTick } from './oneShots';
import type { AmbiencePreset } from './presets';

/**
 * Layer trims, calibrated by offline render so preset values stay readable:
 * air ≈ -41 dBFS, rumble ≈ -39 dBFS at the crash site — present, never noticed.
 */
const AIR_LEVEL = 3;
const RUMBLE_LEVEL = 0.25;
const DRONE_LEVEL = 0.35;

export class AmbienceBed {
  private readonly sources: AudioScheduledSourceNode[] = [];
  private readonly nodes: AudioNode[] = [];

  private readonly airBP1: BiquadFilterNode;
  private readonly airBP2: BiquadFilterNode;
  private readonly airGain: GainNode;
  private readonly airPan: StereoPannerNode;
  private readonly rumbleLP: BiquadFilterNode;
  private readonly rumbleGain: GainNode;
  private readonly droneA: OscillatorNode;
  private readonly droneB: OscillatorNode;
  private readonly droneC: OscillatorNode;
  private readonly droneLP: BiquadFilterNode;
  private readonly droneGain: GainNode;
  private readonly send: GainNode;

  private preset: AmbiencePreset | null = null;
  /** 0..1 fade of the whole bed, so the first ambience rises out of silence. */
  private presence = 0;
  private blendSeconds = 3;
  private tickTimer = rand(4, 9);
  /** Levels eased toward the preset so chapter changes cross-fade over the blend time. */
  private air = 0;
  private rumble = 0;
  private drone = 0;
  /** Musical root (Hz) for tuned incidentals; set by the manager with the chapter. */
  tickRoot = 146.83;

  constructor(private readonly g: AudioGraph) {
    const out = gain(g, 1);
    out.connect(g.sfx);
    this.send = gain(g, 0.1);
    out.connect(this.send);
    this.send.connect(g.sfxVerb);

    // Hollow air: two resonators over pink noise.
    const airSource = loopNoise(g, 'pink', 0.97);
    this.airBP1 = filter(g, 'bandpass', 210, 1.6);
    this.airBP2 = filter(g, 'bandpass', 640, 2.4);
    const upper = gain(g, 0.55);
    this.airGain = gain(g, 0);
    this.airPan = panner(g, 0);
    airSource.connect(this.airBP1);
    airSource.connect(this.airBP2);
    this.airBP1.connect(this.airGain);
    this.airBP2.connect(upper);
    upper.connect(this.airGain);
    this.airGain.connect(this.airPan);
    this.airPan.connect(out);

    // Distant rumble: brown noise, deeply lowpassed.
    const rumbleSource = loopNoise(g, 'brown', 0.71);
    this.rumbleLP = filter(g, 'lowpass', 55, 0.8);
    this.rumbleGain = gain(g, 0);
    rumbleSource.connect(this.rumbleLP);
    this.rumbleLP.connect(this.rumbleGain);
    this.rumbleGain.connect(out);

    // Drone: two beating sines and one soft upper partial.
    this.droneA = osc(g, 'sine', 55);
    this.droneB = osc(g, 'sine', 82.5);
    this.droneC = osc(g, 'triangle', 165);
    const partB = gain(g, 0.6);
    const partC = gain(g, 0.12);
    this.droneLP = filter(g, 'lowpass', 240, 0.6);
    this.droneGain = gain(g, 0);
    this.droneA.connect(this.droneLP);
    this.droneB.connect(partB);
    partB.connect(this.droneLP);
    this.droneC.connect(partC);
    partC.connect(this.droneLP);
    this.droneLP.connect(this.droneGain);
    this.droneGain.connect(out);
    this.droneA.start();
    this.droneB.start();
    this.droneC.start();

    this.sources.push(airSource, rumbleSource, this.droneA, this.droneB, this.droneC);
    this.nodes.push(
      out,
      this.send,
      this.airBP1,
      this.airBP2,
      upper,
      this.airGain,
      this.airPan,
      this.rumbleLP,
      this.rumbleGain,
      partB,
      partC,
      this.droneLP,
      this.droneGain,
    );
  }

  setPreset(preset: AmbiencePreset, now: number, blendSeconds: number): void {
    const first = this.preset === null;
    this.preset = preset;
    this.blendSeconds = Math.max(0.05, blendSeconds);
    const tc = this.blendSeconds / 3;

    approach(this.airBP1.frequency, preset.airF1, now, tc);
    approach(this.airBP1.Q, preset.airQ1, now, tc);
    approach(this.airBP2.frequency, preset.airF2, now, tc);
    approach(this.airBP2.Q, preset.airQ2, now, tc);
    approach(this.rumbleLP.frequency, preset.rumbleCut, now, tc);
    // Drone pitch only glides if the drone is already sounding; otherwise jump while silent.
    const droneTc = first ? 0.01 : Math.max(tc, 1.5);
    approach(this.droneA.frequency, preset.droneHz, now, droneTc);
    approach(this.droneB.frequency, preset.droneHz * preset.droneRatio + 0.31, now, droneTc);
    approach(this.droneC.frequency, preset.droneHz * 3.003, now, droneTc);
    approach(this.send.gain, preset.verbSend, now, tc);
    approach(this.g.reverbReturn.gain, preset.reverb, now, tc);
    approach(this.g.reverbTone.frequency, preset.reverbTone, now, tc);

    this.tickTimer = preset.ticks ? rand(preset.ticks.min, preset.ticks.max) * 0.6 : Infinity;
  }

  /**
   * @param lift     0..1 music intensity (presets with `rise` brighten with it)
   * @param windLevel smoothed wind level, lets the air stir slightly with the wind
   * @param playerX/playerZ listener position for distance-faded incidentals (NaN if unknown)
   * @param allowTicks false while paused
   */
  update(
    now: number,
    dt: number,
    time: number,
    lift: number,
    windLevel: number,
    playerX: number,
    playerZ: number,
    allowTicks: boolean,
  ): void {
    const p = this.preset;
    if (!p) return;
    this.presence = Math.min(1, this.presence + dt / this.blendSeconds);
    const presence = this.presence * this.presence;
    const rise = p.rise * lift;
    const k = Math.min(1, (dt * 3) / this.blendSeconds);
    this.air += (p.air - this.air) * k;
    this.rumble += (p.rumble - this.rumble) * k;
    this.drone += (p.drone - this.drone) * k;

    // The air breathes very slowly and stirs a little with the wind.
    const airBreath = 0.8 + 0.2 * Math.sin(time * 0.09 + 0.7) * Math.sin(time * 0.041);
    approach(
      this.airGain.gain,
      AIR_LEVEL * presence * this.air * airBreath * (1 + 0.6 * Math.min(1, windLevel) + rise),
      now,
      0.4,
    );
    approach(this.airPan.pan, 0.3 * Math.sin(time * 0.05 + 2), now, 0.5);
    if (rise > 0) approach(this.airBP2.frequency, p.airF2 * (1 + rise * 0.5), now, 0.8);

    // Rumble: comes and goes over half-minutes, like weather beyond the horizon.
    const swell = 0.5 + 0.5 * Math.sin(time * 0.068) * Math.sin(time * 0.023 + 1.9);
    approach(this.rumbleGain.gain, RUMBLE_LEVEL * presence * this.rumble * (0.45 + 0.55 * swell), now, 0.6);

    const droneBreath = 0.85 + 0.15 * Math.sin(time * 0.13);
    approach(this.droneGain.gain, DRONE_LEVEL * presence * this.drone * droneBreath * (1 + rise * 0.8), now, 0.6);
    approach(this.droneLP.frequency, p.droneCut * (1 + rise * 2.2), now, 0.8);

    // Incidentals.
    const ticks = p.ticks;
    if (!ticks || !allowTicks) return;
    this.tickTimer -= dt;
    if (this.tickTimer > 0) return;
    this.tickTimer = rand(ticks.min, ticks.max);

    let level = ticks.gain * presence * rand(0.5, 1);
    let pan = rand(-0.7, 0.7);
    if (ticks.origin && Number.isFinite(playerX) && Number.isFinite(playerZ)) {
      const dx = ticks.origin.x - playerX;
      const dz = ticks.origin.z - playerZ;
      const distance = Math.hypot(dx, dz);
      const near = 1 - distance / ticks.origin.range;
      if (near <= 0) return;
      level *= near * near;
      // Up close the source surrounds you; further off it narrows toward the centre.
      pan *= 0.35 + 0.65 * near;
    }
    if (level < 0.004) return;
    playTick(this.g, ticks.kind, level, pan, this.tickRoot);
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
