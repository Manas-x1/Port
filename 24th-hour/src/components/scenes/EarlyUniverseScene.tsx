'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, ramp } from '@/lib/animation/math';
import { setC, setU } from '@/components/effects/ParticleSystem';
import { Nebula } from '@/components/effects/Nebula';
import { PlasmaField } from '@/components/effects/Plasma';

const A0 = new THREE.Color('#c44a12'), A1 = new THREE.Color('#a8480f');
const B0 = new THREE.Color('#f08a26'), B1 = new THREE.Color('#d67a1c');
const tmp = new THREE.Color();

/**
 * Chapter 02, first half. The first minutes: a glowing, opaque plasma in
 * which quarks have become protons and neutrons, and those are fusing into
 * the lightest nuclei.
 */
export default function EarlyUniverseScene({ shot }: SceneProps) {
  const plasma = useRef<THREE.ShaderMaterial>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);

  useShot(shot, (t) => {
    setU(plasma.current, 'uBind', ramp(t, 0.25, 0.95));
    setU(plasma.current, 'uHeat', lerp(1, 0.45, t));
    setU(plasma.current, 'uFog', 0.1);
    setU(plasma.current, 'uFade', ramp(t, 0, 0.12));
    setC(neb.current, 'uA', tmp.lerpColors(A0, A1, t));
    setC(neb.current, 'uB', tmp.lerpColors(B0, B1, t));
    setU(neb.current, 'uFade', lerp(0.72, 0.6, t));
  });

  return (
    <>
      <Nebula ref={neb} c="#ffb860" density={1.25} scale={1.3} seed={8} drift={2.5} />
      <PlasmaField ref={plasma} />
    </>
  );
}
