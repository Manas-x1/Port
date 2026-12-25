# Project Status

_Last updated: 2026-12-25. All seven chapters are built. Chapters 1 to 4 are live in their earlier form; everything newer is uncommitted on branch `wind`._

## Chapters

| | Chapter | State |
|---|---|---|
| I | The Crash | Live. New: lightning giants, sand that slowly buries the ship, a message in the cockpit, someone else's footprints |
| II | The Red Canyons | Live. New: organ door puzzle, sand slides, gust gaps, wind creatures |
| III | The Silent Architecture | Live. New: light shows the safe path, hooks to swing on, banner road, stirring cloths |
| IV | The Forgotten City | Live. New: longer fall, window shadows, crumbling bridges, climb and push |
| V | The White Fields | New |
| VI | The Great Structure | New |
| VII | The Way Out | New |
| All | Scarred cape, six hidden strips that change the ending, photo mode, Blender models | New |
| All | Full score | Built, **switched off** (`FULL_SCORE` in `src/audio/presets.ts`) until the owner has heard it |

## What was verified, and how

Driven by script in the browser, one chapter at a time, in game time. Nobody has played it start to finish by hand.

| Check | Result |
|---|---|
| Chapters 2 to 7 from arrival to exit | Pass |
| Chapter 7, both endings | Pass |
| All six hidden strips can be picked up | Pass (he was placed next to each one) |
| Each chapter loads from the one before it; Chapter 7 resumes from five points | Pass |
| Saves from the live version that now point into a drop (Ch 3) | Fixed: he is put back on the last safe spot |
| Photo mode: open, turn, zoom, close, from the pause menu | Pass. Saving a picture was not tried |
| Speed, High, RTX 4060 laptop, 1024 x 768 | About 11 ms a frame in Ch 1, 4, 5 and 7 |

## Known issues / watch list

- Not tested on a slower computer, a phone, or a very wide screen.
- Sound and music are measured, not judged by ear.
- The recorded sand step waits for its source and licence (Decision 012).
- The ship in Chapter 7 is Claude's choice, not the owner's (Decision 017).
- Terrain does not cast shadows.

## How to run

`npm --prefix last-wind run dev`, then http://localhost:5180. Debug: `?skipmenu`, `?mute`, `?chapter=<id>`; in the console `__lastWind.debug`.
