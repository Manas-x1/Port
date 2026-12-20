/** Shared default values and tiny helpers. OWNER: Director. */
import * as THREE from 'three';
import type { CameraFraming, ITerrain, QualityLevel, Settings, WindUniforms } from './types';

export const DEFAULT_SETTINGS: Settings = {
  quality: 'high',
  shadows: true,
  postFx: true,
  masterVolume: 0.8,
  musicVolume: 0.7,
  sfxVolume: 0.85,
};

/** The default exploration framing: a long-lens three-quarter view that reads as isometric but keeps real depth. */
export const DEFAULT_FRAMING: CameraFraming = {
  distance: 30,
  pitch: THREE.MathUtils.degToRad(38),
  yaw: THREE.MathUtils.degToRad(40),
  lookAhead: 2.5,
  fov: 30,
};

export const QUALITY: Record<QualityLevel, { pixelRatio: number; shadowMap: number; particles: number; vegetation: number }> = {
  low: { pixelRatio: 1, shadowMap: 1024, particles: 0.4, vegetation: 0.4 },
  medium: { pixelRatio: 1.5, shadowMap: 2048, particles: 0.7, vegetation: 0.7 },
  high: { pixelRatio: 2, shadowMap: 4096, particles: 1, vegetation: 1 },
};

/** Player tuning shared by gameplay, cloth pacing and level design. */
export const PLAYER_SPEED = { walk: 3.4, sprint: 6.2 } as const;

export function createWindUniforms(): WindUniforms {
  return {
    uTime: { value: 0 },
    uWindDir: { value: new THREE.Vector2(0, 1) },
    uWindStrength: { value: 0 },
    uGust: { value: 0 },
    uWorldShift: { value: new THREE.Vector2() },
  };
}

/** Stable terrain reference that forwards to whichever chapter is loaded. */
export class TerrainProxy implements ITerrain {
  target: ITerrain | null = null;

  heightAt(x: number, z: number): number {
    return this.target ? this.target.heightAt(x, z) : 0;
  }

  normalAt(x: number, z: number, out: THREE.Vector3): THREE.Vector3 {
    return this.target ? this.target.normalAt(x, z, out) : out.set(0, 1, 0);
  }

  surfaceAt(x: number, z: number) {
    return this.target?.surfaceAt ? this.target.surfaceAt(x, z) : 'sand';
  }
}
