'use client';

import { useEffect, useImperativeHandle, useMemo, type Ref } from 'react';
import * as THREE from 'three';
import { G } from '@/lib/animation/state';
import { pointsGeo, pointsMat, type PointOut, type PointsMatOpts } from '@/lib/three/points';

export type Fill = (o: PointOut, r: () => number, i: number, n: number) => void;

interface Props {
  ref?: Ref<THREE.ShaderMaterial>;
  count: number;
  seed?: number;
  fill: Fill;
  opts?: PointsMatOpts;
  order?: number;
}

/**
 * A GPU particle system: positions are generated once, then every frame of
 * motion is computed in the vertex shader from time and timeline uniforms.
 */
export function ParticleSystem({ ref, count, seed = 1, fill, opts, order = 0 }: Props) {
  const geo = useMemo(() => pointsGeo(count, seed, fill), []); // eslint-disable-line react-hooks/exhaustive-deps
  const mat = useMemo(() => pointsMat(opts), []); // eslint-disable-line react-hooks/exhaustive-deps
  useImperativeHandle(ref, () => mat, [mat]);
  return <points geometry={geo} material={mat} frustumCulled={false} renderOrder={order} />;
}

/** null-safe uniform setter for refs that may not be attached yet */
export function setU(m: THREE.ShaderMaterial | null | undefined, key: string, v: number) {
  if (m) m.uniforms[key].value = v;
}

export function setC(m: THREE.ShaderMaterial | null | undefined, key: string, a: THREE.Color, b?: THREE.Color, t = 0) {
  if (!m) return;
  const c = m.uniforms[key].value as THREE.Color;
  if (b) c.lerpColors(a, b, t);
  else c.copy(a);
}

interface GlowProps {
  ref?: Ref<THREE.ShaderMaterial>;
  color?: string;
  scale?: number;
  intensity?: number;
  rays?: number;
  position?: [number, number, number];
  order?: number;
}

const GLOW_GEO = new THREE.PlaneGeometry(1, 1);

/** Camera-facing glow with optional diffraction spikes: stars, embers, flares. */
export function Glow({ ref, color = '#ffffff', scale = 1, intensity = 1, rays = 0, position, order = 2 }: GlowProps) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(color) },
          uScale: { value: scale },
          uIntensity: { value: intensity },
          uRays: { value: rays },
          uTime: G.uTime,
        },
        vertexShader: /* glsl */ `
          uniform float uScale; varying vec2 vUv;
          void main(){
            vUv = position.xy * 2.0;
            vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            mv.xy += position.xy * uScale;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor; uniform float uIntensity, uRays, uTime; varying vec2 vUv;
          void main(){
            float d = length(vUv);
            if (d > 1.0) discard;
            float g = pow(1.0 - d, 3.0) * 0.5 + exp(-d * d * 90.0) * 2.2 + 0.012 / (d * d + 0.012) * 0.22;
            vec2 a = abs(vUv);
            float sp = exp(-a.y * 70.0) * exp(-a.x * 3.0) + exp(-a.x * 70.0) * exp(-a.y * 3.0);
            g += sp * uRays * (0.9 + 0.1 * sin(uTime * 3.0));
            g *= smoothstep(1.0, 0.6, d);
            gl_FragColor = vec4(uColor * g * uIntensity, 1.0);
          }`,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );
  useImperativeHandle(ref, () => mat, [mat]);
  useEffect(() => () => mat.dispose(), [mat]);
  return <mesh geometry={GLOW_GEO} material={mat} position={position} frustumCulled={false} renderOrder={order} dispose={null} />;
}
