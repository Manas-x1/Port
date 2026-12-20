'use client';

import { useRef } from 'react';
import type * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { bell, lerp, ramp, randDir } from '@/lib/animation/math';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { GravitationalLensing } from '@/components/effects/GravitationalLensing';

const quantaFill: Fill = (o, r) => {
  const d = randDir(r);
  o.p = [d[0], d[1], d[2]];
  o.size = 0.05 + r() * 0.08;
  o.c = [0.7, 0.8, 1];
};

/** A visualisation of a prediction: radiation leaking away from the horizon. */
const QUANTA = {
  decl: /* glsl */ `uniform float uRs;`,
  motion: /* glsl */ `
    float life = fract(uTime * (0.015 + aSeed.x * 0.02) + aSeed.y);
    p *= uRs * 1.6 + life * 18.0;
    alpha *= (1.0 - life) * smoothstep(0.0, 0.08, life) * 0.45;
  `,
  uniforms: { uRs: { value: 1 } },
  maxSize: 10,
};

/**
 * Chapter 15. With the stars gone, black holes are the last large objects.
 * The accretion disc starves and goes dark; the hole itself, if Hawking was
 * right, slowly radiates its mass away and ends in a final brief flash.
 */
export default function BlackHoleScene({ shot }: SceneProps) {
  const hole = useRef<THREE.ShaderMaterial>(null);
  const quanta = useRef<THREE.ShaderMaterial>(null);
  const last = useRef<THREE.ShaderMaterial>(null);

  useShot(shot, (t) => {
    // evaporation runs away: the smaller the hole, the faster it radiates
    const rs = Math.max(0.0, 1 - Math.pow(ramp(t, 0.72, 0.965), 2.2));
    setU(hole.current, 'uRs', Math.max(rs, 0.001));
    // the disc starves to a faint ember, and goes out only as the hole itself does
    setU(hole.current, 'uDisk', Math.max(0.07 * rs, 1 - ramp(t, 0.14, 0.62)) * ramp(t, 0, 0.05));
    setU(hole.current, 'uStars', lerp(0.45, 0.16, ramp(t, 0.2, 0.9)));
    setU(hole.current, 'uRing', 0.16 * Math.min(1, rs * 3));
    setU(hole.current, 'uFade', ramp(t, 0, 0.04));
    setU(quanta.current, 'uRs', rs);
    setU(quanta.current, 'uFade', ramp(t, 0.48, 0.7) * (1 - ramp(t, 0.95, 1)));
    setU(last.current, 'uIntensity', bell(t, 0.955, 0.995, 0.012) * 4);
  });

  return (
    <>
      <GravitationalLensing ref={hole} />
      <ParticleSystem ref={quanta} count={1100} seed={81} fill={quantaFill} opts={QUANTA} />
      <Glow ref={last} color="#e6eeff" scale={5} intensity={0} rays={0.6} />
    </>
  );
}
