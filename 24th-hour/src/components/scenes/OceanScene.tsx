'use client';

import { useRef } from 'react';
import type * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, ramp } from '@/lib/animation/math';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { MarineSnow, Underwater, type WaterHandle } from '@/components/effects/Underwater';

const VENTS: [number, number, number, number][] = [
  [0, -14.5, 0, 4.2],
  [-3.2, -14.5, 1.6, 2.6],
  [2.6, -14.5, -2.2, 3.3],
  [5.5, -14.5, 2.5, 1.9],
  [-6, -14.5, -3, 2.3],
];

const plumeFill: Fill = (o, r, i) => {
  const v = VENTS[i % VENTS.length];
  o.p = [v[0], v[1] + v[3], v[2]];
  o.size = 0.25 + r() * 0.5;
};

const PLUME = {
  motion: /* glsl */ `
    // mineral-rich water billows up and spreads as it cools
    float life = fract(uTime * (0.05 + aSeed.x * 0.05) + aSeed.y);
    float h = life * 11.0;
    p += vec3((aSeed.z - 0.5) * (0.3 + h * 0.5), h, (aSeed.w - 0.5) * (0.3 + h * 0.5));
    p.x += sin(h * 0.9 + aSeed.x * 20.0 + uTime * 0.4) * 0.3 * life;
    col = mix(vec3(1.0, 0.45, 0.12), vec3(0.12, 0.18, 0.2), smoothstep(0.0, 0.2, life));
    alpha *= (1.0 - life) * smoothstep(0.0, 0.04, life) * 0.4;
    size *= 0.6 + life * 2.5;
  `,
  maxSize: 80,
};

/**
 * Chapter 06, beneath the surface. The camera sinks through the first ocean
 * to a field of hydrothermal vents: one of the places where the chemistry of
 * life may have begun.
 */
export default function OceanScene({ shot }: SceneProps) {
  const water = useRef<WaterHandle>(null);
  const snow = useRef<THREE.ShaderMaterial>(null);
  const plume = useRef<THREE.ShaderMaterial>(null);
  const glows = useRef<(THREE.ShaderMaterial | null)[]>([]);

  useShot(shot, (t, time) => {
    const w = water.current;
    if (w) {
      w.sky.uniforms.uDepth.value = lerp(0, 0.6, ramp(t, 0.1, 0.9));
      w.sky.uniforms.uRays.value = lerp(1, 0.3, ramp(t, 0.2, 0.9));
      w.deep.set('#03130f');
      w.shallow.set('#1f6a56');
      w.light.set('#d2e6b4');
    }
    setU(snow.current, 'uFade', 0.8);
    setU(plume.current, 'uFade', ramp(t, 0.25, 0.6));
    glows.current.forEach((g, i) => setU(g, 'uIntensity', ramp(t, 0.3, 0.7) * (0.5 + 0.12 * Math.sin(time * 3 + i * 2))));
  });

  return (
    <>
      <Underwater ref={water} />
      <MarineSnow ref={snow} />
      {VENTS.map((v, i) => (
        <group key={i} position={[v[0], v[1], v[2]]}>
          <mesh position-y={v[3] / 2}>
            <cylinderGeometry args={[0.16, 0.5 + v[3] * 0.12, v[3], 9, 4]} />
            <meshBasicMaterial color="#020506" />
          </mesh>
          <Glow ref={(m) => { glows.current[i] = m; }} position={[0, v[3] + 0.1, 0]} color="#ff7a2a" scale={2.6} intensity={0} />
        </group>
      ))}
      <ParticleSystem ref={plume} count={1800} seed={23} fill={plumeFill} opts={PLUME} />
    </>
  );
}
