'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, ramp, randDir } from '@/lib/animation/math';
import { mixStops, stops } from '@/lib/three/color';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Starfield } from '@/components/effects/Starfield';
import { Sun, type SunHandle } from '@/components/effects/Sun';
import { Planet, setAtmosphere, type PlanetHandle } from '@/components/effects/Atmosphere';

const EARTH: [number, number, number] = [3.6, 1.2, 25];

const shellFill: Fill = (o, r) => {
  const d = randDir(r);
  o.p = [d[0], d[1] * 0.8, d[2]];
  o.size = 0.22 + r() * 0.55;
  // doubly-ionised oxygen glows teal; hydrogen at the edge glows red
  const k = r();
  o.c = k < 0.6 ? [0.25, 0.85, 0.72] : [1.0, 0.32, 0.26];
  o.s[2] = k < 0.6 ? 0 : 1;
};

const SHELL = {
  decl: /* glsl */ `uniform float uShell;`,
  motion: /* glsl */ `
    // a thin, clumpy shell: teal inside, red at the rim
    float rr = mix(9.0, 40.0, uShell) * (0.84 + 0.14 * aSeed.x * aSeed.x + aSeed.z * 0.2);
    p *= rr * (1.0 + 0.16 * vnoise(position * 2.5 + uTime * 0.04));
    alpha *= smoothstep(0.0, 0.2, uShell) * (1.0 - uShell * 0.4) * 0.2;
    size *= 1.0 + uShell * 0.8;
  `,
  uniforms: { uShell: { value: 0 } },
  maxSize: 110,
};

const SURF = stops([[0, '#ffb040'], [0.4, '#ffa23a'], [0.6, '#ee4416'], [0.8, '#cc260c'], [0.9, '#b8c8ff']]);
const HOT = stops([[0, '#fff4d2'], [0.4, '#ffe9b0'], [0.6, '#ff9446'], [0.8, '#ff6a30'], [0.9, '#ffffff']]);
const cA = new THREE.Color(), cB = new THREE.Color();

/**
 * Chapter 12. Five billion years from now the Sun exhausts the hydrogen in
 * its core, swells past the inner planets, sheds its outer layers and leaves
 * a white dwarf.
 */
export default function RedGiantScene({ shot }: SceneProps) {
  const sun = useRef<SunHandle>(null);
  const earth = useRef<PlanetHandle>(null);
  const shell = useRef<THREE.ShaderMaterial>(null);
  const dwarf = useRef<THREE.ShaderMaterial>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const inner = useRef<(THREE.Mesh | null)[]>([]);

  useShot(shot, (t, time) => {
    // slow brightening, the red-giant branch, then collapse of what remains
    const radius = lerp(1, 1.4, ramp(t, 0, 0.4)) + ramp(t, 0.4, 0.62) * 8 + ramp(t, 0.6, 0.8) * 7;
    const collapse = ramp(t, 0.8, 0.9);
    const R = lerp(radius, 0.1, collapse);
    const s = sun.current;
    if (s) {
      s.set(R, mixStops(cA, t, SURF), mixStops(cB, t, HOT), lerp(2.1, 1.35, ramp(t, 0.4, 0.7)) * (1 - collapse * 0.6), lerp(1, 0.3, ramp(t, 0.4, 0.6)) * (1 - collapse), lerp(7, 2.6, ramp(t, 0.4, 0.62)));
      s.surface.uniforms.uGran.value = lerp(5, 2.4, ramp(t, 0.4, 0.7));
      s.surface.uniforms.uSpeed.value = lerp(1, 2.2, ramp(t, 0.4, 0.7));
      if (s.group) s.group.visible = collapse < 0.999;
    }
    [3.2, 5.6].forEach((orbit, i) => {
      const m = inner.current[i];
      if (!m) return;
      const a = time * 0.12 / (i + 1) + i * 2.4 + 0.9;
      m.position.set(Math.cos(a) * orbit, 0, Math.sin(a) * orbit);
      m.visible = R < orbit - 0.2;
    });
    const e = earth.current;
    if (e) {
      e.sun.set(-EARTH[0], -EARTH[1], -EARTH[2]).normalize();
      const u = e.surface.uniforms;
      u.uOcean.value = 0; u.uGreen.value = 0; u.uIce.value = 0; u.uCity.value = 0; u.uDry.value = 1;
      u.uMolten.value = ramp(t, 0.42, 0.66) * 0.6 * (1 - ramp(t, 0.84, 1) * 0.8);
      u.uLight.value = 1.4;
      e.clouds.uniforms.uClouds.value = 0;
      setAtmosphere(e, 0);
      if (e.group) e.group.rotation.y = time * 0.01;
    }
    setU(shell.current, 'uShell', ramp(t, 0.78, 1));
    const wd = ramp(t, 0.86, 0.95);
    setU(dwarf.current, 'uIntensity', wd * 3.2);
    setU(dwarf.current, 'uScale', 3 + wd * 3);
    setU(sky.current, 'uFade', lerp(0.75, 0.3, ramp(t, 0.4, 0.65)) + ramp(t, 0.82, 1) * 0.5);
  });

  return (
    <>
      <Starfield ref={sky} />
      <Sun ref={sun} rays={0.3} />
      {[0.1, 0.16].map((size, i) => (
        <mesh key={i} ref={(m) => { inner.current[i] = m; }} scale={size}>
          <sphereGeometry args={[1, 16, 12]} />
          <meshBasicMaterial color="#0c0503" />
        </mesh>
      ))}
      <Planet ref={earth} position={EARTH} scale={0.5} seed={2} />
      <ParticleSystem ref={shell} count={15000} seed={73} fill={shellFill} opts={SHELL} />
      <Glow ref={dwarf} color="#d6e4ff" scale={3} intensity={0} rays={1} />
    </>
  );
}
