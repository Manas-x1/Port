'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, ramp } from '@/lib/animation/math';
import { NOISE, SKY_VERT } from '@/lib/three/glsl';
import { setU } from '@/components/effects/ParticleSystem';
import { PlasmaField } from '@/components/effects/Plasma';

/**
 * Chapter 02, second half. Recombination: electrons settle into atoms, the
 * fog clears, and the light that was trapped streams free. Behind everything
 * the glow resolves into the mottled sky we now detect as the cosmic
 * microwave background, then reddens and fades into the dark ages.
 */
export default function FirstLightScene({ shot }: SceneProps) {
  const plasma = useRef<THREE.ShaderMaterial>(null);
  const sky = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uOpaque: { value: 1 }, uFade: { value: 1 }, uRed: { value: 0 } },
        vertexShader: SKY_VERT,
        fragmentShader: /* glsl */ `
          uniform float uOpaque, uFade, uRed; varying vec3 vDir;
          ${NOISE}
          void main(){
            vec3 d = normalize(vDir);
            // temperature map; the real variations are one part in 100,000
            float v = fbm(d * 13.0) * 0.62 + fbm3(d * 44.0) * 0.55;
            vec3 cold = vec3(0.01, 0.05, 0.3), mid = vec3(0.34, 0.3, 0.2), hot = vec3(0.85, 0.24, 0.04);
            vec3 map = v < 0.57 ? mix(cold, mid, smoothstep(0.4, 0.57, v)) : mix(mid, hot, smoothstep(0.57, 0.74, v));
            vec3 glow = vec3(0.62, 0.3, 0.08) * (0.85 + 0.3 * fbm3(d * 2.0));
            vec3 col = mix(map * 0.42, glow, uOpaque);
            // expansion stretches the light towards red, then out of sight
            col = mix(col, vec3(dot(col, vec3(0.5, 0.3, 0.2))) * vec3(0.9, 0.16, 0.05), uRed);
            gl_FragColor = vec4(col * uFade, 1.0);
          }`,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    [],
  );

  useShot(shot, (t) => {
    setU(plasma.current, 'uBind', 1);
    setU(plasma.current, 'uHeat', 0.4);
    setU(plasma.current, 'uAtom', ramp(t, 0.05, 0.45));
    setU(plasma.current, 'uFog', lerp(0.1, 0.0, ramp(t, 0.22, 0.5)));
    setU(plasma.current, 'uFree', ramp(t, 0.3, 0.55));
    setU(plasma.current, 'uFade', 1 - ramp(t, 0.72, 0.98));
    sky.uniforms.uOpaque.value = 1 - ramp(t, 0.24, 0.52);
    sky.uniforms.uRed.value = ramp(t, 0.6, 0.86);
    sky.uniforms.uFade.value = lerp(0.8, 1, ramp(t, 0.3, 0.5)) * (1 - ramp(t, 0.68, 0.97));
  });

  return (
    <>
      <mesh material={sky} frustumCulled={false} renderOrder={-10}>
        <sphereGeometry args={[1, 32, 16]} />
      </mesh>
      <PlasmaField ref={plasma} />
    </>
  );
}
