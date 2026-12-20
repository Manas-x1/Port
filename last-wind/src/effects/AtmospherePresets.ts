/**
 * Reference atmosphere profiles for all seven chapters.
 * OWNER: Art Direction & Lighting. See ART_DIRECTION.md §5 for the reasoning.
 *
 * These are plain data (no classes) so a chapter may import one, spread it and
 * override a few fields:  `atmosphere: { ...ATMOSPHERE_PRESETS['crash-site'], fogDensity: 0.009 }`.
 *
 * Azimuths use the heading convention (0 = +Z, positive toward +X). With the
 * default camera (orbit yaw 40°) the screen directions are:
 *   toward the camera  40°   ·  screen-right 130°
 *   away (up-screen)  220°   ·  screen-left  310°
 */
import * as THREE from 'three';
import { PALETTE } from '../core/palette';
import type { AtmosphereProfile, ChapterId } from '../core/types';

/** Unit vector pointing TOWARD the sun for an azimuth (heading, degrees) and elevation (degrees). */
export function sunDirection(azimuthDeg: number, elevationDeg: number, out = new THREE.Vector3()): THREE.Vector3 {
  const az = THREE.MathUtils.degToRad(azimuthDeg);
  const el = THREE.MathUtils.degToRad(elevationDeg);
  const c = Math.cos(el);
  return out.set(Math.sin(az) * c, Math.sin(el), Math.cos(az) * c).normalize();
}

export const ATMOSPHERE_PRESETS: Record<ChapterId, AtmosphereProfile> = {
  // 01 — pale, quiet morning. Side light from screen-left, slightly toward the camera so the
  // wreck faces we look at are lit and every object lays a long shadow across the frame.
  'crash-site': {
    skyTop: PALETTE.crashSite.skyTop,
    skyHorizon: PALETTE.crashSite.skyHorizon,
    skyBottom: PALETTE.crashSite.fog,
    fogColor: PALETTE.crashSite.fog,
    fogDensity: 0.0075,
    sunColor: 0xfff0d9,
    sunIntensity: 3.4,
    sunDirection: sunDirection(328, 31),
    hemiSky: 0xb4c4d4, // cool blue-grey — shadows read blue-lilac, never neutral grey
    hemiGround: 0xcbb696, // warm sand bounce
    hemiIntensity: 1.35,
    exposure: 1.0,
    sunDisc: 0.5,
    saturation: 0.94,
    contrast: 1.04,
    tint: 0xfffaf1,
    vignette: 0.28,
    bloom: 0.25,
    dustColor: 0xe6dcc8,
    dustAmount: 0.3,
  },

  // 02 — late afternoon in the mesas. Low warm back-three-quarter sun: deep crimson shadow
  // masses, burning rims, the teal-green sky filling the shadows.
  'red-canyons': {
    skyTop: PALETTE.redCanyons.skyTop,
    skyHorizon: PALETTE.redCanyons.skyHorizon,
    skyBottom: PALETTE.redCanyons.fog,
    fogColor: PALETTE.redCanyons.fog,
    fogDensity: 0.006,
    sunColor: 0xffd0a0,
    sunIntensity: 3.9,
    sunDirection: sunDirection(284, 22),
    hemiSky: 0x86aa9e,
    hemiGround: 0xc46a45,
    hemiIntensity: 1.0,
    exposure: 1.0,
    sunDisc: 0.65,
    saturation: 1.08,
    contrast: 1.1,
    tint: 0xfff2e4,
    vignette: 0.3,
    bloom: 0.3,
    dustColor: PALETTE.redCanyons.sand,
    dustAmount: 0.55,
  },

  // 03 — dusk-purple stone, one blazing opening. The sun is almost horizontal so light only
  // enters through doorways as hard shafts; everything else lives in violet ambient.
  'silent-architecture': {
    skyTop: PALETTE.silentArchitecture.skyTop,
    skyHorizon: PALETTE.silentArchitecture.skyHorizon,
    skyBottom: PALETTE.silentArchitecture.fog,
    fogColor: PALETTE.silentArchitecture.fog,
    fogDensity: 0.012,
    sunColor: PALETTE.silentArchitecture.ivory,
    sunIntensity: 4.4,
    sunDirection: sunDirection(232, 14),
    hemiSky: 0x514a7c,
    hemiGround: 0x2d2840,
    hemiIntensity: 0.9,
    exposure: 1.05,
    sunDisc: 0.25,
    saturation: 0.96,
    contrast: 1.16,
    tint: 0xf4eeff,
    vignette: 0.45,
    bloom: 0.6,
    dustColor: PALETTE.silentArchitecture.ivory,
    dustAmount: 0.35,
  },

  // 04 — sunless mauve fog. Almost shadowless ambient; depth comes from fog layering and the
  // tiny warm lights, which are the only saturated thing besides the cloth.
  'forgotten-city': {
    skyTop: PALETTE.forgottenCity.skyTop,
    skyHorizon: PALETTE.forgottenCity.skyHorizon,
    skyBottom: PALETTE.forgottenCity.fog,
    fogColor: PALETTE.forgottenCity.fog,
    fogDensity: 0.022,
    sunColor: 0xd9d0da,
    sunIntensity: 1.3,
    sunDirection: sunDirection(300, 42),
    hemiSky: 0xc6bdca,
    hemiGround: 0x6b6272,
    hemiIntensity: 1.7,
    exposure: 1.0,
    sunDisc: 0.15,
    saturation: 0.8,
    contrast: 0.97,
    tint: 0xf6f0f6,
    vignette: 0.35,
    bloom: 0.5,
    dustColor: PALETTE.forgottenCity.skyHorizon,
    dustAmount: 0.6,
  },

  // 05 — peace. High warm sun, open pale-blue shadow fill, the lightest fog in the game.
  'white-fields': {
    skyTop: PALETTE.whiteFields.skyTop,
    skyHorizon: PALETTE.whiteFields.skyHorizon,
    skyBottom: PALETTE.whiteFields.fog,
    fogColor: PALETTE.whiteFields.fog,
    fogDensity: 0.0055,
    sunColor: PALETTE.whiteFields.sun,
    sunIntensity: 3.0,
    sunDirection: sunDirection(262, 46),
    hemiSky: 0xbcd3dc,
    hemiGround: 0xd6d9bd,
    hemiIntensity: 1.45,
    exposure: 1.0,
    sunDisc: 0.7,
    saturation: 1.0,
    contrast: 1.0,
    tint: 0xfffbf0,
    vignette: 0.2,
    bloom: 0.45,
    dustColor: PALETTE.whiteFields.ivory,
    dustAmount: 0.4,
  },

  // 06 — monumental. Storm-blue sky over a warm horizon; a raking back light cuts the
  // structure out of the haze.
  'great-structure': {
    skyTop: PALETTE.greatStructure.skyTop,
    skyHorizon: PALETTE.greatStructure.skyHorizon,
    skyBottom: PALETTE.greatStructure.fog,
    fogColor: PALETTE.greatStructure.fog,
    fogDensity: 0.014,
    sunColor: PALETTE.greatStructure.light,
    sunIntensity: 4.0,
    sunDirection: sunDirection(250, 24),
    hemiSky: 0x5d6c84,
    hemiGround: 0x4a4654,
    hemiIntensity: 1.0,
    exposure: 1.0,
    sunDisc: 0.55,
    saturation: 0.94,
    contrast: 1.14,
    tint: 0xfbf4ee,
    vignette: 0.42,
    bloom: 0.55,
    dustColor: 0xb9ab9c,
    dustAmount: 0.5,
  },

  // 07 — golden hour, release. Low gold sun, turquoise sky fill, generous bloom.
  'final-escape': {
    skyTop: PALETTE.finalEscape.skyTop,
    skyHorizon: PALETTE.finalEscape.skyHorizon,
    skyBottom: PALETTE.finalEscape.fog,
    fogColor: PALETTE.finalEscape.fog,
    fogDensity: 0.007,
    sunColor: 0xffc888,
    sunIntensity: 4.0,
    sunDirection: sunDirection(238, 17),
    hemiSky: 0x8fc4c4,
    hemiGround: 0xe0c490,
    hemiIntensity: 1.25,
    exposure: 1.0,
    sunDisc: 0.9,
    saturation: 1.08,
    contrast: 1.04,
    tint: 0xfff6e4,
    vignette: 0.25,
    bloom: 0.6,
    dustColor: PALETTE.finalEscape.cream,
    dustAmount: 0.5,
  },
};
