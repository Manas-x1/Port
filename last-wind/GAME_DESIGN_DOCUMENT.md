# THE LAST WIND — Game Design Document

Owner: Narrative & Level Design. Story canon: `NARRATIVE_BIBLE.md`. Contracts: `src/core/types.ts`. Look: `ART_DIRECTION.md`.
Chapter 1 is specified in `TECHNICAL_ARCHITECTURE.md` §6 and is authoritative there; this document summarises it (§9) and specifies chapters 2–7 (§10–15) in the same format so they can be built directly.

Contents: 1 Pillars · 2 Core loop · 3 Controls · 4 Camera language · 5 The cloth · 6 Wind personalities · 7 Interaction, UI, save · 8 Pacing and level-design rules · 9–15 Chapters 1–7 · 16 New prop/system needs · 17 Authoring rules for story data · 18 Contract gaps (resolved and open)

---

## 1. Pillars

1. **Follow the wind.** The only navigation system is a strip of red cloth and what the wind does to the world. No map, no marker, no objective text.
2. **Small figure, large world.** The explorer is a few pixels tall for most of the game. Scale, emptiness and one distant shape do the emotional work.
3. **Quiet, then one earned wonder.** Each chapter is mostly spare walking and ends a quiet stretch with exactly one spectacle.
4. **The world answers touch.** Every interaction changes the wind, and through the wind the route. Nothing is a collectible; nothing is a lock-and-key.
5. **Told without words.** A title, seven chapter cards and one sentence in the whole game. Everything else is behaviour, light and architecture.
6. **Never unfair, never forced.** The cloth guides, waits and comes back; it never drags, never teleports, never punishes a detour.

Non-goals: combat, inventory, health, fail states, timers, skill checks, dialogue, collect-a-thons.

## 2. Core loop

```
walk ──► notice the cloth ──► follow ──► it stops at a landmark (waits / is caught / circles)
  ▲                                              │
  │                                              ▼
continue north ◄── new space opens ◄── the wind changes ◄── touch the thing that glows
```

One turn of the loop is 40–90 seconds. A chapter is 5–8 turns, of which exactly one or two involve a mechanism (the "touch" step); the others resolve simply by arriving. Around the loop sit optional detours (1–2 per chapter) that cost 30–60 seconds and pay in lore only.

## 3. Controls

| Input | Action |
|---|---|
| W A S D / arrows / left stick | Move, camera-relative. Up is "away" (north-west on the ground, up-right on screen). |
| Shift / gamepad trigger | Sprint (6.2 m/s; walk 3.4 m/s). Unlimited. |
| E / gamepad south button | Interact with the nearest glowing thing in range. |
| Esc / Start | Pause (resume, restart chapter, settings, quit to menu). |
| Any key | Wake up (Chapter 1), dismiss the main menu's idle state. |

No jump, no camera stick, no crouch. The explorer cannot die, fall off anything, or get stuck: playable bounds are soft (the player is turned back gently), chasms and walls are colliders.

## 4. Camera language

- **Default framing** (`DEFAULT_FRAMING`): long lens fov 30°, 30 m back, pitch 38°, orbit yaw 40°, 2.5 m look-ahead. Fixed yaw for the whole game: travel always reads up-and-right.
- **Per-chapter framing** (`ChapterInstance.cameraFraming`) nudges only distance and pitch (table below). Yaw changes only inside shots.
- **Interests** (`CameraInterest`) pull the frame toward a landmark while the player is near it. Use them at every cloth beat that sits on a tall object, and to widen the frame on approach to a spectacle.
- **Shots** (`CameraShot`) are for the one spectacle per chapter, plus at most two short "glances" (hold ≤ 3 s, `keepPlayer ≥ 0.6`) that show the player where a mechanism is. Rules:
  - Triggered by the player walking into a zone or pressing interact — never by a timer.
  - Blend in ≥ 3 s for spectacle. Hold 4–7 s. Always blend back.
  - Player control stays **on** during glances. For a spectacle, control is taken for the blend-in and hold only, and only if movement would break the composition.
  - Longest loss of control outside the ending: 12 s.
- **The dollhouse rule (interiors and canyons).** With a fixed camera to the +X/+Z of the player, any tall geometry on the +X or +Z side of a walkable space hides the player. So: full-height walls only on the −X and −Z sides; walls on the camera side are low (≤ 1.5 m), broken, or absent; roofs are fallen or exist only beyond the far wall. Where a real enclosure is essential (the Throat passage, the Great Door), keep it shorter than 30 m and raise pitch with an interest. See §16 for the optional occlusion fade.

| Chapter | distance | pitch | Notes |
|---|---|---|---|
| 1 Crash | 30 | 38° | default |
| 2 Canyons | 32 | 38° | in the slot canyon an interest sets 24 m / 52° |
| 3 Architecture | 30 | 34° | lower, so columns tower; nave shot is near-level |
| 4 City | 28 | 40° | tight in fog; opens to 150 m in the reveal |
| 5 Fields | 36 | 34° | wide, to read the waves in the grass |
| 6 Great Structure | 46 outside / 32 inside | 30° / 38° | approach must feel enormous |
| 7 Way Out | 34 | 34° | |

## 5. The cloth

The cloth is a verlet strip driven by the wind system, steered by loose attractors (`ClothBeat`s) and a behaviour state machine. It is never placed, only blown. Canon (bible §3): it has no will — every behaviour below must be *motivated by visible air* (a gust lifts it, a lee drops it, an eddy turns it).

### 5.1 Behaviour states and when each is used

| State | Reached by | Reads as | Use it for | Budget |
|---|---|---|---|---|
| RESTING | beat kind `rest` | A rag on the ground or draped on something | Still air; the start of a chapter; the three silences | Any, but give it air to be lifted by |
| DRIFTING | travel `drift` | Low, slow, aimless float | Quiet stretches; weak wind (Ch 3) | Any |
| WAITING | kind `wait` | Hovering or perched, facing back along the route | The default "come here" | Most beats |
| LEADING | travel `lead` | Steady travel at a followable pace | Normal movement between beats | Most travel |
| RUSHING | travel `rush` | Snatched by a gust, fast, high | Momentum, crossing gaps, entering a reveal | ≤ 2 per chapter |
| CAUGHT | kind `caught` | Snagged, straining, flapping hard | A natural pause; "help me"; hooks | ≤ 2 per chapter |
| RETURNING | automatic (player far off-route for long) | Comes back from the direction of the route, higher than usual | Lost players | System-driven |
| REACTING | `cloth.react()` / story `cloth-react` | A one-second flourish: `startle`, `still`, `joy`, `attend` | Punctuation after an interaction or milestone | ≤ 4 per chapter |
| CIRCLING | kind `circle` | Slow orbit around a point | "This is the thing" — heart stone, plaza glyph, dais, vessel | ≤ 1–2 per chapter |
| INVESTIGATING | kind `investigate` | Close hover, nuzzling an object | Hooks, mechanisms, murals | ≤ 2 per chapter |
| REVEALING | kind `reveal` | Deliberate, held high in an opening | The last beat of a chapter; a doorway | 1 per chapter |
| HIDING | kind `hide` | Out of sight behind an obstacle | Tension; a bend, a door | ≤ 1 per chapter, and see fairness rules |
| ESCAPING | kind `escape` | Rising away, not coming back | Ch 7 ascent only | Once in the game |
| COMPANION | kind `companion` | Floating at shoulder height beside the explorer | Act III; the reunion walk in Ch 4 | From Ch 4 on |

### 5.2 Fairness rules (binding for level design)

1. From every beat, **the next beat's landmark is visible**, or a secondary clue points to it: dust streaming along the ground, vegetation leaning, a lit lamp, a sounding stone, a shaft of light.
2. A `hide` beat keeps the cloth out of sight for at most ~12 s of walking, with at least two secondary clues, and the hiding place is the only place it could be.
3. A beat gated by `requiresFlag` always has its mechanism within 60 m, glowing, and — if not in view — pointed at by a glance shot or a secondary clue within 10 s of the cloth arriving.
4. Detours are never punished. While the player explores off-route the cloth waits; after a long absence it comes back and waits at a visible landmark. It never arrives *in front of* the player from nowhere.
5. Spacing between beats: 35–60 m in Ch 1–2, 40–80 m in Ch 3–6, up to 115 m for companion walks. Release radius 5–10 m; 12–14 m for reveals.
6. No beat sits where the camera-side geometry hides it (dollhouse rule).

### 5.3 Evolution (`ICloth.temperament`, set by chapter code on load and at milestones)

| Ch | temperament | In practice |
|---|---|---|
| 1 | 0.00 → 0.15 | Short hops, long waits, low, hesitant. |
| 2 | 0.15 → 0.30 | Longer legs, first rush, first hide. |
| 3 | 0.30 → 0.50 | Slow and close; investigates. |
| 4 | 0.50 → 0.65 | Quick, assured — then helpless; first companion walk. |
| 5 | 0.65 → 0.85 | Companion by default; mirrors the player. |
| 6 | 0.85 → 1.00 | Deliberate; pulled in straight lines near the Great Hook. |
| 7 | 1.00 | Steady; then no behaviour at all; then a banner; then free. |

## 6. Wind personalities

`WindProfile` numbers per chapter. `direction` is the heading the wind blows **toward** (0 = +Z, 180° = π = toward −Z, the direction of travel). Profiles change through story `wind-profile` actions with the blend given. Chapter 1 rows are the values in `CrashSite.ts`, as built.

| Ch | State | direction | strength | gustiness | gustInterval | turbulence | Character |
|---|---|---|---|---|---|---|---|
| 1 | before waking (`WIND_STILL`) | north | 0.03 | 0.05 | [16, 28] | 0.10 | Nothing moves. |
| 1 | awake (`WIND_BREEZE`) | north | 0.22 | 0.25 | [9, 18] | 0.30 | A faint, uncertain breath. |
| 1 | stones awake (`WIND_WOKEN`) | toward the Gate | 0.45 | 0.40 | [6, 12] | 0.35 | The plain has noticed. |
| 2 | open desert | 200° (3.49) | 0.38 | 0.50 | [7, 14] | 0.30 | Dry, steady, streaking the sand. |
| 2 | slot canyon | 180° (3.14) | 0.55 | 0.70 | [4, 9] | 0.20 | Funnelled, whistling, in pulses. |
| 2 | the Choke (before the Vane) | 180° (3.14) | 0.05 | 0.0 | [30, 40] | 0.0 | Dead end, dead air. |
| 2 | amphitheatre | 180° (3.14) | 0.30 | 0.35 | [6, 11] | 0.60 | Turning slowly in the bowl. |
| 3 | sealed | 180° (3.14) | 0.06 | 0.10 | [14, 26] | 0.15 | Still. Draughts under doors. |
| 3 | wind-catch open | 180° (3.14) | 0.34 | 0.45 | [6, 12] | 0.25 | The building breathes. |
| 4 | streets | 170° (2.97) | 0.22 | 0.60 | [5, 11] | 0.70 | Fitful, round corners, in eddies. |
| 4 | bridge raised | 170° (2.97) | 0.45 | 0.50 | [4, 8] | 0.55 | Updraught; the fog tears. |
| 4 | after the reunion | 180° (3.14) | 0.30 | 0.30 | [8, 14] | 0.35 | Settled, at the explorer's back. |
| 5 | fields | 185° (3.23) | 0.50 | 0.35 | [6, 12] | 0.25 | Broad, generous, long rolling waves. |
| 5 | the answer | 185° (3.23) | 0.70 | 0.40 | [3, 6] | 0.45 | Circling the bowl (plus a vortex zone). |
| 5 | the Thread | 180° (3.14) | 0.60 | 0.25 | [8, 14] | 0.15 | A straight, smooth river of air. |
| 6 | causeway | 180° (3.14) | 0.55 | 0.50 | [5, 10] | 0.30 | Drawn inward: the structure inhales. |
| 6 | entry hall | 180° (3.14) | 0.12 | 0.20 | [10, 18] | 0.20 | Vast and nearly still. |
| 6 | one stop / two stops | 180° (3.14) | 0.30 / 0.45 | 0.35 | [6, 10] | 0.30 | Each stop adds a voice and a draught. |
| 6 | awake | 180° (3.14) | 0.65 | 0.40 | [4, 8] | 0.50 | The whole building breathing. |
| 7 | harbour | 180° (3.14) | 0.30 | 0.20 | [9, 16] | 0.20 | Warm, even, expectant. |
| 7 | the calm | 180° (3.14) | 0.02 | 0.0 | [60, 90] | 0.0 | The third silence. |
| 7 | vessel awake | 180° (3.14) | 0.45 | 0.30 | [6, 10] | 0.30 | Returned, glad. |
| 7 | launch | 180° (3.14) | 0.95 | 0.40 | [2, 4] | 0.70 | Everything the planet has (plus a vortex zone). |

`WindZone`s do the local work: `calm` in lees and dead ends, `funnel` along canyons and naves, `vortex` around circle beats and the launch well, `boost` at gates. Zones are added/removed from story `call` actions.

Dead calm (strength ≤ 0.06 everywhere) is reserved for the three silences (bible §6.3).

## 7. Interaction, UI and save rules

### 7.1 Interaction

- The indicator is the object itself: a songstone seam or bronze fitting that brightens with proximity (`Interactable.setHighlight(0..1)`). No floating label, no outline.
- One key, one press. No holds, no mashing, no menus.
- Every **main** interaction follows the same five-step sentence, in this order, within ~8 seconds:
  1. the explorer acts (`player-action: 'inspect'`),
  2. the object responds (motion + light + one sound),
  3. the wind changes (a gust, a new profile or zone),
  4. the cloth reacts (`cloth-react`, then it is released toward the next beat),
  5. the route opens (a collider is removed, a path appears).
- Main interactions set a story flag that a cloth beat is waiting on (`requiresFlag`). The cloth is the lock; there are no doors that open without the wind passing through them.
- Optional interactions set a `…-found-…` flag, play one small response, and never touch the route.
- Interactables are `once` unless stated.

### 7.2 UI

- No HUD at all during play. No minimap, compass, quest log, prompt text, counters or achievements pop-ups.
- Cards (`story:card`): small, low, quiet; the ones listed in the bible §9 and nothing else.
- Main menu: Start, Continue (if a save exists), Settings, Credits — over a live view of the crash site.
- Pause: Resume, Restart chapter, Settings (master / music / sfx volume, quality, shadows, post-fx), Quit to menu.
- Fades: black, 1–3.5 s, between chapters and into the orbit view.

### 7.3 Save

- One slot, automatic, `localStorage`. The Game saves on every `story:milestone`, every `cloth:beat-arrived`, on pause and on `chapter:complete`.
- Saved: chapter, cloth beat index, flags, milestones, player position and heading.
- **Flags and milestones last the whole journey.** The Game carries them from chapter to chapter (`loadChapter(next, carried)`); they are cleared only by New Journey, Continue (replaced by the save) and quitting to the menu. A later chapter may react to an earlier discovery.
- **Continue** rebuilds the chapter, places the player and cloth, and calls `story.loadChapter(chapter, restored)`. The StoryManager then: skips the `start` beats (no replayed wake-up), gives the player control, re-applies the ambient state (wind profile, atmosphere, music level, confidence) of every finished beat, and lets any *unfinished* flag/milestone beat whose condition already holds run again from its beginning.
- A `once` beat counts as finished only when its last action has run (flag `beat:<chapterId>/<beatId>`). A beat interrupted by quitting replays on Continue. See §17 for what this demands of chapter authors.
- Restart chapter clears that chapter's own flags, milestones and done-beat records — everything earlier chapters left behind is kept — and replays it from its start.
- Design consequence: **everything a chapter shows must be derivable from flags.** A door is open because `ch3-screen-open` is true, not because a callback once ran.

## 8. Pacing and level-design rules

### 8.1 Targets

| Ch | Title | Act | Target | Route length | Mechanisms | Spectacle |
|---|---|---|---|---|---|---|
| 1 | The Crash | I | 4–5 min | ≈ 300 m | heart stone | The Wind Gate beyond the ridge |
| 2 | The Red Canyons | I | 4–5 min | ≈ 500 m | the Vane | The Organ Cliff |
| 3 | The Silent Architecture | II | 4.5–5.5 min | ≈ 450 m | the wind-catch | The Illuminated Doorway |
| 4 | The Forgotten City | II | 5–6 min | ≈ 450 m | wind-lock, breath-plate | The fog tears open over the city |
| 5 | The White Fields | III | 4–5 min | ≈ 480 m | the dais | The spiral in the grass; first sight of the Great Structure |
| 6 | The Great Structure | III | 5–6 min | ≈ 480 m | two stops | The Loom Chamber wakes |
| 7 | The Way Out | III | 4–5 min | ≈ 210 m + ending | the knot | Launch; the planet from orbit |
| | | | **31–37 min** | | | |

### 8.2 Shape of every chapter

1. **Arrival** (20–40 s): control within 5 s of fade-in; chapter card a few seconds later; the cloth already present, doing something small.
2. **First leg** (60–90 s): two or three easy beats that teach this chapter's wind.
3. **Quiet walk** (30–50 s): one long leg with nothing to do. The least dense part of the level; the music is off or nearly off. *Mandatory.*
4. **The stop** (40–80 s): the cloth is held; the player finds and works the mechanism.
5. **Release** (20–40 s): the wind changes; the cloth runs; the space opens.
6. **Spectacle** (10–15 s of shot inside a 40–60 s space).
7. **Exit** (20–40 s): a last walk to a doorway-like threshold; `reveal` beat; fade.

Optional detours hang off stages 2, 3 or 5 — never off 4 (don't split the player's attention at the mechanism) and never after 6.

### 8.3 Space rules

- Journey axis is −Z. Spawn near z ≈ +20, exit near the minimum z. Lateral play space ±60 to ±150 m.
- Terrain mesh extends ≥ 700 m so the horizon dissolves in fog; playable bounds are soft.
- Each chapter's exit landmark is the next chapter's first backdrop (and vice-versa): the Wind Gate's back is behind the Ch 2 spawn, the Low Door behind the Ch 3 spawn, and so on. The planet must read as one continuous road.
- One-level worlds: `ITerrain.heightAt` is single-valued. Bridges, stairs and ramps are terrain; anything "under" or "over" is scenery behind a collider.
- Quiet frames hold ≤ 5 distinct objects (art direction §3). If a stretch feels empty, remove something.

---

## 9. Chapter 1 — The Crash (as built)

Authoritative spec: `TECHNICAL_ARCHITECTURE.md` §6. Summary only; nothing here overrides it.

- **Place.** A pale plain. Bounds x ∈ [−110, 110], z ∈ [−260, 60]. Wreck at the origin with a skid trench from (6, 55); explorer spawns lying at (−4, 3).
- **Route.** `snag-mast` (caught on the wreck's bent antenna, waits for flag `awake`) → `first-rest` (a short hop to a small rock) → `debris-wait` (wing fragment) → `thorn-snag` (dead tree, struggling) → `ridge-crest` (a gust carries it over the dune, briefly out of sight) → `stones-circle` (circles the heart stone of the Listening Stones, waits for `stones-awake`) → `gate-reveal` (centre of the Wind Gate).
- **Mechanism.** Touching the heart stone (`heart-stone`) wakes the ring of seven stones and raises a line of buried pylons from the ring to the Gate.
- **Spectacle.** Cresting the dune ridge (zone `ridge-crest`): the Listening Stones and, beyond them, the two leaning monoliths of the Wind Gate.
- **Optional.** Flight recorder (`flight-recorder`) at (7, 6); buried mark stone (`mark-stone`) with the first spiral glyph at (−55, −80).
- **Flags.** `awake`, `stones-awake`, `found-recorder`, `found-mark`. **Milestones.** `ch1-awake`, `ch1-first-follow`, `ch1-ridge`, `ch1-stones-awake`, `ch1-complete`.
- **Exit.** Zone `wind-gate` (answers only once the stones are awake; sets `ch1-gate-passed`) → `chapter:complete` → `red-canyons`.
- **Narrative jobs** (bible §5): establish that the cloth is wreckage; that it moves only when approached; hooks, threads and drifts on the seven stones; the first silence; the explorer's first act of initiative.
- **Card.** I — The Crash, after the explorer stands and the first breath of wind arrives. (As built, card II is shown at the Gate because the game currently ends there; it moves to `ch2-card` when Chapter 2 exists.)
- **Wind.** `WIND_STILL` (strength 0.03) → `WIND_BREEZE` (0.22) once awake → `WIND_WOKEN` (0.45, toward the Gate) once the stones wake.
- **Feel.** confidence 0 → 0.15 (first follow) → 0.4 (stones awake); temperament 0 → 0.15; music 0 → 0.2 → 0.45 (ridge) → 0.7 (stones awake).

---

## 10. Chapter 2 — The Red Canyons (`red-canyons`)

> **As built (2026-12-25).** The organ door is a puzzle: the cliff plays four notes, and he plays the same four on five stone pipes. Loose sand slides carry him down, gusts have to be waited out at the gaps, and flat creatures made of wind circle overhead. One hidden strip of cloth.

*Act I. Through the Gate the land falls away into red mesa country. The cloth crosses an open flat, enters a slot canyon and reaches a dead end choked with sand. The explorer turns an ancient vane; the canyon's own wind blasts the passage clear; beyond it a cliff turns out to be a wall of organ pipes.*

Playable bounds: x ∈ [−130, 130], z ∈ [−470, 50]. Terrain ≥ 700 m; distant mesas and pillars outside the bounds. The start sits ≈ 14 m above the desert floor.

| Thing | Where (x, z) | Notes |
|---|---|---|
| Wind Gate, far side (set dressing) | (0, 46) | Backs of the two Ch 1 monoliths. Continuity only. |
| Spawn | (0, 22), heading 180° | Standing, facing down the slope. |
| The Descent — sand ramp dropping ≈ 14 m | z 10 → −30 | Zone `ch2-overlook` at (0, −8) r 12. First view of the mesas. |
| The Sentinels — 9 free-standing red pillars, 18–40 m | scattered, x ∈ [−70, 70], z ∈ [−36, −160] | Named: First Sentinel (10, −40); Balanced Rock (−22, −84), top ≈ 9 m; Twin Needles (30, −110), (38, −118). Each casts a wind shadow (`calm` zone in its lee). |
| Singing Pillar (optional interact) | (−70, −108) | Bored hole 3 m up; whistles on gusts. |
| Dead canyon tree | (14, −128) | Beat 2. |
| Weaver's Niche (optional interact) | (64, −152) | Alcove in the east mesa wall; first mural; one small hook. |
| The Long Flat | (14, −128) → (−6, −200) | 75 m of bare red ground and long shadows. The quiet walk. |
| Canyon mouth — slot between two mesa walls | (−6, −205) | Zone `ch2-canyon-mouth` r 10. A boulder at (−6, −204). |
| Slot canyon "the Reed" (centreline) | (−6, −205) → (−18, −236) → (4, −264) → (−10, −292) → (−2, −316) | Walls 24–34 m on the −X side, low/broken on the +X side (dollhouse rule). Floor 6–9 m wide. |
| Rock horn | (5, −263), 5 m up | Beat 5. |
| The Choke — dead-end chamber, r 9 | (−2, −318) | Zone `ch2-choke` r 9. A carved slot in the north wall at (−2, −327) is plugged with sand (collider `ch2-plug`). A drift of husks under a hook on the slot's lintel. |
| The Vane (interact `ch2-vane`) | (−5, −315) | Stone fin 3 m tall on a bronze pivot, jammed edge-on to the canyon. |
| The Throat — carved passage | (−2, −327) → (0, −354) | 4 m wide, 27 m long, dark, light at the far end. The one true enclosure in the chapter. |
| The Amphitheatre — natural bowl, r 46 | centre (0, −400) | Zone `ch2-amphitheatre` at (0, −362) r 9. |
| The Organ Cliff | face along z ≈ −446, x ∈ [−75, 75], 70–95 m tall | 23 natural hoodoo columns bored into pipes; a hook at each pipe mouth. Partly natural, partly made. |
| The Low Door | (0, −440) | 6 m arch at the cliff foot, warm light inside. Zone `ch2-door` at (0, −438) r 7 → chapter complete. |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `sentinel-lee` | rest | — | foot of the First Sentinel, lee side (10, −40) | 6 | Lies dead in the wind shadow until the player is close and a gust reaches round the pillar. |
| 1 | `balanced-rock` | wait | lead | top of the Balanced Rock (−22, −84) | 8 | |
| 2 | `dry-tree` | caught | lead | dead tree branch (14, −128), 2.5 m up | 5 | |
| 3 | `canyon-mouth` | wait | drift | boulder at the slot entrance (−6, −204) | 9 | Low and slow across the Long Flat, never more than ~25 m ahead. |
| 4 | `first-bend` | hide | rush | behind the first bend (−18, −237) | 7 | Out of sight; dust streams along the canyon floor and the walls whistle. |
| 5 | `rock-horn` | caught | lead | rock horn (5, −263), 5 m up | 6 | |
| 6 | `choke` | investigate | lead | the Vane (−5, −315), 2 m up | — | `circleRadius: 2.5`, `requiresFlag: 'ch2-passage-open'`. Hovers between the Vane and the plugged slot. |
| 7 | `throat-exit` | wait | rush | far end of the Throat (0, −358), 2 m up | 10 | Blown through the cleared slot. |
| 8 | `organ-door` | reveal | lead | in the Low Door (0, −436), 4 m up | 10 | Last beat. |

Story flags: `ch2-vane-turned` (the Vane has been pushed), `ch2-passage-open` (the sand has cleared — set 4 s later), `ch2-found-mural`, `ch2-found-pillar`.
Milestones: `ch2-arrived`, `ch2-canyon`, `ch2-vane-turned`, `ch2-amphitheatre`, `ch2-complete`.

**Interactables**

| id | where | r | consequence |
|---|---|---|---|
| `ch2-vane` | (−5, −315) | 2.6 | **Main.** The explorer leans on the fin; it grinds 70° round. The dead air of the Choke becomes a funnel aimed at the plugged slot: over 4 s the sand plug blasts out north (prop `setCleared(0→1)`), collider `ch2-plug` is removed, a spiral glyph is scoured clean on the rock beside the slot. Wind zone `ch2-choke-calm` removed, `ch2-choke-funnel` added. Sets `ch2-vane-turned`, then `ch2-passage-open`. |
| `ch2-niche` | (64, −152) | 3 | Optional. The mural's seams glow in sequence along the procession. Sets `ch2-found-mural`. |
| `ch2-singing-pillar` | (−70, −108) | 2.5 | Optional. The explorer covers the lower hole; the note drops; three Sentinels answer one after another, in a line that points at the canyon mouth, each glowing as it sounds. Sets `ch2-found-pillar`. |

**Zones**: `ch2-overlook` (0, −8) r 12 · `ch2-canyon-mouth` (−6, −205) r 10 · `ch2-choke` (−2, −318) r 9 · `ch2-amphitheatre` (0, −362) r 9 · `ch2-door` (0, −438) r 7.

**Wind zones**: `calm` in the lee of each named Sentinel (r 7, strength 0.8); `funnel` segments along the Reed (r 12 each, strength 0.7, direction along the centreline); `ch2-choke-calm` (−2, −318) r 12 strength 0.9 until the Vane turns, then `ch2-choke-funnel` (r 12, strength 0.9, direction 180°); `vortex` in the Amphitheatre (0, −400) r 40 strength 0.35.

**Story beats** (sketch; `→` = then)

| id | when | do |
|---|---|---|
| `ch2-intro` | start | confidence 0.3 → cloth-temperament 0.15 → camera-framing { distance 32 } → wait 4 → milestone `ch2-arrived` |
| `ch2-card` | zone `ch2-overlook` | `chapterCard('red-canyons')` |
| `ch2-enter-canyon` | zone `ch2-canyon-mouth` | wind-profile *slot canyon* (blend 4) → atmosphere { fogDensity 0.012, exposure 1.12, vignette 0.42, dustAmount 0.7 } (blend 5) → music 0.25 (blend 6) → milestone `ch2-canyon` |
| `ch2-dead-end` | zone `ch2-choke` | wind-profile *the Choke* (blend 3) → music 0 (blend 3) → player-action `look-around` (no wait) |
| `ch2-vane` | interact `ch2-vane` | player-control off → player-action `reach` → sound `stone-grind` → call *turn vane, swap wind zones, start plug clearing* → flag `ch2-vane-turned` → gust 0.9 / 4 s / 180° → wait 1.5 → cloth-react `startle` → player-control on → wait 2.5 → flag `ch2-passage-open` → wind-profile *slot canyon* (blend 2) → player-confidence 0.35 → cloth-temperament 0.3 → milestone `ch2-vane-turned` |
| `ch2-reveal` | zone `ch2-amphitheatre` | atmosphere { fogDensity 0.005, bloom 0.45, sunDisc 0.8, exposure 1.0, vignette 0.3 } (blend 4) → wind-profile *amphitheatre* (blend 4) → music 0.8 (blend 3) → sound `reveal` → shot *Organ Cliff* (awaited) → sound `pipe` → player-confidence 0.4 → milestone `ch2-amphitheatre` |
| `ch2-found-mural` / `ch2-found-pillar` | interact | player-action `inspect` → sound `resonate` → call *glow sequence* → flag |
| `ch2-exit` | zone `ch2-door` | player-control off → milestone `ch2-complete` → complete-chapter `silent-architecture` |

**Spectacle — the Organ Cliff.** Trigger: zone `ch2-amphitheatre`, as the explorer steps out of the dark Throat. Control stays on.

```ts
{ target: new THREE.Vector3(0, 38, -446),
  framing: { distance: 95, pitch: 0.21 /* 12° */, yaw: 0.35 /* 20° */, fov: 34 },
  blendIn: 3.5, hold: 4.5, blendOut: 3, keepPlayer: 0.25 }
```

The camera sinks and pulls back until the whole cliff stands over a speck of an explorer. A gust carries the cloth across the bowl toward the Low Door; as it passes the pipes they sound from the outside in, each seam glowing as it speaks.

**Palette and atmosphere.** `PALETTE.redCanyons`; `ATMOSPHERE_PRESETS['red-canyons']` (late afternoon, low warm back-three-quarter sun, teal-green sky filling the shadows). Three states: open desert (preset) → canyon (deeper fog, raised exposure so the crimson shadows stay readable, heavier dust) → amphitheatre (clear air, sun disc on the cliff). The cloth must out-saturate the rock: keep it in sun or against shadow, never against lit terracotta.

**Audio.** Ambience `red-canyons`: dry wind over sand, far rockfall. Music off on the desert, a thin drone in the canyon, cut to nothing at the dead end, full statement at the cliff. The canyon whistles in pulses with the gusts (pitch tied to `wind.gust`). The Vane: `stone-grind` then the roar of sand. Organ pipes: `pipe`, layered, low.

**Time budget.** Arrival and descent 30 s · Sentinels 70 s · Long Flat 30 s · canyon to the Choke 55 s · the Vane 40 s · Throat and reveal 45 s · walk to the door 30 s ≈ 5 min at a walk, 4 min with some sprinting.

**New needs.** Mesa/pillar generator with strata bands (vertex colour); slot-canyon wall kit with camera-side cut-down; sand-plug prop with `setCleared()` and a burst of sand particles; pivoting Vane prop (`setAngle()`); Organ Cliff hero prop (`setPipeGlow(index, amount)`); wind-streaked sand ground shader variation; ground dust streamers that follow `funnel` zones (secondary clue).

---

## 11. Chapter 3 — The Silent Architecture (`silent-architecture`)

> **As built (2026-12-25).** Rebuilt around the cape (Decision 013). Added since: light through the windows shows which slabs hold, hooks to swing from over the drop, a road of banners that his gathered wind fills, and lost cloths that stir as he passes. One hidden strip of cloth.

*Act II. Behind the cliff lies an immense roofless complex in dusk-violet stone. There is no wind here: the cloth lies on the steps like the rag it is. Draught by draught it crosses a forecourt and a hall of columns to a great stone screen it cannot pass. The explorer finds the wind-catch that once fed the building and opens it; the hall wakes — chimes, moving light — the screen swings open, and at the end of a dark nave one enormous doorway is blazing.*

Playable bounds: x ∈ [−95, 95], z ∈ [−330, 40]. Outside the complex walls: violet haze, the back of the Organ Cliff to the south.

| Thing | Where (x, z) | Notes |
|---|---|---|
| Low Door, inner side; dark vestibule | (0, 28) | Behind the spawn. |
| Spawn | (0, 16), heading 180° | |
| The Forecourt — sunken court 56 × 44, broken colonnade of 24 columns (9 m) | centre (0, −24) | Every column has an empty hook. Zone `ch3-forecourt` at (0, −20) r 14. |
| Forecourt steps | (0, −6) | Beat 0. |
| Hook column | (−14, −40) | Beat 1. Seam glows while the cloth is at the hook. |
| Hall of Columns — 4 rows × 9 columns, 22 m tall; roof fallen in three places | x ∈ [−30, 30], z ∈ [−60, −168] | Light shafts at (8, −84), (−10, −128), (12, −156). Dead bronze chimes hang from the surviving lintels. Zone `ch3-hall` at (0, −62) r 10. |
| Loom Room (optional interact) | (52, −112) | Reached from the east aisle at (32, −112). |
| Wind-catch Court — 20 × 20, open to the sky | centre (−56, −150) | Reached from the west aisle at (−32, −150). The wind-catch: a stone scoop 12 m up on the court's north wall, turned away from the evening wind. Lever stone (interact `ch3-windcatch`) at (−58, −152). |
| The Reed Screen — louvred stone screen, 14 m tall, 12 m wide | (0, −172) | Closed; collider `ch3-screen`. Faint bright light beyond. Zone `ch3-screen` at (0, −164) r 10. |
| The Long Nave — 26 m wide, 36 m tall, roofed beyond the far wall only | z ∈ [−176, −296] | Dark. Zone `ch3-nave` at (0, −182) r 8. |
| Small Chair cell (optional interact) | (−38, −214) | Door in the nave's west wall. |
| The Mural Wall | west wall of the nave at (−12, −262), 18 m long | The great mural (bible §5). Interact `ch3-mural` at (−10, −262). |
| The Illuminated Doorway — portal 26 m tall, 9 m wide | (0, −300) | A `LightShaft` pours down the nave toward +Z. Zone `ch3-door` at (0, −304) r 8 → chapter complete. |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `court-steps` | rest | — | forecourt steps (0, −6) | 5 | Limp. The second silence. Lifted by the first draught from the hall. |
| 1 | `column-hook` | investigate | drift | hook of the column at (−14, −40), 4 m up | 6 | `circleRadius: 1.5`. The first structure that visibly answers the cloth. |
| 2 | `first-shaft` | wait | drift | in the light shaft at (8, −84), 2.5 m up | 7 | Dust motes turn around it. |
| 3 | `fallen-capital` | rest | drift | draped on a fallen capital in the shaft at (−10, −128) | 6 | |
| 4 | `reed-screen` | caught | lead | pressed against the Reed Screen (0, −170), 5 m up | 6 | `requiresFlag: 'ch3-screen-open'`. |
| 5 | `nave-mid` | wait | rush | mid-nave (0, −226), 3 m up | 10 | Swept down the nave by the new draught. |
| 6 | `mural` | investigate | lead | the Mural Wall (−10, −262), 3 m up | 7 | `circleRadius: 3`, `hold: 4`. On the route; touching the mural is optional. |
| 7 | `bright-door` | reveal | lead | in the Illuminated Doorway (0, −296), 6 m up | 12 | Last beat. A red speck in white light. |

Story flags: `ch3-screen-open`, `ch3-read-mural`, `ch3-found-loom`, `ch3-found-chair`.
Milestones: `ch3-arrived`, `ch3-hall`, `ch3-screen-open`, `ch3-nave`, `ch3-complete`.

**Interactables**

| id | where | r | consequence |
|---|---|---|---|
| `ch3-windcatch` | (−58, −152) | 2.5 | **Main.** The explorer hauls the lever stone down. Twelve metres above, the scoop swings into the wind over the walls; a draught pours into the court and through the hall. Wind profile → *wind-catch open*; `funnel` zone down the nave; the bronze chimes begin to sound; dust in the light shafts streams sideways; the louvres of the Reed Screen swing open on the airflow (prop `setOpen(0→1)` over 3 s, collider `ch3-screen` removed). Sets `ch3-screen-open`. The building is no longer silent, for the rest of the chapter. |
| `ch3-mural` | (−10, −262) | 3 | Optional, on the route. The mural's seams light in four passes: figures → a banner on a hook → lines of wind running out across the land → small figures following a streamer. Sets `ch3-read-mural`. |
| `ch3-loom` | (52, −112) | 2.5 | Optional. The petrified half-banner: its weave lights as a spiral glyph; dust falls from the warp. Sets `ch3-found-loom`. |
| `ch3-small-chair` | (−38, −214) | 2 | Optional. The explorer kneels; the bone bead on the toy streamer ticks once against the hook. The cloth, if near, goes `still`. Sets `ch3-found-chair`. |

**Zones**: `ch3-forecourt` (0, −20) r 14 · `ch3-hall` (0, −62) r 10 · `ch3-screen` (0, −164) r 10 · `ch3-nave` (0, −182) r 8 · `ch3-door` (0, −304) r 8.

**Wind zones**: none until the wind-catch opens (a faint `funnel` from hall to forecourt, strength 0.2, gives beat 0 its lift). After: `ch3-court-boost` at the court (r 14, ×1.6), `ch3-nave-funnel` along the nave (r 16 segments, strength 0.7, direction 180°).

**Story beats** (sketch)

| id | when | do |
|---|---|---|
| `ch3-intro` | start | confidence 0.4 → cloth-temperament 0.3 → camera-framing { pitch 34° } → music 0 → wait 4 → milestone `ch3-arrived` |
| `ch3-card` | zone `ch3-forecourt` | wait 2 → `chapterCard('silent-architecture')` |
| `ch3-hook-answers` | cloth-beat `column-hook` arrived | sound `resonate` → call *column seam glow on* |
| `ch3-hall` | zone `ch3-hall` | atmosphere { exposure 1.1 } (blend 4) → milestone `ch3-hall` |
| `ch3-stuck` | cloth-beat `reed-screen` arrived | wait 2 → sound `chime` (one, from the west) → cloth-react `attend` (target: the court doorway) → call *lever stone highlight pulse; dust trickle from the court doorway* → shot *glance at the wind-catch* (not awaited; hold 2.5, keepPlayer 0.7) |
| `ch3-windcatch` | interact `ch3-windcatch` | player-control off → player-action `reach` → sound `stone-grind` → call *swing scoop* → gust 0.8 / 5 s / 180° → wind-profile *wind-catch open* (blend 3) → sound `chime` → music 0.45 (blend 6) → wait 1.5 → player-control on → call *open Reed Screen, add wind zones* → sound `door` → wait 3 → flag `ch3-screen-open` → cloth-react `joy` → player-confidence 0.45 → cloth-temperament 0.5 → milestone `ch3-screen-open` |
| `ch3-nave` | zone `ch3-nave` | atmosphere { fogDensity 0.016, bloom 0.8, vignette 0.55 } (blend 4) → music 0.85 (blend 4) → sound `reveal` → shot *the Illuminated Doorway* (awaited) → milestone `ch3-nave` |
| `ch3-mural` etc. | interact | player-action `inspect` (`kneel` at the small chair) → sound `resonate` → call *light passes* → flag; `ch3-mural` also: cloth-react `still`, player-confidence 0.5 |
| `ch3-exit` | zone `ch3-door` | player-control off → atmosphere { exposure 2.2, bloom 1 } (blend 2) → wait 1.5 → milestone `ch3-complete` → complete-chapter `forgotten-city` |

**Spectacle — the Illuminated Doorway.** Trigger: zone `ch3-nave`, just through the opened screen. Control off for the blend-in and hold (movement would break the symmetry), max 9.5 s.

```ts
{ target: new THREE.Vector3(0, 12, -300),
  framing: { distance: 70, pitch: 0.157 /* 9° */, yaw: 0 /* looking straight down the nave */, fov: 26 },
  blendIn: 4, hold: 5, blendOut: 3.5, keepPlayer: 0.5 }
```

A near-level, dead-centre composition: black nave, one blazing portal, the hard shaft on the floor, a tiny silhouette and a red thread of cloth being drawn toward the light.

**Palette and atmosphere.** `PALETTE.silentArchitecture`; `ATMOSPHERE_PRESETS['silent-architecture']` (near-horizontal ivory sun entering only through openings; violet ambient). Forecourt slightly lifted (exposure 1.1) so the limp cloth reads. The nave is the darkest space in the game; the doorway is the brightest thing so far. Gold appears only on bronze: hooks, chimes, the lever.

**Audio.** Ambience `silent-architecture`: almost nothing — room tone, the explorer's footsteps with long stone reflections, grit. **No music at all** until the wind-catch opens; then the chimes (pitched bronze, irregular) and a slow two-note figure; full in the nave. The contrast between the two halves is the chapter.

**Time budget.** Forecourt 45 s · Hall of Columns (quiet walk) 60 s · stuck at the screen, find the court 45 s · wind-catch 35 s · back through the waking hall 30 s · nave, mural, doorway 75 s ≈ 5 min.

**New needs.** Column/lintel/arch kit (purple-grey, tapered, seamed, hooks); `LightShaft` placements with dust that responds to wind; louvred screen prop (`setOpen()`); wind-catch scoop prop; chime prop driven by local wind strength (and its audio voice); mural prop with sequential seam lighting (`setPass(n, amount)`); stone footstep surface with reverb send; camera-side wall handling for the nave.

---

## 12. Chapter 4 — The Forgotten City (`forgotten-city`)

> **As built (2026-12-25).** Rebuilt around the fall (Decision 014). Added since: a longer fall with things to grab, people's shadows in lit windows, bridges that crumble, a wall to climb and a block to push. One hidden strip of cloth.

*Act II. Beyond the bright door: fog, and a city going down into it terrace by terrace. Dark lamps wake one by one as the cloth brushes their hooks. A canal chasm bars the way until the explorer opens a wind-lock: stone slabs rise from the fog on their chains to make a bridge, and for a few seconds the updraught tears the fog off the whole city. In the narrow streets beyond, the cloth is swept into a tower and trapped behind a lattice. Then the lamps begin to light by themselves.*

Playable bounds: x ∈ [−105, 105], z ∈ [−420, 40]. Fog hides everything past ≈ 70 m; monolith silhouettes in three fog layers beyond the bounds.

| Thing | Where (x, z) | Notes |
|---|---|---|
| The bright door (behind); Grand Stair, 30 steps down 9 m | door (0, 30); stair z 20 → −16 | A glowing rectangle in the fog behind the player. |
| Spawn | (0, 18), heading 180° | Zone `ch4-stair` at (0, 0) r 10. |
| Stair-foot lamp | (4, −22) | Beat 0. Dark until the cloth leaves it. |
| Avenue of Lamps — 8 pairs of lamp-pylons, 9 m tall, a pair every 14 m | x = ±7, z = −30 … −128 | Each lamp lights (and stays lit) when the cloth comes within 5 m of its hook. |
| Plaza of the Glyph — r 30 | centre (0, −150) | Floor inlay: the spiral glyph, 50 m across. Three tethered slabs float above at 12, 18 and 26 m; a fourth lies shattered beside a slack chain. Zone `ch4-plaza` r 20. |
| Departure Frieze (optional interact) | (−32, −150) | West wall of the plaza. |
| Wind-lock pedestal (interact `ch4-windlock`) | (6, −180) | At the broken bridgehead. Zone `ch4-bridgehead` at (0, −178) r 8. |
| The Windway — dry canal chasm, 22 m wide, running E–W | z ∈ [−184, −206] | Fog-filled. Collider `ch4-chasm` (full width) until the bridge rises. Three kite-slabs moored below, out of sight. |
| Far-bank parapet | (0, −208) | Beat 3. |
| The Narrows — streets between monoliths | z ∈ [−214, −300] | Main street runs (0, −214) → (−16, −246) → (−22, −290). Dollhouse rule: tall masses to the −X/−Z, low walls toward the camera. Zone `ch4-narrows` at (0, −222) r 10. |
| Monolith corner | (−16, −246) | Beat 4. |
| Lamp-tender's House (optional interact) | (48, −236) | East lane from (10, −232). A single warm window in the fog. |
| The Lantern House — tower 34 m, lattice window 9 m up, door sealed | (−22, −290) | Beat 5. Dark lantern at its top. |
| Back lane | (−22, −290) → (−44, −302) | Five small lamps. Zone `ch4-lantern-lane` at (−30, −296) r 8. |
| Breath-plate (interact `ch4-breath-plate`) | (−44, −302) | A bronze-rimmed floor plate in a tiny court behind the tower. |
| North Avenue | (−10, −320) → (0, −390) | Lamp pairs again, wider. |
| North Gate | (0, −394) | Arch 16 m. Zone `ch4-gate` at (0, −398) r 8 → chapter complete. Pale light and the first white grass beyond. |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `stair-lamp` | wait | — | finial of the stair-foot lamp (4, −22) | 7 | |
| 1 | `avenue-lamp` | wait | lead | hook of the fifth west lamp (−7, −86) | 8 | Weaves from side to side down the avenue; every lamp it passes lights. |
| 2 | `plaza-glyph` | circle | lead | centre of the plaza (0, −150), 4 m up | 8 | `circleRadius: 8`, `hold: 4`. The slabs overhead sway toward it. |
| 3 | `far-bank` | wait | rush | parapet across the chasm (0, −208) | 8 | `requiresFlag: 'ch4-bridge-raised'`. Crosses on a gust; a red dot in the fog on the other side. |
| 4 | `narrows-corner` | hide | rush | behind the monolith corner (−16, −246) | 8 | Lamps lighting along the street show where it went. |
| 5 | `lantern-house` | caught | rush | behind the lattice (−22, −290), 9 m up | 12 | `requiresFlag: 'ch4-lantern-open'`. Sucked in through the window; struggling, unreachable. |
| 6 | `north-avenue` | companion | — | (0, −350) | 9 | The first companion walk in the game. |
| 7 | `north-gate` | reveal | lead | in the gate arch (0, −392), 5 m up | 10 | Last beat. |

Story flags: `ch4-bridge-raised`, `ch4-lantern-open`, `ch4-found-frieze`, `ch4-found-lamp`.
Milestones: `ch4-arrived`, `ch4-plaza`, `ch4-bridge-raised`, `ch4-cloth-trapped`, `ch4-cloth-freed`, `ch4-complete`.

**Interactables**

| id | where | r | consequence |
|---|---|---|---|
| `ch4-windlock` | (6, −180) | 2.5 | **Main.** The explorer turns the pedestal's ring. Vents in the chasm open: the three kite-slabs rise out of the fog on their chains and settle level, bank to bank (prop `setRise(0→1)` over 6 s; collider `ch4-chasm` replaced by two side rails). The updraught tears the fog open (spectacle). Sets `ch4-bridge-raised`. |
| `ch4-breath-plate` | (−44, −302) | 2.2 | **Main.** The explorer steps onto the plate and presses down. The tower draws breath from below: its shutters bang open from the bottom up, an updraught lifts the cloth out through the top like a spark from a chimney, the tower's lantern ignites and a slow beam swings through the fog to rest pointing at the North Gate. Sets `ch4-lantern-open`. |
| `ch4-frieze` | (−32, −150) | 3 | Optional. The frieze lights panel by panel, left to right, ending on the one ship left behind. Sets `ch4-found-frieze`. |
| `ch4-wind-lamp` | (48, −236) | 2 | Optional. The explorer cups the little lamp's vane; it flares; every lit lamp in the city pulses once in answer. Sets `ch4-found-lamp`. |

**Zones**: `ch4-stair` (0, 0) r 10 · `ch4-plaza` (0, −150) r 20 · `ch4-bridgehead` (0, −178) r 8 · `ch4-narrows` (0, −222) r 10 · `ch4-lantern-lane` (−30, −296) r 8 · `ch4-gate` (0, −398) r 8.

**Wind zones**: `vortex` over the plaza (r 26, strength 0.4); small `vortex` eddies at three street corners in the Narrows (r 8, strength 0.5); after the wind-lock, `boost` over the Windway (r 30, ×1.8); `calm` around the Lantern House base (r 12, strength 0.7) until the breath-plate, then `boost` (×2) for 10 s.

**The lamps without the cloth.** This is the chapter's narrative point (bible §3.2 stage 4) and its fairness device. From `ch4-cloth-trapped` the five back-lane lamps light one after another, three seconds apart, *with the cloth nowhere near them*, each with its chime, leading from the tower's door round to the breath-plate. Implement in chapter code keyed on the milestone; it must also be the state on Continue.

**Story beats** (sketch)

| id | when | do |
|---|---|---|
| `ch4-intro` | start | confidence 0.5 → cloth-temperament 0.5 → camera-framing { distance 28, pitch 40° } → music 0.2 (blend 8) → wait 4 → milestone `ch4-arrived` |
| `ch4-card` | zone `ch4-stair` | wait 2 → `chapterCard('forgotten-city')` |
| `ch4-plaza` | zone `ch4-plaza` | player-action `look-around` (no wait) → milestone `ch4-plaza` |
| `ch4-gap` | cloth-beat `far-bank` arrived | wait 1.5 → cloth-react `attend` (target: the bridgehead) → call *wind-lock highlight pulse* |
| `ch4-windlock` | interact `ch4-windlock` | player-control off → player-action `reach` → sound `stone-grind` → call *slabs rise* → gust 1.0 / 6 s → wind-profile *bridge raised* (blend 2) → atmosphere { fogDensity 0.006, bloom 0.7 } (blend 3) → music 0.75 (blend 3) → sound `reveal` → shot *the city* (awaited) → flag `ch4-bridge-raised` → atmosphere { fogDensity 0.02, bloom 0.5 } (blend 7) → player-control on → player-confidence 0.55 → milestone `ch4-bridge-raised` |
| `ch4-trapped` | cloth-beat `lantern-house` arrived | sound `cloth-snap` → music 0 (blend 2) → wind-profile *streets* (blend 2) → player-confidence 0.35 → wait 2 → milestone `ch4-cloth-trapped` |
| `ch4-plate` | interact `ch4-breath-plate` | player-control off → player-action `inspect` → sound `resonate` → call *shutters open, tower updraught, lantern ignites* → gust 0.9 / 4 s → wait 2 → flag `ch4-lantern-open` → sound `cloth-release` → cloth-react `joy` → music 0.7 (blend 4) → wind-profile *after the reunion* (blend 5) → player-control on → player-confidence 0.6 → cloth-temperament 0.65 → milestone `ch4-cloth-freed` |
| `ch4-found-…` | interact | player-action `inspect` → sound `lamp` → call → flag |
| `ch4-exit` | zone `ch4-gate` | player-control off → atmosphere { fogDensity 0.008, exposure 1.5 } (blend 3) → milestone `ch4-complete` → complete-chapter `white-fields` |

**Spectacle — the fog tears open.** Trigger: interact `ch4-windlock`. Control off for the shot (≈ 14 s — the longest in the game outside the ending; the player has just pressed a button and is standing at a gap, so nothing is being taken from them).

```ts
{ target: new THREE.Vector3(0, 10, -300),
  framing: { distance: 150, pitch: 0.42 /* 24° */, yaw: 0.44 /* 25° */, fov: 38 },
  blendIn: 4, hold: 6, blendOut: 4, keepPlayer: 0.15 }
```

As the slabs come up, fog density drops from 0.022 to 0.006 in three seconds. The city is suddenly *there*: terraces stepping down to a far horizon, monoliths in ranks, dozens of floating slabs at every height, and hundreds of wind-lamps flickering on in a wave as the released pressure reaches them. From this height the streets themselves trace the spiral glyph. Then the fog folds back over it.

**Palette and atmosphere.** `PALETTE.forgottenCity`; `ATMOSPHERE_PRESETS['forgotten-city']` (sunless mauve fog; depth by layering). The lamps' `light` (0xffb866) is the only warm colour and, apart from the cloth, the only saturated one. Lit lamps are also the breadcrumb trail back: a lost player can always see where they have been.

**Audio.** Ambience `forgotten-city`: muffled air, chain creak from above, far-off low tones. Each lamp that lights plays one pitched `lamp` (`ctx.audio.play('lamp', { pitch })` from chapter code — the `sound` story action carries no pitch); the avenue's lamps are tuned so that following the cloth down it plays the chapter's theme, one note per lamp. Music otherwise very low; cut to silence when the cloth is trapped (only wind and the cloth's frantic flutter behind the lattice); returns warm at the reunion.

**Time budget.** Stair and avenue 60 s · plaza 35 s · bridgehead, wind-lock, reveal 55 s · the Narrows 40 s · trapped, back lane, breath-plate 60 s · reunion and companion walk (quiet) 45 s · gate 20 s ≈ 5.5 min.

**New needs.** Monolith building kit with camera-side cut-down; layered fog-card silhouettes; lamp-pylon prop (`setLit()`, proximity lighting, pitched chime); tethered floating slab prop (chain, bob, sway toward a point); rising bridge slabs (`setRise()`), walkable deck; fog-density animation that particles and fog cards respect; lighthouse beam (a `LightShaft` that rotates); lattice window the cloth can be seen through; a way to play a pitched one-shot (see §18).

---

## 13. Chapter 5 — The White Fields (`white-fields`)

> **As built (2026-12-25).** `src/chapters/WhiteFields.ts`. He still wears the cape. Long glides from hill to hill on rising air; stones that start to sing as he comes near; seen from above, the field is a spiral. The cairn is where the fifth hidden strip hangs.

*Act III. The fog lifts onto pale rolling hills of plume-grass under a warm sun and a broad, generous wind. Nothing is asked of the player for a long time. The cloth does not lead here; it walks alongside. In a shallow bowl ringed by five singing stones the explorer steps onto a dais and raises a hand — and the wind turns the whole field into a spiral around them, then mows a straight road north toward something enormous.*

Playable bounds: x ∈ [−150, 150], z ∈ [−480, 40]. Hills roll to every horizon; distant pale mountains east and west.

| Thing | Where (x, z) | Notes |
|---|---|---|
| North Gate of the city (behind) | (0, 34) | Fog still clinging to it. |
| Spawn | (0, 20), heading 180° | Knee-deep in the first grass. |
| First Hill — crest ≈ 9 m | (−20, −110) | A lone leaning flute-stone with plume-grass grown through its hook: the first stone in the game that sings by itself. Zone `ch5-first-hill` r 12. |
| The Singing Hollow (optional interact) | (−80, −165) | A dip with one small singing stone. |
| The Wind Bowl — shallow bowl r 32, ≈ 4 m deep | centre (0, −215) | The Five Voices: flute-stones 4–6 m tall on the rim at radius 26, each with grass through its hook. A flat stone dais at the centre (interact `ch5-dais`). Zone `ch5-bowl` r 14. |
| The Thread — a corridor of flattened grass 8 m wide | (0, −247) → (12, −330) → (−6, −405) → (0, −452) | Does not exist until `ch5-answered`; then the wind mows it, south to north, over ≈ 10 s. |
| The Keeper's Cairn (optional interact), on Cairn Hill, crest ≈ 11 m | (72, −305) | A planted spiral of taller plume-grass, a hook-post, a shuttle. |
| Marker stone | (−6, −405) | Knee-high, on the Thread. Beat 4. |
| The Edge — the escarpment lip; the grass ends | z ≈ −460 | Zone `ch5-edge` at (0, −456) r 9 → chapter complete. |
| The Great Structure (distant impostor) | (0, −1400), ≈ 420 m tall | Lost in haze until `ch5-answered`; afterwards a pale vertical shape that grows as the player walks the Thread. |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `gate-walk` | companion | — | (0, −70) | 10 | Beside the explorer from the first step. The quiet walk opens the chapter. |
| 1 | `first-hill` | wait | lead | top of the flute-stone on the First Hill (−20, −110) | 8 | |
| 2 | `bowl` | circle | lead | above the dais (0, −215), 3 m up | — | `circleRadius: 6`, `requiresFlag: 'ch5-answered'`. Wide lazy circles over the bowl until the explorer steps up. |
| 3 | `thread-walk` | companion | — | (12, −330) | 10 | Beside the explorer along the mown road. |
| 4 | `marker-rest` | rest | drift | on the marker stone (−6, −405) | 5 | `hold: 3`. It settles; the explorer stops beside it. |
| 5 | `field-edge` | reveal | lead | at the Edge (0, −452), 4 m up | 10 | Last beat. Streaming north over the drop. |

Story flags: `ch5-answered`, `ch5-found-cairn`, `ch5-found-hollow`.
Milestones: `ch5-arrived`, `ch5-first-hill`, `ch5-answered`, `ch5-structure-seen`, `ch5-complete`.

**Interactables**

| id | where | r | consequence |
|---|---|---|---|
| `ch5-dais` | (0, −215) | 3 | **Main.** The explorer steps up and raises a hand into the wind. The wind *answers*: a `vortex` zone takes the bowl, the Five Voices sound in turn, and the grass lies down in a turning spiral around the explorer — the glyph, forty metres across (spectacle). Then the spiral's tail opens northward and the Thread is mown to the horizon; the haze lifts off the Great Structure. Sets `ch5-answered`. From here on the wind profile is *the Thread* and the grass along the road stays flat. |
| `ch5-cairn` | (72, −305) | 3 | Optional. The explorer kneels at the cairn. The planted spiral of grass bows inward, once. The cloth goes `still` and hangs low. Sets `ch5-found-cairn`. |
| `ch5-hollow` | (−80, −165) | 2.5 | Optional. The explorer lays a hand on the singing stone: slow rings travel outward through the grass, and the note is answered, far off, by the First Hill. Sets `ch5-found-hollow`. |

**Zones**: `ch5-meadow` (0, 0) r 12 · `ch5-first-hill` (−20, −110) r 12 · `ch5-bowl` (0, −215) r 14 · `ch5-thread` (12, −330) r 12 · `ch5-edge` (0, −456) r 9.

**Wind zones**: `boost` over each hill crest (r 16, ×1.3 — the grass on crests moves most); `ch5-bowl-vortex` (0, −215) r 34 strength 0.85, added on the answer and removed after 14 s; `funnel` segments along the Thread (r 14, strength 0.6) after `ch5-answered`.

**The wind is with you (systemic behaviour, this chapter only).** No scripting; it runs all chapter long and is what "the cloth becomes more responsive" means in play:
- The grass parts a little *ahead* of the explorer in the direction they walk (player-wake term in the grass shader, led by velocity).
- Standing still for 4 s: the cloth sinks to shoulder height and idles; a slow ring spreads through the grass from the explorer's feet.
- Sprinting: the cloth swings out ahead and loops back (`cloth.react('joy')`, at most once every 12 s); gusts come more often.
- Seed-fluff particles travel the same road as the cloth and collect at the same stones.
- The explorer's scarf and the cloth stream at the same angle, always.

**Story beats** (sketch)

| id | when | do |
|---|---|---|
| `ch5-intro` | start | confidence 0.6 → cloth-temperament 0.65 → camera-framing { distance 36, pitch 34° } → music 0.4 (blend 10) → wait 4 → milestone `ch5-arrived` |
| `ch5-card` | zone `ch5-first-hill` | player-action `look-around` (no wait) → wait 2 → `chapterCard('white-fields')` → player-confidence 0.7 → milestone `ch5-first-hill` |
| `ch5-bowl` | zone `ch5-bowl` | music 0.2 (blend 5) → call *dais highlight pulse* |
| `ch5-answer` | interact `ch5-dais` | player-control off → player-walk *to the centre of the dais* → player-action `raise-hand` → wait 1 → call *add bowl vortex; start spiral flatten* → gust 0.8 / 8 s → wind-profile *the answer* (blend 3) → flag `ch5-answered` → sound `resonate` → music 0.9 (blend 4) → atmosphere { bloom 0.6, dustAmount 0.7 } (blend 3) → shot *the spiral* (awaited) → call *mow the Thread; remove vortex* → wind-profile *the Thread* (blend 6) → atmosphere { fogDensity 0.004, dustAmount 0.45 } (blend 6) → sound `reveal` → shot *the Great Structure* (awaited) → player-control on → player-confidence 0.8 → cloth-temperament 0.85 → milestone `ch5-answered` → milestone `ch5-structure-seen` |
| `ch5-rest` | cloth-beat `marker-rest` arrived | music 0.5 (blend 8) → player-action `look-around` (no wait) |
| `ch5-found-…` | interact | player-action `kneel` (cairn) / `reach` (hollow) → sound `resonate` → call → cloth-react `still` → flag |
| `ch5-exit` | zone `ch5-edge` | player-control off → wait 1.5 → milestone `ch5-complete` → complete-chapter `great-structure` |

**Spectacle — the spiral in the grass.** Trigger: interact `ch5-dais`. Two shots back to back; control off for both (≈ 22 s including the mowing — the player has chosen the moment).

```ts
// 1. The answer: high, almost top-down, the glyph drawn in the field around a speck.
{ target: new THREE.Vector3(0, 0, -215),
  framing: { distance: 85, pitch: 1.19 /* 68° */, yaw: 0.70 /* 40° */, fov: 32 },
  blendIn: 4, hold: 6, blendOut: 1.5, keepPlayer: 1 }
// 2. The road: low, long, north. The Thread runs away up the frame; the haze lifts.
{ target: new THREE.Vector3(0, 60, -900),
  framing: { distance: 60, pitch: 0.175 /* 10° */, yaw: 0.087 /* 5° */, fov: 24 },
  blendIn: 3, hold: 4.5, blendOut: 4, keepPlayer: 0.6 }
```

**Palette and atmosphere.** `PALETTE.whiteFields`; `ATMOSPHERE_PRESETS['white-fields']` (high warm sun, pale blue shadow fill, the lightest fog in the game). Thousands of soft light shapes all leaning one way; the wind is the subject. The red cloth against ivory grass is the strongest colour contrast in the game — give it room.

**Audio.** Ambience `white-fields`: the hiss of grass in long waves that pan with the gusts; flute-stones on the hills, each a soft sustained pitch that swells with `wind.gust`. Music is present from the first step for the first time — warm, slow, never loud. The Five Voices sound a five-note chord, one stone at a time, at the answer. On the Thread the music thins to one line and the wind becomes very smooth.

**Time budget.** Meadow walk (quiet) 40 s · First Hill 35 s · down to the bowl 40 s · the dais and both shots 45 s · the Thread (quiet, companion) 60 s · marker and the Edge 35 s ≈ 4.5 min. With both detours ≈ 6 min.

**New needs.** Instanced plume-grass with a wind vertex shader, a player-wake term, and a *flatten field* (an analytic spiral + corridor mask driven by two uniforms, so no render target is needed); white flower scatter; seed-fluff particles that follow `wind.sample`; flute-stone variant with grass through the hook and a sustained audio voice; rolling-hill terrain preset; distant mega-impostor for the Great Structure with haze control; cairn and shuttle prop; terrain `surfaceAt` → `'grass'`.

---

## 14. Chapter 6 — The Great Structure (`great-structure`)

> **As built (2026-12-25).** `src/chapters/GreatStructure.ts`. A climb inside the tower. Capstans are too heavy for one, so he spreads the cape and the wind takes the other end; he rides columns of air and a turning fan. Near the top the great intake tears the cape away. He climbs the last steps alone against the gusts, pulls the brake, the machine stops, and the cape falls back to him. The wind map on the floor shows the way he has come.

*Act III. A causeway of dead vanes leads to a fluted throat of stone four hundred metres tall. The cloth slips through a door sixty metres high and the explorer follows into halls where the wind has heaped an age of leaves under empty hooks. Two great stops, hauled open, give the building two notes and enough breath to open its inner valve. In the chamber beyond, the cloth is dragged to the Great Hook — and for a few seconds the whole Loom wakes and shows what it is.*

Playable bounds: x ∈ [−120, 120], z ∈ [−420, 40]. The structure's base is ≈ 300 m across; only its southern approach and central axis are playable.

| Thing | Where (x, z) | Notes |
|---|---|---|
| Foot of the escarpment stair; causeway head | (0, 28) | Behind the spawn. |
| Spawn | (0, 18), heading 180° | |
| The Causeway — raised road 12 m wide; 7 pairs of vane-pylons, 30 m tall | z 10 → −104, pylons at x = ±14 | All vanes still. Zone `ch6-causeway` at (0, −10) r 12. The structure fills the sky. |
| The Great Door — slot 60 m tall, standing 5 m ajar | (0, −120) | Drifts across the threshold. Zone `ch6-door` at (0, −118) r 10. |
| The Entry Hall — 40 m wide, 50 m tall, slot windows high in the −X wall | z ∈ [−126, −204] | Hooks every 8 m, a drift under each. Breath vent in the floor at (−6, −186). |
| The Drift Gallery (optional interact) | (38, −168) | Side aisle; the deepest drifts. |
| The Vane Hall — circular, r 36 | centre (0, −240) | Three colossal stone vanes (valves) close the north wall. Zone `ch6-vane-hall` at (0, −214) r 10. |
| West Stop (interact `ch6-stop-west`) | (−30, −230) | A stone draw-bar 4 m long in a bronze collar. |
| East Stop (interact `ch6-stop-east`) | (30, −230) | Mirror of the west. |
| The Iris — inner valve door | (0, −276) | Collider `ch6-iris` until both stops are open. |
| The Loom Chamber — cylinder r 46, open to the sky through the Throat 400 m above | centre (0, −340) | Floor: the Loom Map, a relief of the planet's wind circuits as one spiral glyph, channels packed with songstone. Centre: a 14 m mast, the Great Hook at 9 m, rotted threads as thick as rope. A mural band 6 m tall around the wall. Zone `ch6-chamber` at (0, −292) r 10. |
| The Stranger Mural (optional interact) | (−44, −338) | Alcove in the chamber's west wall. |
| The Harbour Door | (0, −386) | 20 m tall, sealed until the chamber wakes (collider `ch6-harbour-door`). Zone `ch6-harbour-door` at (0, −392) r 8 → chapter complete. |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `causeway-walk` | companion | — | (0, −88) | 10 | Beside the explorer down the causeway. The quiet walk; scale does the work. |
| 1 | `great-door` | hide | rush | just inside the Great Door (0, −128) | 9 | Drawn in through the gap and gone. The player follows it into the dark. |
| 2 | `hall-vent` | wait | lead | over the breath vent (−6, −186), 3 m up | 8 | Rising and falling on the vent's slow breath. |
| 3 | `stop-west` | investigate | lead | the West Stop (−30, −230), 2 m up | — | `circleRadius: 2`, `requiresFlag: 'ch6-stop-west'`. |
| 4 | `stop-east` | investigate | lead | the East Stop (30, −230), 2 m up | — | `circleRadius: 2`, `requiresFlag: 'ch6-stop-east'`. |
| 5 | `great-hook` | caught | rush | the Great Hook (0, −340), 9 m up | 14 | `requiresFlag: 'ch6-truth-seen'`. Pulled in a straight line, no wandering: the one time it looks *taken*. |
| 6 | `harbour-door` | reveal | lead | in the Harbour Door (0, −384), 5 m up | 10 | Last beat. Gold light behind it. |

Story flags: `ch6-stop-west`, `ch6-stop-east`, `ch6-vanes-open` (both stops), `ch6-truth-seen`, `ch6-found-drifts`, `ch6-found-strangers`.
Milestones: `ch6-arrived`, `ch6-entered`, `ch6-vanes-open`, `ch6-truth`, `ch6-complete`.

**Interactables**

| id | where | r | consequence |
|---|---|---|---|
| `ch6-stop-west` | (−30, −230) | 2.6 | **Main.** The explorer hauls the draw-bar out. The west vane grinds open 60°; a deep note begins and *stays*; light slants in; a draught crosses the hall. Sets `ch6-stop-west`. |
| `ch6-stop-east` | (30, −230) | 2.6 | **Main.** As above; the second note is a fifth above the first. Sets `ch6-stop-east`. With both set: `ch6-vanes-open` — the pressure equalises, the Iris turns open (collider `ch6-iris` removed), the two notes beat together. Either stop may be pulled first; the cloth shows the west one first. |
| `ch6-drifts` | (38, −168) | 3 | Optional. The explorer sifts a drift: leaves, husks, fluff — and one strip of ancient blue weave, which they lay back on the hook, where it does not stay. Sets `ch6-found-drifts`. |
| `ch6-stranger-mural` | (−44, −338) | 3 | Optional (available before or after the awakening). The small, strange figures light one by one, then the streamer that leads them, then the ships. Sets `ch6-found-strangers`. |

There is deliberately **no interaction at the Great Hook**. The explorer cannot reach it and the cloth cannot hold it. The player's part in this chapter is the two stops; the knot is saved for Chapter 7.

**Zones**: `ch6-causeway` (0, −10) r 12 · `ch6-door` (0, −118) r 10 · `ch6-vane-hall` (0, −214) r 10 · `ch6-chamber` (0, −292) r 10 · `ch6-harbour-door` (0, −392) r 8.

**Wind zones**: `funnel` along the causeway toward the door (r 20, strength 0.6); `calm` in the Entry Hall (r 40, strength 0.6); `boost` over the breath vent (r 5, ×2, pulsing with the vent's breath from chapter code); after each stop a `funnel` across the Vane Hall from that side; in the chamber a `vortex` (0, −340) r 44, strength 0.3 before the awakening and 0.8 after.

**Story beats** (sketch)

| id | when | do |
|---|---|---|
| `ch6-intro` | start | confidence 0.8 → cloth-temperament 0.85 → camera-framing { distance 46, pitch 30° } → music 0.15 (blend 8) → wait 4 → milestone `ch6-arrived` |
| `ch6-card` | zone `ch6-causeway` | wait 3 → `chapterCard('great-structure')` |
| `ch6-enter` | zone `ch6-door` | wind-profile *entry hall* (blend 4) → atmosphere { fogDensity 0.02, exposure 1.2, hemiIntensity 0.6, vignette 0.5 } (blend 5) → music 0 (blend 5) → camera-framing { distance 32, pitch 38° } (blend 5) → milestone `ch6-entered` |
| `ch6-stop-west` | interact `ch6-stop-west` | player-control off → player-action `reach` → sound `stone-grind` → call *open west vane, add funnel, start its held `pipe` note* → gust 0.6 / 3 s → wind-profile *one stop* (blend 3) → flag `ch6-stop-west` → player-control on |
| `ch6-stop-east` | interact `ch6-stop-east` | (mirror) → flag `ch6-stop-east` |
| `ch6-both-stops` | flag `ch6-stop-west`, **requiresFlag `ch6-stop-east`** | flag `ch6-vanes-open` — one beat covers both orders: if west is pulled second the trigger fires with the gate open; if east is pulled second the gate opens on a condition that already stands |
| `ch6-vanes-open` | flag `ch6-vanes-open` | wind-profile *two stops* (blend 3) → sound `pipe` → call *open the Iris* → sound `door` → cloth-react `attend` (target: the Iris) → music 0.3 (blend 4) → player-confidence 0.85 → cloth-temperament 1 → milestone `ch6-vanes-open` |
| `ch6-awakening` | cloth-beat `great-hook` arrived | see below |
| `ch6-found-…` | interact | player-action `kneel` (drifts) / `inspect` (mural) → sound `chime` → call → flag |
| `ch6-exit` | zone `ch6-harbour-door` | player-control off → atmosphere { exposure 1.6, bloom 0.9 } (blend 2.5) → milestone `ch6-complete` → complete-chapter `final-escape` |

**Spectacle — the Loom Chamber wakes** (`ch6-awakening`, triggered when the cloth arrives at `great-hook`; the player is by then somewhere between the Iris and the mast, because the cloth rushes ahead):

1. `music` 0 (blend 1). `sound: 'cloth-snap'`. The cloth hits the Great Hook and streams out from it — a banner, for the first time.
2. `player-control` off. `player-action: 'look-around'` (no wait). Shot A (the catch):
   ```ts
   { target: new THREE.Vector3(0, 9, -340),
     framing: { distance: 26, pitch: 0.35 /* 20° */, yaw: 0.70, fov: 30 },
     blendIn: 2.5, hold: 3, blendOut: 0.5, keepPlayer: 0.3 }
   ```
3. `sound: 'resonate'`. `gust` 1.0 / 6 s. `call` *wake the map*: light runs along the floor channels from the centre outward, turn by turn of the spiral. One line burns brighter than the rest — from a small fresh mark at the map's outer edge (the crash plain), through a ring of seven dots, a row of pipes, a grid of streets, a field of fine lines, to the centre: **the explorer's own journey**. The mural band lights in order behind it: builders hanging a banner on this hook → seed-ships rising up the Throat → one ship left with a banner on its mooring → small strangers led toward it by a streamer.
4. `atmosphere` { bloom 0.9, sunIntensity 5.2, fogDensity 0.012 } (blend 3). `music` 1.0 (blend 3). `wind-profile` *awake* (blend 4). Shot B (the map), awaited:
   ```ts
   { target: new THREE.Vector3(0, 0, -340),
     framing: { distance: 120, pitch: 1.08 /* 62° */, yaw: 1.22 /* 70° */, fov: 36 },
     blendIn: 5, hold: 7, blendOut: 4, keepPlayer: 0.2 }
   ```
   Far above, the Throat's vanes begin to turn; a column of dust-lit air stands in the shaft.
5. During shot B's hold the chamber takes its first full breath — and the untied cloth **slips off the hook**. `call` *dim the map to embers*; `sound: 'cloth-release'`; `music` 0.35 (blend 5), one held note. The Harbour Door grinds open (`sound: 'door'`, collider removed), gold light across the floor.
6. `flag: 'ch6-truth-seen'` (releases the cloth toward `harbour-door`). `atmosphere` { bloom 0.6, sunIntensity 4.0 } (blend 8). `player-control` on. `player-confidence` 0.9. `milestone: 'ch6-truth'`.

Total loss of control ≈ 20 s. This is the one long held moment before the ending, and it is the answer to the game's questions; it may not be shortened below the time needed to read the lit path on the map.

**Palette and atmosphere.** `PALETTE.greatStructure`; `ATMOSPHERE_PRESETS['great-structure']` (storm-blue sky over a warm horizon; raking back light). Outside: golden grass against dark stone. Inside: the darkest values since Chapter 3, lifted by `turquoise` verdigris on bronze and `light` in the seams. The awakening is the only time the interior is bright.

**Audio.** Ambience `great-structure`: outside, a sub-bass draw like distant surf; inside, near silence — sand sifting from great heights, the vent's slow exhale. The stops are organ stops: each one a real, sustained pitch added to the room. The awakening is the full chord of the building and the fullest music in the game so far; when the cloth slips it collapses to a single note that carries into Chapter 7.

**Time budget.** Causeway (quiet) 40 s · the door and Entry Hall 50 s · Vane Hall, two stops 80 s · Iris and the walk in 30 s · awakening 40 s · to the Harbour Door 35 s ≈ 5 min; with both detours ≈ 6 min.

**New needs.** Great Structure exterior (fluted, twisted hyperboloid with spiralling ribs; impostor for Ch 5, hero mesh here); vane-pylon prop; colossal door and valve-vane props (`setOpen()`); draw-bar stop prop; iris door; deep drift props (instanced leaf piles with a few wind-lifted particles); breath-vent prop with pulsing `boost` zone; Loom Map floor with per-channel emissive progress (`setProgress(0..1)`, `setPathProgress(0..1)`); mural band with sequential lighting; a very tall interior light column; sustained pitched drones in audio (see §18).

---

## 15. Chapter 7 — The Way Out (`final-escape`)

> **As built (2026-12-25).** `src/chapters/FinalEscape.ts`, `src/world/WorldBelow.ts`, `src/world/props/HarbourProps.ts`. The wind is gone. The ship is a tall seed with bare petals. He gives it the cape: not enough for one alone. Then the lost cloths of every chapter fly in and become its petals. He steers it back over all five places, and at each one some of the cloths go home and the place wakes. In space there is no air for the cape to fly on, so he lets it go. The planet from outside, the closing line, a house with the light on. With all six hidden strips a piece of red hangs by the door.

*Act III. The Harbour: a round basin open to a gold evening sky at the heart of the Great Structure. Six empty berths ring it. On the launch cradle at the centre stands the last ship. The cloth walks the explorer to it — and then the wind stops.*

Playable bounds: x ∈ [−110, 110], z ∈ [−230, 40]. The Harbour wall rises 80 m all round; above it only sky and the inner face of the Throat.

| Thing | Where (x, z) | Notes |
|---|---|---|
| The Harbour Door (behind) | (0, 30) | |
| Spawn | (0, 18), heading 180° | Zone `ch7-threshold` at (0, 0) r 10. |
| The Harbour floor — basin r 100, inlaid with the spiral glyph (songstone channels, dark) | centre (0, −120) | Golden-hour light; long shadows of the masts. |
| Six empty berths, each a scoured pad with a 7 m mooring mast | B1 (46, −60) · B2 (70, −118) · B3 (48, −178) · B4 (−48, −178) · B5 (−70, −118) · B6 (−46, −60) | Each mast has a hook with a faded knot of thread still tied. B6 is the optional interact `ch7-berth`. |
| The seventh berth (empty) and its rails | (0, −200); rails run south to the cradle | Shows the ship was rolled out and left ready. |
| The launch well — grated shaft r 18 under the cradle | centre (0, −130) | The root of the Throat; a faint warm exhale. |
| **The Seventh Seed** — the vessel, 30 m tall, closed like a bud, vane-petals folded | on the cradle (0, −130) | Hull `PALETTE.finalEscape.shipHull`; seams dark until woken. Ramp (raised) faces +Z, foot at (0, −112). Collider blocks the ramp until `ch7-vessel-awake`. |
| The mooring spire — 5 m, with the hook at 2.1 m (reaching height) | (−9, −108) | The only hook in the game the explorer can reach. Interact `ch7-mooring-hook`. |
| The Seven Pegs (optional interact `ch7-tally`) | (12, −110) | A niche beside the ramp. |
| Rim marker | (22, −104) | Beat 2. |
| Hatch (top of the ramp) | (0, −122) | Zone `ch7-hatch` r 2.5 (reachable only once the ramp is down). |

Cloth route (ids are binding):

| # | id | kind | travel | position | release | notes |
|---|---|---|---|---|---|---|
| 0 | `harbour-walk` | companion | — | (0, −36) | 9 | Out into the light together. |
| 1 | `old-knot` | investigate | lead | hook of berth B1's mast (46, −60), 4 m up | 7 | `circleRadius: 2`, `hold: 3`. Circles an old knot of thread — showing what was done here. |
| 2 | `well-rim` | wait | lead | rim marker (22, −104) | 8 | The quiet walk is the leg to here, the ship growing ahead. |
| 3 | `vessel` | circle | lead | the vessel (0, −130), 9 m up | — | `circleRadius: 11`, `requiresFlag: 'ch7-calm'`. Circles the dormant ship until the wind drops. |
| 4 | `spire-foot` | rest | drift | the ground at the foot of the mooring spire (−9, −107) | — | `requiresFlag: 'ch7-tied'`. With no air left it sinks in slow folds and lies still. From the knot until the launch the story holds the cloth (`cloth-hold`) and the route is suspended here. |
| 5 | `mooring-hook` | caught | lead | the mooring hook (−9, −108), 2.1 m up | — | `requiresFlag: 'ch7-launch'`. Where the cloth is on Continue after the knot; passed through at once when the hold is released at launch. |
| 6 | `ascent` | escape | rush | above the vessel (0, −130), 140 m up | — | Last beat. Torn free by the launch column; rises with the ship. |

Story flags: `ch7-calm`, `ch7-tied`, `ch7-vessel-awake`, `ch7-boarded`, `ch7-launch`, `ch7-departed`, `ch7-found-berth`, `ch7-found-tally`.
Milestones: `ch7-arrived`, `ch7-at-vessel`, `ch7-tied`, `ch7-vessel-awake`, `ch7-boarded`, `ch7-complete`.

**Interactables**

| id | where | r | consequence |
|---|---|---|---|
| `ch7-mooring-hook` | (−9, −108) | 2.8 | **Main; the last interaction of the game.** Enabled only when the cloth has arrived at `spire-foot`. The explorer kneels, lifts the cloth, holds it, stands, ties it to the hook. The circuit closes; the ship wakes; the ramp comes down. Sets `ch7-tied`, then `ch7-vessel-awake`. |
| `ch7-berth` | (−46, −60) | 3 | Optional. The explorer touches the faded knot on an empty mast; the scour marks around the pad glow once, as a spiral. Sets `ch7-found-berth`. |
| `ch7-tally` | (12, −110) | 2 | Optional; available from arrival until boarding. Seven pegs, six knotted threads. The explorer draws a red thread from their scarf and ties it to the seventh. Sets `ch7-found-tally`. **Consequence:** at launch the six empty masts light and sound with the ship — seven notes instead of one — and in the last image there is a red thread on the seventh peg. |

Boarding is not an interaction: the player walks up the ramp themselves (zone `ch7-hatch`, gated by `requiresFlag: 'ch7-vessel-awake'`); only the last three steps through the hatch are scripted.

**Zones**: `ch7-threshold` (0, 0) r 10 · `ch7-vessel` (0, −104) r 12 · `ch7-hatch` (0, −122) r 2.5.

**Wind zones**: `vortex` over the launch well (0, −130) r 30 strength 0.25 (the gentle circling that carries beat 3); at launch replaced by `ch7-launch-vortex` r 95 strength 1.0.

**Story beats before the ending**

| id | when | do |
|---|---|---|
| `ch7-intro` | start | confidence 1 → cloth-temperament 1 → camera-framing { distance 34, pitch 34° } → music 0.35 (blend 6) → wait 4 → milestone `ch7-arrived` |
| `ch7-card` | zone `ch7-threshold` | wait 3 → `chapterCard('final-escape')` |
| `ch7-found-…` | interact | player-action `reach` → sound `chime` → call → flag |

### 15.1 The ending, beat by beat

Six `StoryBeat`s, chained through flags so that a save taken anywhere in the ending resumes at the start of the link it was in (§17 rule 14): `ch7-calm` (E0) → `ch7-knot` (E1–E2) → `ch7-wake` (E3) → `ch7-board` (E5–E6) → `ch7-launch` (E7–E10) → `ch7-orbit` (E11–E13). Every link from `ch7-wake` on begins with `player-control` off, so it behaves the same whether it follows the previous link or a Continue. Everything visual that a `call` does must also be reachable from flags (§17 rule 4).

| # | Beat (trigger) | What happens | Actions |
|---|---|---|---|
| **E0** | `ch7-calm` (zone `ch7-vessel`) | **The wind stops.** The explorer arrives beneath the ship. Over four seconds every moving thing in the Harbour comes to rest: dust hangs, the scarf drops, the music thins to nothing. The cloth, mid-circle, runs out of air, sinks in slow folds and settles on the ground at the foot of the mooring spire. The third silence. | wind-profile *the calm* (blend 4) → music 0 (blend 4) → call *remove well vortex* → flag `ch7-calm` → player-action `look-around` (no wait) → wait 5 → call *enable `ch7-mooring-hook`; hook highlight on* → milestone `ch7-at-vessel` |
| **E1** | `ch7-knot` (interact `ch7-mooring-hook`) — part 1 | **The cloth in the hands.** The explorer steps to the cloth, kneels and lifts it: the first touch in the game. The camera comes close. A hem. A brass grommet. Half a stencilled mark. The same red as the scarf. It does not move. Three seconds of nothing. | player-control off → player-walk *to the cloth* (stopDistance 0.6) → player-action `kneel` → cloth-hold *hands anchor* → shot *the hands* (not awaited) → wait 6 |
| **E2** | part 2 | **The knot.** The explorer stands, reaches up to the one hook in the world that is at reaching height, and ties it on. Lets go. | player-action `reach` → sound `interact` → cloth-hold *the hook* → flag `ch7-tied` → milestone `ch7-tied` |
| **E3** | `ch7-wake` (flag `ch7-tied`) | **The banner.** Silence. Then a breath. The cloth stirs, lifts, and streams out from the hook. One low note. Light runs from the hook down the spire, into the floor, and around the Harbour along the glyph's channels, turn by turn, and into the ship: its seams fill with gold from the cradle to the tip. The petals ease open a hand's width. The ramp comes down. (If `ch7-found-tally`: the red thread on the seventh peg glows too.) | player-control off → wait 2.5 → gust 0.35 / 4 s → sound `cloth-release` → wait 1.5 → sound `vessel-wake` → call *spire → floor glyph → hull light-run (8 s)* → wind-profile *vessel awake* (blend 6) → music 0.5 (blend 6) → atmosphere { bloom 0.75 } (blend 5) → shot *the ship wakes* (awaited) → call *lower ramp, remove ramp collider* → sound `door` → flag `ch7-vessel-awake` → player-control on → milestone `ch7-vessel-awake` |
| **E4** | — (free play) | **No hurry.** The player has control. The cloth flies from the hook, alive-looking again, and now they know what that is. They can walk the Harbour, visit the pegs, stand and look. The hatch glows. The game waits as long as they like. | — |
| **E5** | `ch7-board` (zone `ch7-hatch`, requiresFlag `ch7-vessel-awake`) — part 1 | **The look back.** At the top of the ramp the explorer stops and turns. Below, on its knot, the cloth strains toward them — then steadies. Four seconds. | player-control off → player-look *the banner* → cloth-react `attend` (target: the hatch) → shot *over the shoulder* (awaited) → cloth-react `still` |
| **E6** | part 2 | **Boarding.** The explorer turns and goes in. The hatch closes like an eye. | player-look null → player-walk *through the hatch* to (0, −127) → player-visible false → call *close hatch* → sound `door` → wait 2 → flag `ch7-boarded` → milestone `ch7-boarded` |
| **E7** | `ch7-launch` (flag `ch7-boarded`) — part 1 | **The gathering.** The wind comes back from every direction at once. Dust and light spiral inward across the Harbour floor toward the well; the six empty masts lean in their sockets (and, with the tally complete, light and sound one by one); high above, the Throat begins to howl — the organ chord of the whole structure. On its knot the cloth stands **straight up**: pointing the way one last time. | player-control off → call *add launch vortex* → wind-profile *launch* (blend 5) → gust 1.0 / 12 s → music 0.85 (blend 5) → atmosphere { bloom 0.9, dustAmount 0.9, exposure 1.1 } (blend 5) → sound `launch` → wait 6 |
| **E8** | part 2 | **Lift.** The ship rises from the cradle on the column, slowly, then not slowly; its petals spread and it begins to turn like a falling seed in reverse. | call *vessel.launch()* → shot *lift-off, low angle* (awaited) |
| **E9** | part 3 | **The ascent.** The knot gives. The cloth tears free of the hook and climbs the column beside the ship, winding around it. The camera rises with them: the Harbour, the Great Structure, the white fields, the city in its fog, the red canyons, and far off on the pale plain a small dark scar — the whole road, in one frame, in gold light. | flag `ch7-launch` → cloth-hold null → sound `cloth-release` → cloth-react `joy` → shot *the climb* (awaited; live target rising with the ship) |
| **E10** | part 4 | **The parting.** In the thin upper air the ship goes on. The cloth cannot. It slows, opens flat like a hand, and is left drifting — a red mote on the high wind — as the ship shrinks into the pale sky. | shot *the cloth, left* (awaited; target = cloth) → music 1.0 (blend 3) → flag `ch7-departed` |
| **E11** | `ch7-orbit` (flag `ch7-departed`) — part 1 | **Orbit.** Fade to deep blue. The planet, turning, its limb glowing. A gold spark crosses the frame and recedes. Across the day side the dust and cloud bands draw together into one immense spiral with an open outer ring and a tail: **the glyph, written in weather**, centred on a pinprick of light. Hold. Then, slowly, the spiral loosens; the bands relax into ordinary weather. | player-control off → fade 1 / 2.5 s → call *show the orbit view; hide the world* → fade 0 / 3.5 s → wait 9 → call *loosen the spiral (6 s)* → wait 4 |
| **E12** | part 2 | **The sentence.** | `closingCard()` ("The wind knows the way.", style `line`) → music 0.3 (blend 8) → wait 9 |
| **E13** | part 3 | **Credits.** Over the turning planet. Under the last of them, one more picture: the mooring hook in evening light, empty again — and among the old pale threads, a few red ones, stirring. (With the tally: the seventh peg, a red thread.) Fade. Menu. | milestone `ch7-complete` → complete-chapter (no `next`) — the Game shows credits (`ui.showCredits()`), then returns to the menu |

Notes on the chain:
- **Hands anchor.** `IPlayer` exposes no hand bone. The chapter adds its own `THREE.Object3D` as a child of `ctx.player.object` at about (0, 1.05, 0.35) and passes it to `cloth-hold`; it removes it in `dispose()`. The hook anchor is a world-space `Vector3`.
- **Route and hold.** While held, the cloth's route is suspended at `spire-foot`. At E9 `ch7-launch` is set *before* the hold is released, so the route resumes with both gates open and the cloth goes straight to `ascent`.
- **Continue inside the ending.** After the knot: the cloth is restored to the hook (the StoryManager re-applies `cloth-hold` from finished beats) and `ch7-wake` replays if it had not finished. After boarding: the explorer is restored hidden and `ch7-launch` replays from the gathering. After the parting: `ch7-orbit` replays. The chapter rebuilds ramp, hatch, vessel and orbit view from the flags.
- **The orbit cut** uses the `fade` action; `ui.fadeTo` runs on real time, and the story waits for it for at most its length plus two seconds of game time.
- **The hook image under the credits** is the Game/UI's to show; the chapter leaves the scene on the orbit view when it completes.

Shots for the ending:

```ts
// E1 — the hands
{ target: () => ctx.player.position, framing: { distance: 9, pitch: 0.24 /* 14° */, yaw: 0.70, fov: 28 },
  blendIn: 2.5, hold: 5.5, blendOut: 2, keepPlayer: 1 }
// E3 — the ship wakes
{ target: new THREE.Vector3(0, 14, -130), framing: { distance: 70, pitch: 0.38 /* 22° */, yaw: 0.70, fov: 34 },
  blendIn: 3, hold: 6, blendOut: 3, keepPlayer: 0.35 }
// E5 — over the shoulder, toward the banner
{ target: new THREE.Vector3(-9, 2.6, -108), framing: { distance: 14, pitch: 0.21 /* 12° */, yaw: 3.49 /* camera behind the hatch */, fov: 30 },
  blendIn: 2, hold: 4, blendOut: 1, keepPlayer: 0.5 }
// E8 — lift-off from the Harbour floor
{ target: () => vessel.object.position, framing: { distance: 90, pitch: 0.07 /* 4° */, yaw: 0.52, fov: 40 },
  blendIn: 3, hold: 7, blendOut: 0.5, keepPlayer: 0 }
// E9 — the climb (target is a point the chapter raises with the ship; the world falls away beneath)
{ target: () => climbFocus, framing: { distance: 60, pitch: 0.52 /* 30° */, yaw: 0.70, fov: 34 },
  blendIn: 2, hold: 9, blendOut: 0.5, keepPlayer: 0 }
// E10 — the cloth, left behind
{ target: () => ctx.cloth.position, framing: { distance: 40, pitch: 0.17 /* 10° */, yaw: 0.70, fov: 26 },
  blendIn: 2.5, hold: 5, blendOut: 0.5, keepPlayer: 0 }
```

**Palette and atmosphere.** `PALETTE.finalEscape`; `ATMOSPHERE_PRESETS['final-escape']` (low gold sun, turquoise sky fill, generous bloom). The calm is the same light with the dust hanging motionless. The orbit view is deep blue-black, a warm sunlit limb, cream and gold cloud; the glyph is drawn in the palette's `cream` on `turquoise`.

**Audio.** Ambience `final-escape`: the single note left over from Chapter 6, warm air, the creak of the masts. At the calm: the first true silence since Chapter 3 — only the explorer's steps. The banner: one low note, then the theme from the White Fields, quietly. Launch: the organ chord of the Great Structure under the full theme. Parting: the theme resolves. Orbit: one sustained chord thinning to wind. The last sound of the game, under the hook image, is cloth in a light breeze.

**Time budget.** Walk in 25 s · old knot 25 s · to the rim and the ship 35 s · calm 20 s · the knot and the waking 45 s · free time ≥ 15 s · boarding to orbit 75 s · orbit and card 30 s ≈ 4.5 min, plus credits.

**New needs.** Harbour basin and wall; mooring mast and spire props; the Seventh Seed hero prop (`setSeamLight(0..1)`, `setPetals(0..1)`, `setRamp(0..1)`, `launch()`, live `object.position`); floor glyph with light-run progress; launch column VFX (spiralling dust-light, instanced) tied to the vortex zone; peg niche prop; a vertical world impostor for E9 (the previous chapters as low-poly tiles far below — fields, city fog, canyons, plain); orbit view (planet sphere with an animated band shader: `uSpiral` 0..1 tighten, `uLoosen` 0..1; a spark sprite); a hands anchor on the explorer for `cloth-hold` (§15.1 notes).

---

## 16. New prop and system needs, by chapter

Systems (shared; build once):

| Need | First used | Notes |
|---|---|---|
| Camera-side occlusion handling | Ch 2 | Minimum: obey the dollhouse rule in level geometry. Better: a dither-fade for meshes between camera and player (material flag + one uniform). |
| Story-driven prop state from flags | Ch 2 | Every stateful prop exposes an instant setter (`setCleared(1)`, `setOpen(1)`, `setLit(true)`) so chapters can rebuild from flags on Continue (§17). |
| Ground dust streamers along `funnel` zones | Ch 2 | Secondary navigation clue; instanced quads, wind-sampled. |
| Wind-reactive light-shaft dust | Ch 3 | `LightShaft` exists; dust drift should take `wind.sample`. |
| Pitched one-shots and sustained drones | Ch 3–4 | One-shots exist: `ctx.audio.play(id, { pitch })` with `lamp`, `pipe`, `chime` (from chapter code). Sustained voices for organ stops and flute-stones are still open (§18). |
| Animated fog density that all fog-aware materials respect | Ch 4 | `atmosphere.adjust({ fogDensity })` already; fog cards must follow. |
| Proximity-lit props | Ch 4 | Lamps that light when the cloth is within 5 m of their hook. |
| Instanced wind-shaded vegetation with player wake and flatten mask | Ch 5 | The single biggest new system. |
| Distant mega-impostors with haze control | Ch 5 | The Great Structure from the Fields. |
| Camera framing changes from story | Ch 2 | Exists: the `camera-framing` story action (restored on Continue). |
| Cloth held at an anchor | Ch 7 | Exists: `ICloth.holdAt` / the `cloth-hold` story action. The chapter supplies the anchors. |
| Orbit view | Ch 7 | A second, tiny scene inside the chapter group. (The credits flow exists: the Game shows credits when `final-escape` completes.) |

Props:

| Ch | Props |
|---|---|
| 2 | Mesa and pillar set with strata; balanced rock; canyon wall kit; dead canyon tree; sand plug; pivoting Vane; Organ Cliff with per-pipe glow; Low Door; niche mural |
| 3 | Column, lintel, arch, colonnade; hook column with seam glow; fallen capital; Reed Screen; wind-catch scoop and lever; bronze chimes; stone loom with petrified banner; small chair; great mural; Illuminated Doorway |
| 4 | Grand stair; lamp-pylon; plaza glyph inlay; tethered floating slab and shattered slab; wind-lock pedestal; rising bridge slabs; monolith buildings; Lantern House with lattice, shutters, lantern and beam; breath-plate; frieze; hand wind-lamp; North Gate |
| 5 | Plume-grass and white flowers; flute-stone with living banner; the Five Voices and dais; cairn, hook-post, shuttle; marker stone; escarpment lip |
| 6 | Vane-pylon; Great Door; drifts; breath vent; valve-vanes; draw-bar stops; Iris; Loom Map floor; Great Hook mast; mural band; Stranger Mural; Harbour Door |
| 7 | Harbour floor glyph; mooring masts with old knots; berth pads and rails; launch cradle and well grate; the Seventh Seed; mooring spire; Seven Pegs; planet |

## 17. Authoring rules for story data

How to write `storyBeats` so they behave under pause, save and Continue. These follow from how `StoryManager` works (`src/narrative/StoryManager.ts`).

1. **Time is game time.** `wait` counts `dt`. Pausing pauses the story. Never use `setTimeout` inside a `call`; if a callback needs time, return a promise that the chapter resolves from its own `update`.
2. **Flags before milestones.** The Game saves at the instant a milestone is added. In any beat, put the `flag` actions that later logic depends on *before* the `milestone`.
3. **A `once` beat is "done" only when its last action has run.** If the player quits mid-beat, the beat replays from its start on Continue the next time its trigger fires (or immediately, for `flag`/`milestone` triggers whose condition already holds). So every beat must be safe to run twice: opening an open door must do nothing.
4. **`call` is for presentation; flags are for truth.** A chapter must be able to rebuild its whole visible state from flags alone, because on Continue no `call` is replayed. Pattern: in the chapter's `update` do `if (ctx.story.getFlag('ch3-screen-open')) screen.setOpen(1)`.
5. **Ambient actions are restored for you.** On Continue the StoryManager re-applies, from every finished beat and in the order the beats are declared: `wind-profile`, `atmosphere`, `music`, `camera-framing`, `player-confidence`, `player-visible`, `cloth-temperament` and `cloth-hold`. A beat that reached one of its own milestones before the save counts too. Declare beats in the order the chapter is played. **Not** restored: `card`, `shot`, `gust`, `sound`, `fade`, `player-look`, `player-action`, `player-walk`, `cloth-react`, `call`.
6. **Start beats are skipped on Continue** once the chapter has a milestone of its own — but if a start beat never finished, its `flag` and `milestone` actions are applied so nothing waits on them forever. Until the chapter has its own milestone, Continue plays the opening again; so every start beat adds `chN-arrived` within a few seconds and does nothing before it that would be wrong to see twice.
7. **Control.** A beat that sets `player-control` off sets it on again itself, or hands over to a chained beat that does. If nobody does, a watchdog restores control three seconds after the last sequence ends (and logs a warning), except after `complete-chapter`. The same watchdog fades the screen back in if a `fade` left it dark.
8. **Awaited actions cannot hang.** A `shot` is released by its promise, by the camera leaving the shot, or after its own length plus a margin; a `player-action` after 20 s; a `player-walk` on arrival or after 30 s; a `fade` after its length plus 2 s; a `call` after 120 s — all in game time. Design nothing that needs longer.
9. **Errors are local.** An action that throws is logged and skipped; the rest of the beat still runs.
10. **Ids.** Flags and milestones of chapters 2–7 are prefixed `ch2-` … `ch7-` (Restart Chapter clears by prefix). Beat ids need only be unique within their chapter. Zone, interactable and cloth-beat ids referenced by triggers are checked in dev builds (`validateChapterStory`), which warns in the console.
11. **Repeatable beats** (`once: false`) never overlap themselves and are never replayed on Continue.
12. **Text** comes from `src/narrative/cards.ts`: `chapterCard('<chapter id>')` and `closingCard()` are ready-made actions. Do not type a card's words into a chapter.
13. **`requiresFlag` gates a trigger.** While the flag is false the trigger is ignored. Standing conditions are remembered: when the flag turns true, a beat whose `flag` or `milestone` condition already holds, or whose zone the player is standing in, fires at that moment. Momentary triggers are not: a gated `interact` or `cloth-beat` that happened while the gate was shut is gone until it happens again (an interactable should stay enabled until its beat has run; do not gate a `cloth-beat` trigger). "Both A and B" is one beat: `when: flag A, requiresFlag: B`.
14. **Chain long sequences through flags.** One beat per step worth resuming at; each ends with `flag X` (then its milestone), and the next has `when: { type: 'flag', flag: 'X' }`. On Continue the first unfinished link replays by itself. Each link sets the control state it needs at its own start. The ending (§15.1) is the model.
15. **What the story takes, it gives back.** If a sequence is cancelled by a chapter change, restart or quit, the StoryManager restores player control, shows the explorer, releases a held cloth and clears the look target. A chapter never needs to clean these up in `dispose()`.
16. **Flags and milestones are carried through the whole journey.** A later chapter may use an earlier chapter's flag in a `flag` trigger or a `requiresFlag`; a `flag`/`milestone` beat whose condition is already true when the chapter starts fires on its first frame. Chapter 1's flags are unprefixed (`awake`, `stones-awake`, `found-recorder`, `found-mark`); everything else is prefixed.
17. **`fade` is real time.** `ui.fadeTo` does not stop when the game is paused; the story only bounds how long it waits. Chapter changes are faded by the Game — do not fade out before `complete-chapter`.
18. **Scripted walks need control off.** `player-walk` goes in a straight line; clear the way (no collider between start and target) and switch `player-control` off first.
19. **Pitched and positioned sounds** come from chapter code (`ctx.audio.play(id, { pitch, position })`); the `sound` story action plays the plain one-shot.

## 18. Contract gaps

### 18.1 Resolved (contract additions of 2026-12-20, `TECHNICAL_ARCHITECTURE.md` §10)

| Was | Now |
|---|---|
| `cloth-react` had no target | `{ type: 'cloth-react'; kind; target? }` |
| No story action for the cloth's temperament | `{ type: 'cloth-temperament'; value }` — restored on Continue |
| The cloth could not be pinned to a moving anchor | `ICloth.holdAt(anchor \| null)` and `{ type: 'cloth-hold'; anchor }` — restored on Continue, released on cancel |
| No scripted movement; no kneel / reach / raise-hand | `IPlayer.walkTo` and `{ type: 'player-walk' }`; `PlayerAction` `'kneel' \| 'reach' \| 'raise-hand'`; `{ type: 'player-look' }`; `IPlayer.setVisible` and `{ type: 'player-visible' }` |
| Flags and milestones were wiped at every chapter change | The Game carries them into `loadChapter(next, carried)`. "Already begun" is decided per chapter; done-beat flags are chapter-qualified; Restart Chapter clears only that chapter's own state |
| No pitch, few sound ids | `IAudio.play(id, { pitch })`; `stone-grind`, `lamp`, `door`, `pipe`, `vessel-wake`, `launch` |
| Triggers were unconditional | `StoryBeat.requiresFlag` (§17 rule 13) |
| Camera framing only through `call` | `{ type: 'camera-framing'; framing; blend? }` — restored on Continue |
| No end-of-game flow | Completing `final-escape` → `ui.showCredits()` → menu |
| `story:card` had no style | `card.style`: `'chapter' \| 'line' \| 'title'`, set in `cards.ts` |
| No story action for a fade | `{ type: 'fade'; opacity; seconds; wait? }` |

### 18.2 Still open

| # | Gap | Needed for | How chapters work today |
|---|---|---|---|
| 1 | `CameraShot` is one static framing (no `to`). | Rising / orbiting moves (Ch 5, 6, 7) | Chain two shots (short `blendOut` on the first); use a live `target` getter for the ascent. |
| 2 | No zone-exit trigger; no trigger on cloth state or `cloth:route-complete`. | Rare | Listen to `zone:exit` / `cloth:state` on `ctx.events` in chapter code and set a flag. |
| 3 | `ChapterInstance` has no restore hook. | Rebuilding prop state on Continue | Poll flags in `update` (§17 rule 4). |
| 4 | `ITerrain.heightAt` is single-valued. | Bridges over walkable ground, upper floors | One-level layouts by design; chasms are colliders with scenery below. Keep. |
| 5 | No occlusion handling between camera and player. | Canyons, halls, the nave, the city | The dollhouse rule (§4). A dither-fade in the shared materials would lift it. |
| 6 | The `sound` story action carries no pitch or position, and there are no sustained voices. | Lamp melody (Ch 4), organ stops that *stay* (Ch 6), flute-stones (Ch 5) | Pitched one-shots from chapter code; held notes need either an audio-side drone (`startDrone(id, pitch): () => void`) or a chapter that re-strikes `pipe` on a slow pulse. |
| 7 | No story actions for wind zones, colliders or interactable enabling. | Every mechanism | `call`. Acceptable; `{ type: 'wind-zone'; add?; remove? }` would remove the commonest `call`. |
| 8 | `IPlayer` exposes no hand anchor. | Ch 7, the cloth in the hands | The chapter parents its own `Object3D` to `ctx.player.object` (§15.1 notes). A named anchor on the rig would track the kneel and reach poses properly. |
| 9 | `ui.fadeTo` runs on real time. | Ch 7 orbit cut | Bounded by a game-time timeout; a pause during the fade is harmless but the fade finishes underneath the pause menu. |
| 10 | The picture under the credits (the hook, a few red threads) has no owner. | The last image of the game | Needs a decision: the Game re-shows the Harbour before returning to the menu, or the UI carries it as a still. |
