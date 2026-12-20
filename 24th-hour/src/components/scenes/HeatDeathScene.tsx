'use client';

import { useRef } from 'react';
import type * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { ramp, randDir } from '@/lib/animation/math';
import { ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Nebula } from '@/components/effects/Nebula';

const fill: Fill = (o, r) => {
  const d = randDir(r), rr = 12 + Math.pow(r(), 0.6) * 150;
  o.p = [d[0] * rr, d[1] * rr, d[2] * rr];
  o.size = 0.2 + r() * 0.5;
  const b = 0.3 + r() * 0.4;
  o.c = [0.62 * b, 0.68 * b, 0.8 * b];
};

const OPTS = {
  motion: /* glsl */ `
    // the last photons: drifting apart, stretching, dimming
    p *= 1.0 + uT * 1.6;
    p += (aSeed.xyz - 0.5) * uTime * 0.05;
    alpha *= (0.25 + 0.2 * sin(uTime * 0.2 + aSeed.w * 40.0)) * (1.0 - smoothstep(aSeed.y * 0.5, aSeed.y * 0.5 + 0.2, uT));
  `,
  maxSize: 6,
};

/**
 * Chapter 16. Almost nothing: a handful of fading points and a trace of
 * residual glow that itself goes out. The scene's job is to remove things
 * until only the grain of the image is left.
 */
export default function HeatDeathScene({ shot }: SceneProps) {
  const pts = useRef<THREE.ShaderMaterial>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);

  useShot(shot, (t) => {
    setU(pts.current, 'uT', t);
    setU(pts.current, 'uFade', ramp(t, 0, 0.06));
    setU(neb.current, 'uFade', 0.05 * (1 - ramp(t, 0.1, 0.5)));
  });

  return (
    <>
      <Nebula ref={neb} a="#1a2030" b="#141824" c="#2a3040" density={0.5} scale={0.8} seed={55} drift={0.3} />
      <ParticleSystem ref={pts} count={420} seed={91} fill={fill} opts={OPTS} />
    </>
  );
}
