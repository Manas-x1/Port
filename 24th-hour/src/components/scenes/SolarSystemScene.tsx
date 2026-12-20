'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { bell, gauss, lerp, ramp } from '@/lib/animation/math';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Nebula } from '@/components/effects/Nebula';
import { Starfield } from '@/components/effects/Starfield';
import { Sun, type SunHandle } from '@/components/effects/Sun';
import { Planet, setAtmosphere, type PlanetHandle } from '@/components/effects/Atmosphere';

/** where the young Earth sits in its orbit */
export const EARTH: [number, number, number] = [22, 0, 12];
const ORBITS = [9, 14, 25.06, 34, 46, 56];
const SIZES = [0.3, 0.55, 0, 0.42, 1.7, 1.4];
const TINTS = ['#6b5a4c', '#c9a66a', '#000000', '#a8553a', '#c8a67c', '#d6bf8c'];

const discFill: Fill = (o, r) => {
  const rr = 4 + 56 * Math.pow(r(), 0.8), a = r() * 6.28318;
  o.p = [Math.cos(a) * rr, gauss(r) * 0.022 * rr, Math.sin(a) * rr];
  const k = rr / 60, b = 0.35 + 0.65 * r();
  o.c = [lerp(1.0, 0.5, k) * b, lerp(0.82, 0.3, k) * b, lerp(0.58, 0.17, k) * b];
  o.size = 0.1 + Math.pow(r(), 3) * 0.35;
};

const DISC = {
  decl: /* glsl */ `uniform float uGap, uCollapse;`,
  motion: /* glsl */ `
    float rr = length(p.xz);
    // a puffy cloud flattens into a spinning disc as it collapses
    p.y = p.y * mix(16.0, 1.0, uCollapse) + (aSeed.y - 0.5) * 22.0 * (1.0 - uCollapse);
    p.xz *= mix(1.5, 1.0, uCollapse);
    // Kepler: the inner disc orbits fastest
    p.xz = rot2(uTime * 1.6 / pow(rr * 0.25 + 0.5, 1.5)) * p.xz;
    // forming planets sweep their orbits clear
    float g = 0.0;
    ${ORBITS.map((o) => `g = max(g, exp(-pow((rr - ${o.toFixed(2)}) / 1.3, 2.0)));`).join('\n    ')}
    alpha *= (1.0 - uGap * g * 0.96) * 0.5;
    size *= mix(1.8, 1.0, uCollapse);
  `,
  uniforms: { uGap: { value: 0 }, uCollapse: { value: 0 } },
  maxSize: 60,
};

const PROTO = new THREE.Color('#b0260c'), PROTO_HOT = new THREE.Color('#ff7a2a');
const YOUNG = new THREE.Color('#ffb040'), YOUNG_HOT = new THREE.Color('#fff4d2');
const HAZE = new THREE.Color('#e08a4a');
const cA = new THREE.Color(), cB = new THREE.Color();

/**
 * Chapter 05. A cloud collapses into a disc, a star ignites at its centre,
 * and the dust gathers into worlds. The camera descends to the third one.
 */
export default function SolarSystemScene({ shot }: SceneProps) {
  const disc = useRef<THREE.ShaderMaterial>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const sun = useRef<SunHandle>(null);
  const earth = useRef<PlanetHandle>(null);
  const impact = useRef<THREE.ShaderMaterial>(null);
  const planets = useRef<(THREE.Mesh | null)[]>([]);

  const rock = useMemo(
    () =>
      ORBITS.map(
        (_, i) =>
          new THREE.ShaderMaterial({
            uniforms: { uColor: { value: new THREE.Color(TINTS[i]) } },
            vertexShader: `varying vec3 vN, vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
            fragmentShader: `uniform vec3 uColor; varying vec3 vN, vW; void main(){ float l = max(dot(normalize(vN), normalize(-vW)), 0.0); gl_FragColor = vec4(uColor * (l * 1.3 + 0.015), 1.0); }`,
          }),
      ),
    [],
  );

  useShot(shot, (t, time) => {
    const ign = ramp(t, 0.36, 0.5);
    setU(disc.current, 'uCollapse', ramp(t, 0.0, 0.42));
    setU(disc.current, 'uGap', ramp(t, 0.5, 0.8));
    setU(disc.current, 'uFade', ramp(t, 0, 0.08) * lerp(1, 0.55, ramp(t, 0.7, 1)));
    setU(neb.current, 'uFade', lerp(0.85, 0.22, ramp(t, 0.25, 0.75)));
    setU(sky.current, 'uFade', 0.25 + 0.45 * ramp(t, 0.5, 1));

    const flash = bell(t, 0.38, 0.6, 0.06);
    sun.current?.set(lerp(0.9, 2.3, ign), cA.lerpColors(PROTO, YOUNG, ign), cB.lerpColors(PROTO_HOT, YOUNG_HOT, ign), lerp(0.5, 2.2, ign) + flash * 1.5, 0.8 + flash);

    ORBITS.forEach((r, i) => {
      const m = planets.current[i];
      if (!m) return;
      const a = time * 0.9 / Math.pow(r * 0.25 + 0.5, 1.5) * 0.35 + i * 2.1;
      m.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      m.scale.setScalar(SIZES[i] * ramp(t, 0.5 + i * 0.03, 0.74 + i * 0.03) + 1e-4);
    });

    const e = earth.current;
    if (e) {
      e.group?.scale.setScalar(ramp(t, 0.56, 0.82) + 1e-4);
      if (e.group) e.group.rotation.y = time * 0.05;
      e.sun.set(-EARTH[0], 0.6, -EARTH[2]).normalize();
      e.surface.uniforms.uMolten.value = 1;
      e.surface.uniforms.uOcean.value = 0;
      e.surface.uniforms.uGreen.value = 0;
      e.surface.uniforms.uIce.value = 0;
      e.clouds.uniforms.uClouds.value = 0;
      setAtmosphere(e, 0.5, HAZE);
    }
    // the last planetesimals are still falling in
    const beat = (time * 0.31) % 1;
    setU(impact.current, 'uIntensity', Math.pow(1 - beat, 10) * 3 * ramp(t, 0.78, 0.9));
  });

  return (
    <>
      <Nebula ref={neb} a="#3a1c0c" b="#7a4a1c" c="#ffd9a0" density={0.7} scale={1.5} seed={31} />
      <Starfield ref={sky} />
      <ParticleSystem ref={disc} count={46000} seed={13} fill={discFill} opts={DISC} />
      <Sun ref={sun} />
      {ORBITS.map((_, i) => (i === 2 ? null : (
        <mesh key={i} ref={(m) => { planets.current[i] = m; }} material={rock[i]}>
          <sphereGeometry args={[1, 24, 16]} />
        </mesh>
      )))}
      <Planet ref={earth} position={EARTH} seed={2} />
      <Glow ref={impact} position={[EARTH[0] + 0.55, 0.5, EARTH[2] + 0.75]} color="#ffd9a0" scale={1.6} intensity={0} />
    </>
  );
}
