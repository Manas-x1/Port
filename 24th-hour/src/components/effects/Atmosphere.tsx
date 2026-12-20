'use client';

import { useImperativeHandle, useMemo, type Ref } from 'react';
import * as THREE from 'three';
import { G, Q } from '@/lib/animation/state';
import { NOISE } from '@/lib/three/glsl';

const VERT = /* glsl */ `
varying vec3 vN, vP, vW;
void main(){
  vP = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

export interface PlanetHandle {
  /** direction towards the light, world space; shared by all three layers */
  sun: THREE.Vector3;
  surface: THREE.ShaderMaterial;
  clouds: THREE.ShaderMaterial;
  atmo: THREE.ShaderMaterial;
  group: THREE.Group | null;
}

interface Props {
  ref?: Ref<PlanetHandle>;
  seed?: number;
  position?: [number, number, number];
  scale?: number;
}

/**
 * A procedural rocky world. One material covers every state Earth passes
 * through in the story: magma ocean, cooling crust, water world, living
 * planet, city-lit present and desiccated future.
 */
export function Planet({ ref, seed = 0, position, scale = 1 }: Props) {
  const h = useMemo(() => {
    const sun = new THREE.Vector3(1, 0.25, 0.6).normalize();
    const uSun = { value: sun };
    const surface = new THREE.ShaderMaterial({
      uniforms: {
        uSun, uTime: G.uTime, uSeed: { value: seed },
        uMolten: { value: 0 }, uOcean: { value: 1 }, uGreen: { value: 1 }, uIce: { value: 1 },
        uCity: { value: 0 }, uDry: { value: 0 }, uAtmo: { value: 1 }, uLight: { value: 1 },
        uAtmoCol: { value: new THREE.Color('#4d9dff') },
      },
      vertexShader: VERT,
      fragmentShader: /* glsl */ `
        uniform vec3 uSun, uAtmoCol;
        uniform float uMolten, uOcean, uGreen, uIce, uCity, uDry, uAtmo, uTime, uSeed, uLight;
        varying vec3 vN, vP, vW;
        ${NOISE}
        void main(){
          vec3 n = normalize(vN), sp = normalize(vP), V = normalize(cameraPosition - vW);
          float det = fbm3(sp * 18.0 + 5.0);
          float fine = fbm3(sp * 46.0 + 9.0);
          // the fine octaves keep coastlines crisp when the camera is close
          float h = fbm(sp * 1.9 + uSeed) + fbm3(sp * 7.0 + uSeed * 2.0) * 0.22 + (det - 0.5) * 0.05 + (fine - 0.5) * 0.025;
          float sea = mix(0.08, 0.63, uOcean);
          float land = smoothstep(sea - 0.004, sea + 0.012, h);
          float lat = abs(sp.y) + (det - 0.5) * 0.12;

          // dark basalt: values are linear, so they must sit well below how they should look
          vec3 rock = mix(vec3(0.022, 0.019, 0.018), vec3(0.11, 0.088, 0.07), det * 0.7 + fine * 0.3);
          vec3 sand = mix(vec3(0.50, 0.38, 0.24), vec3(0.66, 0.55, 0.38), det);
          vec3 veg = mix(vec3(0.03, 0.13, 0.04), vec3(0.14, 0.26, 0.08), det);
          float arid = smoothstep(0.38, 0.7, fbm3(sp * 3.0 + 20.0)) * (1.0 - smoothstep(0.4, 0.7, lat));
          float vegM = uGreen * (1.0 - arid * 0.85) * (1.0 - smoothstep(0.62, 0.86, lat)) * (1.0 - smoothstep(sea + 0.12, sea + 0.3, h));
          vec3 landCol = mix(rock, sand, max(arid * uGreen, uDry * 0.8));
          landCol = mix(landCol, veg, vegM);
          landCol = mix(landCol, vec3(0.7), smoothstep(sea + 0.3, sea + 0.42, h) * 0.5 * uIce);

          float depth = smoothstep(sea - 0.3, sea, h);
          vec3 oceanCol = mix(vec3(0.004, 0.022, 0.085), vec3(0.015, 0.15, 0.27), depth * depth);
          // empty basins: bare rock while the world is young, pale salt flats once uDry says the seas have gone
          vec3 seabed = mix(rock * 0.8, mix(vec3(0.22, 0.2, 0.17), vec3(0.5, 0.46, 0.4), det), uDry);
          float wet = smoothstep(0.0, 0.08, uOcean);
          vec3 albedo = mix(mix(seabed, oceanCol, wet), landCol, land);
          float ice = uIce * smoothstep(0.80, 0.9, lat);
          albedo = mix(albedo, vec3(0.85, 0.9, 0.95), ice);
          albedo = mix(albedo, albedo * vec3(0.5, 0.33, 0.25) + vec3(0.03, 0.01, 0.0), uDry * 0.7);

          float ndl = dot(n, uSun);
          float day = smoothstep(-0.08, 0.35, ndl);
          vec3 col = albedo * day * uLight;
          col += albedo * vec3(1.0, 0.35, 0.1) * smoothstep(0.25, 0.0, abs(ndl - 0.03)) * 0.25 * uAtmo;
          float water = (1.0 - land) * (1.0 - ice) * wet;
          col += vec3(1.0, 0.9, 0.75) * pow(max(dot(n, normalize(uSun + V)), 0.0), 90.0) * water * day * 1.6;

          // magma: a glowing ocean that cools into a dark crust veined with light
          float cr = 1.0 - abs(fbm(sp * 4.5 + vec3(0.0, uTime * 0.015, 0.0) + uSeed) * 2.0 - 1.0);
          cr = pow(cr, 5.0);
          float cr2 = fbm3(sp * 2.2 + uTime * 0.02);
          vec3 lava = mix(vec3(0.9, 0.12, 0.01), vec3(1.6, 0.75, 0.2), cr);
          float glow = uMolten * mix(cr * 1.4, 0.45 + cr * 1.1 + cr2 * 0.5, smoothstep(0.4, 1.0, uMolten));
          col = col * (1.0 - smoothstep(0.3, 1.0, uMolten) * 0.85) + lava * glow;

          float cities = smoothstep(0.55, 0.8, fbm3(sp * 26.0 + 3.0)) * smoothstep(0.35, 0.75, fbm3(sp * 5.0 + 40.0));
          col += vec3(1.0, 0.72, 0.38) * cities * land * (1.0 - ice) * uCity * smoothstep(0.12, -0.18, ndl) * 1.8;

          float rim = pow(1.0 - max(dot(n, V), 0.0), 3.2);
          col += uAtmoCol * rim * uAtmo * (day * 0.9 + 0.04);
          gl_FragColor = vec4(col, 1.0);
        }`,
    });
    const clouds = new THREE.ShaderMaterial({
      uniforms: { uSun, uTime: G.uTime, uSeed: { value: seed }, uClouds: { value: 1 }, uCloudCol: { value: new THREE.Color('#ffffff') } },
      vertexShader: VERT,
      fragmentShader: /* glsl */ `
        uniform vec3 uSun, uCloudCol; uniform float uTime, uSeed, uClouds;
        varying vec3 vN, vP, vW;
        ${NOISE}
        void main(){
          if (uClouds < 0.004) discard;
          vec3 n = normalize(vN), sp = normalize(vP);
          sp.xz = rot2(sp.y * 0.6 + uTime * 0.004) * sp.xz;
          float c = fbm(sp * 3.2 + vec3(0.0, 0.0, uSeed)), c2 = fbm3(sp * 9.0 + 2.0), c3 = fbm3(sp * 30.0 + 6.0);
          // weather systems with broken, textured edges rather than soft blobs
          float m = smoothstep(0.56, 0.72, c * 0.72 + c2 * 0.36 + c3 * 0.2);
          m *= 0.75 + 0.25 * smoothstep(0.3, 0.7, c3);
          float day = smoothstep(-0.1, 0.4, dot(n, uSun));
          // kept below the bloom threshold so cloud does not smear over the surface
          gl_FragColor = vec4(uCloudCol * (day * 0.8 + 0.012), clamp(m * uClouds, 0.0, 0.96));
        }`,
      transparent: true,
      depthWrite: false,
    });
    const atmo = new THREE.ShaderMaterial({
      uniforms: { uSun, uAtmo: { value: 1 }, uAtmoCol: { value: new THREE.Color('#4d9dff') } },
      vertexShader: VERT,
      fragmentShader: /* glsl */ `
        uniform vec3 uSun, uAtmoCol; uniform float uAtmo;
        varying vec3 vN, vP, vW;
        void main(){
          vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
          // seen from outside, the shell is brightest where it meets the limb
          float i = pow(clamp(-dot(n, V) / 0.33, 0.0, 1.0), 2.2);
          float s = dot(n, uSun);
          vec3 col = mix(vec3(1.0, 0.42, 0.16), uAtmoCol, smoothstep(-0.15, 0.3, s));
          gl_FragColor = vec4(col * i * smoothstep(-0.4, 0.35, s) * uAtmo * 1.5, 1.0);
        }`,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { sun, surface, clouds, atmo, group: null } as PlanetHandle;
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useImperativeHandle(ref, () => h, [h]);
  const seg = Q.tier === 'high' ? 96 : 48;
  return (
    <group ref={(g) => { h.group = g; }} position={position} scale={scale}>
      <mesh material={h.surface}>
        <sphereGeometry args={[1, seg, seg / 2]} />
      </mesh>
      <mesh material={h.clouds} scale={1.008} renderOrder={1}>
        <sphereGeometry args={[1, seg, seg / 2]} />
      </mesh>
      <mesh material={h.atmo} scale={1.06} renderOrder={2}>
        <sphereGeometry args={[1, 48, 24]} />
      </mesh>
    </group>
  );
}

/** Sets the atmosphere's colour and strength on every layer at once. */
export function setAtmosphere(p: PlanetHandle | null, amount: number, color?: THREE.Color) {
  if (!p) return;
  p.surface.uniforms.uAtmo.value = amount;
  p.atmo.uniforms.uAtmo.value = amount;
  if (color) {
    (p.surface.uniforms.uAtmoCol.value as THREE.Color).copy(color);
    (p.atmo.uniforms.uAtmoCol.value as THREE.Color).copy(color);
  }
}
