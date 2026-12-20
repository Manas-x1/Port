import type { ComponentType, LazyExoticComponent } from 'react';

export interface SceneProps {
  /** index of the shot this scene renders */
  shot: number;
}

/** camera keyframe: position, look-at target, optional field of view */
export type CamKey = [px: number, py: number, pz: number, lx: number, ly: number, lz: number, fov?: number];

export interface Shot {
  id: string;
  /** range in chapter units (chapter index + local progress) */
  from: number;
  to: number;
  cam: CamKey[];
  /** pointer parallax strength in world units */
  parallax: number;
  Scene: LazyExoticComponent<ComponentType<SceneProps>>;
}

/** a full-screen colour wash that hides a scene change or marks an event */
export interface Veil {
  u: number;
  color: string;
  before: number;
  after: number;
}
