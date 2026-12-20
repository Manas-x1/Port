'use client';

import { useImperativeHandle, useMemo, type Ref } from 'react';
import * as THREE from 'three';
import { G, Q } from '@/lib/animation/state';
import { heightAt } from '@/lib/three/height';
import { NOISE, SKY_VERT } from '@/lib/three/glsl';

export interface LandUniforms {
  uSun: { value: THREE.Vector3 };
  uSunCol: { value: THREE.Color };
  uFog: { value: THREE.Color };
  uFogD: { value: number };
  uAmb: { value: THREE.Color };
  uTime: { value: number };
}

/** Lighting and fog shared by everything standing in a landscape. */
export function makeLandUniforms(): LandUniforms {
  return {
    uSun: { value: new THREE.Vector3(0.4, 0.35, -0.8).normalize() },
    uSunCol: { value: new THREE.Color('#ffe2b0') },
    uFog: { value: new THREE.Color('#b9c4b4') },
    uFogD: { value: 0.012 },
    uAmb: { value: new THREE.Color('#4a5a60') },
    uTime: G.uTime,
  };
}

const LAND_DECL = /* glsl */ `
uniform vec3 uSun, uSunCol, uFog, uAmb; uniform float uFogD, uTime;
vec3 landLight(vec3 albedo, vec3 n){ return albedo * (uAmb + uSunCol * max(dot(n, uSun), 0.0)); }
vec3 landFog(vec3 col, vec3 w){ return mix(col, uFog, 1.0 - exp(-length(w - cameraPosition) * uFogD)); }
`;

export interface TerrainHandle {
  land: THREE.ShaderMaterial;
  water: THREE.ShaderMaterial;
}

export function Terrain({ ref, u }: { ref?: Ref<TerrainHandle>; u: LandUniforms }) {
  const { geo, h } = useMemo(() => {
    const seg = Q.tier === 'high' ? 180 : 110;
    const geo = new THREE.PlaneGeometry(460, 460, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(pos.getX(i), pos.getZ(i)));
    geo.computeVertexNormals();
    const land = new THREE.ShaderMaterial({
      uniforms: {
        ...u,
        uGreen: { value: 0 },
        uRock: { value: new THREE.Color('#5a4f45') },
        uGrassA: { value: new THREE.Color('#1f3a16') },
        uGrassB: { value: new THREE.Color('#4a6a28') },
      },
      vertexShader: /* glsl */ `
        varying vec3 vW, vN;
        void main(){ vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `
        ${LAND_DECL}
        uniform vec3 uRock, uGrassA, uGrassB; uniform float uGreen;
        varying vec3 vW, vN;
        ${NOISE}
        void main(){
          vec3 n = normalize(vN);
          float det = fbm3(vW * 0.09), det2 = fbm3(vW * 0.8);
          float slope = 1.0 - n.y;
          vec3 rock = uRock * (0.55 + 0.9 * det2);
          vec3 shore = uRock * 1.5 + 0.05;
          vec3 col = mix(shore, rock, smoothstep(0.2, 2.0, vW.y));
          // vegetation spreads from the wet lowlands up into the hills
          float spread = det * 0.75 + clamp(vW.y / 30.0, 0.0, 1.0) * 0.55;
          float g = (1.0 - smoothstep(uGreen * 1.45 - 0.25, uGreen * 1.45, spread)) * smoothstep(0.45, 0.2, slope * 2.0) * smoothstep(0.15, 1.2, vW.y);
          col = mix(col, mix(uGrassA, uGrassB, det2), g);
          col = landLight(col, n);
          gl_FragColor = vec4(landFog(col, vW), 1.0);
        }`,
    });
    const water = new THREE.ShaderMaterial({
      uniforms: { ...u, uWater: { value: new THREE.Color('#12333a') } },
      vertexShader: /* glsl */ `varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `
        ${LAND_DECL}
        uniform vec3 uWater; varying vec3 vW;
        ${NOISE}
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float t = uTime * 0.2;
          float r1 = fbm3(vec3(vW.xz * 0.22 + t, t * 0.6)), r2 = fbm3(vec3(vW.zx * 0.22 - t, t * 0.5 + 3.0));
          vec3 n = normalize(vec3((r1 - 0.5) * 0.35, 1.0, (r2 - 0.5) * 0.35));
          float fr = pow(1.0 - max(dot(V, n), 0.0), 4.0);
          vec3 col = mix(uWater * (uAmb * 2.0 + uSunCol * 0.4), uFog, fr * 0.85);
          col += uSunCol * pow(max(dot(reflect(-V, n), uSun), 0.0), 180.0) * 2.5;
          gl_FragColor = vec4(landFog(col, vW), 1.0);
        }`,
    });
    return { geo, h: { land, water } as TerrainHandle };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useImperativeHandle(ref, () => h, [h]);
  return (
    <>
      <mesh geometry={geo} material={h.land} />
      <mesh material={h.water} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[1400, 1400]} />
      </mesh>
    </>
  );
}

/** Sky gradient with a sun disc and, at night, stars. */
export function SkyDome({ ref, u }: { ref?: Ref<THREE.ShaderMaterial>; u: LandUniforms }) {
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { ...u, uTop: { value: new THREE.Color('#4f7f9a') }, uStars: { value: 0 }, uSunSize: { value: 1 } },
        vertexShader: SKY_VERT,
        fragmentShader: /* glsl */ `
          ${LAND_DECL}
          uniform vec3 uTop; uniform float uStars, uSunSize; varying vec3 vDir;
          ${NOISE}
          void main(){
            vec3 d = normalize(vDir);
            vec3 col = mix(uFog, uTop, pow(max(d.y, 0.0), 0.5));
            float s = max(dot(d, uSun), 0.0);
            col += uSunCol * (pow(s, 900.0 / uSunSize) * 5.0 + pow(s, 28.0) * 0.3 + pow(s, 4.0) * 0.1);
            vec3 q = d * 130.0; float hs = hash31(floor(q));
            col += vec3(smoothstep(0.99, 1.0, hs) * smoothstep(0.35, 0.0, length(fract(q) - 0.5))) * uStars * smoothstep(0.02, 0.3, d.y) * 1.6;
            gl_FragColor = vec4(col, 1.0);
          }`,
        side: THREE.BackSide,
        depthWrite: false,
      }),
    [], // eslint-disable-line react-hooks/exhaustive-deps
  );
  useImperativeHandle(ref, () => mat, [mat]);
  return (
    <mesh material={mat} frustumCulled={false} renderOrder={-10}>
      <sphereGeometry args={[1, 32, 16]} />
    </mesh>
  );
}

/**
 * Flat-shaded, fogged material for things that stand in the landscape. With
 * `instanced`, each instance grows from the ground according to `uGrow` and a
 * per-instance delay stored in `aDelay`, and sways slightly.
 */
export function landMat(u: LandUniforms, color: string, instanced = false) {
  return new THREE.ShaderMaterial({
    uniforms: { ...u, uColor: { value: new THREE.Color(color) }, uGrow: { value: 1 }, uFade: { value: 1 } },
    vertexShader: /* glsl */ `
      uniform float uGrow, uTime;
      ${instanced ? 'attribute float aDelay;' : ''}
      varying vec3 vW, vN; varying float vShade;
      void main(){
        vec3 p = position; vShade = 0.75 + 0.25 * clamp(position.y, 0.0, 1.0);
        #ifdef USE_INSTANCING
          float g = smoothstep(aDelay, aDelay + 0.18, uGrow);
          p *= g;
          p.x += sin(uTime * 0.7 + aDelay * 40.0) * 0.03 * p.y;
          vec4 w = modelMatrix * instanceMatrix * vec4(p, 1.0);
          vN = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        #else
          vec4 w = modelMatrix * vec4(p, 1.0);
          vN = normalize(mat3(modelMatrix) * normal);
        #endif
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      ${LAND_DECL}
      uniform vec3 uColor; uniform float uFade; varying vec3 vW, vN; varying float vShade;
      void main(){
        vec3 col = landLight(uColor * vShade, normalize(vN));
        gl_FragColor = vec4(mix(uFog, landFog(col, vW), uFade), 1.0);
      }`,
  });
}
