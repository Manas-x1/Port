import * as THREE from 'three';
import { G, Q } from '@/lib/animation/state';
import { rng } from '@/lib/animation/math';
import { NOISE } from './glsl';

export interface PointOut {
  p: [number, number, number];
  c: [number, number, number];
  /** four free per-particle values, pre-filled with uniform randoms */
  s: [number, number, number, number];
  size: number;
}

/**
 * Builds a point-cloud geometry. `fill` is called once per particle with a
 * deterministic random generator; counts scale with the quality tier.
 */
export function pointsGeo(count: number, seed: number, fill: (o: PointOut, r: () => number, i: number, n: number) => void) {
  const n = Math.max(8, Math.floor(count * Q.mult));
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), sd = new Float32Array(n * 4), size = new Float32Array(n);
  const r = rng(seed);
  const o: PointOut = { p: [0, 0, 0], c: [1, 1, 1], s: [0, 0, 0, 0], size: 1 };
  for (let i = 0; i < n; i++) {
    o.s[0] = r(); o.s[1] = r(); o.s[2] = r(); o.s[3] = r();
    o.size = 1; o.c[0] = o.c[1] = o.c[2] = 1;
    fill(o, r, i, n);
    pos.set(o.p, i * 3); col.set(o.c, i * 3); sd.set(o.s, i * 4); size[i] = o.size;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  g.setAttribute('aSeed', new THREE.BufferAttribute(sd, 4));
  g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  return g;
}

export interface PointsMatOpts {
  /** GLSL that may modify `p`, `col`, `size`, `alpha` */
  motion?: string;
  /** extra vertex declarations (uniforms, functions) */
  decl?: string;
  /** GLSL that may modify `a` and `col`, given `c` (centred coord) and `d` (radius 0..0.5) */
  frag?: string;
  fragDecl?: string;
  uniforms?: Record<string, THREE.IUniform>;
  blending?: THREE.Blending;
  depthTest?: boolean;
  maxSize?: number;
}

/** GPU particle material: all motion happens in the vertex shader. */
export function pointsMat(o: PointsMatOpts = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: G.uTime, uPx: G.uPx, uT: { value: 0 }, uFade: { value: 1 }, uSize: { value: 1 }, ...(o.uniforms ? THREE.UniformsUtils.clone(o.uniforms) : {}) },
    vertexShader: /* glsl */ `
      uniform float uTime, uT, uSize, uPx, uFade;
      attribute vec4 aSeed; attribute float aSize; attribute vec3 aColor;
      varying vec3 vColor; varying float vAlpha; varying vec4 vSeed;
      ${NOISE}
      ${o.decl ?? ''}
      void main(){
        vec3 p = position; vec3 col = aColor; float size = aSize; float alpha = 1.0;
        ${o.motion ?? ''}
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float px = size * uSize * uPx / max(-mv.z, 0.05);
        // sub-pixel points dim instead of flickering
        alpha *= clamp(px, 0.0, 1.0);
        gl_PointSize = clamp(px, 1.0, ${(o.maxSize ?? 220).toFixed(1)});
        vColor = col; vAlpha = alpha * uFade; vSeed = aSeed;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime, uT;
      varying vec3 vColor; varying float vAlpha; varying vec4 vSeed;
      ${o.fragDecl ?? ''}
      void main(){
        vec2 c = gl_PointCoord - 0.5; float d = length(c);
        if (d > 0.5 || vAlpha < 0.002) discard;
        vec3 col = vColor;
        float a = smoothstep(0.5, 0.0, d); a *= a;
        ${o.frag ?? ''}
        gl_FragColor = vec4(col, a * vAlpha);
      }`,
    transparent: true,
    depthWrite: false,
    depthTest: o.depthTest ?? true,
    blending: o.blending ?? THREE.AdditiveBlending,
  });
}

/** small colour helper: hex → linear rgb triple */
export function rgb(hex: string): [number, number, number] {
  const c = new THREE.Color(hex);
  return [c.r, c.g, c.b];
}

export const vec3u = (hex: string) => ({ value: new THREE.Color(hex) });
