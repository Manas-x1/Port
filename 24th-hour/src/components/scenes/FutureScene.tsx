'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, ramp, randDir } from '@/lib/animation/math';
import { moonMaterial } from './PresentScene';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Starfield } from '@/components/effects/Starfield';
import { Planet, setAtmosphere, type PlanetHandle } from '@/components/effects/Atmosphere';
import { SUN_DIR } from './PresentScene';

/** Everything we have put in orbit: each point circles on its own plane. */
const satFill: Fill = (o, r) => {
  const k = randDir(r);
  // most orbits are inclined, few are polar
  k[1] = k[1] * 0.5 + 0.8;
  const kl = Math.hypot(k[0], k[1], k[2]);
  const axis = [k[0] / kl, k[1] / kl, k[2] / kl];
  const d = randDir(r);
  // a vector perpendicular to the axis
  const px = axis[1] * d[2] - axis[2] * d[1], py = axis[2] * d[0] - axis[0] * d[2], pz = axis[0] * d[1] - axis[1] * d[0];
  const pl = Math.hypot(px, py, pz) || 1;
  const rr = r() < 0.86 ? 1.08 + r() * 0.3 : 2.1 + r() * 0.08;
  o.p = [(px / pl) * rr, (py / pl) * rr, (pz / pl) * rr];
  o.s = [axis[0], axis[1], axis[2], r()];
  o.size = 0.008 + r() * 0.012;
  o.c = [0.9, 0.95, 1];
};

const SATS = {
  motion: /* glsl */ `
    vec3 k = aSeed.xyz;
    float rr = length(p);
    float a = uTime * 0.5 / pow(rr, 1.5) + aSeed.w * 6.283;
    p = p * cos(a) + cross(k, p) * sin(a) + k * dot(k, p) * (1.0 - cos(a));
    // they fall silent one by one
    alpha *= smoothstep(aSeed.w * 0.6, aSeed.w * 0.6 + 0.4, uFade) / max(uFade, 0.001) * (0.6 + 0.4 * sin(uTime * 2.0 + aSeed.w * 90.0));
  `,
  maxSize: 8,
};

const BLUE = new THREE.Color('#4d9dff'), TAN = new THREE.Color('#d8b890');
const tmp = new THREE.Color();

/**
 * Chapter 11. The camera lets go of the Earth. The lights and satellites
 * fade without comment: this is not a prediction about us, only a change of
 * scale. Far later, a brightening Sun dries the planet out.
 */
export default function FutureScene({ shot }: SceneProps) {
  const earth = useRef<PlanetHandle>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const sats = useRef<THREE.ShaderMaterial>(null);
  const sun = useRef<THREE.ShaderMaterial>(null);
  const moonMat = useMemo(moonMaterial, []);

  useShot(shot, (t, time) => {
    const e = earth.current;
    if (e) {
      e.sun.copy(SUN_DIR);
      if (e.group) e.group.rotation.y = 1.2 + time * 0.012;
      const dry = ramp(t, 0.6, 0.97);
      const u = e.surface.uniforms;
      u.uMolten.value = 0;
      u.uCity.value = 1 - ramp(t, 0.22, 0.5);
      u.uOcean.value = 1 - dry;
      u.uGreen.value = 1 - ramp(t, 0.55, 0.85);
      u.uIce.value = 1 - ramp(t, 0.5, 0.8);
      u.uDry.value = dry * 0.7;
      u.uLight.value = lerp(1.15, 1.5, dry);
      e.clouds.uniforms.uClouds.value = lerp(0.95, 0.12, ramp(t, 0.6, 0.95));
      setAtmosphere(e, lerp(1, 0.55, dry), tmp.lerpColors(BLUE, TAN, dry));
    }
    setU(sats.current, 'uFade', 1 - ramp(t, 0.18, 0.48));
    setU(sky.current, 'uFade', 0.9);
    // the Sun grows about ten percent brighter every billion years
    setU(sun.current, 'uIntensity', lerp(2.2, 3.4, ramp(t, 0.5, 1)));
    setU(sun.current, 'uScale', lerp(150, 190, ramp(t, 0.5, 1)));
  });

  return (
    <>
      <Starfield ref={sky} />
      <Planet ref={earth} seed={2} />
      <mesh position={[-7, 1.4, -10]} scale={0.27} material={moonMat}>
        <sphereGeometry args={[1, 32, 16]} />
      </mesh>
      <ParticleSystem ref={sats} count={1100} seed={71} fill={satFill} opts={SATS} />
      <Glow ref={sun} position={[SUN_DIR.x * 300, SUN_DIR.y * 300, SUN_DIR.z * 300]} color="#fff2d8" scale={150} rays={1.2} intensity={2.2} />
    </>
  );
}
