/**
 * Game — composition root and main loop. OWNER: Director.
 * Builds every system against the contracts in src/core/types.ts, owns the
 * frame order, chapter loading, pause/menu flow, saving and the QA hooks.
 */
import * as THREE from 'three';
import { EventBus } from '../core/Events';
import { DEFAULT_FRAMING, QUALITY, TerrainProxy } from '../core/defaults';
import type {
  ChapterId,
  ChapterInstance,
  Disposable,
  FadeTone,
  GameContext,
  GameEvents,
  IPostFX,
  SaveData,
  Settings,
  Updatable,
} from '../core/types';
import { CHAPTERS, FIRST_CHAPTER, LAST_CHAPTER } from '../chapters';
import { ROAD_AHEAD_CARD } from '../narrative/cards';
import { InputManager } from './InputManager';
import { PhotoMode } from './PhotoMode';
import { SaveManager } from './SaveManager';
import { WindSystem } from '../wind/WindSystem';
import { ClothGuide } from '../wind/ClothGuide';
import { WindParticles } from '../wind/WindParticles';
import { CollisionSystem } from '../world/CollisionSystem';
import { applyCapeHistory } from '../world/CapeHistory';
import { preloadModels } from '../world/ModelLibrary';
import { Atmosphere } from '../effects/Atmosphere';
import { PostFX } from '../effects/PostFX';
import { CameraRig } from '../camera/CameraRig';
import { Player } from '../player/Player';
import { InteractionSystem } from '../player/PlayerInteraction';
import { AudioManager } from '../audio/AudioManager';
import { StoryManager } from '../narrative/StoryManager';
import { UIManager } from '../ui/UIManager';

type Mutable<T> = { -readonly [K in keyof T]: T[K] };
type Mode = 'boot' | 'menu' | 'playing' | 'paused' | 'photo' | 'transition';

const MAX_DT = 0.05;

export interface GameOptions {
  skipMenu?: boolean;
  mute?: boolean;
  /** Debug: start a new game directly in this chapter. */
  startChapter?: ChapterId;
}

export class Game {
  readonly ctx: GameContext;
  readonly debug: GameDebug;

  private readonly container: HTMLElement;
  private readonly renderer: THREE.WebGLRenderer;
  private readonly terrainProxy = new TerrainProxy();
  private readonly mutableCtx: Mutable<GameContext>;
  private readonly particles: Updatable & Disposable;
  private readonly interaction: Updatable;
  private readonly postfx: IPostFX;
  private readonly photo: PhotoMode;

  private mode: Mode = 'boot';
  private elapsed = 0;
  private lastTime = 0;
  private rafId = 0;
  private chapter: ChapterInstance | null = null;
  /** True while the loaded chapter has been built but its story has not started (menu backdrop). */
  private chapterPristine = false;
  private frameErrorLogged = false;
  private inCredits = false;
  private readonly options: GameOptions;

  constructor(container: HTMLElement, options: GameOptions = {}) {
    this.container = container;
    this.options = options;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.setClearColor(0x0c0b0a, 1);
    renderer.info.autoReset = false;
    container.appendChild(renderer.domElement);
    this.renderer = renderer;

    const save = new SaveManager();
    const settings: Settings = { ...save.loadSettings() };

    const ctx = {
      scene: new THREE.Scene(),
      renderer,
      events: new EventBus<GameEvents>(),
      settings,
      terrain: this.terrainProxy,
      save,
      chapter: null,
    } as unknown as Mutable<GameContext>;
    this.mutableCtx = ctx;
    this.ctx = ctx;

    // Construction order matters only for readability: constructors may not touch other systems.
    ctx.input = new InputManager(renderer.domElement);
    ctx.collision = new CollisionSystem();
    ctx.wind = new WindSystem(ctx);
    ctx.atmosphere = new Atmosphere(ctx);
    ctx.camera = new CameraRig(ctx);
    ctx.player = new Player(ctx);
    ctx.cloth = new ClothGuide(ctx);
    this.particles = new WindParticles(ctx);
    ctx.audio = new AudioManager(ctx);
    ctx.story = new StoryManager(ctx);
    this.interaction = new InteractionSystem(ctx);
    ctx.ui = new UIManager(ctx, {
      onStart: () => void this.startNewGame(),
      onContinue: () => void this.continueGame(),
      onResume: () => this.setPaused(false),
      onRestartChapter: () => void this.restartChapter(),
      onQuitToMenu: () => void this.quitToMenu(),
      onPhoto: () => this.togglePhoto(),
      onSettingsChanged: (next) => this.applySettings(next, true),
    });
    this.postfx = new PostFX(ctx);
    this.photo = new PhotoMode(ctx, container, () => this.togglePhoto());

    this.debug = new GameDebug(this);

    ctx.events.on('story:milestone', () => this.saveProgress());
    ctx.events.on('cloth:beat-arrived', () => this.saveProgress());
    ctx.events.on('chapter:complete', (payload) => void this.onChapterComplete(payload.id, payload.next, payload.through));

    window.addEventListener('resize', this.onResize);
    document.addEventListener('visibilitychange', this.onVisibility);
  }

  // ------------------------------------------------------------------ boot

  async init(): Promise<void> {
    const ctx = this.ctx;
    const systems: unknown[] = [
      ctx.input,
      ctx.collision,
      ctx.wind,
      ctx.atmosphere,
      ctx.camera,
      ctx.player,
      ctx.cloth,
      this.particles,
      ctx.audio,
      ctx.story,
      this.interaction,
      ctx.ui,
      this.postfx,
    ];
    for (const system of systems) {
      const init = (system as { init?: () => void | Promise<void> }).init;
      if (typeof init === 'function') await init.call(system);
    }

    this.applySettings(ctx.settings, false);
    this.onResize();

    await ctx.ui.fadeTo(1, 0);
    // The home screen shows the chapter the saved journey is in.
    const menuChapter = this.menuChapter();
    await this.buildChapter(menuChapter);
    this.chapterPristine = true;
    if (menuChapter === FIRST_CHAPTER) ctx.player.setLying();
    else if (ctx.player.state === 'lying') void ctx.player.play('wake');
    ctx.player.controlEnabled = false;
    ctx.input.enabled = false;

    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.frame);

    if (this.options.skipMenu) {
      await this.startNewGame();
    } else {
      this.mode = 'menu';
      ctx.ui.showMainMenu({ canContinue: ctx.save.hasSave() });
      void ctx.ui.fadeTo(0, 2.5);
    }
  }

  // -------------------------------------------------------------- chapters

  private menuChapter(): ChapterId {
    const saved = this.ctx.save.load()?.chapter;
    return saved && CHAPTERS[saved] ? saved : FIRST_CHAPTER;
  }

  private async buildChapter(id: ChapterId): Promise<ChapterInstance> {
    const ctx = this.mutableCtx;
    const factory = CHAPTERS[id];
    if (!factory) throw new Error(`Chapter "${id}" is not built yet`);

    this.disposeChapter();
    ctx.collision.clear();
    ctx.wind.clearZones();
    ctx.camera.clearInterests();

    await preloadModels(id);
    const chapter = await factory(ctx);
    this.chapter = chapter;
    ctx.chapter = chapter;
    this.terrainProxy.target = chapter.terrain;
    ctx.scene.add(chapter.group);

    for (const zone of chapter.windZones) {
      ctx.wind.removeZone(zone.id);
      ctx.wind.addZone(zone);
    }
    for (const interest of chapter.cameraInterests) ctx.camera.addInterest(interest);

    ctx.atmosphere.apply(chapter.atmosphere, 0);
    ctx.wind.setProfile(chapter.windProfile, 0);
    ctx.camera.setFraming({ ...DEFAULT_FRAMING, ...chapter.cameraFraming }, 0);
    ctx.audio.setAmbience(chapter.id, 2);
    ctx.audio.setMusicIntensity(0, 1);

    ctx.player.teleport(chapter.spawn.position, chapter.spawn.heading);
    ctx.player.lookAt(null);
    ctx.cloth.setRoute(chapter.route, 0);
    ctx.camera.follow(ctx.player.object);
    ctx.camera.snap();
    return chapter;
  }

  /** Starts (or resumes) the story of the currently built chapter. */
  private beginChapter(restore: SaveData | null): void {
    const ctx = this.ctx;
    const chapter = this.chapter;
    if (!chapter) return;
    this.chapterPristine = false;

    if (restore) {
      if (restore.player) {
        const p = restore.player;
        const position = new THREE.Vector3(p.x, chapter.terrain.heightAt(p.x, p.z), p.z);
        ctx.player.teleport(position, p.heading);
      }
      const beat = THREE.MathUtils.clamp(restore.beatIndex, 0, chapter.route.beats.length - 1);
      ctx.cloth.setRoute(chapter.route, beat);
      ctx.camera.snap();
      ctx.story.loadChapter(chapter, { flags: { ...restore.flags }, milestones: [...restore.milestones] });
    } else {
      ctx.story.loadChapter(chapter);
    }
    // Only the first chapter opens with the explorer on the ground; anywhere else, stand up.
    if (chapter.id !== FIRST_CHAPTER && ctx.player.state === 'lying') void ctx.player.play('wake');
    if (chapter.id !== FIRST_CHAPTER) ctx.player.controlEnabled = true;
    ctx.input.enabled = true;
    ctx.events.emit('chapter:loaded', { id: chapter.id });
  }

  private disposeChapter(): void {
    const chapter = this.chapter;
    if (!chapter) return;
    this.ctx.scene.remove(chapter.group);
    try {
      chapter.dispose();
    } catch (error) {
      console.error('[game] chapter dispose failed', error);
    }
    this.chapter = null;
    this.mutableCtx.chapter = null;
    this.terrainProxy.target = null;
  }

  private async enterChapter(id: ChapterId, restore: SaveData | null, fadeOut = 1.2, fadeIn = 3, tone: FadeTone = 'dark'): Promise<void> {
    const ctx = this.ctx;
    this.mode = 'transition';
    ctx.input.enabled = false;
    await ctx.ui.fadeTo(1, fadeOut, tone);
    ctx.ui.hideMainMenu();
    ctx.ui.setPaused(false);
    ctx.audio.setPaused(false);
    if (!(this.chapterPristine && this.chapter?.id === id)) await this.buildChapter(id);
    this.beginChapter(restore);
    this.mode = 'playing';
    void ctx.ui.fadeTo(0, fadeIn);
  }

  private async startNewGame(): Promise<void> {
    if (this.mode === 'transition') return;
    await this.ctx.audio.unlock();
    this.ctx.save.clear();
    this.ctx.story.reset();
    const start = this.options.startChapter && CHAPTERS[this.options.startChapter] ? this.options.startChapter : FIRST_CHAPTER;
    await this.enterChapter(start, null);
  }

  private async continueGame(): Promise<void> {
    if (this.mode === 'transition') return;
    await this.ctx.audio.unlock();
    const data = this.ctx.save.load();
    if (!data || !CHAPTERS[data.chapter]) {
      await this.startNewGame();
      return;
    }
    this.ctx.story.reset();
    await this.enterChapter(data.chapter, data);
  }

  private async restartChapter(): Promise<void> {
    if (this.mode === 'transition' || !this.chapter) return;
    const id = this.chapter.id;
    this.chapterPristine = false;
    this.ctx.events.emit('game:pause', { paused: false });
    await this.enterChapter(id, null, 0.8, 2.5);
    this.saveProgress();
  }

  private async quitToMenu(force = false): Promise<void> {
    if (this.mode === 'transition' && !force && !this.inCredits) return;
    this.inCredits = false;
    const ctx = this.ctx;
    this.mode = 'transition';
    ctx.input.enabled = false;
    await ctx.ui.fadeTo(1, 1);
    ctx.ui.setPaused(false);
    ctx.audio.setPaused(false);
    ctx.events.emit('game:pause', { paused: false });
    ctx.story.reset();
    ctx.player.setVisible(true);
    ctx.cloth.holdAt(null);
    // The home screen shows the chapter the saved journey is in.
    const menuChapter = this.menuChapter();
    await this.buildChapter(menuChapter);
    this.chapterPristine = true;
    if (menuChapter === FIRST_CHAPTER) ctx.player.setLying();
    else if (ctx.player.state === 'lying') void ctx.player.play('wake');
    ctx.player.controlEnabled = false;
    this.mode = 'menu';
    ctx.ui.showMainMenu({ canContinue: ctx.save.hasSave() });
    void ctx.ui.fadeTo(0, 2);
  }

  private async onChapterComplete(id: ChapterId, next?: ChapterId, through: FadeTone = 'dark'): Promise<void> {
    if (this.mode === 'transition') return;
    const ctx = this.ctx;
    if (next && CHAPTERS[next]) {
      // Flags and milestones travel with the explorer; each chapter decides "already begun" by its own prefix.
      const carried: SaveData = {
        version: 1,
        chapter: next,
        beatIndex: 0,
        flags: { ...ctx.story.flags },
        milestones: [...ctx.story.milestones],
        player: null,
        savedAt: Date.now(),
      };
      ctx.save.save(carried);
      if (through === 'light') await this.enterChapter(next, carried, 1.1, 2.8, through);
      else await this.enterChapter(next, carried, 2.5, 3.5);
      return;
    }
    if (id === LAST_CHAPTER) {
      // The journey is complete: the chapter has already faded to its final image.
      this.mode = 'transition';
      ctx.input.enabled = false;
      ctx.save.clear();
      this.inCredits = true;
      ctx.ui.showCredits();
      return;
    }
    // The road ahead is not built yet: close the journey gracefully.
    this.mode = 'transition';
    ctx.input.enabled = false;
    ctx.player.controlEnabled = false;
    ctx.audio.setMusicIntensity(0, 6);
    await ctx.ui.fadeTo(1, 3.5);
    ctx.save.clear();
    ctx.ui.showCard(ROAD_AHEAD_CARD.title, ROAD_AHEAD_CARD.subtitle, ROAD_AHEAD_CARD.duration, ROAD_AHEAD_CARD.style);
    await this.waitRealtime(6000);
    await this.quitToMenu(true);
  }

  private waitRealtime(ms: number): Promise<void> {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  // ---------------------------------------------------------------- saving

  private saveProgress(): void {
    const ctx = this.ctx;
    const chapter = this.chapter;
    if (!chapter || this.mode === 'menu' || this.mode === 'boot' || this.chapterPristine) return;
    if (ctx.story.milestones.length === 0) return;
    const p = ctx.player.position;
    ctx.save.save({
      version: 1,
      chapter: chapter.id,
      beatIndex: Math.max(0, ctx.cloth.beatIndex),
      flags: { ...ctx.story.flags },
      milestones: [...ctx.story.milestones],
      player: { x: p.x, z: p.z, heading: ctx.player.heading },
      savedAt: Date.now(),
    });
  }

  // -------------------------------------------------------------- settings

  private applySettings(next: Settings, persist: boolean): void {
    const ctx = this.ctx;
    Object.assign(ctx.settings, next);
    this.renderer.shadowMap.enabled = ctx.settings.shadows;
    ctx.atmosphere.applySettings(ctx.settings);
    this.postfx.applySettings(ctx.settings);
    ctx.audio.applySettings(ctx.settings);
    this.onResize();
    if (persist) ctx.save.saveSettings(ctx.settings);
    ctx.events.emit('settings:changed', ctx.settings);
  }

  private onResize = (): void => {
    const width = Math.max(1, this.container.clientWidth);
    const height = Math.max(1, this.container.clientHeight);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, QUALITY[this.ctx.settings.quality].pixelRatio);
    this.renderer.setPixelRatio(pixelRatio);
    this.renderer.setSize(width, height, false);
    this.ctx.camera.resize(width, height);
    this.postfx.setSize(width, height, pixelRatio);
  };

  private onVisibility = (): void => {
    if (document.hidden && this.mode === 'playing') this.setPaused(true);
    this.lastTime = performance.now();
  };

  // ----------------------------------------------------------------- pause

  setPaused(paused: boolean): void {
    const ctx = this.ctx;
    if (paused && this.mode !== 'playing') return;
    if (!paused && this.mode !== 'paused') return;
    this.mode = paused ? 'paused' : 'playing';
    ctx.input.enabled = !paused;
    ctx.ui.setPaused(paused);
    ctx.audio.setPaused(paused);
    ctx.events.emit('game:pause', { paused });
    if (paused) this.saveProgress();
  }

  /** The world stops, the sound goes on, the camera is the player's. */
  private togglePhoto(): void {
    if (this.mode === 'paused') this.setPaused(false);
    if (this.mode === 'playing') {
      this.mode = 'photo';
      this.ctx.input.enabled = false;
      this.photo.open();
    } else if (this.mode === 'photo') {
      this.mode = 'playing';
      this.ctx.input.enabled = true;
      this.photo.close();
    }
  }

  // ------------------------------------------------------------------ loop

  private frame = (now: number): void => {
    this.rafId = requestAnimationFrame(this.frame);
    const dt = Math.min(MAX_DT, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    try {
      this.step(dt);
      this.renderer.info.reset();
      this.postfx.render(dt);
      this.photo.afterRender();
    } catch (error) {
      if (!this.frameErrorLogged) {
        this.frameErrorLogged = true;
        console.error('[game] frame failed', error);
      }
    }
  };

  /** Advances the simulation by dt without rendering. */
  step(dt: number): void {
    const ctx = this.ctx;
    ctx.input.update();
    this.debug.beforeStep();

    if (this.mode === 'playing' && ctx.input.pausePressed) {
      this.setPaused(true);
    }

    const simulate = this.mode === 'playing' || this.mode === 'menu' || this.mode === 'transition';
    if (simulate && this.chapter) {
      this.elapsed += dt;
      const t = this.elapsed;
      if (this.mode === 'playing') ctx.story.update(dt, t);
      ctx.wind.update(dt, t);
      ctx.player.update(dt, t);
      ctx.cloth.update(dt, t);
      if (this.mode === 'playing') this.interaction.update(dt, t);
      this.chapter.update(dt, t);
      applyCapeHistory(ctx);
      this.particles.update(dt, t);
      ctx.camera.update(dt, t);
      ctx.atmosphere.update(dt, t);
      ctx.audio.update(dt, t);
    } else {
      // Paused: keep the picture alive, freeze the world.
      ctx.camera.update(0, this.elapsed);
      if (this.mode === 'photo') this.photo.update(dt);
      ctx.atmosphere.update(0, this.elapsed);
      ctx.audio.update(dt, this.elapsed);
    }

    ctx.input.endFrame();
  }

  renderOnce(): void {
    this.renderer.info.reset();
    this.postfx.render(0);
  }

  get currentMode(): string {
    return this.mode;
  }

  get time(): number {
    return this.elapsed;
  }

  dispose(): void {
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.onResize);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.disposeChapter();
    this.particles.dispose();
    this.postfx.dispose();
    this.photo.dispose();
    (this.ctx.audio as unknown as Partial<Disposable>).dispose?.();
    this.ctx.ui.dispose();
    this.ctx.input.dispose();
    this.ctx.events.clear();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}

/**
 * QA hooks: deterministic stepping and an autopilot that plays the game the
 * way a player would (follow the cloth, touch what glows).
 */
export class GameDebug {
  autopilot = false;
  /** Autopilot sprints when the cloth is further than this. */
  sprintBeyond = 18;
  private interactCooldown = 0;
  private availableId: string | null = null;
  private readonly log: string[] = [];

  constructor(private readonly game: Game) {
    const events = game.ctx.events;
    events.on('interact:available', ({ id }) => (this.availableId = id));
    events.on('cloth:state', ({ from, to, beat }) => this.record(`cloth ${from}→${to}${beat ? ` @${beat.id}` : ''}`));
    events.on('cloth:beat-arrived', ({ beat }) => this.record(`arrived ${beat.id}`));
    events.on('cloth:beat-released', ({ beat }) => this.record(`released ${beat.id}`));
    events.on('story:milestone', ({ id }) => this.record(`milestone ${id}`));
    events.on('story:flag', ({ flag, value }) => this.record(`flag ${flag}=${value}`));
    events.on('zone:enter', ({ id }) => this.record(`zone ${id}`));
    events.on('interact:used', ({ id }) => this.record(`used ${id}`));
    events.on('chapter:complete', ({ id }) => this.record(`complete ${id}`));
  }

  private record(line: string): void {
    this.log.push(`${this.game.time.toFixed(1)}s ${line}`);
    if (this.log.length > 400) this.log.shift();
  }

  /** Called by Game.step right after input.update(). */
  beforeStep(): void {
    const ctx = this.game.ctx;
    if (!this.autopilot || this.game.currentMode !== 'playing' || !ctx.chapter) {
      return;
    }
    const player = ctx.player.position;
    let tx = ctx.cloth.position.x;
    let tz = ctx.cloth.position.z;
    let stop = 2.2;

    // If the cloth is held by a story flag, go and touch whatever is nearest and enabled.
    const beat = ctx.cloth.currentBeat;
    const held = !!beat?.requiresFlag && !ctx.story.getFlag(beat.requiresFlag) && (ctx.story.getFlag('awake') || ctx.chapter.id !== FIRST_CHAPTER);
    if (held) {
      let best = Infinity;
      for (const item of ctx.chapter.interactables) {
        if (!item.enabled) continue;
        const d = Math.hypot(item.position.x - player.x, item.position.z - player.z);
        if (d < best && d < 60) {
          best = d;
          tx = item.position.x;
          tz = item.position.z;
          stop = Math.max(0.6, item.radius * 0.5);
        }
      }
      // Nothing to touch yet: walk to a repeatable mechanism that has not woken (it may need to be approached).
      if (best === Infinity) {
        for (const item of ctx.chapter.interactables) {
          if (item.enabled || item.once !== false) continue;
          const d = Math.hypot(item.position.x - player.x, item.position.z - player.z);
          if (d < best && d < 80) {
            best = d;
            tx = item.position.x;
            tz = item.position.z;
            stop = 1.5;
          }
        }
      }
    }

    const dx = tx - player.x;
    const dz = tz - player.z;
    const dist = Math.hypot(dx, dz);
    this.interactCooldown -= 1;
    if (this.availableId && held && this.interactCooldown <= 0) {
      this.interactCooldown = 90;
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyE', key: 'e', bubbles: true }));
      window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyE', key: 'e', bubbles: true }));
    }
    if (dist < stop) {
      ctx.input.setOverride({ x: 0, y: 0 });
      return;
    }
    const yaw = ctx.camera.yaw;
    const nx = dx / dist;
    const nz = dz / dist;
    const forward = nx * -Math.sin(yaw) + nz * -Math.cos(yaw);
    const right = nx * Math.cos(yaw) + nz * -Math.sin(yaw);
    ctx.input.setOverride({ x: right, y: forward, sprint: dist > this.sprintBeyond });
  }

  /** Advance the simulation without rendering. Returns the state afterwards. */
  simulate(seconds: number, dt = 1 / 60): ReturnType<GameDebug['state']> {
    const steps = Math.ceil(seconds / dt);
    for (let i = 0; i < steps; i++) this.game.step(dt);
    this.game.renderOnce();
    return this.state();
  }

  stopAutopilot(): void {
    this.autopilot = false;
    this.game.ctx.input.setOverride(null);
  }

  teleport(x: number, z: number, heading = Math.PI): void {
    const ctx = this.game.ctx;
    ctx.player.teleport(new THREE.Vector3(x, ctx.terrain.heightAt(x, z), z), heading);
    ctx.camera.snap();
  }

  events(last = 40): string[] {
    return this.log.slice(-last);
  }

  state() {
    const ctx = this.game.ctx;
    const info = ctx.renderer.info;
    const p = ctx.player.position;
    const c = ctx.cloth.position;
    const r = (v: number) => Math.round(v * 10) / 10;
    return {
      mode: this.game.currentMode,
      time: r(this.game.time),
      chapter: ctx.chapter?.id ?? null,
      player: { x: r(p.x), y: r(p.y), z: r(p.z), state: ctx.player.state, speed: r(ctx.player.speed), control: ctx.player.controlEnabled },
      cloth: {
        x: r(c.x),
        y: r(c.y),
        z: r(c.z),
        state: ctx.cloth.state,
        beat: ctx.cloth.currentBeat?.id ?? null,
        beatIndex: ctx.cloth.beatIndex,
        energy: r(ctx.cloth.energy),
        distance: r(Math.hypot(c.x - p.x, c.z - p.z)),
      },
      wind: { strength: r(ctx.wind.strength), gust: r(ctx.wind.gust) },
      flags: { ...ctx.story.flags },
      milestones: [...ctx.story.milestones],
      render: { calls: info.render.calls, triangles: info.render.triangles, geometries: info.memory.geometries, textures: info.memory.textures },
    };
  }
}
