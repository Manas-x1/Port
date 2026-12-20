/**
 * Chapter colour palettes — the single source of colour truth.
 * OWNER: Director (art direction may propose changes via the director).
 * Values are sRGB hex. Use these instead of inventing colours in system code.
 */
export const CLOTH_RED = 0xc2261c;
export const CLOTH_RED_DEEP = 0x7d1410;
export const CLOTH_RED_LIGHT = 0xe4553a;

export const EXPLORER = {
  suit: 0x8d8a80, // weathered grey-beige fabric
  suitDark: 0x55544f,
  pack: 0x4a5560, // desaturated blue-grey
  helmet: 0x2f3438,
  visor: 0x9fd0d4, // pale teal glint — the one cool accent on the body
  strap: 0x6b5a48,
  scarf: CLOTH_RED,
} as const;

export const PALETTE = {
  crashSite: {
    sandLight: 0xeccfae, // dusty red-gold, lit
    sand: 0xd9ad86,
    sandShadow: 0xb17f61,
    rock: 0x8c8780, // muted grey
    rockDark: 0x5d5b58,
    hullLight: 0xc9cdd0, // ship plating
    hull: 0x7f8a93, // desaturated blue
    hullDark: 0x39424a,
    rust: 0xa3492e, // rust red
    scorch: 0x2a2623,
    plant: 0x6f7a66,
    ancient: 0x4d4a55, // first hint of the purple-grey ancient stone
    glow: 0xffe6b8, // warm ivory light
    skyTop: 0x9fb3bd,
    skyHorizon: 0xead5bf,
    fog: 0xe2cab0,
  },
  redCanyons: {
    sand: 0xe0b98a,
    sandstone: 0xe8c9a0,
    terracotta: 0xb9553a,
    burnt: 0xc96a35,
    crimson: 0x7a2a25,
    shadow: 0x5a2622,
    plant: 0x6c7a52,
    skyTop: 0x7fa598,
    skyHorizon: 0xa9bfae,
    fog: 0xd9b596,
  },
  silentArchitecture: {
    stone: 0x5a5270,
    stoneDark: 0x2d2840,
    stoneLight: 0x8a84a0,
    dustBlue: 0x6f7fa0,
    ivory: 0xfff1d6,
    gold: 0xc9a455,
    leaf: 0x5e7a6a,
    skyTop: 0x2a2540,
    skyHorizon: 0x6a5f80,
    fog: 0x3b3552,
  },
  forgottenCity: {
    charcoal: 0x2b2c31,
    blueGrey: 0x566270,
    purple: 0x5b5068,
    light: 0xffb866,
    skyTop: 0xb9b0bb,
    skyHorizon: 0xcfc6cc,
    fog: 0xc4bcc4,
  },
  whiteFields: {
    ivory: 0xf4efe2,
    grey: 0xbfc0b8,
    green: 0x8a9c7a,
    stem: 0x6d7d5c,
    sun: 0xffe2b0,
    skyTop: 0xa9c4cf,
    skyHorizon: 0xf0ead8,
    fog: 0xe9e6da,
  },
  greatStructure: {
    stone: 0x3b3a48,
    edge: 0x8f8aa6,
    light: 0xffd89a,
    turquoise: 0x63b3ad,
    skyTop: 0x4a5a70,
    skyHorizon: 0xc0a98f,
    fog: 0x8f8a98,
  },
  finalEscape: {
    gold: 0xe8b765,
    cream: 0xf6ead0,
    turquoise: 0x6fb9b0,
    shipHull: 0x4a4658,
    skyTop: 0x6fb0b8,
    skyHorizon: 0xf5d7a0,
    fog: 0xf0d9b0,
  },
} as const;
