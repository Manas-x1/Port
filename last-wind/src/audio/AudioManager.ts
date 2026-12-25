/**
 * AudioManager — everything you hear, synthesised live with the Web Audio API.
 * OWNER: Audio & UI. No audio files; every sound is original and procedural.
 *
 * - The AudioContext is created lazily in unlock() (needs a user gesture).
 *   Every public method is a safe no-op before that; state set earlier
 *   (settings, ambience, music intensity, pause) is applied on creation.
 * - update() is the normal driver. A low-rate watchdog keeps the beds and the
 *   music evolving while Game is not ticking us (main menu, pause).
 * - Sub-voices: WindBed, AmbienceBed, ClothVoice, MusicEngine, oneShots.
 */
import { sandStepBuffer } from './sandStep';
import * as THREE from 'three';
import type {
  ChapterId,
  ClothState,
  Disposable,
  GameContext,
  IAudio,
  ICameraRig,
  ICloth,
  IPlayer,
  IWindSystem,
  Settings,
  SoundId,
  SurfaceType,
} from '../core/types';
import { AmbienceBed } from './AmbienceBed';
import { ClothVoice, type ClothListenerState } from './ClothVoice';
import { type AudioGraph, approach, buildGraph } from './graph';
import { MusicEngine } from './MusicEngine';
import { playFootstep, playOneShot } from './oneShots';
import { AMBIENCE, FULL_SCORE, HEARD, MUSIC, SCORE } from './presets';
import { WindBed } from './WindBed';

/** Minimum seconds between internal ticks (AudioParam automation does the smoothing in between). */
const TICK_SECONDS = 0.03;
/** Pause duck: a low, muffled murmur rather than silence. */
const DUCK_GAIN = 0.2;
const DUCK_CUTOFF = 850;
/** Distance (m) at which a positioned sound has lost half its level. */
const HALF_DISTANCE = 14;

const volumeCurve = (v: number): number => Math.pow(v < 0 ? 0 : v > 1 ? 1 : v, 1.6);

export class AudioManager implements IAudio, Disposable {
  private graph: AudioGraph | null = null;
  private wind: WindBed | null = null;
  private ambience: AmbienceBed | null = null;
  private cloth: ClothVoice | null = null;
  private music: MusicEngine | null = null;

  private settings: Settings;
  private chapter: ChapterId = 'crash-site';
  private musicIntensity = 0;
  private musicBlend = 4;
  private paused = false;
  private readonly muted: boolean;
  private disposed = false;
  private failed = false;

  /** Free-running seconds for slow modulation (audio clock, never rewinds). */
  private time = Math.random() * 100;
  private lastTickAt = -1;
  /** Wall-clock ms of the last update() from Game; tells us whether the simulation is running. */
  private lastUpdateWall = -Infinity;
  /** Wall-clock ms of the last unlock() call. */
  private unlockWall = -Infinity;
  private watchdog: ReturnType<typeof setInterval> | null = null;

  private lastStepAt = -1;
  private lastUiMoveAt = -1;
  private nextFoot: 'L' | 'R' = 'L';

  private readonly scratch = new THREE.Vector3();
  private spatialPan = 0;
  private spatialNear = 1;
  private spatialFar = 0;
  private readonly clothState: ClothListenerState = {
    active: false,
    energy: 0,
    pan: 0,
    near: 0,
    far: 0,
    calling: false,
  };

  private readonly unsubscribe: (() => void)[] = [];

  constructor(private readonly ctx: GameContext) {
    this.settings = { ...ctx.settings };
    this.muted = AudioManager.readMuteFlag();

    const events = ctx.events;
    this.unsubscribe.push(
      events.on('player:step', ({ foot, surface, intensity }) => {
        this.nextFoot = foot;
        this.footstep(surface, intensity);
      }),
      events.on('wind:gust', ({ power, duration }) => this.onGust(power, duration)),
      events.on('cloth:state', ({ from, to }) => this.onClothState(from, to)),
      events.on('interact:used', () => this.play('interact')),
      events.on('game:pause', ({ paused }) => this.setPaused(paused)),
      events.on('settings:changed', (settings) => this.applySettings(settings)),
      events.on('chapter:loaded', ({ id }) => {
        if (id !== this.chapter) this.setAmbience(id);
      }),
    );
  }

  // ------------------------------------------------------------------ IAudio

  async unlock(): Promise<void> {
    if (this.disposed || this.failed) return;
    this.unlockWall = performance.now();
    try {
      if (!this.graph) this.create();
      const ac = this.graph?.ac;
      if (ac && ac.state !== 'running' && ac.state !== 'closed' && !document.hidden) {
        // Without a real gesture resume() can stay pending forever: never make the caller wait on it.
        const resumed = ac.resume().catch(() => undefined);
        await Promise.race([resumed, new Promise<void>((resolve) => setTimeout(resolve, 250))]);
      }
    } catch {
      // No audio device / blocked: stay silent, never break the game.
    }
  }

  applySettings(settings: Settings): void {
    this.settings = { ...settings };
    const g = this.graph;
    if (!g) return;
    const now = g.ac.currentTime;
    const sfx = volumeCurve(settings.sfxVolume);
    const music = volumeCurve(settings.musicVolume);
    approach(g.master.gain, this.muted ? 0 : volumeCurve(settings.masterVolume), now, 0.08);
    approach(g.sfx.gain, sfx, now, 0.08);
    approach(g.sfxVerb.gain, sfx, now, 0.08);
    approach(g.ui.gain, sfx, now, 0.08);
    approach(g.music.gain, music, now, 0.08);
    approach(g.musicVerb.gain, music, now, 0.08);
  }

  setAmbience(chapter: ChapterId, blendSeconds = 4): void {
    if (!(chapter in AMBIENCE)) return;
    this.chapter = chapter;
    const g = this.graph;
    if (!g || !this.wind || !this.ambience || !this.music || !this.cloth) return;
    const now = g.ac.currentTime;
    const preset = AMBIENCE[chapter];
    const mode = MUSIC[chapter];
    this.ambience.setPreset(preset, now, blendSeconds);
    this.ambience.tickRoot = mode.root;
    this.wind.setVoicing(preset.wind, blendSeconds);
    this.wind.setSend(preset.verbSend * 0.7, now, blendSeconds);
    this.music.setPreset(mode, FULL_SCORE ? SCORE[chapter] : null);
    this.music.setIntensity(this.musicWanted, this.musicBlend);
    this.cloth.setRoot(mode.root, now, blendSeconds);
  }

  /** Chapters whose music has not been approved yet stay silent. */
  private get musicWanted(): number {
    return FULL_SCORE || HEARD.includes(this.chapter) ? this.musicIntensity : 0;
  }

  setMusicIntensity(intensity: number, blendSeconds = 4): void {
    this.musicIntensity = Number.isFinite(intensity) ? Math.min(1, Math.max(0, intensity)) : 0;
    this.musicBlend = blendSeconds;
    this.music?.setIntensity(this.musicWanted, blendSeconds);
  }

  play(id: SoundId, options?: { position?: THREE.Vector3; volume?: number; pitch?: number }): void {
    const g = this.graph;
    if (!g || !this.awake(g)) return; // never queue sounds on a sleeping context
    let volume = options?.volume ?? 1;
    if (!Number.isFinite(volume) || volume <= 0) return;
    let pan = 0;

    if (id === 'ui-move') {
      // Sliders can fire a lot of these.
      const now = g.ac.currentTime;
      if (now - this.lastUiMoveAt < 0.04) return;
      this.lastUiMoveAt = now;
    } else if (options?.position) {
      this.locate(options.position);
      pan = this.spatialPan;
      volume *= 0.14 + 0.86 * this.spatialNear;
    }
    playOneShot(g, id, { volume, pan, root: this.music ? this.music.root : 146.83, pitch: options?.pitch });
  }

  footstep(surface: SurfaceType, intensity: number): void {
    const g = this.graph;
    if (!g || g.ac.state !== 'running') return;
    const now = g.ac.currentTime;
    // 'player:step' already drives this; swallow a direct duplicate call for the same step.
    if (now - this.lastStepAt < 0.05) return;
    this.lastStepAt = now;
    const side = this.nextFoot === 'L' ? -1 : 1;
    this.nextFoot = this.nextFoot === 'L' ? 'R' : 'L';
    playFootstep(g, surface, intensity, side * 0.09 + (Math.random() - 0.5) * 0.05);
  }

  setPaused(paused: boolean): void {
    this.paused = paused;
    const g = this.graph;
    if (!g) return;
    const now = g.ac.currentTime;
    approach(g.duckGain.gain, paused ? DUCK_GAIN : 1, now, paused ? 0.22 : 0.3);
    approach(g.duckFilter.frequency, paused ? DUCK_CUTOFF : 20000, now, paused ? 0.2 : 0.35);
  }

  update(_dt: number, _elapsed: number): void {
    this.lastUpdateWall = performance.now();
    this.tick();
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    for (const off of this.unsubscribe) off();
    this.unsubscribe.length = 0;
    if (this.watchdog !== null) clearInterval(this.watchdog);
    this.watchdog = null;
    document.removeEventListener('visibilitychange', this.onVisibility);
    window.removeEventListener('pointerdown', this.onGesture);
    window.removeEventListener('keydown', this.onGesture);
    this.wind?.dispose();
    this.ambience?.dispose();
    this.cloth?.dispose();
    this.music?.dispose();
    const g = this.graph;
    this.graph = null;
    if (g && g.ac.state !== 'closed') void g.ac.close().catch(() => undefined);
  }

  // ---------------------------------------------------------------- internals

  /**
   * True when a one-shot scheduled now will actually be heard now. A context
   * created inside a gesture reports 'suspended' for a few milliseconds before
   * it starts; sounds fired in that window (the very first menu click) are let
   * through. Otherwise a suspended context drops sounds instead of hoarding them.
   */
  private awake(g: AudioGraph): boolean {
    const state = g.ac.state;
    if (state === 'running') return true;
    return state === 'suspended' && !document.hidden && performance.now() - this.unlockWall < 400;
  }

  private static readMuteFlag(): boolean {
    try {
      return new URLSearchParams(window.location.search).has('mute');
    } catch {
      return false;
    }
  }

  private create(): void {
    const Ctor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) {
      this.failed = true;
      return;
    }
    let ac: AudioContext;
    try {
      ac = new Ctor({ latencyHint: 'interactive' });
    } catch {
      this.failed = true;
      return;
    }
    const g = buildGraph(ac);
    this.graph = g;
    this.wind = new WindBed(g);
    this.ambience = new AmbienceBed(g);
    this.cloth = new ClothVoice(g);
    this.music = new MusicEngine(g);

    // Volumes start exactly where the settings say (the master then fades up from silence).
    const sfx = volumeCurve(this.settings.sfxVolume);
    const music = volumeCurve(this.settings.musicVolume);
    sandStepBuffer(g.ac, false); // render the footstep pool now, not on the first step
    g.sfx.gain.value = sfx;
    g.sfxVerb.gain.value = sfx;
    g.ui.gain.value = sfx;
    g.music.gain.value = music;
    g.musicVerb.gain.value = music;
    approach(g.master.gain, this.muted ? 0 : volumeCurve(this.settings.masterVolume), ac.currentTime, 0.4);

    this.setAmbience(this.chapter, 5);
    this.music.setIntensity(this.musicWanted, this.musicBlend);
    if (this.paused) this.setPaused(true);

    this.watchdog = setInterval(this.onWatchdog, 120);
    document.addEventListener('visibilitychange', this.onVisibility);
    // Browsers may suspend the context again (focus loss, device change): any later gesture revives it.
    window.addEventListener('pointerdown', this.onGesture, { passive: true });
    window.addEventListener('keydown', this.onGesture, { passive: true });
  }

  private readonly onWatchdog = (): void => {
    if (performance.now() - this.lastUpdateWall > 200) this.tick();
  };

  private readonly onVisibility = (): void => {
    const ac = this.graph?.ac;
    if (!ac || ac.state === 'closed') return;
    if (document.hidden) void ac.suspend().catch(() => undefined);
    else void ac.resume().catch(() => undefined);
  };

  private readonly onGesture = (): void => {
    const ac = this.graph?.ac;
    if (ac && ac.state === 'suspended' && !document.hidden) void ac.resume().catch(() => undefined);
  };

  private onGust(power: number, duration: number): void {
    this.wind?.triggerGust(power, duration);
    // Strong gusts also get a passing-air one-shot on top of the bed's swell.
    if (power >= 0.3) this.play('gust', { volume: 0.25 + 0.55 * Math.min(1, power) });
  }

  private onClothState(from: ClothState, to: ClothState): void {
    if (from === to) return;
    const cloth = this.ctx.cloth as ICloth | undefined;
    const position = cloth?.position;
    if (to === 'RUSHING') {
      this.cloth?.snap();
      this.play('cloth-snap', { position, volume: 0.9 });
    } else if (from === 'CAUGHT') {
      this.play('cloth-release', { position, volume: 0.9 });
    }
  }

  /**
   * Where a world position sits for the listener. Pan comes from where it is on
   * screen (camera space); loudness from its distance to the explorer, because
   * the long-lens camera hangs ~30 m back and would flatten every distance.
   * Results land in spatialPan / spatialNear / spatialFar.
   */
  private locate(position: THREE.Vector3): void {
    const rig = this.ctx.camera as ICameraRig | undefined;
    const camera = rig?.camera;
    let pan = 0;
    let distance = 0;
    if (camera) {
      const v = this.scratch.copy(position).applyMatrix4(camera.matrixWorldInverse);
      const depth = Math.max(1, -v.z);
      const halfWidth = depth * Math.tan((camera.fov * Math.PI) / 360) * camera.aspect;
      pan = (v.x / Math.max(0.001, halfWidth)) * 0.85;
      pan = pan < -1 ? -1 : pan > 1 ? 1 : pan;
      distance = depth;
    }
    const player = this.ctx.player as IPlayer | undefined;
    if (player) distance = player.position.distanceTo(position);
    if (!Number.isFinite(pan)) pan = 0;
    if (!Number.isFinite(distance)) distance = 0;

    const d = distance / HALF_DISTANCE;
    this.spatialPan = pan;
    this.spatialNear = 1 / (1 + d * d);
    const far = (distance - HALF_DISTANCE) / 46;
    this.spatialFar = far < 0 ? 0 : far > 1 ? 1 : far;
  }

  private tick(): void {
    const g = this.graph;
    if (!g || g.ac.state !== 'running') return;
    const now = g.ac.currentTime;
    if (this.lastTickAt < 0) this.lastTickAt = now - TICK_SECONDS;
    let dt = now - this.lastTickAt;
    if (dt < TICK_SECONDS) return;
    this.lastTickAt = now;
    if (dt > 0.25) dt = 0.25;
    this.time += dt;
    const time = this.time;

    // Is Game simulating right now (as opposed to sitting in a menu / paused)?
    const simulating = !this.paused && performance.now() - this.lastUpdateWall < 250;

    // The systems below are reached lazily and may not exist yet during boot.
    const windSystem = this.ctx.wind as IWindSystem | undefined;
    const strength = windSystem ? windSystem.strength : 0;
    const gust = windSystem ? windSystem.gust : 0;
    this.wind?.update(now, dt, time, Number.isFinite(strength) ? strength : 0, Number.isFinite(gust) ? gust : 0);
    const windLevel = this.wind ? this.wind.level : 0;

    const player = this.ctx.player as IPlayer | undefined;
    this.ambience?.update(
      now,
      dt,
      time,
      this.music ? this.music.intensity : 0,
      windLevel,
      player ? player.position.x : NaN,
      player ? player.position.z : NaN,
      simulating,
    );

    const cloth = this.ctx.cloth as ICloth | undefined;
    const state = this.clothState;
    if (cloth && simulating && cloth.beatIndex >= 0) {
      this.locate(cloth.position);
      state.active = true;
      state.energy = Number.isFinite(cloth.energy) ? cloth.energy : 0;
      state.pan = this.spatialPan;
      state.near = this.spatialNear;
      state.far = this.spatialFar;
      state.calling = cloth.state === 'HIDING' || cloth.state === 'RETURNING';
    } else {
      state.active = false;
      state.energy = 0;
      state.calling = false;
    }
    this.cloth?.update(now, dt, time, state);

    this.music?.update(now, dt, time);
  }
}
