'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { lerp, lin, ramp, randDir } from '@/lib/animation/math';
import { Glow, ParticleSystem, setC, setU, type Fill } from '@/components/effects/ParticleSystem';
import { Nebula } from '@/components/effects/Nebula';

/** Matter fills space uniformly; there is no centre it flies away from. */
const matterFill: Fill = (o, r) => {
  const d = randDir(r), rr = 60 * Math.cbrt(r());
  o.p = [d[0] * rr, d[1] * rr, d[2] * rr];
  o.size = 0.03 + Math.pow(r(), 3) * 0.16;
};

const MATTER = {
  decl: /* glsl */ `uniform float uA, uHeat;`,
  motion: /* glsl */ `
    // the expansion of space: every distance grows by the same scale factor
    p *= uA;
    p += (vec3(vnoise(position * 0.3 + uTime * 0.3), vnoise(position.yzx * 0.3 - uTime * 0.3), vnoise(position.zxy * 0.3 + 5.0)) - 0.5) * 1.5 * uA;
    vec3 hot = vec3(1.0, 0.95, 0.85), warm = vec3(1.0, 0.6, 0.2), cool = vec3(0.7, 0.15, 0.05);
    col = mix(mix(cool, warm, smoothstep(0.0, 0.5, uHeat)), hot, smoothstep(0.5, 1.0, uHeat)) * (0.45 + aSeed.x);
    size *= 0.3 + 0.7 * smoothstep(0.05, 0.5, uA);
    alpha *= 0.8;
  `,
  uniforms: { uA: { value: 0.07 }, uHeat: { value: 1 } },
  maxSize: 70,
};

/** Before the beginning: fleeting flickers around a single point. */
const flickerFill: Fill = (o, r) => {
  const d = randDir(r), rr = 0.15 + Math.pow(r(), 2) * 3.2;
  o.p = [d[0] * rr, d[1] * rr, d[2] * rr];
  o.size = 0.02 + r() * 0.03;
};

const FLICKER = {
  motion: /* glsl */ `
    float tick = floor(uTime * (4.0 + aSeed.x * 10.0) + aSeed.y * 100.0);
    float on = step(1.0 - 0.02 - uT * 0.14, hash31(vec3(tick, aSeed.z * 91.0, aSeed.w * 17.0)));
    // drawn inward as the tension builds
    p *= 1.0 - uT * uT * 0.75;
    alpha *= on;
    col = mix(vec3(0.7, 0.8, 1.0), vec3(1.0, 0.85, 0.6), aSeed.z);
  `,
};

const HOT_A = new THREE.Color('#fff1d6'), HOT_B = new THREE.Color('#ffc46a');
const MID_A = new THREE.Color('#ff7a1c'), MID_B = new THREE.Color('#d1320c');
const COLD_A = new THREE.Color('#6b1408'), COLD_B = new THREE.Color('#2a0d06');
const tmpA = new THREE.Color(), tmpB = new THREE.Color();

/**
 * Chapters 00–01. A point of light in total darkness, then the hot dense
 * state itself. The camera begins inside the matter, so the expansion is
 * seen from within: everything recedes from everything else.
 */
export default function BigBangScene({ shot }: SceneProps) {
  const dot = useRef<THREE.ShaderMaterial>(null);
  const flick = useRef<THREE.ShaderMaterial>(null);
  const matter = useRef<THREE.ShaderMaterial>(null);
  const neb = useRef<THREE.ShaderMaterial>(null);

  useShot(shot, (t, time) => {
    const s = lin(t, 0, 0.5), tb = lin(t, 0.5, 1);
    const pre = t < 0.5 ? 1 : 0;

    setU(dot.current, 'uIntensity', pre * (0.03 + Math.pow(s, 2.6) * 1.8) * (1 + Math.sin(time * 31) * 0.07 * s));
    setU(dot.current, 'uScale', 0.45 + s * s * 3.2);
    setU(flick.current, 'uFade', pre * ramp(s, 0.2, 0.7));
    setU(flick.current, 'uT', s);

    setU(matter.current, 'uFade', 1 - pre);
    setU(matter.current, 'uA', 0.07 + 0.93 * Math.pow(tb, 0.7));
    setU(matter.current, 'uHeat', 1 - ramp(tb, 0.05, 0.85));

    const k = ramp(tb, 0.0, 0.28), k2 = ramp(tb, 0.3, 0.95);
    setC(neb.current, 'uA', tmpA.lerpColors(HOT_A, MID_A, k).lerp(COLD_A, k2));
    setC(neb.current, 'uB', tmpB.lerpColors(HOT_B, MID_B, k).lerp(COLD_B, k2));
    setC(neb.current, 'uC', tmpA.lerpColors(HOT_A, HOT_B, k).lerp(MID_B, k2));
    setU(neb.current, 'uFade', (1 - pre) * lerp(2.4, 0.6, ramp(tb, 0, 0.45)));
    setU(neb.current, 'uDensity', lerp(1.1, 0.62, ramp(tb, 0.1, 1)));
    setU(neb.current, 'uScale', lerp(0.7, 2.2, ramp(tb, 0, 1)));
  });

  return (
    <>
      <Nebula ref={neb} c="#fff6e0" density={1} scale={1} seed={3} drift={3} />
      <Glow ref={dot} scale={0.5} intensity={0} rays={0.25} />
      <ParticleSystem ref={flick} count={900} seed={5} fill={flickerFill} opts={FLICKER} />
      <ParticleSystem ref={matter} count={42000} seed={2} fill={matterFill} opts={MATTER} />
    </>
  );
}
