'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { bell, lerp, ramp } from '@/lib/animation/math';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Starfield } from '@/components/effects/Starfield';
import { Planet, setAtmosphere, type PlanetHandle } from '@/components/effects/Atmosphere';

const HIT = new THREE.Vector3(0.5, 0.3, 0.81).normalize();
const MOON: [number, number, number] = [2.9, 0.55, -1.3];

const debrisFill: Fill = (o, r) => {
  const rr = 1.5 + r() * 1.7, a = r() * 6.28318;
  o.p = [Math.cos(a) * rr, (r() - 0.5) * 0.25, Math.sin(a) * rr];
  o.size = 0.012 + Math.pow(r(), 3) * 0.05;
  const b = 0.5 + r() * 0.5;
  o.c = [1.0 * b, 0.6 * b, 0.3 * b];
};

const DEBRIS = {
  decl: /* glsl */ `uniform float uGather; uniform vec3 uMoon;`,
  motion: /* glsl */ `
    float rr = length(p.xz);
    p.xz = rot2(uTime * 1.4 / pow(rr, 1.5)) * p.xz;
    // tilt the ring into the Moon's orbital plane
    p.xy = rot2(0.19) * p.xy;
    // the debris gathers into a single body
    float k = smoothstep(aSeed.x * 0.6, aSeed.x * 0.6 + 0.4, uGather);
    p = mix(p, uMoon + (aSeed.yzw - 0.5) * 0.25, k);
    col = mix(col, vec3(0.6, 0.55, 0.5), k);
    alpha *= 1.0 - smoothstep(0.85, 1.0, k);
  `,
  uniforms: { uGather: { value: 0 }, uMoon: { value: new THREE.Vector3(...MOON) } },
  maxSize: 30,
};

const HAZE_A = new THREE.Color('#e08a4a'), HAZE_B = new THREE.Color('#8fbfe8');
const STEAM = new THREE.Color('#b9b0a6'), WHITE = new THREE.Color('#ffffff');
const tmp = new THREE.Color();

/**
 * Chapter 06, from orbit. A magma world is struck by another planet; the
 * debris becomes the Moon; the surface cools, clouds form, and rain fills
 * the basins with the first oceans.
 */
export default function EarthScene({ shot }: SceneProps) {
  const earth = useRef<PlanetHandle>(null);
  const theia = useRef<PlanetHandle>(null);
  const debris = useRef<THREE.ShaderMaterial>(null);
  const flash = useRef<THREE.ShaderMaterial>(null);
  const moon = useRef<THREE.Mesh>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);

  const moonMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uSun: { value: new THREE.Vector3(1, 0.3, 0.5).normalize() }, uHeat: { value: 1 } },
        vertexShader: `varying vec3 vN, vP; void main(){ vP = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform vec3 uSun; uniform float uHeat; varying vec3 vN, vP;
          float h(vec3 p){ return fract(sin(dot(floor(p * 9.0), vec3(12.9, 78.2, 37.7))) * 43758.5); }
          void main(){ float l = smoothstep(-0.05, 0.4, dot(normalize(vN), uSun));
            vec3 col = vec3(0.5, 0.48, 0.46) * (0.7 + 0.3 * h(vP)) * l + vec3(1.0, 0.35, 0.08) * uHeat * 0.9;
            gl_FragColor = vec4(col, 1.0); }`,
      }),
    [],
  );

  useShot(shot, (t, time) => {
    const e = earth.current;
    if (e) {
      e.sun.set(1, 0.3, 0.5).normalize();
      if (e.group) e.group.rotation.y = time * 0.03;
      const u = e.surface.uniforms;
      // crust forms, steam gathers, and the rain-out fills the basins while
      // the narration is describing exactly that
      u.uMolten.value = 1 - ramp(t, 0.38, 0.58);
      u.uOcean.value = ramp(t, 0.56, 0.76);
      u.uGreen.value = 0;
      u.uIce.value = 0;
      u.uDry.value = 0;
      u.uLight.value = 1.1;
      e.clouds.uniforms.uClouds.value = ramp(t, 0.46, 0.6) * lerp(1.15, 0.62, ramp(t, 0.6, 0.8));
      (e.clouds.uniforms.uCloudCol.value as THREE.Color).lerpColors(STEAM, WHITE, ramp(t, 0.55, 0.75));
      setAtmosphere(e, lerp(0.45, 1, ramp(t, 0.46, 0.76)), tmp.lerpColors(HAZE_A, HAZE_B, ramp(t, 0.52, 0.74)));
    }
    // the impactor arrives on a grazing path
    const th = theia.current;
    if (th?.group) {
      const k = ramp(t, 0.0, 0.26);
      th.group.position.set(lerp(8, HIT.x * 1.2, k), lerp(4, HIT.y * 1.2, k), lerp(2, HIT.z * 1.2, k));
      th.group.scale.setScalar(0.42 * (1 - ramp(t, 0.26, 0.3)) + 1e-4);
      th.sun.set(1, 0.3, 0.5).normalize();
      th.surface.uniforms.uMolten.value = 0.8;
      th.surface.uniforms.uOcean.value = 0;
      th.surface.uniforms.uGreen.value = 0;
      th.surface.uniforms.uIce.value = 0;
      th.clouds.uniforms.uClouds.value = 0;
      setAtmosphere(th, 0);
    }
    setU(flash.current, 'uIntensity', bell(t, 0.25, 0.42, 0.03) * 7);
    setU(flash.current, 'uScale', 2 + ramp(t, 0.25, 0.42) * 7);
    setU(debris.current, 'uFade', ramp(t, 0.27, 0.34));
    setU(debris.current, 'uGather', ramp(t, 0.4, 0.72));
    if (moon.current) moon.current.scale.setScalar(0.27 * ramp(t, 0.5, 0.72) + 1e-4);
    moonMat.uniforms.uHeat.value = 1 - ramp(t, 0.6, 0.85);
    setU(sky.current, 'uFade', 0.8);
  });

  return (
    <>
      <Starfield ref={sky} />
      <Planet ref={earth} seed={2} />
      <Planet ref={theia} seed={9} scale={0.42} />
      <Glow ref={flash} position={[HIT.x * 1.05, HIT.y * 1.05, HIT.z * 1.05]} color="#ffe2b0" scale={2} intensity={0} rays={0.4} />
      <ParticleSystem ref={debris} count={7000} seed={17} fill={debrisFill} opts={DEBRIS} />
      <mesh ref={moon} position={MOON} material={moonMat}>
        <sphereGeometry args={[1, 32, 16]} />
      </mesh>
    </>
  );
}
