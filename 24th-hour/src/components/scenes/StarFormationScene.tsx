'use client';

import { useRef } from 'react';
import type * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { bell, gauss, lerp, ramp, randDir } from '@/lib/animation/math';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Nebula } from '@/components/effects/Nebula';
import { Starfield } from '@/components/effects/Starfield';

/** collapsing clouds: position and the moment each begins to fall in */
const CLOUDS: [number, number, number, number][] = [
  [5, 1, -38, 0.08],
  [-28, 10, -72, 0.2],
  [24, -8, -86, 0.26],
  [-10, -14, -112, 0.32],
  [40, 16, -130, 0.37],
  [-46, 4, -142, 0.41],
  [8, 20, -160, 0.45],
  [-20, -6, -182, 0.49],
  [30, -18, -192, 0.52],
  [0, 4, -214, 0.55],
];
const IGNITE = 0.33;

const gasFill: Fill = (o, r, i) => {
  const c = CLOUDS[i % CLOUDS.length];
  const core = 1.2 + r() * 4.5;
  const target = [c[0] + gauss(r) * core, c[1] + gauss(r) * core, c[2] + gauss(r) * core];
  const d = randDir(r), far = 22 + r() * 60;
  o.p = [target[0] + d[0] * far, target[1] + d[1] * far * 0.7, target[2] + d[2] * far];
  o.s = [target[0], target[1], target[2], c[3]];
  o.size = 0.18 + r() * 0.5;
};

const GAS = {
  motion: /* glsl */ `
    vec3 target = aSeed.xyz; float delay = aSeed.w;
    float h = hash31(position);
    float k = smoothstep(delay, delay + ${IGNITE.toFixed(2)}, uT) * (0.7 + 0.3 * h);
    float kk = k * k * (3.0 - 2.0 * k);
    // gravity draws the gas inward along a spiralling path
    vec3 swirl = cross(normalize(position - target + 0.001), vec3(0.2, 1.0, 0.1));
    p = mix(position, target, kk * 0.96) + swirl * sin(kk * 3.14159) * 6.0;
    p += (vec3(vnoise(position * 0.05 + uTime * 0.03), vnoise(position.yzx * 0.05 - uTime * 0.03), vnoise(position.zxy * 0.05)) - 0.5) * 5.0 * (1.0 - k);
    float lit = smoothstep(delay + ${IGNITE.toFixed(2)}, delay + ${(IGNITE + 0.08).toFixed(2)}, uT);
    // once the star ignites, its light pushes back and illuminates what is left
    p += normalize(p - target + 0.001) * lit * (2.0 + 7.0 * h);
    col = mix(vec3(0.15, 0.19, 0.34), vec3(0.62, 0.76, 1.0), lit * (0.3 + 0.7 * h));
    alpha *= mix(0.16, 0.26, lit);
    size *= mix(2.4, 1.1, k);
  `,
  maxSize: 44,
};

/**
 * Chapter 03. The dark ages end: cold gas collapses under gravity and the
 * first stars switch on, one region after another.
 */
export default function StarFormationScene({ shot }: SceneProps) {
  const gas = useRef<THREE.ShaderMaterial>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const stars = useRef<(THREE.ShaderMaterial | null)[]>([]);

  useShot(shot, (t, time) => {
    setU(gas.current, 'uT', t);
    setU(gas.current, 'uFade', ramp(t, 0.02, 0.2));
    setU(neb.current, 'uFade', lerp(0.12, 0.7, ramp(t, 0.35, 1)));
    setU(sky.current, 'uFade', ramp(t, 0.6, 1) * 0.75);
    CLOUDS.forEach((c, i) => {
      const at = c[3] + IGNITE;
      const on = ramp(t, at, at + 0.035);
      // ignition overshoots, then settles into a steady burn
      const flash = bell(t, at, at + 0.14, 0.05);
      setU(stars.current[i], 'uIntensity', on * (0.8 + flash * 1.6) * (1 + Math.sin(time * 2 + i) * 0.04));
      setU(stars.current[i], 'uScale', (i === 0 ? 10 : 9) * (0.4 + 0.6 * on + flash * 0.5));
    });
  });

  return (
    <>
      <Nebula ref={neb} a="#0a1230" b="#241640" c="#7f9cff" density={0.42} scale={1.4} seed={14} />
      <Starfield ref={sky} />
      <ParticleSystem ref={gas} count={34000} seed={9} fill={gasFill} opts={GAS} />
      {CLOUDS.map((c, i) => (
        <Glow key={i} ref={(m) => { stars.current[i] = m; }} position={[c[0], c[1], c[2]]} color={i % 3 === 0 ? '#cfe0ff' : '#aecbff'} rays={1} intensity={0} scale={12} />
      ))}
    </>
  );
}
