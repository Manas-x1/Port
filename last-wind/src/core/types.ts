/**
 * THE LAST WIND — shared system contracts.
 *
 * OWNER: Executive Game Director. Every system is written against these
 * interfaces. Do not change this file without director sign-off; if a contract
 * is missing something, report it rather than working around it.
 *
 * Conventions
 * - Units: 1 world unit = 1 metre. Y is up. Explorer is ~1.7 m tall.
 * - Heading: radians, 0 faces +Z, positive turns toward +X.
 *   direction = (sin(heading), 0, cos(heading)); matches Object3D.rotation.y
 *   for a model whose forward is +Z.
 * - update(dt, elapsed): dt in seconds (already clamped to <= 1/20), elapsed in
 *   seconds of unpaused game time.
 * - Constructors take the GameContext but may only touch ctx.scene, ctx.events,
 *   ctx.renderer and ctx.settings. Reach other systems from init()/update().
 */
import type * as THREE from 'three';
import type { EventBus } from './Events';

// ---------------------------------------------------------------- lifecycle

export interface Updatable {
  update(dt: number, elapsed: number): void;
}

export interface Disposable {
  dispose(): void;
}

/** Optional second-phase initialisation, called once every system exists. */
export interface Initialisable {
  init(): void | Promise<void>;
}

export type ChapterId =
  | 'crash-site'
  | 'red-canyons'
  | 'silent-architecture'
  | 'forgotten-city'
  | 'white-fields'
  | 'great-structure'
  | 'final-escape';

// ----------------------------------------------------------------- settings

export type QualityLevel = 'low' | 'medium' | 'high';

export interface Settings {
  quality: QualityLevel;
  shadows: boolean;
  postFx: boolean;
  masterVolume: number; // 0..1
  musicVolume: number; // 0..1
  sfxVolume: number; // 0..1
}

// --------------------------------------------------------------------- wind

export interface WindProfile {
  /** Prevailing heading in radians (see heading convention). */
  direction: number;
  /** Base strength 0..1 (0 = dead still, 1 = gale). */
  strength: number;
  /** 0..1 amplitude of spontaneous gust variation. */
  gustiness: number;
  /** Min/max seconds between spontaneous gusts. */
  gustInterval: [number, number];
  /** 0..1 amount of spatial swirl. */
  turbulence: number;
}

export interface WindZone {
  id: string;
  center: THREE.Vector3;
  radius: number;
  /** calm: damps wind. boost: multiplies. vortex: swirls around centre. funnel: forces `direction`. */
  kind: 'calm' | 'boost' | 'vortex' | 'funnel';
  /** calm: 0..1 damping. boost: multiplier. vortex/funnel: 0..1 blend weight. */
  strength: number;
  direction?: number;
}

/** Shared uniform objects. Shader materials must reference these exact objects (do not clone). */
export interface WindUniforms {
  /** Seconds of unpaused game time. */
  uTime: { value: number };
  /** Normalised prevailing direction on the XZ plane (x, z). */
  uWindDir: { value: THREE.Vector2 };
  /** Current overall strength including gust, roughly 0..1.6. */
  uWindStrength: { value: number };
  /** Current gust envelope 0..1. */
  uGust: { value: number };
  /** Sum of every seamless shift of the explorer (x, z). World-space noise subtracts it, so its pattern moves along. */
  uWorldShift: { value: THREE.Vector2 };
}

export interface IWindSystem extends Updatable {
  readonly uniforms: WindUniforms;
  /** Normalised prevailing direction (y = 0). */
  readonly direction: THREE.Vector3;
  /** Smoothed base strength 0..1. */
  readonly strength: number;
  /** Current gust envelope 0..1. */
  readonly gust: number;
  /** World-space wind velocity at a point, in m/s-like units (magnitude ~0..12). Writes and returns `out`. */
  sample(position: THREE.Vector3, out: THREE.Vector3): THREE.Vector3;
  setProfile(profile: WindProfile, blendSeconds?: number): void;
  /** Fire a deliberate gust. power 0..1, heading defaults to the prevailing direction. Emits 'wind:gust'. */
  triggerGust(power: number, duration: number, heading?: number): void;
  addZone(zone: WindZone): void;
  removeZone(id: string): void;
  clearZones(): void;
}

// ------------------------------------------------------------ world queries

export interface ITerrain {
  heightAt(x: number, z: number): number;
  /** Writes and returns `out` (normalised). */
  normalAt(x: number, z: number, out: THREE.Vector3): THREE.Vector3;
  /** Footstep / dust surface type at a point. */
  surfaceAt?(x: number, z: number): SurfaceType;
}

export type SurfaceType = 'sand' | 'stone' | 'metal' | 'grass';

export interface Collider {
  id: string;
  kind: 'circle' | 'box';
  x: number;
  z: number;
  /** circle only */
  radius?: number;
  /** box only: half extents and rotation about Y */
  halfX?: number;
  halfZ?: number;
  rotation?: number;
  /** World-space Y of the top of the obstacle (used for cloth occlusion / perching). */
  top?: number;
  /** If true the player passes through; only the cloth / line-of-sight uses it. */
  ghost?: boolean;
}

export interface ICollision {
  readonly colliders: readonly Collider[];
  add(collider: Collider): void;
  remove(id: string): void;
  clear(): void;
  /** Pushes `position` (xz only) out of every solid collider. Returns true if it moved. */
  resolve(position: THREE.Vector3, radius: number): boolean;
  /** True if a disc at (x, z) overlaps a solid collider. */
  blocked(x: number, z: number, radius: number): boolean;
  /** True if the straight segment a→b is blocked by a collider whose top is above both end heights. */
  occluded(a: THREE.Vector3, b: THREE.Vector3): boolean;
}

// -------------------------------------------------------------------- input

export interface IInput {
  /** Raw stick/keys: x = right, y = forward (screen-up). Length <= 1. */
  readonly move: THREE.Vector2;
  readonly sprint: boolean;
  /** True on any key / button press this frame (used for wake-up, menu skip). */
  readonly anyPressed: boolean;
  /** Edge-triggered; true for exactly one frame. */
  readonly interactPressed: boolean;
  /** Space / pad X: edge for one frame, and the held state (leaping and gliding on gathered wind). */
  readonly jumpPressed: boolean;
  readonly jumpHeld: boolean;
  readonly pausePressed: boolean;
  /** When false, move is zero and sprint/interact are false (pause still reported). */
  enabled: boolean;
  /** Called first thing every frame by Game (also polls gamepads). */
  update(): void;
  /** Called at the very end of every frame by Game to clear edge flags. */
  endFrame(): void;
  /** Debug/autopilot override; null restores real input. */
  setOverride(move: { x: number; y: number; sprint?: boolean } | null): void;
  dispose(): void;
}

// ------------------------------------------------------------------- player

export type PlayerState = 'lying' | 'waking' | 'idle' | 'walk' | 'run' | 'inspect' | 'stumble';
/** How the body is carried when something other than his legs is moving him. */
export type Carriage = 'none' | 'glide' | 'hang' | 'slide' | 'shove' | 'fall' | 'climb';
export type PlayerAction = 'wake' | 'inspect' | 'stumble' | 'look-around' | 'kneel' | 'reach' | 'raise-hand';

export interface IPlayer extends Updatable {
  /** Root object; position = feet on the ground. */
  readonly object: THREE.Object3D;
  /** Same vector as object.position (live reference). */
  readonly position: THREE.Vector3;
  /** World-space velocity (live reference). */
  readonly velocity: THREE.Vector3;
  readonly heading: number;
  /** Horizontal speed in m/s. */
  readonly speed: number;
  readonly state: PlayerState;
  /** True while the explorer is sitting down to rest (idle for a while); false again as soon as they start to rise. */
  readonly resting: boolean;
  /** When false the player ignores movement input (story moments). */
  controlEnabled: boolean;
  /** 0..1 — drives body language from uncertain (0) to confident (1). */
  confidence: number;
  /** Chapters with ledges set this: the explorer then falls off edges and cannot walk up them. */
  ledges: boolean;
  /** Fastest fall in m/s while airborne (a small number is a glide). */
  fallLimit: number;
  readonly airborne: boolean;
  /** Throws the explorer upward at `up` m/s (works in the air too). */
  leap(up: number): void;
  /** Extra ground velocity in m/s (x, z): wind that shoves, sand that runs. The chapter sets it every frame. */
  readonly push: THREE.Vector3;
  /** Hands on something that only goes one way (a capstan bar): any direction pressed walks him along this. Null = free. */
  guide: THREE.Vector3 | null;
  /** Body carriage; in the air and on a tether it is chosen by itself unless the chapter sets one. */
  carriage: Carriage;
  /** Hangs him on a line of `length` metres from `anchor`; null lets go, and he keeps his momentum. */
  tether: { anchor: THREE.Vector3; length: number } | null;
  /** Ledges up to this many metres are climbed by walking (or falling short) into them. 0 = none. */
  climb: number;
  readonly climbing: boolean;
  /** 0..1: how hard the weather is. Above 0.5 the explorer keeps a raised arm over the visor. Set by the chapter. */
  stormExposure: number;
  teleport(position: THREE.Vector3, heading: number): void;
  /** Moves the explorer by `delta` with stride, fabric, dust and footprints intact, so nothing is seen to change. */
  shift(delta: THREE.Vector3): void;
  /** Head/upper-body look target; null to release. */
  lookAt(target: THREE.Vector3 | null): void;
  /** Plays a one-shot action; resolves when finished. 'wake' starts from the lying pose. */
  play(action: PlayerAction): Promise<void>;
  /** Immediately put the explorer in the lying pose (before 'wake'). */
  setLying(): void;
  /**
   * Scripted walk in a straight line to a point (story moments; works while controlEnabled is false).
   * Resolves on arrival within `stopDistance` (default 0.4 m) or after a safety timeout. Cancelled by teleport().
   */
  walkTo(target: THREE.Vector3, options?: { sprint?: boolean; stopDistance?: number }): Promise<void>;
  /** Show / hide the whole explorer (model, fabric, foot effects) — e.g. once aboard the vessel. */
  setVisible(visible: boolean): void;
}

// -------------------------------------------------------------------- cloth

export type ClothState =
  | 'RESTING' // settled on the ground or draped over something
  | 'DRIFTING' // aimless, low-energy float
  | 'WAITING' // hovering / perched, clearly waiting for the player
  | 'LEADING' // travelling to the next beat at a followable pace
  | 'RUSHING' // carried by a gust, fast
  | 'CAUGHT' // snagged, struggling
  | 'RETURNING' // coming back for a lost player
  | 'REACTING' // short reaction to player / story
  | 'CIRCLING' // orbiting a point of interest
  | 'INVESTIGATING' // hovering close to an object
  | 'REVEALING' // deliberate, showing the way
  | 'HIDING' // behind an obstacle
  | 'ESCAPING' // rising away
  | 'COMPANION'; // floating alongside the player

export type ClothBeatKind =
  | 'rest'
  | 'caught'
  | 'wait'
  | 'investigate'
  | 'circle'
  | 'reveal'
  | 'companion'
  | 'hide'
  | 'escape';

/**
 * A loose attractor on the cloth's route. Beats are NOT waypoints the cloth
 * snaps between — they are places the wind tends to carry it to, and what it
 * tends to do there.
 */
export interface ClothBeat {
  id: string;
  /** World anchor (perch point / snag point / centre of interest). y is absolute world height. */
  position: THREE.Vector3;
  kind: ClothBeatKind;
  /** How the cloth travels TO this beat. Default 'lead'. */
  travel?: 'drift' | 'lead' | 'rush';
  /** Player distance at which the cloth lifts / is released. Default 6. */
  releaseRadius?: number;
  /** Minimum seconds the cloth stays once it arrives. Default 1.5. */
  hold?: number;
  /** The cloth will not leave this beat until this story flag is true. */
  requiresFlag?: string;
  /** Orbit radius for 'circle' / 'investigate'. Default 2.5. */
  circleRadius?: number;
  /** For 'companion': the cloth stays beside the player until the player is within `releaseRadius` of `position`. */
}

export interface ClothRoute {
  beats: ClothBeat[];
}

export type ClothReaction = 'startle' | 'still' | 'joy' | 'attend';

export interface ICloth extends Updatable {
  readonly object: THREE.Object3D;
  /** Approximate centre of the fabric in world space (live reference). */
  readonly position: THREE.Vector3;
  readonly state: ClothState;
  /** Index of the beat the cloth is at or travelling toward; -1 before a route is set. */
  readonly beatIndex: number;
  readonly currentBeat: ClothBeat | null;
  /** 0..1 flutter energy, for audio. */
  readonly energy: number;
  /** 0..1 — early game hesitant (0), late game deliberate (1). */
  temperament: number;
  setRoute(route: ClothRoute, startIndex?: number): void;
  react(kind: ClothReaction, target?: THREE.Vector3): void;
  /** The explorer wears the cloth as a robe: it flies to them, wraps round them and goes where they go. */
  worn: boolean;
  /** While worn: the hem is caught on this point and the cape is stretched tight to it. */
  snag: THREE.Vector3 | null;
  /** 0 whole; in between, a rip running in from one side; 1 ripped across (the lower half is gone). */
  torn: number;
  /** What the journey has left on it: bit n = the scrap of chapter n + 1 is sewn on. */
  patches: number;
  /** How many chapters it has been through (0..7): burns, dyed hem, the mended seam, seed fluff, oil. */
  wear: number;
  /** 0..1 gathered wind; the cloth glows and billows with it. */
  charge: number;
  /** How large the fabric is; 1 = a cape. Change it slowly: the cloth grows into it (a sail). */
  size: number;
  /** Hard placement (chapter load / restore only — never during play). */
  placeAt(position: THREE.Vector3): void;
  /**
   * Hold one end of the fabric at a (possibly moving) anchor while the rest stays simulated — carried in the
   * explorer's hands, tied to a hook. The route is suspended while held; `null` lets go and the route resumes.
   * The fabric must travel to the anchor on the wind (no teleport) unless it is already within ~1.5 m.
   */
  holdAt(anchor: THREE.Object3D | THREE.Vector3 | null): void;
}

// ------------------------------------------------------------------- camera

export interface CameraFraming {
  /** Distance from focus point in metres. */
  distance: number;
  /** Elevation angle in radians above the horizon. */
  pitch: number;
  /** Orbit angle in radians: where the camera sits around the focus (heading convention). */
  yaw: number;
  /** Metres of look-ahead in the movement direction. */
  lookAhead: number;
  /** Vertical field of view in degrees. */
  fov: number;
}

export interface CameraShot {
  /** World point to frame (or a live getter). */
  target: THREE.Vector3 | (() => THREE.Vector3);
  framing?: Partial<CameraFraming>;
  /** Seconds to ease in, hold, and ease back out. */
  blendIn?: number;
  hold: number;
  blendOut?: number;
  /** 0..1 — how much the player stays in frame (focus = mix(target, player)). Default 0. */
  keepPlayer?: number;
  /** A close-up: the camera may come down to shoulder height instead of keeping its usual clearance. */
  close?: boolean;
}

export interface CameraInterest {
  id: string;
  position: THREE.Vector3;
  radius: number;
  /** 0..1 pull of framing toward the landmark while the player is inside radius. */
  weight: number;
  /** Optional framing bias while inside (e.g. pull back). */
  framing?: Partial<CameraFraming>;
}

export interface ICameraRig extends Updatable {
  readonly camera: THREE.PerspectiveCamera;
  /** Current orbit yaw; the player uses this for camera-relative movement. */
  readonly yaw: number;
  /** True while a cinematic shot owns the camera. */
  readonly inShot: boolean;
  follow(target: THREE.Object3D): void;
  setFraming(framing: Partial<CameraFraming>, blendSeconds?: number): void;
  playShot(shot: CameraShot): Promise<void>;
  addInterest(interest: CameraInterest): void;
  clearInterests(): void;
  /** Jump straight to the follow target (chapter load). */
  snap(): void;
  /** Moves the whole camera rig by `delta` without a cut (the partner of IPlayer.shift). */
  shift(delta: THREE.Vector3): void;
  resize(width: number, height: number): void;
}

// --------------------------------------------------------------- atmosphere

export interface AtmosphereProfile {
  skyTop: THREE.ColorRepresentation;
  skyHorizon: THREE.ColorRepresentation;
  /** Below-horizon colour; should sit close to the fog colour. */
  skyBottom: THREE.ColorRepresentation;
  fogColor: THREE.ColorRepresentation;
  /** FogExp2 density (0.004 light haze … 0.03 thick). */
  fogDensity: number;
  sunColor: THREE.ColorRepresentation;
  sunIntensity: number;
  /** Direction TOWARD the sun (normalised). */
  sunDirection: THREE.Vector3;
  hemiSky: THREE.ColorRepresentation;
  hemiGround: THREE.ColorRepresentation;
  hemiIntensity: number;
  /** Tone-mapping exposure. */
  exposure: number;
  /** Visible sun disc/halo strength 0..1. */
  sunDisc: number;
  /** Colour grade. */
  saturation: number; // 1 = neutral
  contrast: number; // 1 = neutral
  tint: THREE.ColorRepresentation; // multiplied in, white = neutral
  vignette: number; // 0..1
  bloom: number; // 0..1
  /** Airborne dust. */
  dustColor: THREE.ColorRepresentation;
  dustAmount: number; // 0..1
}

export interface IAtmosphere extends Updatable {
  readonly sun: THREE.DirectionalLight;
  readonly current: Readonly<AtmosphereProfile>;
  apply(profile: AtmosphereProfile, blendSeconds?: number): void;
  /** Blend only some fields (story moments). */
  adjust(partial: Partial<AtmosphereProfile>, blendSeconds?: number): void;
  applySettings(settings: Settings): void;
}

export interface IPostFX {
  render(dt: number): void;
  setSize(width: number, height: number, pixelRatio: number): void;
  applySettings(settings: Settings): void;
  dispose(): void;
}

// -------------------------------------------------------------------- audio

export type SoundId =
  | 'interact'
  | 'resonate'
  | 'gust'
  | 'cloth-snap'
  | 'cloth-release'
  | 'reveal'
  | 'chime'
  | 'metal-creak'
  | 'ui-move'
  | 'ui-select'
  | 'stone-grind' // heavy stone sliding / a mechanism turning
  | 'lamp' // a small warm light igniting (pitched)
  | 'door' // a great door opening
  | 'pipe' // a single breathy organ-pipe / flute-stone note (pitched)
  | 'vessel-wake' // the alien ship coming alive
  | 'launch' // departure
  | 'thunder'; // far off, in the storm

export interface IAudio extends Updatable {
  /** Must be called from a user gesture. Safe to call repeatedly. */
  unlock(): Promise<void>;
  applySettings(settings: Settings): void;
  setAmbience(chapter: ChapterId, blendSeconds?: number): void;
  /** 0 = no music, 1 = full chapter theme. */
  setMusicIntensity(intensity: number, blendSeconds?: number): void;
  /** `pitch` is in semitones relative to the sound's natural pitch. */
  play(id: SoundId, options?: { position?: THREE.Vector3; volume?: number; pitch?: number }): void;
  footstep(surface: SurfaceType, intensity: number): void;
  setPaused(paused: boolean): void;
}

// ---------------------------------------------------------------- narrative

export interface Interactable {
  id: string;
  position: THREE.Vector3;
  radius: number;
  enabled: boolean;
  /** Disable automatically after first use. Default true. */
  once?: boolean;
  /** Called every frame with 0..1 proximity so the object can glow (integrated indicator, no floating label). */
  setHighlight?(amount: number): void;
  onInteract(ctx: GameContext): void | Promise<void>;
}

export interface TriggerZone {
  id: string;
  center: THREE.Vector3;
  radius: number;
  /** Where floors lie above each other: it only counts within this many metres above or below the centre. */
  reach?: number;
}

/** What a full-screen fade is made of. */
export type FadeTone = 'dark' | 'light';

export type CardStyle = 'chapter' | 'line' | 'title';

export type StoryTrigger =
  | { type: 'start' }
  | { type: 'flag'; flag: string }
  | { type: 'cloth-beat'; beatId: string; phase: 'arrived' | 'released' }
  | { type: 'zone'; id: string }
  | { type: 'interact'; id: string }
  | { type: 'milestone'; id: string };

export type StoryAction =
  | { type: 'wait'; seconds: number }
  | { type: 'card'; title?: string; subtitle?: string; duration?: number; style?: CardStyle }
  | { type: 'shot'; shot: CameraShot; wait?: boolean }
  | { type: 'gust'; power: number; duration: number; heading?: number }
  | { type: 'flag'; flag: string; value?: boolean }
  | { type: 'milestone'; id: string }
  | { type: 'cloth-react'; kind: ClothReaction; target?: THREE.Vector3 }
  | { type: 'cloth-temperament'; value: number }
  | { type: 'cloth-hold'; anchor: THREE.Object3D | THREE.Vector3 | null }
  | { type: 'fade'; opacity: number; seconds: number; wait?: boolean }
  | { type: 'camera-framing'; framing: Partial<CameraFraming>; blend?: number }
  | { type: 'player-look'; target: THREE.Vector3 | null }
  | { type: 'player-walk'; target: THREE.Vector3; sprint?: boolean; stopDistance?: number; wait?: boolean }
  | { type: 'player-visible'; visible: boolean }
  | { type: 'wind-profile'; profile: WindProfile; blend?: number }
  | { type: 'atmosphere'; partial: Partial<AtmosphereProfile>; blend?: number }
  | { type: 'sound'; id: SoundId }
  | { type: 'music'; intensity: number; blend?: number }
  | { type: 'player-control'; enabled: boolean }
  | { type: 'player-action'; action: PlayerAction; wait?: boolean }
  | { type: 'player-confidence'; value: number }
  | { type: 'call'; fn: (ctx: GameContext) => void | Promise<void> }
  | { type: 'complete-chapter'; next?: ChapterId; through?: FadeTone };

/** A scripted consequence. Actions run in order; awaited actions block the ones after them. */
export interface StoryBeat {
  id: string;
  when: StoryTrigger;
  /** The trigger is ignored while this flag is false (it can fire later, the next time the trigger occurs). */
  requiresFlag?: string;
  /** Default true. */
  once?: boolean;
  do: StoryAction[];
}

export interface IStory extends Updatable {
  readonly flags: Readonly<Record<string, boolean>>;
  readonly milestones: readonly string[];
  loadChapter(chapter: ChapterInstance, restored?: { flags: Record<string, boolean>; milestones: string[] }): void;
  setFlag(flag: string, value?: boolean): void;
  getFlag(flag: string): boolean;
  addMilestone(id: string): void;
  hasMilestone(id: string): boolean;
  reset(): void;
}

// --------------------------------------------------------------------- save

export interface SaveData {
  version: 1;
  chapter: ChapterId;
  beatIndex: number;
  flags: Record<string, boolean>;
  milestones: string[];
  player: { x: number; z: number; heading: number } | null;
  savedAt: number;
}

export interface ISave {
  hasSave(): boolean;
  load(): SaveData | null;
  save(data: SaveData): void;
  clear(): void;
  loadSettings(): Settings;
  saveSettings(settings: Settings): void;
}

// ----------------------------------------------------------------------- ui

export interface UICallbacks {
  onStart(): void;
  onContinue(): void;
  onResume(): void;
  onRestartChapter(): void;
  onQuitToMenu(): void;
  onPhoto(): void;
  onSettingsChanged(settings: Settings): void;
}

export interface IUI {
  showMainMenu(options: { canContinue: boolean }): void;
  hideMainMenu(): void;
  setPaused(paused: boolean): void;
  /** Full-screen fade overlay. opacity 1 = black. */
  /** `tone` is what the screen fades to (default dark); a fade back to 0 keeps the tone it was given. */
  fadeTo(opacity: number, seconds: number, tone?: FadeTone): Promise<void>;
  /** Quiet typographic card (chapter title / a single line). */
  showCard(title?: string, subtitle?: string, duration?: number, style?: CardStyle): void;
  showCredits(): void;
  dispose(): void;
}

// ----------------------------------------------------------------- chapters

export interface ChapterInstance extends Updatable, Disposable {
  readonly id: ChapterId;
  readonly title: string;
  /** Everything the chapter renders. Game adds/removes it from the scene. */
  readonly group: THREE.Group;
  readonly terrain: ITerrain;
  readonly spawn: { position: THREE.Vector3; heading: number };
  readonly route: ClothRoute;
  readonly windProfile: WindProfile;
  readonly windZones: WindZone[];
  readonly atmosphere: AtmosphereProfile;
  readonly interactables: Interactable[];
  readonly zones: TriggerZone[];
  readonly storyBeats: StoryBeat[];
  readonly cameraInterests: CameraInterest[];
  readonly cameraFraming?: Partial<CameraFraming>;
  /** Soft limit of the playable area; the player is gently turned back at the edge. */
  readonly bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
}

/** Builds the chapter and registers its colliders with ctx.collision. */
export type ChapterFactory = (ctx: GameContext) => ChapterInstance | Promise<ChapterInstance>;

// ------------------------------------------------------------------ context

export interface GameEvents {
  'cloth:state': { from: ClothState; to: ClothState; beat: ClothBeat | null };
  'cloth:beat-arrived': { beat: ClothBeat; index: number };
  'cloth:beat-released': { beat: ClothBeat; index: number };
  'cloth:route-complete': Record<string, never>;
  'player:step': { foot: 'L' | 'R'; surface: SurfaceType; intensity: number };
  'player:woke': Record<string, never>;
  'interact:available': { id: string | null };
  'interact:used': { id: string };
  'story:flag': { flag: string; value: boolean };
  'story:milestone': { id: string };
  'story:card': { title?: string; subtitle?: string; duration?: number; style?: CardStyle };
  'chapter:loaded': { id: ChapterId };
  'chapter:complete': { id: ChapterId; next?: ChapterId; through?: FadeTone };
  'wind:gust': { power: number; duration: number; heading: number };
  'zone:enter': { id: string };
  'zone:exit': { id: string };
  'game:pause': { paused: boolean };
  'settings:changed': Settings;
}

export interface GameContext {
  readonly scene: THREE.Scene;
  readonly renderer: THREE.WebGLRenderer;
  readonly events: EventBus<GameEvents>;
  readonly settings: Settings;
  readonly input: IInput;
  readonly wind: IWindSystem;
  /** Stable proxy that always answers for the current chapter's terrain. */
  readonly terrain: ITerrain;
  readonly collision: ICollision;
  readonly atmosphere: IAtmosphere;
  readonly camera: ICameraRig;
  readonly player: IPlayer;
  readonly cloth: ICloth;
  readonly audio: IAudio;
  readonly story: IStory;
  readonly save: ISave;
  readonly ui: IUI;
  /** Current chapter, null while loading. */
  readonly chapter: ChapterInstance | null;
}

// -------------------------------------------------------------------- props

/**
 * A hero prop built at the origin in its own local space (y = 0 is ground
 * level, forward is +Z). The chapter positions `object`; `colliders` and
 * `anchors` are in the same local space and must be transformed by the chapter.
 */
export interface Prop extends Disposable {
  readonly object: THREE.Group;
  /** Local-space colliders (x, z, rotation relative to the prop; `top` relative to local y = 0). */
  readonly colliders: Collider[];
  /** Named local-space points of interest (perch points, tips, centres). */
  readonly anchors: Record<string, THREE.Vector3>;
  update?(dt: number, elapsed: number): void;
}
