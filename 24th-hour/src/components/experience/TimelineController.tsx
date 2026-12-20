'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { G, T } from '@/lib/animation/state';
import { damp } from '@/lib/animation/math';
import { COUNT, progressToU } from '@/lib/animation/timeline';
import { SHOTS, shotAt } from '@/data/timeline';
import { useUI } from '@/lib/store';

const size = new THREE.Vector2();

/**
 * Runs first in every frame. Converts scroll progress into the positions the
 * rest of the frame needs (chapter, shot, local progress), advances ambient
 * time, and tells React only when a chapter or shot boundary is crossed.
 */
export function TimelineController() {
  const stable = useRef(0);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.1);
    T.dt = T.paused ? 0 : dt * (T.reduced ? 0.35 : 1);
    T.time += T.dt;
    G.uTime.value = T.time;

    const u = progressToU(T.progress);
    T.velocity = damp(T.velocity, (u - T.u) / Math.max(dt, 1e-3), 8, dt);
    T.u = u;
    T.chapter = Math.min(COUNT - 1, Math.floor(u));
    T.local = u - T.chapter;
    T.shot = shotAt(u, T.shot);
    const s = SHOTS[T.shot];
    T.shotT = Math.min(1, Math.max(0, (u - s.from) / (s.to - s.from)));

    const cam = state.camera as THREE.PerspectiveCamera;
    state.gl.getDrawingBufferSize(size);
    G.uPx.value = (size.y * 0.5) / Math.tan((cam.fov * Math.PI) / 360);

    // Scenes mount when React hears about a new shot. Waiting until the
    // reader has slowed down avoids building scenes they are racing past.
    const ui = useUI.getState();
    if (ui.shot !== T.shot) {
      stable.current += dt;
      if (Math.abs(T.velocity) < 2.5 || stable.current > 0.25) {
        stable.current = 0;
        ui.set({ shot: T.shot });
      }
    } else stable.current = 0;
    if (ui.chapter !== T.chapter) ui.set({ chapter: T.chapter });
  }, -3);

  return null;
}
