import { useEffect } from 'react';
import { useFrame, type RootState } from '@react-three/fiber';
import { T } from '@/lib/animation/state';

/**
 * Per-frame callback for a scene. It only runs while the scene's shot is on
 * screen and receives the shot's local progress (0..1) and the ambient time.
 * Because everything is a pure function of `t`, scrolling backwards simply
 * plays the scene in reverse.
 */
export function useShot(shot: number, cb: (t: number, time: number, dt: number, state: RootState) => void) {
  useFrame((state) => {
    if (T.shot !== shot) return;
    cb(T.shotT, T.time, T.dt, state);
  });
}

/** Disposes GPU resources when a scene unmounts. */
export function useDispose(...items: ({ dispose: () => void } | null | undefined)[]) {
  useEffect(() => () => items.forEach((i) => i?.dispose()), []); // eslint-disable-line react-hooks/exhaustive-deps
}
