# THE LAST WIND — Art Direction

Owner: Art Direction & Lighting (Agent 06). Practical standards for everyone who puts something on screen.
Code that enforces most of this: `src/effects/Atmosphere.ts`, `Sky.ts`, `PostFX.ts`, `LightShaft.ts`, `AtmospherePresets.ts`, `src/camera/CameraRig.ts`. Colours: `src/core/palette.ts`.

One sentence: **a tiny figure and a strip of red cloth in a huge, quiet, painted world — and seven times, the world answers back.**

---

## 1. The target look (supplied references)

These seven images are the bar. Each chapter owns one.

| # | Reference | What to take from it | Chapter |
|---|---|---|---|
| A | Minimalist off-white isometric scene, a few crimson faceted leaning pillars, a tiny cloaked figure | Negative space. 80 % of the frame is one pale value. A handful of shapes, each one designed. Long soft shadows are the only "detail". | 01 (and the baseline for all quiet stretches) |
| B | Flat painterly red-mesa desert, teal-green sky, wind-streaked sand | Complementary pair (red rock / green sky) in big flat planes. Sand is drawn in long streaks along the wind. Shadows are deep crimson, not black. | 02 |
| C | Dusk-purple isometric temple, a blazing arched doorway, a hard light shaft, small figure trailing a long red scarf | One light source. Everything else is violet ambient. The doorway is the brightest thing in the game so far. | 03 |
| D | Charcoal monolith city dissolving into mauve fog, a floating slab, tiny warm lights | Value compression: three or four fog-separated layers of silhouette. Warm pin-lights are the only saturated notes. | 04 |
| E | Pale fog plain of dark markers under a pale sun | A grid of small dark verticals on a pale field; the sun is a pale disc you can look at. Used for the fog variant of quiet stretches (04 outskirts, 06 approach). | 04 / 06 |
| F | Field of white plumes blown by wind before green hills | Thousands of soft light shapes all leaning the same way. The wind is the subject. | 05 |
| G | Golden wind-bent grass among huge standing stones under a dark sky | Bright ground against a dark sky (inverted value structure). Monumental verticals, low raking light. | 06 / 07 |

---

## 2. Two visual languages

**Minimalist (≈ 85 % of play time).** Sparse, pale, quiet. Few objects, big empty ground, long shadows, soft fog. A frame may hold only: the explorer, the cloth, one distant shape. Emptiness is the design, not a gap to fill.

**Spectacle (one image per chapter, earned).** Monumental scale, a strong single light idea, the richest colour of the chapter. Reached at the end of a quiet stretch, revealed gradually by the camera, held for a few seconds, then released back to play.

Rules for switching:

- Never two spectacles in a row; never spectacle in the first two minutes of a chapter.
- The quiet stretch before a spectacle gets *quieter* (fewer props, flatter light, calmer wind) so the contrast does the work.
- Spectacle changes at most three things at once: scale, light, colour. Geometry language and materials stay the same.
- Returning from spectacle, ease the atmosphere back over 6–10 s (`atmosphere.adjust(partial, seconds)`), never cut.

---

## 3. Geometry

- **Faceted, designed low-poly.** `flatShading: true`, vertex colours. Facets are large and deliberate — 20–200 triangles for a rock, not 2000. No smooth-shaded blobs, no bare primitives (a box or sphere must be cut, tapered, leaned or chipped before it ships).
- **Silhouette first.** Every landmark must read as a black shape at thumbnail size. Lean things 3–12°; nothing ancient is perfectly vertical. Taper upward. One asymmetry per object.
- **Scale ladder.** Explorer 1.7 m → pebbles/debris 0.2–1.2 m → stones 6–11 m → monoliths 28 m+ → architecture 60 m+. Skip rungs on purpose: put a 30 m monolith next to a 1.7 m figure with nothing in between.
- **Ground is geometry too.** Dunes and terraces have crests that catch light; flat ground is allowed and good, dead-flat *horizon lines* are not (break them with one distant shape).
- **Density.** Quiet frames: ≤ 5 distinct objects in view. Detail clusters (debris, plants) are small islands with empty ground between them.
- **Ancient vs. crashed.** Loom structures: monolithic, tapered, seamed, purple-grey. Wreckage: thin, torn, plated, blue-grey with rust. The two never share a shape language.
- **Empty banner hooks** on every Loom structure — small bronze hook near the top, a few rotted threads. Recurring clue; keep it readable but never highlighted.

---

## 4. Materials

- Default: `MeshStandardMaterial`, `flatShading: true`, `vertexColors: true`, **roughness 0.85–1.0, metalness 0**. Wreck plating may go to roughness 0.55 / metalness 0.3 on a few panels only. Nothing glossy, nothing chrome.
- **Colour lives in vertex colours**, not textures: darker in crevices and at the base (contact grounding), lighter and slightly warmer on tops and wind-facing edges, a 3–6 % per-facet value jitter so facets read as brush strokes.
- Sand: streaked along the prevailing wind (long low-frequency value bands, 4–8 % contrast). Never isotropic noise.
- Emissive is a story device: Loom seams/glyphs, tiny city lights, doorways, the recorder's blink. Warm ivory/gold (`glow`, `ivory`, `light` in the palette). Emissive intensity 1.5–4 (bloom starts at scene luminance ≈ 0.92; lit sand sits just under it). Nothing else glows.
- Transparent/additive only for light (shafts, dust, glow cards). `depthWrite: false`. No glass.
- Custom `ShaderMaterial`s that render in the main scene must end with `#include <tonemapping_fragment>` and `#include <colorspace_fragment>` and respect fog, or they break when post-processing is turned off.
- Everything large casts and receives shadows. Small scatter (pebbles, grass) receives only.

---

## 5. Light, shadow, atmosphere

**Model.** One sun (directional, shadow-casting), one hemisphere light, exponential fog, gradient sky. That is all the scene lighting; local point lights are rare story accents (≤ 2 in view).

**Readable separation.** Lit side : shadow side should sit around 3–4 : 1 in linear light for sunny chapters. The sun is *warm*; the hemisphere `sky` colour is the *complement of the ground* and tints every shadow — **shadows are coloured, never grey**. Check: desaturate a screenshot; the image must still read from light/shadow alone.

**Sun direction.** With the default camera (yaw 40°), a sun at azimuth ≈ 310° is screen-left, 220° is behind the subject, 40° is behind the camera. Preferred: side or back-three-quarter (230–330°), elevation 14–35°, so shadows are long and fall across the frame. Never light from behind the camera (flat) and never from straight overhead (no shadows).

**Authoring numbers** (three.js physical units; lit value ≈ albedo × (sunIntensity·cosθ + hemi) / π):

| | sunny | dusk / interior | overcast fog |
|---|---|---|---|
| `sunIntensity` | 3.0–4.0 | 4.0–4.5 (low angle) | 1.0–1.5 |
| `hemiIntensity` | 1.0–1.45 | 0.8–1.0 | 1.5–1.8 |
| `exposure` | 1.0 | 1.0–1.05 | 1.0 |

Keep `exposure` at 1 and fix brightness with the lights; exposure is for story moments (a 0.85 → 1.0 "eyes adjusting" on waking, a 1.15 flare at an activation).

**Tone mapping: Khronos PBR Neutral.** Colours below ~0.76 pass through unchanged, so palette hexes land on screen as authored; only highlights roll off, softly and with slight desaturation. ACES/AgX were rejected: both pull saturation and shift hue across the whole range, which turns this palette to mud.

**Shadows.** PCF (soft Vogel-disc filter in three r187), one 110 m orthographic frustum that follows the lens, texel-snapped so edges do not crawl. Constant ≈ 8 cm penumbra at every quality level. Long, soft, stable — they are the main drawing tool in minimalist frames.

**Fog.** `FogExp2`. `skyBottom` ≈ `fogColor`, always; the sky shader melts the horizon into the fog colour so there is no visible edge of the world. Fog colour is never neutral grey — take it from the chapter's sky horizon. In the default top-down framing little fog is visible (the far edge of frame is ~45 m away): fog is felt in *reveals*, when the camera drops and looks out.

**Sky.** Three-stop gradient + haze band + pale sun disc with a wide halo + faint wind-combed streaks. No clouds, no stars (until the ending). The sun disc is pale and can be looked at (`sunDisc` 0.15–0.9).

**Light shafts.** `LightShaft` (additive soft cone with drifting dust). Use for: doorways, roof openings, the gap of the Wind Gate at activation. One hero shaft per composition; supporting shafts at ≤ 40 % intensity.

**Post.** Bloom (subtle, high threshold) → grade (saturation, contrast, tint, vignette from the atmosphere profile; lighten-only highlight diffusion; fine monochrome grain) → tone map. The grade is seasoning: `saturation` 0.8–1.1, `contrast` 0.95–1.16, `vignette` 0.2–0.45, `bloom` 0.25–0.6. If a frame needs more than that, fix the lighting.

---

## 6. The seven chapters

Reference profiles: `ATMOSPHERE_PRESETS[chapterId]` in `src/effects/AtmospherePresets.ts` (spread and override).

| | Palette | Light | Fog | Wind character | The one spectacle |
|---|---|---|---|---|---|
| **01 The Crash** | Dusty beige ground, muted grey rock, desaturated blue hull, rust accents. Value: high-key, pale. | Pale morning sun from screen-left (az 328°, el 31°), warm white; cool blue-grey shadow fill. Soft-edged but clearly directional. | Light warm haze, 0.0075. | Almost nothing. Single hesitant breaths; the cloth barely lifts. One real gust — the one that carries it over the ridge. | Cresting the dune: the ring of Listening Stones and, behind them, the two leaning monoliths of the Wind Gate. When the stones wake: seams light one by one, pylons rise in a line to the gate. (Ref A scaled up.) |
| **02 The Red Canyons** | Terracotta, burnt orange, deep crimson shadow, pale sandstone floor, muted teal-green sky. Value: mid-key, strongest hue contrast in the game. | Low afternoon sun (az 284°, el 22°), amber; back-three-quarter so walls are shadow masses with burning rims. Teal fill. | Warm dust, 0.006; dust streams on the floor. | Channelled. Wind runs *along* the canyon like water, accelerates through gaps, dies in alcoves. Regular strong gusts with visible dust fronts. | The canyon opens onto an amphitheatre of colossal red pillars under the green sky, and one wall turns out to be built. (Ref B.) |
| **03 The Silent Architecture** | Deep purple stone, dusty blue, muted grey, warm ivory light, a thread of gold. Value: low-key. | Sun nearly horizontal (az 232°, el 14°), ivory, entering only through openings as hard shafts. Violet ambient everywhere else; contrast highest in the game. | Dense violet, 0.012; motes hang in every shaft. | Dead still inside — the cloth sinks and drags. Single cold drafts through doorways show the way; the building "inhales" once at the reveal. | The blazing arched doorway: a hard `LightShaft` across a dark hall, the explorer and scarf in silhouette, the cloth flying into the light. (Ref C.) |
| **04 The Forgotten City** | Charcoal, blue-grey, muted purple; tiny warm lights. Value: compressed mid-greys, 3–4 fog layers. | Sunless. Weak cool key (1.3) from high left for form only; ambient does the lighting. Almost no cast shadows — depth by fog. | Thick mauve, 0.022. Buildings 60 m away are flat silhouettes. | Slow, heavy, directionless. Fog banks roll; eddies curl round monoliths; the cloth disappears and reappears. | The fog thins for a moment: the whole city steps back in layers, a slab hangs in the air, and warm lights come on one by one as the cloth passes. (Ref D, E.) |
| **05 The White Fields** | Pale ivory plumes, soft grey, desaturated green hills, warm sunlight. Value: high-key, gentle. | Higher warm sun (az 262°, el 46°), open pale-blue fill. The softest contrast with direct sun. Plumes are back-lit and glow slightly. | Lightest, 0.0055. Distant hills stay visible. | Broad, steady, rolling. Wind crosses the field as visible waves; the cloth plays in it, circles back, responds to the player. | From the first hilltop: thousands of white plumes bow in a single wave that travels to the horizon and the cloth rides its crest. (Ref F.) |
| **06 The Great Structure** | Dark stone with pale lilac edges, golden grass at its feet, warm light, a first note of turquoise. Value: bright ground / dark sky. | Raking back light (az 250°, el 24°), warm gold, under a storm-blue sky. Inside: a single colossal shaft from above. | Heavy blue-grey, 0.014; the structure emerges from it in stages. | Organised. Steady pressure toward the structure, then rising spirals inside; gusts come in a rhythm, like breathing. | The interior: a space too large for the lens, one shaft of sun, the cloth rising to the empty hook and taking the banner's place — the mechanism wakes, light runs along every seam. (Ref G + C at ten times the scale.) |
| **07 The Way Out** | Warm gold, pale cream, muted turquoise sky, the dark hull of the vessel. Value: high-key, glowing. | Golden hour (az 238°, el 17°), long gold light, turquoise fill, generous bloom. | Golden haze, 0.007. | Strong, sustained, joyful. Everything streams one way — up. | The vessel lifts, the cloth climbs out of frame into the gold, the camera pulls away until the planet is a pale marble with wind bands. |

Chapter-to-chapter transitions cross-fade the full profile (`apply(profile, 6–12 s)`); nothing pops.

---

## 7. Camera language

- **Default:** long lens (fov 30°), 30 m out, 38° down, orbit yaw 40°. Reads isometric, keeps real perspective. The explorer is small (≈ 1/12 of frame height) and sits a little *below* centre: the journey runs up-screen and the world ahead gets the room.
- **It follows, it does not chase.** Critically damped lag (~1 m at a walk), 2.5 m look-ahead that builds and turns slowly, vertical motion damped so dunes roll under the frame, + 3 m pull-back at a sprint, a barely perceptible breathing drift when still.
- **The cloth is the second subject.** Within 35 m it gets up to 25 % of the framing; it never takes the frame from the explorer.
- **Landmarks bend the frame** (`CameraInterest`): approaching one eases the focus toward it and applies its framing over ~3 s. Typical: stones/monoliths `weight 0.3–0.5`, `framing: { distance: 40–55, pitch: 26–32° }`.
- **Reveals drop the camera.** The horizon only enters the frame below ~15° of pitch. A reveal shot: `pitch 8–16°`, `distance 45–80`, `fov 30–36`, `blendIn 3–5 s`, `hold 3–6 s`, `blendOut 3–4 s`, `keepPlayer 0.15–0.35` so the explorer stays in the bottom third for scale. One per chapter at this strength.
- **Intimate moments move in:** `distance 16–20`, `pitch 28–34°` (waking, touching the heart stone, the cloth settling nearby).
- Never cut, never rotate fast, never take the camera without giving it back within ~10 s. Orbit yaw changes during a shot do not affect controls.
- Do not orbit on player input: the fixed diagonal is part of the identity. Per-area yaw changes (via interests or `setFraming`) stay within ± 25° of the default and blend over ≥ 3 s.

---

## 8. The red rule

**`CLOTH_RED` (#C2261C) and its two companions are used by exactly two things: the cloth and the explorer's scarf.** They are the only fully saturated red in the world.

- The eye must find the cloth within half a second in any frame. Before shipping a location, squint: if anything else competes, desaturate or darken it.
- Rust (`#A3492E`) and the canyon crimsons are allowed because they are browner and darker (keep them below ~60 % saturation and well under the cloth's value). In the Red Canyons, stage the cloth against sky, sandstone floor or shadow — never against sunlit terracotta.
- Warm emissive lights are ivory/gold/amber, never red.
- The cloth is never fogged out completely while it is the player's guide, and never blooms into pink.
- The pale teal visor glint is the one cool accent on the explorer; the turquoise of chapters 06–07 is reserved for the Loom waking.

---

## 9. Do / Don't

**Do**

- Start from an empty plane and add until the frame works, then remove one thing.
- Give every frame one focal point, one light idea, and a foreground–mid–far read.
- Use shadows as shapes: stage tall objects so their shadows cross the walkable path.
- Take every colour from `palette.ts`; propose additions rather than inventing hexes inline.
- Let wind be visible: streaked sand, leaning plants, drifting dust all agree with `ctx.wind`.
- Read mood values (`dustColor`, `dustAmount`, fog, sun direction) from `ctx.atmosphere.current` — they are live `THREE.Color` / `Vector3` instances that blend in place.
- Test every scene with post-processing off and at low quality; it must still read.

**Don't**

- No photorealism, no PBR showcase materials, no normal-map noise, no glossy highlights.
- No uniform lighting, no neutral grey shadows, no pure black, no pure white.
- No second saturated red. No rainbow glows. No neon.
- No clutter "to fill space". No evenly scattered props (cluster, then leave gaps).
- No floating UI markers in the world — indication is a glow on the object itself.
- No spectacle without a quiet approach; no quiet stretch without one small thing to notice.
- No hard cuts in light, colour or camera. Everything eases.
- No lights owned by props that fight the sun (ask for an atmosphere `adjust` instead).
