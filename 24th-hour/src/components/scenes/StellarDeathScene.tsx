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
 * Chapters 13–14, one continuous shot of a single galaxy. In the first half
 * star formation winds down and the population reddens. In the second, the
 * last stars go out, other galaxies are carried beyond sight, and the dark
 * remnants are slowly scattered.
 */
export default function StellarDeathScene({ shot }: SceneProps) {
  const galaxy = useRef<THREE.ShaderMaterial>(null);
  const field = useRef<THREE.ShaderMaterial>(null);
  const fieldGroup = useRef<THREE.Group>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);

  useShot(shot, (t) => {
    setU(galaxy.current, 'uAge', ramp(t, 0.04, 0.5) * 0.5 + ramp(t, 0.5, 0.86) * 0.5);
    setU(galaxy.current, 'uDissolve', ramp(t, 0.62, 1) * 0.92);
    setU(galaxy.current, 'uSpin', 0.035);
    setU(galaxy.current, 'uFade', ramp(t, 0, 0.06) * lerp(1, 0.6, ramp(t, 0.5, 1)));
    setU(galaxy.current, 'uSize', lerp(1.25, 1, ramp(t, 0.5, 1)));
    // accelerating expansion: every other galaxy recedes, reddens and is lost
    const away = ramp(t, 0.3, 0.7);
    setU(field.current, 'uFade', (1 - away) * 0.8);
    setU(field.current, 'uRed', away);
    fieldGroup.current?.scale.setScalar(1 + away * 2.5);
    setU(neb.current, 'uFade', 0.22 * (1 - ramp(t, 0.2, 0.6)));
    setU(sky.current, 'uFade', 0.55 * (1 - ramp(t, 0.35, 0.8)));
  });

  return (
    <>
      <Nebula ref={neb} a="#0a1030" b="#1c1436" c="#8fa6d8" density={0.35} scale={1.2} seed={44} />
      <Starfield ref={sky} count={3200} />
      <group ref={fieldGroup}>
        <GalaxyField ref={field} count={320} extent={[1400, 900, 1400]} seed={9} />
      </group>
      <group rotation={[0.5, 0, 0.2]}>
        <GalaxyParticles ref={galaxy} />
      </group>
    </>
  );
}
