# THE LAST WIND — Technical Architecture

Owner: Executive Game Director (also acting Technical Architect in Phase 1).
Stack: Three.js 0.187 (WebGLRenderer) · TypeScript 7 (strict) · Vite 8 · Web Audio API. No other runtime dependencies.

## 1. Ground rules

- `src/core/*` is the contract. **Read `src/core/types.ts` before writing anything.** Nobody but the director edits `src/core/`.
- One owner per file (table below). Do not create or edit files outside your ownership. Need something from another system? Use its interface in `types.ts`, or report the gap.
- Systems talk through `GameContext` (interfaces) and `ctx.events` (typed bus, `GameEvents`). Never import another agent's concrete class — import types from `src/core/types` only. Shared helpers: `src/core/math.ts`, `src/core/palette.ts`, `src/core/defaults.ts`.
- Constructors receive `ctx: GameContext` but may only touch `ctx.scene`, `ctx.events`, `ctx.renderer`, `ctx.settings`. Everything else is reached lazily from `init()` / `update()`.
- Everything is procedural: no external model, texture or audio files. Geometry is built in code, audio is synthesised.
- No allocations in per-frame hot paths (reuse scratch vectors). No `console.log` spam.
- Do not run `npm install`, do not add dependencies, do not start a dev server. Type-check with `npx tsc --noEmit` from `last-wind/` and fix every error **in your own files** (errors in other owners' in-flight files are expected — ignore them, do not touch them).
- Imports: `import * as THREE from 'three'`; addons from `three/addons/...`. If unsure about an API in 0.187, read `node_modules/three/` rather than guessing.

## 2. Conventions

- 1 unit = 1 m, Y up. Explorer ≈ 1.7 m. Walk 3.4 m/s, sprint 6.2 m/s (`PLAYER_SPEED`).
- Heading: radians, 0 faces +Z, positive toward +X → `dir = (sin h, 0, cos h)`.
- `update(dt, elapsed)`: seconds; dt is clamped to ≤ 0.05 by the loop.
- Default camera: long lens (fov 30°), 30 m back, 38° pitch, orbit yaw 40° (`DEFAULT_FRAMING`). The camera sits to the +X/+Z of the player, so **"forward" (W) is roughly −X/−Z and the journey runs toward −Z** ("north"), reading as up-and-right on screen.
- Colours come from `src/core/palette.ts`. Renderer output is sRGB, `ColorManagement` on (three default). Lit materials use `flatShading: true` + vertex colours for the faceted look.
- Shadows: one directional sun light owned by `Atmosphere` (`ctx.atmosphere.sun`). Meshes set `castShadow` / `receiveShadow` themselves.

## 3. File ownership and required exports

| File(s) | Required export | Owner |
|---|---|---|
| `src/core/*`, `src/main.ts`, `src/game/Game.ts`, `src/chapters/index.ts` | — | Director |
| `src/game/InputManager.ts` | `class InputManager implements IInput` — `constructor(dom: HTMLElement)` | Gameplay |
| `src/player/Player.ts` (+ `src/player/*`) | `class Player implements IPlayer` — `constructor(ctx)` | Gameplay |
| `src/player/PlayerInteraction.ts` | `class InteractionSystem implements Updatable` — `constructor(ctx)` | Gameplay |
| `src/wind/WindSystem.ts` | `class WindSystem implements IWindSystem` — `constructor(ctx)` | Wind & Cloth |
| `src/wind/ClothGuide.ts` (+ `ClothSimulation.ts`, `ClothStateMachine.ts`, `ClothBehaviour.ts`) | `class ClothGuide implements ICloth` — `constructor(ctx)` | Wind & Cloth |
| `src/wind/WindParticles.ts` | `class WindParticles implements Updatable, Disposable` — `constructor(ctx)` | Wind & Cloth |
| `src/world/CollisionSystem.ts` | `class CollisionSystem implements ICollision` — `constructor()` | World |
| `src/world/*` (terrain, procedural assets, vegetation) | used by chapters | World |
| `src/chapters/CrashSite.ts` | `export const createCrashSite: ChapterFactory` | World |
| `src/effects/Atmosphere.ts` (+ sky, lighting helpers in `src/effects/`) | `class Atmosphere implements IAtmosphere` — `constructor(ctx)` | Art & Lighting |
| `src/effects/PostFX.ts` | `class PostFX implements IPostFX` — `constructor(ctx)` | Art & Lighting |
| `src/camera/CameraRig.ts` (+ `src/camera/*`) | `class CameraRig implements ICameraRig` — `constructor(ctx)` | Art & Lighting |
| `src/audio/AudioManager.ts` (+ `src/audio/*`) | `class AudioManager implements IAudio` — `constructor(ctx)` | Audio & UI |
| `src/ui/UIManager.ts` (+ `src/ui/*`, incl. CSS) | `class UIManager implements IUI` — `constructor(ctx, callbacks: UICallbacks)` | Audio & UI |
| `src/game/SaveManager.ts` | `class SaveManager implements ISave` — `constructor()` | Audio & UI |
| `src/narrative/StoryManager.ts` (+ `src/narrative/*`) | `class StoryManager implements IStory` — `constructor(ctx)` | Narrative |
| `NARRATIVE_BIBLE.md`, `GAME_DESIGN_DOCUMENT.md` | — | Narrative |
| `ART_DIRECTION.md` | — | Art & Lighting |

Any class may additionally implement `Initialisable` (`init()`), `Disposable`.

## 4. Frame order (Game.ts)

```
input.update()
story.update        // zones, pending actions
wind.update         // writes wind uniforms
player.update       // reads input + camera.yaw, terrain, collision
cloth.update        // reads wind, player, terrain, collision, story flags
interaction.update  // nearest interactable, E to use
chapter.update
particles.update
camera.update
atmosphere.update   // keeps sun shadow frustum on the player
audio.update
postfx.render
input.endFrame()
```

While paused or in the main menu only camera/atmosphere/postfx tick.

## 5. Who emits what

| Event | Emitter |
|---|---|
| `cloth:state`, `cloth:beat-arrived`, `cloth:beat-released`, `cloth:route-complete` | ClothGuide |
| `player:step`, `player:woke` | Player |
| `interact:available`, `interact:used` | InteractionSystem |
| `story:flag`, `story:milestone`, `story:card`, `zone:enter`, `zone:exit`, `chapter:complete` | StoryManager |
| `wind:gust` | WindSystem |
| `chapter:loaded`, `game:pause`, `settings:changed` | Game |

Listeners: Audio reacts to `player:step`, `wind:gust`, `cloth:state`, `interact:used`. UI reacts to `story:card`, `game:pause`. Game saves on `story:milestone`, `cloth:beat-arrived`, `chapter:complete`.

## 6. Chapter 01 — The Crash (authoritative layout)

Playable bounds: x ∈ [−110, 110], z ∈ [−260, 60]. Terrain mesh extends well beyond (≥ 700 m) so the horizon dissolves into fog; distant rock silhouettes sit outside the bounds.

| Thing | Where (x, z) | Notes |
|---|---|---|
| Wreck (main hull, 2–3 broken sections) | (0, 0) | Scorched skid trench running from (6, 55) to the wreck. Debris trail south. |
| Spawn | (−4, 3), heading ≈ 200° | Explorer lies beside the hull. |
| Bent antenna mast | (3, −5), tip ≈ 3.2 m above ground | Cloth beat 0. |
| Flight recorder (optional interact) | (7, 6) | Blinks faintly. Lore only. |
| Small rock | (−6, −30) | Beat 1. |
| Torn wing fragment, tilted | (10, −62) | Beat 2. |
| Buried mark stone (optional interact) | (−55, −80) | Off-route discovery: first spiral glyph. |
| Dead thorn tree | (−14, −100) | Beat 3. |
| Dune ridge, crest ≈ 7 m above the plain, running roughly E–W | z ≈ −145 | Hides everything north of it from the wreck. Zone `ridge-crest` at (4, −145) r 14. |
| The Listening Stones — ring of 7 leaning ancient stones, 6–11 m tall, ring radius 11 | centre (0, −200) | Heart stone (interact `heart-stone`) at the centre. Each tall stone has an empty bronze banner hook near its top with a few rotted threads. |
| The Wind Gate — two colossal leaning monoliths (≥ 28 m) forming a gap | (−20, −245) | Zone `wind-gate` r 9 → chapter complete. Line of small buried pylons from the ring to the gate rises out of the sand when the stones wake. |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `snag-mast` | caught | — | mast tip | 5 | `requiresFlag: 'awake'` |
| 1 | `first-rest` | rest | drift | small rock | 5 | short, hesitant hop |
| 2 | `debris-wait` | wait | lead | wing fragment top | 7 | |
| 3 | `thorn-snag` | caught | lead | thorn tree branch | 5 | struggles visibly |
| 4 | `ridge-crest` | wait | rush | ridge crest | 9 | a gust carries it over the dune; briefly out of sight |
| 5 | `stones-circle` | circle | lead | heart stone, 3 m up | — | `circleRadius: 5`, `requiresFlag: 'stones-awake'` |
| 6 | `gate-reveal` | reveal | lead | centre of the gate, 4 m up | 10 | last beat |

Story flags: `awake` (set when the explorer has stood up), `stones-awake` (heart stone touched), `found-recorder`, `found-mark`.
Milestones: `ch1-awake`, `ch1-first-follow` (beat 1 released), `ch1-ridge`, `ch1-stones-awake`, `ch1-complete`.

## 7. Debug / QA hooks (dev only)

`window.__lastWind` exposes `{ ctx, game }`. `game.debug.simulate(seconds, dt?)` advances the simulation without rendering; `game.debug.autopilot = true` steers the explorer toward the cloth. URL flags: `?skipmenu` starts immediately, `?mute`.

## 8. Narrative canon in one paragraph (binding; the bible elaborates)

The vanished builders tuned the whole planet into an instrument — *the Loom*: stone structures above ground and resonant conduits below that shape the air. The wind that remains is their last standing instruction: bring any stranded traveller to the vessel they left behind. The red cloth is not alive and not ancient — it is a strip of the explorer's own emergency drogue chute. It is simply the only thing the wind has found to make itself visible. Every Loom structure once flew a woven banner that closed its wind-circuit; the banners rotted long ago (empty hooks everywhere — the recurring clue). In the Great Structure the cloth takes the place of the missing banner, the circuit closes, and the vessel wakes.

## 9. Hero prop API (Props agent implements, World agent consumes)

All in `src/world/props/`. Every factory returns a `Prop` (see `types.ts`): built at the origin, y = 0 at ground, local-space `colliders` and `anchors`. Meshes already have `castShadow`/`receiveShadow` set. Deterministic for a given seed. Sink the base ~0.5 m below y = 0 so props sit into uneven sand.

`src/world/props/Wreckage.ts`
```ts
export function createWreck(seed: number): Prop;                 // main hull, 2–3 broken sections within ~14 m. anchors: 'cockpit', 'hatch'
export function createAntennaMast(seed: number): Prop;           // bent mast. anchors: 'tip' (≈3.2 m up)
export function createWingFragment(seed: number): Prop;          // tilted torn wing, ~7 m. anchors: 'perch' (highest edge)
export function createEngineBell(seed: number): Prop;            // half-buried engine. anchors: 'top'
export interface RecorderProp extends Prop { setHighlight(amount: number): void; setFound(): void; }
export function createFlightRecorder(seed: number): RecorderProp; // small blinking box. update() animates the blink
export function createDebrisGeometries(seed: number): THREE.BufferGeometry[]; // 6 small plating/strut shards (0.2–1.2 m) for instanced scatter
export function createHullMaterial(): THREE.Material;             // shared vertex-coloured flat-shaded hull material (use with the debris)
```

`src/world/props/AncientStones.ts`
```ts
export interface StoneProp extends Prop { setGlow(amount: number): void; } // 0..1 seam glow
export function createStandingStone(opts: { seed: number; height: number; lean?: number; hook?: boolean }): StoneProp; // anchors: 'top', 'hook'
export interface ListeningStonesProp extends Prop {
  /** 0..1 proximity glow on the heart stone seam (interaction indicator). */
  setHeartHighlight(amount: number): void;
  /** Starts the wake sequence: heart seam floods with light, then the ring stones light one by one (~6 s total). */
  wake(): void;
  /** Instantly in the woken state (save restore). */
  setAwake(): void;
  /** 0..1 progress of the wake sequence. */
  readonly awake: number;
}
export function createListeningStones(seed: number): ListeningStonesProp; // ring radius 11, 7 stones 6–11 m, heart stone at centre. anchors: 'heart', 'above' (3 m over the heart), 'stone0'..'stone6' (tops)
export function createWindGate(seed: number): StoneProp;          // two leaning monoliths ≥ 28 m, gap ≈ 7 m along local X, passage along local Z. anchors: 'centre' (4 m up), 'threshold'
export interface PylonProp extends StoneProp { setRise(amount: number): void; } // 0 = buried (only the cap shows), 1 = risen ~1.8 m
export function createPylon(seed: number): PylonProp;
export interface MarkStoneProp extends Prop { setHighlight(amount: number): void; setFound(): void; }
export function createMarkStone(seed: number): MarkStoneProp;     // knee-high half-buried stone with the spiral wind glyph
```

## 10. Phase 6 — contract additions (2026-12-20, after the first playable)

Added to `src/core/types.ts` (all additive):

| Addition | Implemented by |
|---|---|
| `IPlayer.walkTo(target, { sprint?, stopDistance? })`, `IPlayer.setVisible(visible)`, `PlayerAction` + `'kneel' \| 'reach' \| 'raise-hand'` | Gameplay |
| `ICloth.holdAt(anchor \| null)` — one end held at a (moving) anchor, rest simulated, route suspended | Wind & Cloth |
| `IAudio.play(id, { pitch })` (semitones); `SoundId` + `stone-grind`, `lamp`, `door`, `pipe`, `vessel-wake`, `launch` | Audio |
| `IUI.showCard(…, style)`, `story:card.style` (`'chapter' \| 'line' \| 'title'`) | Audio & UI |
| `StoryBeat.requiresFlag`; actions `cloth-react.target`, `cloth-temperament`, `cloth-hold`, `fade`, `camera-framing`, `player-look`, `player-walk`, `player-visible`, `card.style` | Narrative |
| Story flags and milestones now persist across chapter changes (Game no longer resets the story between chapters; done-beat flags are chapter-qualified) | Director |
| Completing `final-escape` → `ui.showCredits()` → menu | Director |
| Debug: `?chapter=<id>` (with `?skipmenu`) starts a new game in that chapter | Director |

## 11. Chapter authoring guide (chapters 2–7)

`src/chapters/CrashSite.ts` is the reference implementation — read it first and follow its structure.

- One agent owns one chapter: `src/chapters/<Name>.ts` exporting `export const create<Name>: ChapterFactory`, plus that chapter's hero props in `src/world/props/<Name>Props.ts` (and any chapter-specific system as its own new file under `src/world/`). Nothing else may be edited; the director registers the chapter in `src/chapters/index.ts`.
- The level spec in `GAME_DESIGN_DOCUMENT.md` (your chapter's section) is binding for ids, coordinates, cloth route, flags and milestones; `NARRATIVE_BIBLE.md` for meaning; `ART_DIRECTION.md` for the look; GDD §17 for how to write story beats. Card text comes from `src/narrative/cards.ts`.
- Reuse, do not rebuild: `generateTerrain` (`src/world/TerrainGenerator.ts`, use `facetSoftness ≈ 0.8` for sand/soft ground, 0 for broken rock), `placeProp` / `GeoBuilder` / `createRockShape` / `RockField` / `Formations` / `InstancedScatter` (`src/world/ProceduralAssets.ts`), `Vegetation` + `applyWindSway` (`src/world/Vegetation.ts`), `propKit.ts` (`GeoBuilder`, `GlowMesh`, spiral glyph), the Chapter 1 stone props in `AncientStones.ts` (standing stones with hooks, pylons — the builders' vocabulary), `LightShaft` (`src/effects/LightShaft.ts`), `ATMOSPHERE_PRESETS` + `sunDirection()` (`src/effects/AtmospherePresets.ts`) as the starting point for the chapter's `AtmosphereProfile`.
- Journey runs toward −Z. Spawn at the south end; the previous chapter's exit landmark should be visible behind the spawn where the GDD says so (continuity).
- The camera sits to the +X/+Z of the explorer at 38° pitch (yaw 40°). **Dollhouse rule:** nothing tall may stand between the camera and the walkable path — walls/cliffs on the −X and −Z sides only, interiors are roofless cut-aways or open colonnades on the camera side. `ITerrain.heightAt` is single-valued: no bridges over walkable ground, no upper floors.
- Every stateful prop exposes an instant setter; `update()` rebuilds visible state from `ctx.story.getFlag(...)` idempotently (Continue restores flags, not `call`s).
- Budgets per chapter: ≤ 160k triangles, ≤ 150 draw calls, InstancedMesh for anything repeated, ≤ 200 colliders, build time ≤ 1 s. Deterministic from seeds. `dispose()` frees every geometry/material and removes its colliders.
- The earned spectacle of each chapter must not rely on placeholder geometry; the quiet stretches must stay quiet.
- You cannot run a browser. Type-check with `npx tsc --noEmit` (fix every error in your files) and, as the Chapter 1 agents did, verify headlessly: bundle your chapter into the session scratchpad and run it in Node against a mock `GameContext` to check that it builds, that spawn / every cloth beat / interactable / zone is reachable (not inside a collider, sensible heights), and that the flags flow.
## 12. Contract additions (2026-12-25, all seven chapters)

| Addition | What it is for |
|---|---|
| `TriggerZone.reach` | How far above or below its centre a zone counts. Needed where floors lie over each other (Ch 6). |
| Interactables only count within 6 m of his height | Same reason. |
| `ICloth.size` | 1 is the cape; larger makes a sail of it (Ch 7). |
| `UICallbacks.onPhoto`, `src/game/PhotoMode.ts` | P, or Photo Mode in the pause menu: the world stops and the camera is free. |
| `src/world/ModelLibrary.ts` | `.glb` models by name, with code-built fallbacks. |
| `src/world/CapeHistory.ts` | Hidden strips, and what the cape looks like after each chapter. |
| `src/audio/Players.ts`, `FULL_SCORE` | The full score. Off until approved. |

Chapter 7 does not move the ship: it stands still and `WorldBelow` slides under it. Only the places near the ship are drawn.

A save can be older than the level it points into. Chapters 3 and 4 put him back on the last safe spot when the saved place is now a drop.
