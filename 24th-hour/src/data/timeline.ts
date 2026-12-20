import { lazy } from 'react';
import type { Shot, Veil } from '@/types/scene';
import { landFloor } from '@/lib/three/height';

/**
 * The shot list. Chapters are narrative units; shots are what the camera
 * sees. Most chapters are one shot, but some share a scene (the Big Bang
 * spans two chapters) and some are split (Earth from orbit, then underwater).
 *
 * `from`/`to` are in chapter units. Camera keys are evenly spaced across the
 * shot and joined with a smooth spline: [x, y, z, lookX, lookY, lookZ, fov?].
 * Scenes are code-split and only loaded as the reader approaches them.
 */
export const SHOTS: (Shot & { floor?: (x: number, z: number) => number })[] = [
  {
    id: 'big-bang', from: 0, to: 2, parallax: 0.12,
    cam: [[0, 0, 14, 0, 0, 0], [0, 0, 8, 0, 0, 0], [0, 0, 2.6, 0, 0, 0], [3, 1.5, 9, 0, 0, -4, 58], [6, 3, 22, 0, 0, -10, 58]],
    Scene: lazy(() => import('@/components/scenes/BigBangScene')),
  },
  {
    id: 'early-universe', from: 2, to: 2.55, parallax: 0.5,
    cam: [[0, 0, 0, 0, 0, -10, 58], [2, 1, -14, 0, 0, -30, 56]],
    Scene: lazy(() => import('@/components/scenes/EarlyUniverseScene')),
  },
  {
    id: 'first-light', from: 2.55, to: 3, parallax: 0.5,
    cam: [[2, 1, -14, 0, 0, -30, 56], [0, 2, -30, 0, 0, -50, 54], [-2, 2, -44, 0, 0, -70, 50]],
    Scene: lazy(() => import('@/components/scenes/FirstLightScene')),
  },
  {
    id: 'star-formation', from: 3, to: 4, parallax: 1,
    cam: [[0, 0, 60, 0, 0, -40], [-4, 1, 12, 5, 1, -38], [16, 4, -26, 0, 2, -90], [6, 7, -78, -4, 0, -150], [0, 9, -118, 0, 2, -220]],
    Scene: lazy(() => import('@/components/scenes/StarFormationScene')),
  },
  {
    id: 'galaxies', from: 4, to: 5, parallax: 3,
    cam: [[0, 0, 170, 0, 0, -200], [34, 18, -140, 0, 0, -500], [-20, 34, -470, 0, 0, -820], [8, 40, -735, 0, 0, -820], [16, 7, -800, 30, -2, -836]],
    Scene: lazy(() => import('@/components/scenes/GalaxyScene')),
  },
  {
    id: 'solar-system', from: 5, to: 6, parallax: 0.8,
    cam: [[0, 70, 125, 0, 0, 0], [-10, 42, 88, 0, 0, 0], [18, 20, 58, 6, 0, 4], [27, 5, 24, 22, 0, 12], [24.6, 0.9, 15.4, 22, 0, 12]],
    Scene: lazy(() => import('@/components/scenes/SolarSystemScene')),
  },
  {
    id: 'earth', from: 6, to: 6.62, parallax: 0.15,
    cam: [[1.5, 1.2, 6.5, 0, 0, 0], [4.6, 1.5, 4.2, 0, 0, 0], [4.9, 1, 1.9, 0.3, 0, 0], [2.6, 0.6, 1.7, 0, 0, 0], [1.03, 0.3, 0.67, 0, 0, 0]],
    Scene: lazy(() => import('@/components/scenes/EarthScene')),
  },
  {
    id: 'ocean', from: 6.62, to: 7, parallax: 0.4,
    cam: [[0, 9, 30, 0, 6, 0], [0, 1, 22, 0, -4, 0], [4, -7, 13, 0, -11, 0], [2.5, -10.5, 8, 0, -11.5, 0]],
    Scene: lazy(() => import('@/components/scenes/OceanScene')),
  },
  {
    id: 'evolution', from: 7, to: 8, parallax: 0.4,
    cam: [[2.5, -10.5, 8, 0, -11.5, 0], [-6, -8, -2, 0, -9, -20], [4, -9, -16, 0, -10, -36], [-3, -11.6, -30, 2, -12.4, -50], [0, -9.5, -42, 0, -8.5, -62], [0, 2, -50, 0, 16, -64]],
    Scene: lazy(() => import('@/components/scenes/EvolutionScene')),
  },
  {
    id: 'prehistoric', from: 8, to: 9, parallax: 0.5, floor: landFloor,
    cam: [[0, 2.6, 112, 0, 6, 40], [6, 5, 62, 0, 8, 0], [-14, 9, 22, 0, 6, -30], [-22, 5.5, -27, 2, 5.5, -54], [-24, 5, -28, 14, 34, -140]],
    Scene: lazy(() => import('@/components/scenes/PrehistoricScene')),
  },
  {
    id: 'humanity', from: 9, to: 10, parallax: 0.4, floor: landFloor,
    cam: [[-24, 5, -28, 14, 34, -140], [-13, 3.4, -29, 0, 2.6, -46], [-5, 2.7, -37, 3, 1.9, -47], [-16, 14, -12, 0, 0, -50], [-10, 70, 40, 0, 0, -40], [0, 190, 60, 0, 0, -30], [0, 330, 40, 0, 0, -25]],
    Scene: lazy(() => import('@/components/scenes/HumanityScene')),
  },
  {
    id: 'present', from: 10, to: 11, parallax: 0.2,
    cam: [[-5.5, 1, -4.5, 0, 0, 0, 42], [-6.2, 1.6, 2, 0, 0, 0, 42], [-2.6, 1.4, 6, 0, 0, 0, 42], [2.6, 1, 4.6, 0, 0, 0, 42], [2.3, 0.8, 3, 0, 0, 0, 42]],
    Scene: lazy(() => import('@/components/scenes/PresentScene')),
  },
  {
    id: 'future', from: 11, to: 12, parallax: 0.3,
    cam: [[2.3, 0.8, 3, 0, 0, 0, 42], [3.6, 1.6, 6.5, 0, 0, 0, 42], [1, 3, 15, 0, 0, 0, 44], [-8, 4, 26, 4, 1, 0, 46], [-16, 5, 34, 60, 17, 24, 48]],
    Scene: lazy(() => import('@/components/scenes/FutureScene')),
  },
  {
    id: 'red-giant', from: 12, to: 13, parallax: 0.8,
    cam: [[0, 1.5, 9, 0, 0, 0], [3, 2.5, 14, 0, 0, 0], [8, 5, 34, 0, 0, 0], [10, 6, 46, 0, 0, 0], [16, 10, 70, 0, 0, 0], [20, 14, 92, 0, 0, 0]],
    Scene: lazy(() => import('@/components/scenes/RedGiantScene')),
  },
  {
    id: 'stellar-death', from: 13, to: 15, parallax: 2,
    cam: [[0, 26, 96, 0, 0, 0], [36, 24, 84, 0, 0, 0], [64, 30, 52, 0, 0, 0], [84, 44, 70, 0, 0, 0], [100, 60, 110, 0, 0, 0]],
    Scene: lazy(() => import('@/components/scenes/StellarDeathScene')),
  },
  {
    id: 'black-hole', from: 15, to: 16, parallax: 0.6,
    cam: [[0, 3, 27, 0, 0, 0], [14, 5, 18, 0, 0, 0], [17, 2.6, -5, 0, 0, 0], [9, 6, -22, 0, 0, 0]],
    Scene: lazy(() => import('@/components/scenes/BlackHoleScene')),
  },
  {
    id: 'heat-death', from: 16, to: 17, parallax: 0.3,
    cam: [[0, 0, 10, 0, 0, 0], [1, 0.5, 14, 0, 0, 0]],
    Scene: lazy(() => import('@/components/scenes/HeatDeathScene')),
  },
];

/**
 * Colour washes. Each hides a scene change behind a moment that belongs to
 * the story: the flash of the Big Bang, the plunge into the sea, the glare of
 * the impact. Present → future has none, because nothing changes at midnight.
 */
export const VEILS: Veil[] = [
  { u: 1, color: '#fff3dc', before: 0.035, after: 0.2 },
  { u: 2, color: '#ff9a3c', before: 0.05, after: 0.06 },
  { u: 2.55, color: '#e0812a', before: 0.035, after: 0.04 },
  { u: 3, color: '#000000', before: 0.04, after: 0.05 },
  { u: 4, color: '#02030a', before: 0.05, after: 0.05 },
  { u: 5, color: '#4a2a0e', before: 0.05, after: 0.06 },
  { u: 6, color: '#c2420f', before: 0.04, after: 0.05 },
  { u: 6.62, color: '#0f5a60', before: 0.035, after: 0.05 },
  { u: 7, color: '#03130f', before: 0.035, after: 0.04 },
  { u: 8, color: '#bfe6dc', before: 0.05, after: 0.06 },
  { u: 9, color: '#fff6e6', before: 0.05, after: 0.09 },
  { u: 10, color: '#000000', before: 0.05, after: 0.05 },
  { u: 12, color: '#ffb060', before: 0.05, after: 0.06 },
  { u: 13, color: '#000000', before: 0.05, after: 0.05 },
  { u: 15, color: '#000000', before: 0.06, after: 0.06 },
  { u: 16, color: '#000000', before: 0.05, after: 0.05 },
];

/** which shot is on screen at a position in chapter units */
export function shotAt(u: number, hint = 0) {
  const h = SHOTS[hint];
  if (h && u >= h.from && u < h.to) return hint;
  for (let i = 0; i < SHOTS.length; i++) if (u < SHOTS[i].to) return i;
  return SHOTS.length - 1;
}
