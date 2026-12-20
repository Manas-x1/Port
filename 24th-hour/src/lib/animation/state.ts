/**
 * High-frequency animation state. Everything here is plain mutable data that
 * is written once per frame and read by scenes, the camera and the UI through
 * refs, so scrolling never causes a React render.
 */
export const T = {
  /** overall scroll progress 0..1, written by the GSAP master timeline */
  progress: 0,
  /** position in chapter units: chapter index + local progress */
  u: 0,
  chapter: 0,
  local: 0,
  shot: 0,
  shotT: 0,
  /** ambient time in seconds; stops while paused */
  time: 0,
  dt: 0,
  paused: false,
  reduced: false,
  /** signed scroll speed in chapter units per second, smoothed */
  velocity: 0,
  pointer: { x: 0, y: 0 },
};

/** uniforms shared by every material */
export const G = {
  uTime: { value: 0 },
  /** converts a world-space size into gl_PointSize at unit distance */
  uPx: { value: 1000 },
};

/** render quality; scenes read it when they build their geometry */
export const Q = {
  tier: 'high' as 'high' | 'low',
  /** particle-count multiplier */
  mult: 1,
};

export function setQuality(tier: 'high' | 'low') {
  Q.tier = tier;
  Q.mult = tier === 'high' ? 1 : 0.4;
}
