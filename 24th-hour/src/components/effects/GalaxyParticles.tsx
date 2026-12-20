'use client';

import { useImperativeHandle, useMemo, type Ref } from 'react';
import * as THREE from 'three';
import { G, Q } from '@/lib/animation/state';
import { gauss, randDir, rng } from '@/lib/animation/math';
import { NOISE } from '@/lib/three/glsl';
import { ParticleSystem, type Fill } from './ParticleSystem';

/** s.z encodes the stellar population: 0 bulge, 0.33 old disc, 0.66 young blue, 1 star-forming */
const makeFill = (radius: number, arms: number): Fill => (o, r) => {
  const k = r();
  if (k < 0.2) {
    // central bulge: old, golden stars
    const d = randDir(r), rr = Math.abs(gauss(r)) * radius * 0.09;
    o.p = [d[0] * rr, d[1] * rr * 0.65, d[2] * rr];
    const b = 0.5 + 0.5 * r();
    o.c = [1.0 * b, 0.8 * b, 0.52 * b];
    o.s[2] = 0;
    o.size = 0.6 + r() * 0.9;
  } else {
    const rr = radius * (0.08 + Math.pow(r(), 0.75) * 0.92);
    const arm = Math.floor(r() * arms);
    const spread = gauss(r) * 0.28 * (1 - rr / radius * 0.4);
    const a = (arm / arms) * 6.28318 + Math.log(rr / radius + 0.08) * 2.1 + spread;
    const y = gauss(r) * radius * 0.012 * (1 + (1 - rr / radius));
    o.p = [Math.cos(a) * rr, y, Math.sin(a) * rr];
    const inArm = Math.abs(spread) < 0.16;
    if (k > 0.94 && inArm) {
      o.c = [1.0, 0.3, 0.45]; o.s[2] = 1; o.size = 1.6 + r() * 1.6;
    } else if (k > 0.58 && inArm) {
      const b = 0.55 + 0.45 * r();
      o.c = [0.55 * b, 0.72 * b, 1.0 * b]; o.s[2] = 0.66; o.size = 0.6 + r() * 1.1;
    } else {
      const b = 0.3 + 0.5 * r();
      o.c = [1.0 * b, 0.84 * b, 0.66 * b]; o.s[2] = 0.33; o.size = 0.45 + r() * 0.7;
    }
  }
  o.s[0] = Math.hypot(o.p[0], o.p[2]) / radius;
};

const OPTS = {
  decl: /* glsl */ `uniform float uSpin, uAge, uDissolve;`,
  motion: /* glsl */ `
    float kind = aSeed.z;
    // differential rotation: the inner disc laps the outer
    p.xz = rot2(uTime * uSpin / (0.25 + aSeed.x * 2.2)) * p.xz;
    // ageing: the bright, massive populations die first; red dwarfs linger
    float die = kind > 0.9 ? smoothstep(0.0, 0.22, uAge)
              : kind > 0.5 ? smoothstep(0.08, 0.45, uAge)
              : kind > 0.2 ? smoothstep(0.3, 0.75 + aSeed.y * 0.2, uAge)
              : smoothstep(0.4, 0.85 + aSeed.y * 0.15, uAge);
    col = mix(col, vec3(0.85, 0.2, 0.06) * (0.35 + aSeed.w * 0.4), smoothstep(0.15, 0.7, uAge));
    // a few remnants survive as cooling white dwarfs
    float remnant = step(0.93, aSeed.w);
    col = mix(col, vec3(0.6, 0.66, 0.8) * 0.5, remnant * smoothstep(0.6, 0.95, uAge));
    alpha *= 1.0 - die * (1.0 - remnant * 0.5);
    // rare collisions between dead stars: brief flares
    float cyc = uTime * 0.07 + aSeed.y * 37.0;
    float flare = step(0.997, aSeed.x * 0.3 + aSeed.w * 0.7) * smoothstep(0.92, 1.0, fract(cyc)) * smoothstep(0.5, 0.9, uAge);
    col += vec3(1.0, 0.9, 0.8) * flare * 6.0; alpha += flare; size *= 1.0 + flare * 4.0;
    // evaporation: remnants are flung out of the galaxy
    vec3 dir = normalize(p + (aSeed.xyw - 0.5) * 40.0);
    p += dir * uDissolve * (30.0 + 160.0 * aSeed.y);
    alpha *= 1.0 - uDissolve * (0.55 + 0.45 * aSeed.x);
    // tens of thousands of additive points: each one must be faint
    alpha *= kind < 0.2 ? 0.08 : 0.19;
  `,
  uniforms: { uSpin: { value: 0.02 }, uAge: { value: 0 }, uDissolve: { value: 0 } },
  maxSize: 40,
};

interface Props {
  ref?: Ref<THREE.ShaderMaterial>;
  count?: number;
  radius?: number;
  arms?: number;
  seed?: number;
}

/** A spiral galaxy as a particle distribution with stellar populations. */
export function GalaxyParticles({ ref, count = 60000, radius = 40, arms = 4, seed = 11 }: Props) {
  const fill = useMemo(() => makeFill(radius, arms), [radius, arms]);
  return <ParticleSystem ref={ref} count={count} seed={seed} fill={fill} opts={OPTS} />;
}

interface FieldProps {
  ref?: Ref<THREE.ShaderMaterial>;
  count?: number;
  extent?: [number, number, number];
  seed?: number;
}

/**
 * Hundreds of distant galaxies drawn as instanced discs, each shaded
 * procedurally as a spiral or an elliptical. One draw call.
 */
export function GalaxyField({ ref, count = 700, extent = [500, 260, 900], seed = 3 }: FieldProps) {
  const { geo, mat, n } = useMemo(() => {
    const n = Math.floor(count * (Q.tier === 'high' ? 1 : 0.6));
    const r = rng(seed);
    const geo = new THREE.InstancedBufferGeometry();
    const plane = new THREE.PlaneGeometry(1, 1);
    geo.index = plane.index;
    geo.setAttribute('position', plane.getAttribute('position'));
    geo.setAttribute('uv', plane.getAttribute('uv'));
    const info = new Float32Array(n * 4);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const mats = new Float32Array(n * 16);
    // cluster centres give the field a web-like, clumpy structure
    const centres = Array.from({ length: 22 }, () => [(r() - 0.5) * extent[0], (r() - 0.5) * extent[1], (r() - 0.5) * extent[2]]);
    for (let i = 0; i < n; i++) {
      if (r() < 0.62) {
        const c = centres[Math.floor(r() * centres.length)];
        const sp = 16 + r() * 34;
        p.set(c[0] + gauss(r) * sp, c[1] + gauss(r) * sp * 0.7, c[2] + gauss(r) * sp);
      } else {
        p.set((r() - 0.5) * extent[0], (r() - 0.5) * extent[1], (r() - 0.5) * extent[2]);
      }
      e.set(r() * 6.28, r() * 6.28, r() * 6.28);
      q.setFromEuler(e);
      const sc = 5 + Math.pow(r(), 3) * 26;
      s.set(sc, sc, sc);
      m.compose(p, q, s);
      m.toArray(mats, i * 16);
      info.set([r(), r(), r(), r()], i * 4);
    }
    geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4));
    geo.setAttribute('aMat', new THREE.InstancedBufferAttribute(mats, 16));
    geo.instanceCount = n;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: G.uTime, uFade: { value: 1 }, uRed: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute mat4 aMat; attribute vec4 aInfo; varying vec2 vUv; varying vec4 vInfo; varying float vDist;
        void main(){
          vUv = uv * 2.0 - 1.0; vInfo = aInfo;
          vec4 mv = modelViewMatrix * aMat * vec4(position, 1.0);
          vDist = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uTime, uFade, uRed; varying vec2 vUv; varying vec4 vInfo; varying float vDist;
        ${NOISE}
        void main(){
          float r = length(vUv);
          if (r > 1.0) discard;
          float ang = atan(vUv.y, vUv.x);
          float core = exp(-r * r * 26.0);
          float spiral = step(0.35, vInfo.y);
          float arms = floor(2.0 + vInfo.z * 3.0);
          float sw = cos(ang * arms - log(r + 0.03) * (3.5 + vInfo.w * 3.0) + vInfo.x * 6.28);
          float disc = exp(-r * 3.6) * (0.3 + 0.7 * pow(0.5 + 0.5 * sw, 2.0));
          float ell = exp(-r * 5.0) * 0.8;
          float lum = core * 1.6 + mix(ell, disc, spiral);
          vec3 warm = vec3(1.0, 0.82, 0.58), cool = vec3(0.6, 0.74, 1.0);
          vec3 col = mix(warm, mix(warm, cool, smoothstep(0.1, 0.6, r)), spiral);
          col = mix(col, vec3(1.0, 0.35, 0.18), uRed);
          float a = lum * smoothstep(1.0, 0.7, r) * uFade;
          // keep very close ones from blowing out
          a *= smoothstep(4.0, 30.0, vDist) * (0.55 + vInfo.x * 0.6);
          gl_FragColor = vec4(col * a, 1.0);
        }`,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    return { geo, mat, n };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useImperativeHandle(ref, () => mat, [mat]);
  void n;
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
}
