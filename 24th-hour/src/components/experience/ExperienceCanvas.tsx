'use client';

import { Suspense, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import type * as THREE from 'three';
import { SHOTS } from '@/data/timeline';
import { T, setQuality } from '@/lib/animation/state';
import { useUI } from '@/lib/store';
import { PostProcessing } from '@/components/effects/PostProcessing';
import { TimelineController } from './TimelineController';
import { CameraController } from './CameraController';

/**
 * Only the current shot and its neighbours exist at any time. The neighbours
 * are mounted but hidden, so their code and geometry are ready before the
 * reader arrives; everything further away is unmounted and its GPU memory
 * released.
 */
function Scenes() {
  const shot = useUI((s) => s.shot);
  const groups = useRef<(THREE.Group | null)[]>([]);
  // visibility follows the timeline directly, so the picture can never show
  // one shot while the camera is flying another
  useFrame(() => {
    groups.current.forEach((g, i) => {
      if (g) g.visible = i === T.shot;
    });
  }, -1);
  return (
    <>
      {SHOTS.map((s, i) =>
        Math.abs(i - shot) <= 1 ? (
          <group key={s.id} ref={(g) => { groups.current[i] = g; }} visible={false}>
            <Suspense fallback={null}>
              <s.Scene shot={i} />
            </Suspense>
          </group>
        ) : null,
      )}
    </>
  );
}

export function ExperienceCanvas() {
  const quality = useUI((s) => s.quality);
  const cap = quality === 'high' ? 1.75 : 1.2;
  const [dpr, setDpr] = useState(() => Math.min(typeof window === 'undefined' ? 1 : window.devicePixelRatio, cap));

  return (
    <Canvas
      flat
      dpr={Math.min(dpr, cap)}
      gl={{ antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' }}
      camera={{ fov: 50, near: 0.1, far: 3000, position: [0, 0, 14] }}
      style={{ position: 'fixed', inset: 0 }}
      onCreated={(state) => {
        if (process.env.NODE_ENV !== 'production') Object.assign(window, { __h24r: state });
      }}
    >
      <color attach="background" args={['#000000']} />
      <TimelineController />
      <CameraController />
      <Scenes />
      <PostProcessing />
      {/* adaptive resolution: give up pixels before giving up frames */}
      <PerformanceMonitor
        flipflops={3}
        onDecline={() => setDpr((d) => Math.max(0.75, d - 0.25))}
        onIncline={() => setDpr((d) => Math.min(cap, d + 0.25))}
        onFallback={() => {
          setQuality('low');
          useUI.getState().set({ quality: 'low' });
        }}
      />
    </Canvas>
  );
}
