'use client';

import { useImperativeHandle, useMemo, type Ref } from 'react';
import * as THREE from 'three';
import { G } from '@/lib/animation/state';
import { NOISE, SKY_VERT } from '@/lib/three/glsl';
import { ParticleSystem, type Fill } from './ParticleSystem';

export interface WaterHandle {
  sky: THREE.ShaderMaterial;
  bed: THREE.ShaderMaterial;
  /** shared colours: change once, both layers follow */
  deep: THREE.Color;
  shallow: THREE.Color;
  light: THREE.Color;
}

/**
 * The water column: a gradient from the bright surface to the dark below,
 * shafts of sunlight, and a caustic-lit seabed that dissolves into the haze.
 */
export function Underwater({ ref, bedY = -14 }: { ref?: Ref<WaterHandle>; bedY?: number }) {
  const h = useMemo(() => {
    const deep = new THREE.Color('#01101c'), shallow = new THREE.Color('#0d5d75'), light = new THREE.Color('#bfeee0');
    const shared = { uDeep: { value: deep }, uShallow: { value: shallow }, uLight: { value: light }, uTime: G.uTime, uDepth: { value: 0 }, uRays: { value: 1 } };
    const sky = new THREE.ShaderMaterial({
      uniforms: shared,
      vertexShader: SKY_VERT,
      fragmentShader: /* glsl */ `
        uniform vec3 uDeep, uShallow, uLight; uniform float uTime, uDepth, uRays; varying vec3 vDir;
        ${NOISE}
        void main(){
          vec3 d = normalize(vDir); float up = d.y * 0.5 + 0.5;
          vec3 col = mix(uDeep, uShallow, pow(up, 2.0));
          col += uLight * pow(max(d.y, 0.0), 5.0) * 0.9;
          // light shafts: noise stretched along the direction to the surface
          vec2 uv = d.xz / max(d.y + 0.25, 0.12);
          float r = fbm3(vec3(uv * 1.4 + vec2(uTime * 0.02, 0.0), uTime * 0.06));
          float r2 = fbm3(vec3(uv * 4.0 - vec2(0.0, uTime * 0.03), uTime * 0.09 + 4.0));
          float rays = pow(r * 0.7 + r2 * 0.5, 4.0) * smoothstep(-0.25, 0.6, d.y);
          col += uLight * rays * 1.6 * uRays;
          col = mix(col, uDeep * 0.25, uDepth);
          gl_FragColor = vec4(col, 1.0);
        }`,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const bed = new THREE.ShaderMaterial({
      uniforms: { ...shared, uSand: { value: new THREE.Color('#5d6a5c') } },
      vertexShader: /* glsl */ `
        varying vec3 vW;
        ${NOISE}
        void main(){
          vec3 p = position;
          p.z += (fbm3(vec3(p.xy * 0.06, 1.0)) - 0.45) * 3.0;
          vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uDeep, uShallow, uLight, uSand; uniform float uTime, uDepth, uRays; varying vec3 vW;
        ${NOISE}
        void main(){
          float t = uTime * 0.25;
          vec2 q = vW.xz * 0.35;
          float c = fbm3(vec3(q + vec2(t * 0.3, 0.0), t * 0.4));
          float c2 = fbm3(vec3(q * 1.7 - vec2(0.0, t * 0.25), t * 0.3 + 5.0));
          float ca = pow(1.0 - abs(c - c2) * 2.4, 6.0);
          vec3 col = uSand * (0.35 + 0.4 * fbm3(vW * 0.5)) + uLight * ca * 0.35 * uRays;
          float dist = length(vW - cameraPosition);
          vec3 haze = mix(uDeep, uShallow, 0.22);
          col = mix(col, haze, 1.0 - exp(-dist * 0.045));
          col = mix(col, uDeep * 0.25, uDepth);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    return { sky, bed, deep, shallow, light } as WaterHandle;
  }, []);
  useImperativeHandle(ref, () => h, [h]);
  return (
    <>
      <mesh material={h.sky} frustumCulled={false} renderOrder={-10}>
        <sphereGeometry args={[1, 32, 16]} />
      </mesh>
      <mesh material={h.bed} rotation-x={-Math.PI / 2} position-y={bedY}>
        <planeGeometry args={[400, 400, 96, 96]} />
      </mesh>
    </>
  );
}

const snowFill: Fill = (o, r) => {
  o.p = [(r() - 0.5) * 70, (r() - 0.5) * 40, (r() - 0.5) * 70];
  o.size = 0.03 + r() * 0.07;
  const b = 0.25 + r() * 0.5;
  o.c = [0.7 * b, 0.95 * b, 0.9 * b];
};

const SNOW_OPTS = {
  motion: /* glsl */ `
    // drift, wrapped into a box that travels with the camera
    p.y -= uTime * (0.12 + aSeed.x * 0.2);
    p.x += sin(uTime * 0.3 + aSeed.y * 30.0) * 0.6;
    p.z += cos(uTime * 0.25 + aSeed.z * 30.0) * 0.6;
    vec3 box = vec3(70.0, 40.0, 70.0);
    p = mod(p - cameraPosition + box * 0.5, box) - box * 0.5 + cameraPosition;
    alpha *= smoothstep(35.0, 20.0, length(p - cameraPosition)) * (0.5 + 0.5 * sin(uTime + aSeed.w * 20.0));
  `,
  maxSize: 24,
};

/** Suspended particles: without them the water has no sense of scale or motion. */
export function MarineSnow({ ref, count = 2600 }: { ref?: Ref<THREE.ShaderMaterial>; count?: number }) {
  return <ParticleSystem ref={ref} count={count} seed={21} fill={snowFill} opts={SNOW_OPTS} />;
}
