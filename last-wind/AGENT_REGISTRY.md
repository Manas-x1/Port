# Agent Registry

Maximum simultaneously active agents: 10 (including the director). Roles are responsibilities, not permanent processes — agents are spawned per phase.

## Phase 1–4 roster (first playable milestone) — 8 active

| # | Agent | Level | Current task | Owned files | Depends on | Status |
|---|---|---|---|---|---|---|
| 01 | Executive Game Director | 1 | Contracts, composition root, integration, QA direction | `src/core/*`, `src/main.ts`, `src/game/Game.ts`, `src/chapters/index.ts`, `TECHNICAL_ARCHITECTURE.md`, `PROJECT_STATUS.md`, `AGENT_REGISTRY.md`, `DECISION_LOG.md` | — | Active |
| 02 | Technical Architect | 2 | Folded into the director for Phase 1 (contracts in `src/core/types.ts`) | — | — | Merged with 01 |
| 03 | Gameplay & Character | 2 | Input, procedural explorer, movement, interaction | `src/game/InputManager.ts`, `src/player/*` | core contracts | See PROJECT_STATUS |
| 04 | Wind & Cloth | 2 | Wind field, cloth simulation, behaviour state machine, dust | `src/wind/*` | core contracts | See PROJECT_STATUS |
| 05 | World & Environment | 2 | Collision, terrain generator, scatter, Chapter 1 composition | `src/world/*` (not `props/`), `src/chapters/CrashSite.ts` | core contracts, 05b prop API | See PROJECT_STATUS |
| 05b | Environment Artist — hero props | 3 (under 05) | Wreckage and ancient stone props | `src/world/props/*` | core contracts | See PROJECT_STATUS |
| 06 | Art Direction & Lighting (+ camera) | 2 | Atmosphere, sky, shadows, post-processing, camera rig, art bible | `src/effects/*`, `src/camera/*`, `ART_DIRECTION.md` | core contracts | See PROJECT_STATUS |
| 07 | Narrative & Level Design | 2 | Story sequencer, narrative bible, GDD with chapter 2–7 level specs | `src/narrative/*`, `NARRATIVE_BIBLE.md`, `GAME_DESIGN_DOCUMENT.md` | core contracts | See PROJECT_STATUS |
| 08 | Audio & Experience (+ UI, save) | 2 | Synthesised audio, menus, save manager | `src/audio/*`, `src/ui/*`, `src/game/SaveManager.ts` | core contracts | See PROJECT_STATUS |
| 09 | Performance & Rendering | 2 | Spawned after integration: profiling, draw calls, memory | review only, patches via owners | integrated build | Queued |
| 10 | QA & Integration | 2 | Spawned after integration: play-through tests, bug reports | review only, patches via owners | integrated build | Queued |

## Communication rules in force

1. One owner per file; nobody edits outside their ownership.
2. Systems only know each other through `src/core/types.ts` and the typed event bus.
3. Shared interfaces were fixed by the director **before** parallel work started.
4. Each agent type-checks its own files and returns a report: files, API confirmation, integration notes, limitations.
5. The director integrates, runs the build, and routes defects back to the owning role.
