# Project Status

_Last updated: 2026-12-20 (Phase 6 in progress)_

## Milestones

| Phase | Scope | Status |
|---|---|---|
| 01 | Environment audit, architecture, contracts, agent setup | Done |
| 02 | Movement and camera | Done — procedural explorer, camera-relative movement, long-lens cinematic rig |
| 03 | Cloth and wind | Done — wind field, Verlet cloth, 14-state behaviour machine, dust |
| 04 | First playable chapter (The Crash) | **Done and verified** — full route completed end to end by the QA autopilot in ~130 s game time, no console errors |
| 05 | Visual development pipeline | Done for Chapter 1 — terrain generator, prop kit, atmosphere, post-processing; reused by all later chapters |
| 06 | World expansion (chapters 2–7) | In progress — chapters 2–6 being built in parallel; chapter 7 queued |
| 07 | Narrative | Bible and GDD written; story sequencer live; per-chapter beats land with each chapter |
| 08 | Audio | Synthesised wind, ambience, cloth voice, footsteps, one-shots and generative music integrated; needs a listening pass |
| 09 | Polish | Ongoing |
| 10 | QA and integration | Chapter 1 verified; full-game pass pending chapters 2–7 |

## First playable milestone — checklist (brief §26)

| Requirement | Result |
|---|---|
| Enter an alien landscape | Yes — crash site, menu over the live scene |
| Control the explorer | Yes — WASD/arrows, Shift sprint, E interact, Esc pause, gamepad |
| Move across the terrain | Yes — feet planted by IK, slope-aware, collision |
| Observe the cloth / watch it respond to wind | Yes — Verlet fabric driven by the shared wind field |
| Follow the cloth; see it wait or move ahead | Yes — caught on the mast, rests, waits, gets snagged, rushes over the ridge, circles, reveals |
| Reach an environmental landmark | Yes — the Listening Stones, revealed by a camera rise at the ridge crest |
| Discover something meaningful | Yes — touching the heart stone wakes the ring, raises the buried pylons and turns the wind toward the Wind Gate |

Measured on the dev machine (1048 × 1060, DPR 1.25, high quality): 141 draw calls, ~94k triangles, simulation step 0.22 ms, step + render 1.8 ms per frame.

## Active agents (max 10 including the director)

| Agent | Task | State |
|---|---|---|
| 01 Director | Integration, contracts, QA, docs | Active |
| 03 Gameplay | `walkTo`, `setVisible`, kneel / reach / raise-hand | Active |
| 04 Wind & Cloth | Finishing Phase 3 report; then `holdAt` | Active |
| 07 Narrative | New story actions, `requiresFlag`, cross-chapter state | Active |
| 08 Audio & UI | Pitched one-shots, six new sounds, card styles | Active |
| Chapter builder 2 | The Red Canyons | Active |
| Chapter builder 3 | The Silent Architecture | Active |
| Chapter builder 4 | The Forgotten City | Active |
| Chapter builder 5 | The White Fields (+ plume-grass system) | Active |
| Chapter builder 6 | The Great Structure | Active |

Queued (start when a slot frees): Chapter builder 7 (The Way Out + ending), 09 Performance review, 10 QA review.

## Blockers

None.

## Known issues / watch list

- Audio has been level-checked by measurement only; timbre needs a human listening pass.
- On Continue the explorer rises from the ground again (wake animation without the cinematic) — accepted for now.
- Terrain does not cast shadows (off to avoid acne at the low sun angle).
- The camera avoids terrain but not props; levels follow the "dollhouse rule" instead (TECHNICAL_ARCHITECTURE §11).

## Next actions

1. Integrate chapters 2–6 as they land; autopilot-test each via `?skipmenu&chapter=<id>`.
2. Build chapter 7 and the ending / credits flow.
3. Performance and QA review agents over the whole build.
4. Full play-through from menu to credits; listening pass.
