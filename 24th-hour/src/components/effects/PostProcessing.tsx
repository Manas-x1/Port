'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bloom, ChromaticAberration, EffectComposer, Noise, ToneMapping, Vignette } from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode, type ChromaticAberrationEffect } from 'postprocessing';
import * as THREE from 'three';
import { T } from '@/lib/animation/state';
import { useUI } from '@/lib/store';

const OFFSET = new THREE.Vector2(0, 0);

/**
 * The film look: HDR bloom, filmic tone mapping, a vignette and fine grain.
 * A trace of chromatic aberration scales with scroll speed, so fast travel
 * through time smears slightly at the edges of the frame.
 */
export function PostProcessing() {
  const low = useUI((s) => s.quality === 'low');
  const ca = useRef<ChromaticAberrationEffect>(null);
  useFrame(() => {
    const v = T.reduced ? 0 : Math.min(Math.abs(T.velocity) * 0.0035, 0.004);
    ca.current?.offset.set(v + 0.0004, v * 0.6 + 0.0004);
  });
  return (
    <EffectComposer multisampling={0} frameBufferType={THREE.HalfFloatType} enableNormalPass={false}>
      <Bloom mipmapBlur intensity={low ? 0.75 : 0.95} luminanceThreshold={0.4} luminanceSmoothing={0.3} radius={0.8} levels={low ? 5 : 7} />
      <ChromaticAberration ref={ca} offset={OFFSET} radialModulation modulationOffset={0.25} />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Vignette offset={0.26} darkness={0.74} />
      <Noise blendFunction={BlendFunction.SCREEN} opacity={0.008} />
    </EffectComposer>
  );
}
