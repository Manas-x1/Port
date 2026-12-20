'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { Glow, setU } from '@/components/effects/ParticleSystem';
import { Starfield } from '@/components/effects/Starfield';
import { Planet, setAtmosphere, type PlanetHandle } from '@/components/effects/Atmosphere';

export const SUN_DIR = new THREE.Vector3(0.9, 0.25, 0.35).normalize();
const BLUE = new THREE.Color('#4d9dff');

export function moonMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uSun: { value: SUN_DIR.clone() } },
    vertexShader: `varying vec3 vN, vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uSun; varying vec3 vN, vP;
      float h(vec3 p){ return fract(sin(dot(floor(p * 7.0), vec3(12.9, 78.2, 37.7))) * 43758.5); }
      void main(){ float l = smoothstep(-0.05, 0.4, dot(normalize(vN), uSun));
        gl_FragColor = vec4(vec3(0.52, 0.5, 0.48) * (0.65 + 0.35 * h(vP)) * l, 1.0); }`,
  });
}

/**
 * Chapter 10. 24:00. The Earth as it is: oceans, weather, a thin shell of
 * air, and on the night side the lights of the species that is looking.
 */
export default function PresentScene({ shot }: SceneProps) {
  const earth = useRef<PlanetHandle>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const sun = useRef<THREE.ShaderMaterial>(null);
  const moonMat = useMemo(moonMaterial, []);

  useShot(shot, (_t, time) => {
    const e = earth.current;
    if (e) {
      e.sun.copy(SUN_DIR);
      if (e.group) e.group.rotation.y = 1.2 + time * 0.012;
      const u = e.surface.uniforms;
      u.uMolten.value = 0; u.uOcean.value = 1; u.uGreen.value = 1; u.uIce.value = 1; u.uCity.value = 1; u.uDry.value = 0; u.uLight.value = 1.15;
      e.clouds.uniforms.uClouds.value = 0.95;
      setAtmosphere(e, 1, BLUE);
    }
    setU(sky.current, 'uFade', 0.9);
    setU(sun.current, 'uIntensity', 2.2);
  });

  return (
    <>
      <Starfield ref={sky} />
      <Planet ref={earth} seed={2} />
      <mesh position={[-7, 1.4, -10]} scale={0.27} material={moonMat}>
        <sphereGeometry args={[1, 32, 16]} />
      </mesh>
      <Glow ref={sun} position={[SUN_DIR.x * 300, SUN_DIR.y * 300, SUN_DIR.z * 300]} color="#fff2d8" scale={150} rays={1.2} intensity={2.2} />
    </>
  );
}
