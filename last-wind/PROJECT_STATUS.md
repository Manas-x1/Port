# Project Status

_Last updated: 2026-12-20 — production pass 1 closed at Chapter 2 (owner's decision)._

## Milestones

| Phase | Scope | Status |
|---|---|---|
| 01 | Environment audit, architecture, contracts, agent setup | Done |
| 02 | Movement and camera | Done |
| 03 | Cloth and wind | Done |
| 04 | First playable chapter — I, The Crash | **Done and verified** (autopilot completes the full route, no console errors) |
| 05 | Visual development pipeline | Done (terrain generator, prop kit, atmosphere, post-processing) |
| 06 | World expansion | Chapter II (The Red Canyons) built and registered; **not play-tested** — owner will play-test. Chapters III–VII deferred to the next pass |
| 07 | Narrative | Bible + GDD (with level specs for chapters 2–7) written; story sequencer live |
| 08 | Audio | Synthesised and integrated; never listened to — needs a human listening pass |
| 09 | Polish | Chapter 1 pass done (terrain shading, exposure, cards) |
| 10 | QA and integration | Chapter 1 verified. Code-review QA was started and stopped early to save usage — no findings were delivered |

## What was verified, and how

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Clean |
| Chapter 1 end to end (QA autopilot: wake → follow cloth → ridge reveal → wake the stones → Wind Gate) | Passes, ~130–170 s game time, all five milestones, no errors |
| Real-time keyboard input, pause menu, Continue from a save | Work |
| Chapter 1 performance (1048 × 1060, DPR 1.25, high) | 141 draw calls, ~94k triangles, sim step 0.22 ms, step + render 1.8 ms |
| Chapter 2 | Loads via `?skipmenu&chapter=red-canyons`: no console errors, intro beat runs, `ch2-arrived` set, explorer has control, 110 draw calls / ~109k triangles. Nothing beyond the first 16 s has been exercised |

## Agents

All agents are stopped. Roster and ownership: `AGENT_REGISTRY.md`.

- Chapter builders for III–VII were stopped part-way when scope was cut. Left in the repo, compiling but unregistered and unused: `src/world/PlumeField.ts` and `src/world/props/WhiteFieldsProps.ts` (Chapter V groundwork).
- The Chapter II builder was stopped after its files were complete and committed; it never delivered its final report, so its own list of deviations and limitations does not exist.

## Known issues / watch list

- Chapter 2 is unplayed: route reachability, mechanisms, camera occlusion in the canyon and the exit into Chapter 3 (not built — completing Chapter 2 shows the "to be continued" card and returns to the menu) are all unverified in the browser.
- Audio timbre and mix are unverified by ear.
- On Continue the explorer rises from the ground again (short wake animation) — accepted for now.
- Terrain does not cast shadows; the camera avoids terrain but not props (levels follow the "dollhouse rule").
- Uncommitted after the last push: two small `Game.ts` fixes (stand up and take control when a later chapter starts directly) and this file.

## Next pass

1. Owner play-test of Chapter 2; fix what it finds.
2. Chapters III–VII from `GAME_DESIGN_DOCUMENT.md` §11–15 on the same pipeline (`TECHNICAL_ARCHITECTURE.md` §11), then the ending and credits.
3. QA/performance review of the whole build; listening pass.

## How to run

`npm --prefix last-wind run dev` → http://localhost:5180. Debug: `?skipmenu`, `?mute`, `?chapter=red-canyons`; in the console `__lastWind.debug.autopilot = true`.
