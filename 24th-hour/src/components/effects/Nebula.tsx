'use client';

import { useEffect, useImperativeHandle, useMemo, type Ref } from 'react';
import * as THREE from 'three';
import { G } from '@/lib/animation/state';
import { NOISE, SKY_VERT } from '@/lib/three/glsl';

interface Props {
  ref?: Ref<THREE.ShaderMaterial>;
  a?: string;
  b?: string;
  c?: string;
  density?: number;
  scale?: number;
  seed?: number;
  drift?: number;
}

const SKY_GEO = new THREE.SphereGeometry(1, 32, 16);

/**
 * Procedural gas: domain-warped fractal noise painted on a sky dome. It is a
 * backdrop rather than true volumetrics, but layered with particles it reads
 * as depth.
 */
export function Nebula({ ref, a = '#1a2350', b = '#5a3a70', c = '#ffd9a0', density = 0.5, scale = 1.6, seed = 0, drift = 1 }: Props) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uA: { value: new THREE.Color(a) },
          uB: { value: new THREE.Color(b) },
          uC: { value: new THREE.Color(c) },
          uDensity: { value: density },
          uScale: { value: scale },
          uSeed: { value: seed },
          uDrift: { value: drift },
          uFade: { value: 1 },
          uTime: G.uTime,
        },
        vertexShader: SKY_VERT,
        fragmentShader: /* glsl */ `
          uniform vec3 uA, uB, uC; uniform float uDensity, uScale, uFade, uTime, uSeed, uDrift;
          varying vec3 vDir;
          ${NOISE}
          void main(){
            if (uFade < 0.002) discard;
            vec3 d = normalize(vDir); float t = uTime * 0.012 * uDrift;
            vec3 q = d * uScale + uSeed;
            float w = fbm3(q * 0.8 + vec3(t, -t, t * 0.5));
            float n = fbm(q + w * 1.6 + vec3(-t, t, 0.0));
            float n2 = fbm3(q * 2.6 - w * 0.8 + 11.0);
            float m = smoothstep(0.95 - uDensity * 0.75, 1.2 - uDensity * 0.6, n + n2 * 0.5);
            vec3 col = mix(uA, uB, smoothstep(0.25, 0.75, n2)) * m;
            col += uC * pow(m, 3.0) * smoothstep(0.42, 0.8, w);
            gl_FragColor = vec4(col * uFade, 1.0);
          }`,
        side: THREE.BackSide,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );
  useImperativeHandle(ref, () => mat, [mat]);
  useEffect(() => () => mat.dispose(), [mat]);
  return <mesh geometry={SKY_GEO} material={mat} frustumCulled={false} renderOrder={-10} dispose={null} />;
}
