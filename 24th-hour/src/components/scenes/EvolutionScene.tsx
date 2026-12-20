'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { G, Q } from '@/lib/animation/state';
import { lerp, ramp, rng } from '@/lib/animation/math';
import { ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { MarineSnow, Underwater, type WaterHandle } from '@/components/effects/Underwater';

/**
 * Five kinds of life share one particle system. Each kind has a time of first
 * appearance, and none of them ever disappears: the microbes that came first
 * are still there, in the majority, at the end.
 */
const lifeFill: Fill = (o, r) => {
  o.p = [(r() - 0.5) * 60, -13 + r() * 22, (r() - 0.5) * 60];
  const k = r();
  let cls: number, birth: number;
  if (k < 0.55) { cls = 0; birth = 0.03 + r() * 0.3; o.size = 0.12 + r() * 0.14; o.c = [0.75, 0.8, 0.62]; }
  else if (k < 0.77) { cls = 1; birth = 0.26 + r() * 0.2; o.size = 0.15 + r() * 0.16; o.c = [0.25, 0.95, 0.5]; }
  else if (k < 0.85) { cls = 2; birth = 0.32 + r() * 0.2; o.size = 0.1 + r() * 0.22; o.c = [0.75, 0.95, 1.0]; }
  else if (k < 0.95) { cls = 3; birth = 0.5 + r() * 0.14; o.size = 0.6 + r() * 0.6; o.c = [0.45, 0.85, 0.95]; }
  else { cls = 4; birth = 0.64 + r() * 0.14; o.size = 1.0 + r() * 0.9; o.c = [0.95, 0.7, 0.85]; }
  o.s[2] = cls / 4;
  o.s[1] = birth;
};

const LIFE = {
  motion: /* glsl */ `
    float cls = floor(aSeed.z * 4.0 + 0.5);
    float born = smoothstep(aSeed.y, aSeed.y + 0.05, uT);
    vec3 dr = vec3(vnoise(position * 0.2 + uTime * 0.12), vnoise(position.yzx * 0.2 - uTime * 0.1), vnoise(position.zxy * 0.2 + uTime * 0.09)) - 0.5;
    p += dr * (cls < 2.5 ? 3.0 : 1.6);
    if (cls > 1.5 && cls < 2.5) {
      // oxygen bubbles rise
      p.y = mod(p.y + uTime * (0.8 + aSeed.x) + 13.0, 22.0) - 13.0;
      p.x += sin(uTime * 2.0 + aSeed.w * 20.0) * 0.15;
    }
    p.xz = mod(p.xz - cameraPosition.xz + 30.0, 60.0) - 30.0 + cameraPosition.xz;
    float dist = length(p - cameraPosition);
    alpha *= born * smoothstep(30.0, 18.0, dist) * smoothstep(0.3, 1.6, dist) * (cls > 2.5 ? 0.8 : 0.6);
    size *= mix(0.3, 1.0, born) * (1.0 + 0.08 * sin(uTime * 1.5 + aSeed.w * 30.0));
  `,
  frag: /* glsl */ `
    float cls = floor(vSeed.z * 4.0 + 0.5);
    if (cls < 1.5) {
      // prokaryote: a membrane and little else
      a = smoothstep(0.5, 0.42, d) * (0.3 + 0.7 * smoothstep(0.28, 0.45, d)) + smoothstep(0.2, 0.0, d) * 0.4;
    } else if (cls < 2.5) {
      a = smoothstep(0.5, 0.46, d) * smoothstep(0.34, 0.47, d) * 0.9 + smoothstep(0.1, 0.0, length(c - vec2(-0.15, -0.18))) * 0.8;
    } else if (cls < 3.5) {
      // eukaryote: membrane, nucleus, organelles
      float mem = smoothstep(0.5, 0.46, d) * smoothstep(0.38, 0.47, d);
      float nuc = smoothstep(0.16, 0.1, length(c - vec2(0.06, 0.04)));
      float org = smoothstep(0.05, 0.02, length(c - vec2(-0.2, 0.12))) + smoothstep(0.04, 0.02, length(c - vec2(0.1, -0.24))) + smoothstep(0.04, 0.02, length(c - vec2(-0.12, -0.2)));
      a = mem + smoothstep(0.47, 0.3, d) * 0.2 + nuc * 0.6 + org * 0.5;
      col = mix(col, vec3(1.0, 0.9, 0.6), nuc * 0.6);
    } else {
      // colony: several cells sharing walls
      float s = smoothstep(0.17, 0.14, d) * smoothstep(0.07, 0.15, d) + smoothstep(0.05, 0.0, d) * 0.5;
      for (int i = 0; i < 6; i++) {
        float an = float(i) * 1.0472 + vSeed.x * 6.0;
        float dd = length(c - vec2(cos(an), sin(an)) * 0.29);
        s += smoothstep(0.17, 0.14, dd) * smoothstep(0.07, 0.15, dd) + smoothstep(0.05, 0.0, dd) * 0.5;
      }
      a = s;
    }
    a = clamp(a, 0.0, 1.0);
  `,
  maxSize: 160,
};

/** Soft-bodied fronds rooted on the seabed: the first large living things. */
function useFronds(haze: { value: THREE.Color }) {
  return useMemo(() => {
    const n = Math.floor(190 * Q.mult) + 20;
    const r = rng(41);
    const base = new THREE.PlaneGeometry(1, 1, 1, 10);
    base.translate(0, 0.5, 0);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.getAttribute('position'));
    geo.setAttribute('uv', base.getAttribute('uv'));
    const info = new Float32Array(n * 4), at = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      // leave a corridor for the camera
      const x = (r() - 0.5) * 84;
      at.set([x + Math.sign(x) * 7, -15.6, -8 - r() * 70, r() * 6.28], i * 4);
      info.set([0.9 + r() * 1.4, 3 + r() * 4, 0.6 + r() * 0.28, r()], i * 4);
    }
    geo.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 4));
    geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4));
    geo.instanceCount = n;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: G.uTime, uT: { value: 0 }, uHaze: haze },
      vertexShader: /* glsl */ `
        uniform float uTime, uT; attribute vec4 aAt, aInfo; varying vec2 vUv; varying float vHue; varying vec3 vW;
        void main(){
          vUv = uv; vHue = aInfo.w;
          float g = smoothstep(aInfo.z, aInfo.z + 0.12, uT);
          vec3 p = position * vec3(aInfo.x, aInfo.y * g, 1.0);
          p.x += sin(uTime * 0.7 + aAt.w * 9.0 + p.y * 0.45) * 0.1 * p.y;
          float c = cos(aAt.w), s = sin(aAt.w);
          vW = aAt.xyz + vec3(p.x * c, p.y, p.x * s);
          gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uHaze; varying vec2 vUv; varying float vHue; varying vec3 vW;
        void main(){
          float w = sin(vUv.y * 3.14159) * (0.5 - vUv.y * 0.12);
          float x = abs(vUv.x - 0.5);
          if (x > w || vUv.y < 0.02) discard;
          // quilted ribs, like the Ediacaran rangeomorphs
          float rib = 0.55 + 0.45 * sin((vUv.y * 16.0 - x * 12.0) * 3.14159);
          vec3 col = mix(vec3(0.3, 0.1, 0.14), vec3(0.08, 0.2, 0.14), vHue) * rib * (0.35 + 0.65 * vUv.y);
          col *= smoothstep(0.0, 0.5, w - x) * 0.6 + 0.4;
          gl_FragColor = vec4(mix(col, uHaze, 1.0 - exp(-length(vW - cameraPosition) * 0.045)), 1.0);
        }`,
      side: THREE.DoubleSide,
    });
    return { geo, mat };
  }, [haze]);
}

/** Swimming, segmented animals: the Cambrian. */
function useSwimmers(haze: { value: THREE.Color }) {
  return useMemo(() => {
    const n = Math.floor(70 * Q.mult) + 14;
    const r = rng(43);
    const base = new THREE.SphereGeometry(1, 18, 10);
    base.scale(1, 0.26, 0.5);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index;
    geo.setAttribute('position', base.getAttribute('position'));
    geo.setAttribute('normal', base.getAttribute('normal'));
    const orb = new Float32Array(n * 4), info = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) {
      orb.set([(r() - 0.5) * 50, -12 + r() * 12, -14 - r() * 50, 3 + r() * 9], i * 4);
      info.set([r(), (0.12 + r() * 0.22) * (r() < 0.5 ? -1 : 1), 0.35 + Math.pow(r(), 2) * 1.1, r()], i * 4);
    }
    geo.setAttribute('aOrb', new THREE.InstancedBufferAttribute(orb, 4));
    geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4));
    geo.instanceCount = n;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: G.uTime, uT: { value: 0 }, uHaze: haze },
      vertexShader: /* glsl */ `
        uniform float uTime, uT; attribute vec4 aOrb, aInfo; varying vec3 vObj, vN, vW; varying float vHue;
        void main(){
          vHue = aInfo.w; vObj = position;
          float ang = uTime * aInfo.y + aInfo.x * 6.283;
          vec3 centre = aOrb.xyz + vec3(cos(ang), 0.0, sin(ang)) * aOrb.w;
          centre.y += sin(uTime * 0.6 + aInfo.x * 20.0) * 0.5;
          vec3 fwd = vec3(-sin(ang), 0.0, cos(ang)) * sign(aInfo.y);
          vec3 right = vec3(fwd.z, 0.0, -fwd.x);
          vec3 q = position;
          // the body undulates, most strongly at the tail
          q.y += sin(q.x * 3.0 - uTime * 5.0 + aInfo.x * 10.0) * 0.12 * (1.0 - q.x);
          float g = aInfo.z * smoothstep(0.8 + aInfo.x * 0.1, 0.9 + aInfo.x * 0.1, uT);
          vW = centre + (fwd * q.x + vec3(0.0, 1.0, 0.0) * q.y + right * q.z) * g;
          vN = normalize(fwd * normal.x + vec3(0.0, 1.0, 0.0) * normal.y * 3.0 + right * normal.z * 2.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uHaze; varying vec3 vObj, vN, vW; varying float vHue;
        void main(){
          float seg = 0.6 + 0.4 * smoothstep(-0.3, 0.3, sin(vObj.x * 24.0));
          vec3 col = mix(vec3(0.36, 0.09, 0.03), vec3(0.04, 0.2, 0.22), vHue) * seg;
          col *= 0.3 + 0.7 * max(normalize(vN).y * 0.5 + 0.5, 0.0);
          gl_FragColor = vec4(mix(col, uHaze, 1.0 - exp(-length(vW - cameraPosition) * 0.045)), 1.0);
        }`,
    });
    return { geo, mat };
  }, [haze]);
}

const DEEP_A = new THREE.Color('#03130f'), DEEP_B = new THREE.Color('#01101c');
const SHAL_A = new THREE.Color('#1f6a56'), SHAL_B = new THREE.Color('#0d5d75'), SHAL_C = new THREE.Color('#1789a2');
const LIGHT_A = new THREE.Color('#d2e6b4'), LIGHT_B = new THREE.Color('#bfeee0');

/**
 * Chapter 07. Three billion years in one body of water: single cells,
 * photosynthesis and oxygen, complex cells, colonies, fronds and finally
 * animals. Complexity accumulates; nothing is replaced.
 */
export default function EvolutionScene({ shot }: SceneProps) {
  const water = useRef<WaterHandle>(null);
  const snow = useRef<THREE.ShaderMaterial>(null);
  const life = useRef<THREE.ShaderMaterial>(null);
  const haze = useMemo(() => ({ value: new THREE.Color('#0a3a44') }), []);
  const fronds = useFronds(haze);
  const swimmers = useSwimmers(haze);

  useShot(shot, (t) => {
    const w = water.current;
    if (w) {
      // oxygen clears the iron-green ocean to blue
      const ox = ramp(t, 0.3, 0.55);
      w.deep.lerpColors(DEEP_A, DEEP_B, ox);
      w.shallow.lerpColors(SHAL_A, SHAL_B, ox).lerp(SHAL_C, ramp(t, 0.75, 1));
      w.light.lerpColors(LIGHT_A, LIGHT_B, ox);
      w.sky.uniforms.uDepth.value = lerp(0.6, 0.0, ramp(t, 0.0, 0.5));
      w.sky.uniforms.uRays.value = lerp(0.3, 1.1, ramp(t, 0.1, 0.8));
      haze.value.copy(w.deep).lerp(w.shallow, 0.22);
    }
    setU(snow.current, 'uFade', 0.6);
    setU(life.current, 'uT', t);
    fronds.mat.uniforms.uT.value = t;
    swimmers.mat.uniforms.uT.value = t;
  });

  return (
    <>
      <Underwater ref={water} />
      <MarineSnow ref={snow} count={1800} />
      <ParticleSystem ref={life} count={5200} seed={29} fill={lifeFill} opts={LIFE} />
      <mesh geometry={fronds.geo} material={fronds.mat} frustumCulled={false} />
      <mesh geometry={swimmers.geo} material={swimmers.mat} frustumCulled={false} />
    </>
  );
}
