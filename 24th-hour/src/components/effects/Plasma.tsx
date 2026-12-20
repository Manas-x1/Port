'use client';

import type { Ref } from 'react';
import type * as THREE from 'three';
import { ParticleSystem, type Fill } from './ParticleSystem';

/**
 * Particles come in groups of eight that share a centre: four nucleons, two
 * electrons and two photons. That lets one system tell the whole story from
 * free particles, to nuclei, to neutral atoms and free-streaming light.
 */
const fill: Fill = (() => {
  let c: [number, number, number] = [0, 0, 0];
  return (o, r, i) => {
    if (i % 8 === 0) c = [(r() - 0.5) * 56, (r() - 0.5) * 56, (r() - 0.5) * 56];
    o.p = [c[0], c[1], c[2]];
    const kind = i % 8 < 4 ? 0 : i % 8 < 6 ? 0.5 : 1;
    o.s[3] = kind;
    o.size = kind === 0 ? 0.11 + r() * 0.05 : kind === 0.5 ? 0.06 : 0.05 + r() * 0.04;
  };
})();

const OPTS = {
  decl: /* glsl */ `
    uniform float uBind, uAtom, uFree, uHeat, uFog;
    vec3 jitter(vec3 q, float sp){ return vec3(vnoise(q + uTime * sp), vnoise(q.yzx - uTime * sp), vnoise(q.zxy + uTime * sp * 0.8 + 9.0)) - 0.5; }
  `,
  motion: /* glsl */ `
    vec3 rnd = aSeed.xyz - 0.5;
    float kind = aSeed.w;
    vec3 box = vec3(56.0);
    vec3 c = mod(p - cameraPosition + box * 0.5, box) - box * 0.5 + cameraPosition;
    float stagger = fract(aSeed.x * 7.3 + position.x * 0.37);
    if (kind < 0.25) {
      // nucleons: free and frantic, then bound into light nuclei
      vec3 freeP = c + rnd * 9.0 + jitter(position + rnd * 40.0, 1.4) * 3.5 * uHeat;
      float b = smoothstep(stagger * 0.6, stagger * 0.6 + 0.4, uBind);
      p = mix(freeP, c + rnd * 0.26, b);
      col = mix(vec3(1.0, 0.5, 0.16), vec3(1.0, 0.86, 0.62), b);
    } else if (kind < 0.75) {
      // electrons: scattering everything, then captured into orbit
      vec3 wild = c + rnd * 14.0 + jitter(position + rnd * 60.0, 2.6) * 9.0;
      float a = uTime * (2.5 + aSeed.x * 3.0) + aSeed.y * 6.283;
      vec3 a1 = normalize(rnd + 0.001), a2 = normalize(cross(a1, vec3(0.3, 1.0, 0.2))), a3 = cross(a1, a2);
      vec3 orbit = c + (a2 * cos(a) + a3 * sin(a)) * 0.7;
      float b = smoothstep(stagger * 0.6, stagger * 0.6 + 0.4, uAtom);
      p = mix(wild, orbit, b);
      col = vec3(0.55, 0.72, 1.0);
    } else {
      // photons: trapped in a random walk, then travelling freely
      vec3 dir = normalize(rnd + 0.001);
      vec3 zig = c + rnd * 10.0 + jitter(position + rnd * 80.0, 3.2) * 10.0;
      vec3 fly = c + dir * (mod(uTime * 7.0 + aSeed.x * 50.0, 50.0) - 25.0);
      p = mix(zig, fly, uFree);
      col = vec3(1.0, 0.92, 0.72);
      size *= 1.0 + uFree;
    }
    float dist = length(p - cameraPosition);
    // while the universe is ionised, light cannot travel far
    alpha *= exp(-dist * uFog) * smoothstep(27.0, 17.0, dist);
  `,
  uniforms: { uBind: { value: 0 }, uAtom: { value: 0 }, uFree: { value: 0 }, uHeat: { value: 1 }, uFog: { value: 0.12 } },
  maxSize: 46,
};

export function PlasmaField({ ref, count = 30000 }: { ref?: Ref<THREE.ShaderMaterial>; count?: number }) {
  return <ParticleSystem ref={ref} count={count - (count % 8)} seed={4} fill={fill} opts={OPTS} />;
}
