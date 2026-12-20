'use client';

import { useRef } from 'react';
import type * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, ramp } from '@/lib/animation/math';
import { setU } from '@/components/effects/ParticleSystem';
import { Nebula } from '@/components/effects/Nebula';
import { Starfield } from '@/components/effects/Starfield';
import { GalaxyField, GalaxyParticles } from '@/components/effects/GalaxyParticles';

/**
 * Chapter 04. The camera crosses intergalactic space, through clusters of
 * distant galaxies, and settles above one ordinary spiral: ours.
 */
export default function GalaxyScene({ shot }: SceneProps) {
  const field = useRef<THREE.ShaderMaterial>(null);
  const hero = useRef<THREE.ShaderMaterial>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);

  useShot(shot, (t) => {
    setU(field.current, 'uFade', ramp(t, 0, 0.12) * lerp(1, 0.6, ramp(t, 0.7, 1)));
    setU(hero.current, 'uFade', ramp(t, 0.3, 0.6));
    setU(hero.current, 'uSpin', 0.06);
    setU(hero.current, 'uSize', lerp(1.3, 0.8, ramp(t, 0.5, 0.9)));
    setU(neb.current, 'uFade', 0.3 + 0.25 * ramp(t, 0.6, 1));
    setU(sky.current, 'uFade', 0.3);
  });

  return (
    <>
      <Nebula ref={neb} a="#0b1238" b="#2a1a4a" c="#c9a86a" density={0.4} scale={1.2} seed={21} />
      <Starfield ref={sky} count={3200} />
      <group position={[0, 0, -330]}>
        <GalaxyField ref={field} />
      </group>
      <group position={[0, 0, -820]} rotation={[0.35, 0, 0.15]}>
        <GalaxyParticles ref={hero} />
      </group>
    </>
  );
}
