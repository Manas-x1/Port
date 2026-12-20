'use client';

import { useEffect, useImperativeHandle, useMemo, type Ref } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { G, Q } from '@/lib/animation/state';
import { NOISE } from '@/lib/three/glsl';

const QUAD = new THREE.PlaneGeometry(2, 2);

/**
 * A black hole drawn by bending light. For every pixel a ray is marched
 * through a simplified Schwarzschild field: rays that fall inside the event
 * horizon stay black, the rest pick up the accretion disc (seen above, below
 * and around the hole, as lensing predicts) and a distorted background sky.
 * Physically inspired, not a full general-relativistic render.
 */
export function GravitationalLensing({ ref }: { ref?: Ref<THREE.ShaderMaterial> }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        defines: Q.tier === 'high' ? { STEPS: 120, STEP: '0.09' } : { STEPS: 84, STEP: '0.12' },
        uniforms: {
          uTime: G.uTime,
          uInvProj: { value: new THREE.Matrix4() },
          uCamWorld: { value: new THREE.Matrix4() },
          uRs: { value: 1 },
          uDisk: { value: 1 },
          uStars: { value: 0.5 },
          uFade: { value: 1 },
          uTilt: { value: 0.18 },
          uRing: { value: 0.12 },
        },
        vertexShader: /* glsl */ `
          uniform mat4 uInvProj, uCamWorld; varying vec3 vDir;
          void main(){
            vec4 v = uInvProj * vec4(position.xy, 1.0, 1.0);
            vDir = mat3(uCamWorld) * (v.xyz / v.w);
            gl_Position = vec4(position.xy, 0.9999, 1.0);
          }`,
        fragmentShader: /* glsl */ `
          uniform float uTime, uRs, uDisk, uStars, uFade, uTilt, uRing; varying vec3 vDir;
          ${NOISE}
          vec3 sky(vec3 d){
            vec3 q = d * 70.0; vec3 id = floor(q);
            float h = hash31(id);
            float s = smoothstep(0.988, 1.0, h) * smoothstep(0.3, 0.0, length(fract(q) - 0.5));
            return vec3(s) * mix(vec3(1.0, 0.75, 0.55), vec3(0.7, 0.8, 1.0), fract(h * 37.0)) * 1.4;
          }
          // Sampled from the direction around the disc, not the angle, so there
          // is no seam where the angle wraps. Broad streaks plus fine structure.
          float diskTex(vec2 q, float rr, float seed){
            float a = fbm3(vec3(q * 1.7 + seed, rr * 2.4));
            float b = fbm3(vec3(q * 5.0 - seed, rr * 6.5));
            return a * 0.75 + b * 0.35;
          }
          void main(){
            mat2 tilt = rot2(uTilt);
            vec3 p = cameraPosition, v = normalize(vDir);
            p.yz = tilt * p.yz; v.yz = tilt * v.yz;
            vec3 hv = cross(p, v); float h2 = dot(hv, hv);
            vec3 col = vec3(0.0); float acc = 0.0; bool hit = false; float rmin = 1e5;
            float outer = 10.0 * uRs;
            for (int i = 0; i < STEPS; i++) {
              float r2 = dot(p, p), r = sqrt(r2);
              rmin = min(rmin, r);
              if (r < uRs) { hit = true; break; }
              float dt = clamp(r * STEP, 0.03, 3.0);
              // approaching the disc: step up to its plane, so the crossing is found exactly
              if (r < outer * 1.3 && p.y * v.y < 0.0) dt = min(dt, max(abs(p.y) / max(abs(v.y), 0.02) * 0.96, 0.04));
              v += -1.5 * uRs * h2 * p / (r2 * r2 * r) * dt;
              vec3 np = p + v * dt;
              if (p.y * np.y < 0.0 && uDisk > 0.001 && acc < 0.995) {
                vec3 c = mix(p, np, p.y / (p.y - np.y));
                float rr = length(c.xz) / uRs;
                if (rr > 2.6 && rr < 10.0) {
                  vec2 dirc = c.xz / (rr * uRs);
                  // The inner disc orbits faster than the outer. Two looping phases
                  // are cross-faded so the pattern shears without ever winding up.
                  float om = 7.0 / pow(rr, 1.5);
                  float ph = uTime * 0.045, f1 = fract(ph), f2 = fract(ph + 0.5), w2 = abs(f1 * 2.0 - 1.0);
                  float sw = mix(
                    diskTex(rot2(om * (f1 - 0.5) * 2.4) * dirc, rr, 0.0),
                    diskTex(rot2(om * (f2 - 0.5) * 2.4) * dirc, rr, 5.3), w2);
                  float band = smoothstep(2.6, 3.2, rr) * smoothstep(10.0, 5.0, rr);
                  float temp = pow(3.0 / rr, 1.6);
                  vec3 dc = mix(vec3(0.9, 0.2, 0.04), vec3(1.0, 0.82, 0.55), clamp(temp, 0.0, 1.0));
                  // the side rotating towards the viewer is brighter
                  float dop = 1.0 + 0.65 * dot(normalize(vec3(-c.z, 0.0, c.x)), -normalize(v));
                  float dens = band * (0.3 + 1.5 * sw * sw);
                  col += (1.0 - acc) * dc * dens * temp * dop * 2.0 * uDisk;
                  // the disc is optically thick: its far-side images stay hidden behind the near side
                  acc += (1.0 - acc) * clamp(band * 1.6, 0.0, 1.0) * smoothstep(0.0, 0.35, uDisk);
                }
              }
              p = np;
              if (r > 45.0 && dot(p, v) > 0.0) break;
            }
            if (!hit) {
              col += (1.0 - acc) * sky(normalize(v)) * uStars;
              // light that skims the photon sphere: a thin ring that outlines the shadow
              col += vec3(0.7, 0.78, 1.0) * exp(-pow((rmin / uRs - 1.6) * 4.5, 2.0)) * uRing * (1.0 - acc);
            }
            gl_FragColor = vec4(col * uFade, 1.0);
          }`,
        depthTest: false,
        depthWrite: false,
      }),
    [],
  );
  useImperativeHandle(ref, () => mat, [mat]);
  useEffect(() => () => mat.dispose(), [mat]);
  useFrame(({ camera }) => {
    (mat.uniforms.uInvProj.value as THREE.Matrix4).copy(camera.projectionMatrixInverse);
    (mat.uniforms.uCamWorld.value as THREE.Matrix4).copy(camera.matrixWorld);
  });
  return <mesh geometry={QUAD} material={mat} frustumCulled={false} renderOrder={-20} dispose={null} />;
}
