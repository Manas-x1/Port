# Assets: Blender to game

Three.js loads Blender models as **glTF Binary (.glb)**, materials and animation included.

## Put a model in the game

1. Export it to `src/models/<folder>/<name>.glb` using a name from the lists below.
2. Run the game. The model replaces the code-built version. No code to change.

If a file is missing or broken, the code-built prop is used. Collisions, story triggers and glowing parts always stay the game's own, so keep to the size given.

## Blender settings

| | |
|---|---|
| Scale | 1 unit = 1 metre. The explorer is 1.7 m |
| Origin | On the ground, at the centre of the prop. Let the foot sink a little below 0 |
| Front | Faces **-Y** in Blender (this becomes the game's forward) |
| Before export | Apply rotation and scale |
| Export | File > Export > glTF 2.0. Format `glb`, +Y Up on, Apply Modifiers on |
| Colour | Vertex colours (set Data > Vertex Colors to *Active*) or textures up to 1024 px |
| Look | Chunky shapes, bevelled edges, matte. Colours are in `src/core/palette.ts` |
| Budget | Small prop 2–5k triangles, hero prop 10–35k, anything repeated 5k or less |
| Story points | An empty named like the anchor (for example `snag` on the tree) moves that point |

## Edit the models that exist

- Open the scene in `art/blender/scenes/`, edit, export over the file in `src/models/`.
- Or change the script and rebuild from this folder:
  `blender --background --factory-startup --python art/blender/build.py -- wreck lamp`
  With no names it rebuilds everything. **A rebuild overwrites hand edits to those .blend and .glb files.**

## Made

| File | What | Size (w × h × d, m) |
|---|---|---|
| `ch1/wreck` | The ship, in three pieces | 7 × 4 × 15 |
| `ch1/engine` | Engine bell, half buried | 2 × 1.5 × 3 |
| `ch1/crate` | Supply crate, open | 1.1 × 1 × 0.7 |
| `ch1/thorn` | Dead tree. Empties `snag`, `top` | 4 × 4.3 × 3 |
| `ch1/barrier0`–`barrier7` | The wall of rocks | about 5 wide, 4.4–7 tall |
| `ch3/column`, `ch3/column-broken`, `ch3/drum` | Temple columns, whole, broken, fallen | 4.2 × 19.5; 4 × 4.4; 8 long |
| `shared/fountain` | Wind fountain stonework (Ch 3 and 4) | 4.1 across |
| `shared/skeleton-sitting`, `shared/skeleton-reaching` | The other travellers (Ch 3 and 4) | life size |
| `ch4/tower-a` to `tower-d`, `ch4/base` | City towers, and what the roofs stand on | 16 × 100 × 16, stretched to fit |
| `ch4/slab` | The hanging slab | 64 × 108 × 10 |
| `ch4/house` | Ruined street house | 10 × 4 × 8, stretched to fit |
| `ch4/lamp` | Street lamp. The flame is the game's, at 4.85 m | 1 × 6 |

## Still to make: works as a drop-in now

| File | What | Size (m) |
|---|---|---|
| `ch1/wing` | Torn wing propped on its pod. Empty `perch` at its highest point | 7 long, 3.3 tall |
| `ch1/mast` | Leaning lattice mast. Empty `tip`, 3.2 up | 3.5 tall |
| `ch1/recorder` | Orange flight recorder. The light is the game's | 0.7 |
| `ch1/spar` | Bent post with a cleat. Empty `tie` | 1.5 tall |
| `ch1/rest-rock` | Boulder | 2.3 × 1.2 |
| `ch1/sentinel` | Lone standing stone with a hook. Empty `hook` | 4.2 tall |
| `ch1/mark` | Carved stone. The glowing sign is the game's | 1.5 |
| `ch2/balanced`, `ch2/horn` | Balanced rock, horn of rock | see `RedCanyonsProps.ts` |

## Still to make: needs a code change first

These move, glow over their whole shape, or are built as one piece with the terrain.

- **Ch 1:** altar, Listening Stones (7, 6–11 m), Wind Gate (28 m), rising pylons, scattered debris, small rocks, distant mesas
- **Ch 2:** Wind Gate, turning vane, sand plug, Organ Cliff with its door, mural niche, canyon walls
- **Ch 3:** arched window wall, sail wheel, causeway gate, last door, the two handles, floors
- **Ch 4:** the spire that takes the cape, street rubble
- **Explorer:** 1.7 m, helmet with teal visor, backpack, bedroll. Needs a rig and these animations: idle, walk, run, lie and wake, inspect, kneel, reach, raise hand, sit, stumble, look around, shield from storm, glide, fall, hang. The largest job: today's movement is procedural.
- **Ch 5–7:** singing stones, dais, cairn, north gate, the tower with its fans and capstans, harbour and berths, the seed vessel (about 19 m; its petals open), the house. All built in code today.
