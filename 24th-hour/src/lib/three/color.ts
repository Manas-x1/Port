import * as THREE from 'three';

export type Stops = [number, THREE.Color][];

/** builds a colour ramp from `[position, hex]` pairs */
export const stops = (s: [number, string][]): Stops => s.map(([t, h]) => [t, new THREE.Color(h)]);

/** samples a colour ramp into `out` */
export function mixStops(out: THREE.Color, t: number, s: Stops) {
  if (t <= s[0][0]) return out.copy(s[0][1]);
  for (let i = 1; i < s.length; i++) {
    if (t <= s[i][0]) {
      const k = (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0]);
      return out.lerpColors(s[i - 1][1], s[i][1], k * k * (3 - 2 * k));
    }
  }
  return out.copy(s[s.length - 1][1]);
}
