/**
 * Per-chapter sound design: ambience beds and generative-music modes.
 * OWNER: Audio & UI. Pure data.
 */
import type { ChapterId } from '../core/types';

export type TickKind = 'metal' | 'pebble' | 'drip' | 'groan' | 'rustle' | 'pulse' | 'glint';

export interface AmbiencePreset {
  /** Hollow "room tone" of the open air: pink noise through two resonators. */
  air: number;
  airF1: number;
  airQ1: number;
  airF2: number;
  airQ2: number;
  /** Very distant low rumble. */
  rumble: number;
  rumbleCut: number;
  /** Tonal drone (two beating sines + one soft upper partial). */
  drone: number;
  droneHz: number;
  /** Frequency ratio of the second drone oscillator. */
  droneRatio: number;
  droneCut: number;
  /** How the wind bed is voiced in this place. */
  wind: {
    body: number;
    mid: number;
    hiss: number;
    /** Level of the pitched resonance the wind excites (canyon walls, pipes, stone). */
    resonance: number;
    resHz: number;
    resQ: number;
  };
  /** Reverb return level and tone. */
  reverb: number;
  reverbTone: number;
  /** How much of the ambience/wind is sent to the reverb. */
  verbSend: number;
  /** 0..1 — how much the bed brightens with the music intensity (finale). */
  rise: number;
  /** Sparse incidental sounds. */
  ticks: {
    kind: TickKind;
    /** Seconds between events. */
    min: number;
    max: number;
    gain: number;
    /** Optional world-space source: events fade with the player's distance from it. */
    origin?: { x: number; z: number; range: number };
  } | null;
}

export interface MusicPreset {
  /** Pad root in Hz (voice 0). */
  root: number;
  /** Pad voicings: four semitone offsets from the root. Index 0 is "home" (root + fifth first). */
  chords: readonly (readonly [number, number, number, number])[];
  /** Seconds between chord drifts (min, max). */
  chordSeconds: readonly [number, number];
  /** Notes the plucked voice chooses from (semitones above the root, one octave). */
  scale: readonly number[];
  /** Rare colour tones outside the pentatonic set. */
  colour: readonly number[];
  /** Octave multiplier applied to the root for the plucked voice. */
  pluckOctave: number;
  /** Seconds between phrases at full intensity (min, max). */
  phraseSeconds: readonly [number, number];
  /** Pluck decay in seconds. */
  pluckDecay: number;
  /** Partials of the plucked voice: [frequency ratio, gain]. */
  partials: readonly (readonly [number, number])[];
  /** Pad lowpass cutoff in Hz at full intensity. */
  padCut: number;
  padLevel: number;
  pluckLevel: number;
}

const BELL: MusicPreset['partials'] = [
  [1, 1],
  [2, 0.28],
  [3.01, 0.1],
  [4.2, 0.04],
];
const GLASS: MusicPreset['partials'] = [
  [1, 1],
  [2.76, 0.22],
  [5.4, 0.07],
];
const SOFT: MusicPreset['partials'] = [
  [1, 1],
  [2, 0.14],
  [3, 0.04],
];
const DEEP: MusicPreset['partials'] = [
  [1, 1],
  [1.5, 0.2],
  [2, 0.3],
  [3.98, 0.07],
];

export const AMBIENCE: Record<ChapterId, AmbiencePreset> = {
  // Vast, dry, hollow air. A rumble almost below hearing.
  'crash-site': {
    air: 0.03,
    airF1: 210,
    airQ1: 1.6,
    airF2: 640,
    airQ2: 2.4,
    rumble: 0.2,
    rumbleCut: 52,
    drone: 0,
    droneHz: 55,
    droneRatio: 1.5,
    droneCut: 200,
    wind: { body: 1, mid: 1, hiss: 0.9, resonance: 0.12, resHz: 420, resQ: 5 },
    reverb: 0.55,
    reverbTone: 4200,
    verbSend: 0.08,
    rise: 0,
    ticks: null,
  },
  // Walls on both sides: the wind sings a note in the stone.
  'red-canyons': {
    air: 0.035,
    airF1: 165,
    airQ1: 3,
    airF2: 495,
    airQ2: 4,
    rumble: 0.16,
    rumbleCut: 70,
    drone: 0.012,
    droneHz: 82.4,
    droneRatio: 1.498,
    droneCut: 260,
    wind: { body: 1.1, mid: 0.9, hiss: 0.55, resonance: 0.75, resHz: 329.6, resQ: 16 },
    reverb: 0.85,
    reverbTone: 3600,
    verbSend: 0.22,
    rise: 0,
    ticks: { kind: 'pebble', min: 9, max: 26, gain: 0.4 },
  },
  // Enormous stone halls: everything has a long, dark tail.
  'silent-architecture': {
    air: 0.035,
    airF1: 138,
    airQ1: 4,
    airF2: 415,
    airQ2: 5,
    rumble: 0.24,
    rumbleCut: 60,
    drone: 0.02,
    droneHz: 69.3,
    droneRatio: 2.004,
    droneCut: 220,
    wind: { body: 0.8, mid: 0.6, hiss: 0.3, resonance: 0.5, resHz: 277.2, resQ: 22 },
    reverb: 1.25,
    reverbTone: 3000,
    verbSend: 0.4,
    rise: 0,
    ticks: { kind: 'drip', min: 7, max: 20, gain: 0.45 },
  },
  // Fog swallows the highs; an old hum still lives in the buildings.
  'forgotten-city': {
    air: 0.04,
    airF1: 120,
    airQ1: 2,
    airF2: 350,
    airQ2: 2.2,
    rumble: 0.22,
    rumbleCut: 64,
    drone: 0.026,
    droneHz: 58.3,
    droneRatio: 2.0,
    droneCut: 320,
    wind: { body: 0.9, mid: 0.7, hiss: 0.2, resonance: 0.35, resHz: 233.1, resQ: 9 },
    reverb: 0.9,
    reverbTone: 2400,
    verbSend: 0.3,
    rise: 0,
    ticks: { kind: 'groan', min: 12, max: 32, gain: 0.4 },
  },
  // Soft, bright, open: a field breathing.
  'white-fields': {
    air: 0.03,
    airF1: 520,
    airQ1: 0.9,
    airF2: 2400,
    airQ2: 0.8,
    rumble: 0.05,
    rumbleCut: 60,
    drone: 0,
    droneHz: 98,
    droneRatio: 1.5,
    droneCut: 400,
    wind: { body: 0.6, mid: 1, hiss: 1.4, resonance: 0.1, resHz: 784, resQ: 4 },
    reverb: 0.5,
    reverbTone: 6500,
    verbSend: 0.1,
    rise: 0,
    ticks: { kind: 'rustle', min: 3, max: 9, gain: 0.4 },
  },
  // Inside the instrument: a deep drone you feel more than hear.
  'great-structure': {
    air: 0.03,
    airF1: 116.5,
    airQ1: 6,
    airF2: 349.2,
    airQ2: 7,
    rumble: 0.3,
    rumbleCut: 56,
    drone: 0.05,
    droneHz: 58.27,
    droneRatio: 1.5,
    droneCut: 280,
    wind: { body: 1, mid: 0.6, hiss: 0.25, resonance: 0.65, resHz: 233.1, resQ: 26 },
    reverb: 1.3,
    reverbTone: 3200,
    verbSend: 0.45,
    rise: 0.3,
    ticks: { kind: 'pulse', min: 8, max: 18, gain: 0.5 },
  },
  // Everything lifts: the bed opens and brightens as the music rises.
  'final-escape': {
    air: 0.03,
    airF1: 293.7,
    airQ1: 3,
    airF2: 880,
    airQ2: 3,
    rumble: 0.26,
    rumbleCut: 66,
    drone: 0.032,
    droneHz: 73.42,
    droneRatio: 1.5,
    droneCut: 300,
    wind: { body: 1.1, mid: 1.1, hiss: 0.8, resonance: 0.45, resHz: 587.3, resQ: 12 },
    reverb: 1.0,
    reverbTone: 5600,
    verbSend: 0.3,
    rise: 1,
    ticks: { kind: 'glint', min: 4, max: 11, gain: 0.4 },
  },
};

export const MUSIC: Record<ChapterId, MusicPreset> = {
  // D dorian with the third mostly withheld: open, lonely, unresolved.
  'crash-site': {
    root: 146.83,
    chords: [
      [0, 7, 14, 19],
      [0, 7, 12, 17],
      [0, 7, 10, 14],
      [0, 9, 14, 17],
      [0, 7, 15, 19],
    ],
    chordSeconds: [22, 34],
    scale: [0, 2, 5, 7, 10],
    colour: [3, 9],
    pluckOctave: 2,
    phraseSeconds: [6.5, 13],
    pluckDecay: 3.4,
    partials: BELL,
    padCut: 900,
    padLevel: 0.9,
    pluckLevel: 0.85,
  },
  // E mixolydian: warm, sun on stone.
  'red-canyons': {
    root: 164.81,
    chords: [
      [0, 7, 14, 16],
      [0, 7, 10, 14],
      [0, 5, 14, 17],
      [0, 9, 14, 16],
    ],
    chordSeconds: [18, 28],
    scale: [0, 2, 4, 7, 9],
    colour: [10, 5],
    pluckOctave: 2,
    phraseSeconds: [5, 10],
    pluckDecay: 2.8,
    partials: SOFT,
    padCut: 1100,
    padLevel: 1,
    pluckLevel: 0.9,
  },
  // C# aeolian: hushed, reverent, very slow.
  'silent-architecture': {
    root: 138.59,
    chords: [
      [0, 7, 12, 15],
      [0, 7, 14, 15],
      [0, 8, 12, 15],
      [0, 5, 12, 14],
      [0, 7, 10, 15],
    ],
    chordSeconds: [24, 38],
    scale: [0, 3, 5, 7, 10],
    colour: [2, 8],
    pluckOctave: 2,
    phraseSeconds: [7, 14],
    pluckDecay: 4.2,
    partials: GLASS,
    padCut: 800,
    padLevel: 1,
    pluckLevel: 0.8,
  },
  // F minor leaning phrygian: muted, uncertain.
  'forgotten-city': {
    root: 174.61,
    chords: [
      [0, 7, 10, 15],
      [0, 5, 10, 13],
      [0, 8, 13, 15],
      [0, 7, 14, 15],
    ],
    chordSeconds: [20, 32],
    scale: [0, 3, 5, 7, 8],
    colour: [1, 10],
    pluckOctave: 1,
    phraseSeconds: [6, 12],
    pluckDecay: 3,
    partials: DEEP,
    padCut: 700,
    padLevel: 0.95,
    pluckLevel: 0.9,
  },
  // G lydian: light, wide, tender.
  'white-fields': {
    root: 196,
    chords: [
      [0, 7, 14, 16],
      [0, 7, 11, 16],
      [0, 7, 14, 18],
      [0, 9, 14, 16],
    ],
    chordSeconds: [16, 26],
    scale: [0, 2, 4, 7, 9],
    colour: [6, 11],
    pluckOctave: 2,
    phraseSeconds: [4, 8.5],
    pluckDecay: 3,
    partials: GLASS,
    padCut: 1400,
    padLevel: 0.95,
    pluckLevel: 0.9,
  },
  // B♭ in open fifths: weight and awe.
  'great-structure': {
    root: 116.54,
    chords: [
      [0, 7, 12, 19],
      [0, 7, 14, 19],
      [0, 7, 15, 19],
      [0, 5, 12, 17],
      [0, 8, 15, 19],
    ],
    chordSeconds: [22, 36],
    scale: [0, 3, 7, 10, 12],
    colour: [2, 5],
    pluckOctave: 2,
    phraseSeconds: [6, 12],
    pluckDecay: 4.5,
    partials: DEEP,
    padCut: 850,
    padLevel: 1.1,
    pluckLevel: 0.85,
  },
  // D major / lydian: the opening's D finally given its third. Home.
  'final-escape': {
    root: 146.83,
    chords: [
      [0, 7, 16, 21],
      [0, 7, 14, 16],
      [0, 9, 16, 19],
      [0, 7, 11, 16],
      [0, 5, 14, 19],
    ],
    chordSeconds: [14, 22],
    scale: [0, 2, 4, 7, 9],
    colour: [6, 11],
    pluckOctave: 2,
    phraseSeconds: [3, 6.5],
    pluckDecay: 3.6,
    partials: BELL,
    padCut: 1600,
    padLevel: 1.15,
    pluckLevel: 1,
  },
};

// ------------------------------------------------------------------ the score

/**
 * The full score: one more instrument per chapter, and any music at all in chapters 5 to 7.
 * OFF until the previews have been heard and approved. With it off, chapters 1 to 4 sound exactly as they did.
 */
export const FULL_SCORE = false;
/** Chapters whose pads and bells are approved. */
export const HEARD: readonly ChapterId[] = ['crash-site', 'red-canyons', 'silent-architecture', 'forgotten-city'];

export type Player = 'flute' | 'cello' | 'piano' | 'voices' | 'drum' | 'violins';

export interface ScorePart {
  /** Everyone who plays here; the last one is new. */
  players: readonly Player[];
  /** Who is loudest, besides the newcomer. */
  lead: Player | 'bell';
  /** Who has the theme, and at which octave. */
  carry: readonly (readonly [Player | 'bell', number])[];
  /** The seven notes the theme is made of, in semitones above the root. */
  mode: readonly number[];
  /** Seconds. */
  beat: number;
  /** Does the theme get to finish? */
  whole: boolean;
}

const DORIAN = [0, 2, 3, 5, 7, 9, 10];
const AEOLIAN = [0, 2, 3, 5, 7, 8, 10];

export const SCORE: Record<ChapterId, ScorePart> = {
  'crash-site': { players: [], lead: 'bell', carry: [['bell', 2]], mode: DORIAN, beat: 1.05, whole: false },
  // breath in the stone pipes
  'red-canyons': { players: ['flute'], lead: 'flute', carry: [['flute', 2]], mode: [0, 2, 4, 5, 7, 9, 10], beat: 0.92, whole: false },
  // something low that has been in the halls all along
  'silent-architecture': { players: ['flute', 'cello'], lead: 'cello', carry: [['cello', 1]], mode: AEOLIAN, beat: 1.08, whole: false },
  // somebody's piano, in somebody's house
  'forgotten-city': { players: ['flute', 'cello', 'piano'], lead: 'piano', carry: [['piano', 2]], mode: AEOLIAN, beat: 0.96, whole: false },
  // the stones sing
  'white-fields': { players: ['flute', 'cello', 'piano', 'voices'], lead: 'voices', carry: [['voices', 2]], mode: [0, 2, 4, 6, 7, 9, 11], beat: 0.94, whole: false },
  // the machine has a heartbeat
  'great-structure': { players: ['flute', 'cello', 'piano', 'voices', 'drum'], lead: 'cello', carry: [['cello', 1], ['voices', 2]], mode: AEOLIAN, beat: 0.9, whole: false },
  // everyone, and the theme comes home
  'final-escape': {
    players: ['flute', 'cello', 'piano', 'voices', 'drum', 'violins'],
    lead: 'violins',
    carry: [['violins', 4], ['voices', 2], ['cello', 1]],
    mode: [0, 2, 4, 5, 7, 9, 11],
    beat: 0.84,
    whole: true,
  },
};
