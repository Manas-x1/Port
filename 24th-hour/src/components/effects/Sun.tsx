'use client';

import { useImperativeHandle, useMemo, useRef, type Ref } from 'react';
import * as THREE from 'three';
import { G } from '@/lib/animation/state';
import { NOISE } from '@/lib/three/glsl';
import { Glow } from './ParticleSystem';

export interface SunHandle {
  surface: THREE.ShaderMaterial;
  glow: THREE.ShaderMaterial | null;
  group: THREE.Group | null;
  /** sets radius, colours and brightness together and keeps the corona in proportion */
  set: (radius: number, color: THREE.Color, hot: THREE.Color, intensity: number, corona?: number, coronaScale?: number) => void;
}

/** A star: convecting surface with limb darkening, plus a billboard corona. */
export function Sun({ ref, position, rays = 0.5 }: { ref?: Ref<SunHandle>; position?: [number, number, number]; rays?: number }) {
  const glow = useRef<THREE.ShaderMaterial>(null);
  const h = useMemo(() => {
    const surface = new THREE.ShaderMaterial({
      uniforms: {
        uTime: G.uTime,
        uColor: { value: new THREE.Color('#ff9a2a') },
        uHot: { value: new THREE.Color('#fff2c8') },
        uGran: { value: 5 },
        uIntensity: { value: 1.6 },
        uSpeed: { value: 1 },
      },
      vertexShader: /* glsl */ `
        varying vec3 vN, vP, vW;
        void main(){
          vP = position; vN = normalize(mat3(modelMatrix) * normal);
          vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uColor, uHot; uniform float uTime, uGran, uIntensity, uSpeed;
        varying vec3 vN, vP, vW;
        ${NOISE}
        void main(){
          vec3 n = normalize(vN), sp = normalize(vP);
          float mu = max(dot(n, normalize(cameraPosition - vW)), 0.0);
          float t = uTime * 0.05 * uSpeed;
          float g = fbm(sp * uGran + vec3(t, t * 0.7, -t));
          float g2 = fbm3(sp * uGran * 3.1 - t * 2.0);
          float cells = g * 0.7 + g2 * 0.5;
          float limb = 0.4 + 0.6 * pow(mu, 0.6);
          vec3 col = mix(uColor * 0.5, uHot, smoothstep(0.35, 0.85, cells)) * limb;
          col += uColor * pow(1.0 - mu, 3.0) * 0.6;
          gl_FragColor = vec4(col * uIntensity, 1.0);
        }`,
    });
    const handle: SunHandle = {
      surface,
      glow: null,
      group: null,
      set(radius, color, hot, intensity, corona = 1, coronaScale = 7) {
        handle.group?.scale.setScalar(radius);
        (surface.uniforms.uColor.value as THREE.Color).copy(color);
        (surface.uniforms.uHot.value as THREE.Color).copy(hot);
        surface.uniforms.uIntensity.value = intensity;
        const gm = glow.current;
        if (gm) {
          gm.uniforms.uScale.value = radius * coronaScale;
          gm.uniforms.uIntensity.value = intensity * 0.5 * corona;
          (gm.uniforms.uColor.value as THREE.Color).copy(color).lerp(hot, 0.4);
        }
      },
    };
    return handle;
  }, []);
  useImperativeHandle(ref, () => h, [h]);
  return (
    <group position={position}>
      <group ref={(g) => { h.group = g; }}>
        <mesh material={h.surface}>
          <sphereGeometry args={[1, 64, 32]} />
        </mesh>
      </group>
      <Glow ref={glow} scale={7} rays={rays} intensity={0.8} color="#ffcf8a" />
    </group>
  );
}
