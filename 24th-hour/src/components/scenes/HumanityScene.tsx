'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { bell, gauss, lerp, ramp, rng } from '@/lib/animation/math';
import { heightAt } from '@/lib/three/height';
import { mixStops, stops } from '@/lib/three/color';
import { Glow, ParticleSystem, setU, type Fill } from '@/components/effects/ParticleSystem';
import { SkyDome, Terrain, landMat, makeLandUniforms, type TerrainHandle } from '@/components/effects/Terrain';

const FIRE: [number, number, number] = [3, heightAt(3, -47) + 0.05, -47];

/** settlement sites: the first is the campfire, the rest spread outward */
const SITES: [number, number][] = (() => {
  const r = rng(61);
  const out: [number, number][] = [[FIRE[0], FIRE[2]]];
  let guard = 0;
  while (out.length < 48 && guard++ < 4000) {
    const reach = 30 + out.length * 3.4;
    const x = FIRE[0] + (r() - 0.5) * 2 * reach, z = FIRE[2] + (r() - 0.5) * 2 * reach;
    if (Math.abs(x) > 170 || z > 30 || z < -180 || heightAt(x, z) < 1.2) continue;
    if (out.some((s) => Math.hypot(s[0] - x, s[1] - z) < 14)) continue;
    out.push([x, z]);
  }
  return out;
})();

/**
 * Every light is one human place. Its `birth` is a point on the timeline;
 * most are born in the last few percent, because that is when almost all of
 * human history happens.
 */
const lightFill: Fill = (o, r) => {
  const ci = Math.floor(Math.pow(r(), 1.5) * SITES.length);
  const site = SITES[ci];
  const founded = 0.4 + 0.42 * Math.pow(ci / SITES.length, 0.7);
  const birth = Math.min(0.975, founded + Math.pow(r(), 1.4) * (0.98 - founded));
  const spread = (1.2 + (1 - ci / SITES.length) * 7) * (0.25 + (birth - founded) * 2.2);
  let x = site[0] + gauss(r) * spread, z = site[1] + gauss(r) * spread;
  if (birth > 0.6) { x = Math.round(x / 0.9) * 0.9; z = Math.round(z / 0.9) * 0.9; }
  o.p = [x, Math.max(heightAt(x, z), 0) + 0.18, z];
  o.s[1] = birth;
  o.size = 0.14 + r() * 0.14;
};

const LIGHTS = {
  motion: /* glsl */ `
    float born = smoothstep(aSeed.y, aSeed.y + 0.015, uT);
    float electric = smoothstep(0.69, 0.77, uT);
    float flicker = 0.6 + 0.4 * sin(uTime * (6.0 + aSeed.x * 8.0) + aSeed.w * 30.0);
    col = mix(vec3(1.0, 0.5, 0.15), mix(vec3(1.0, 0.8, 0.5), vec3(0.8, 0.9, 1.0), aSeed.x), electric);
    alpha *= born * mix(flicker, 1.0, electric);
    // seen from far above, a light must still cover a pixel
    size *= 1.0 + smoothstep(40.0, 300.0, length(p - cameraPosition)) * 5.0;
  `,
  maxSize: 26,
};

const fireFill: Fill = (o, r) => {
  o.p = [FIRE[0], FIRE[1], FIRE[2]];
  o.size = 0.12 + r() * 0.2;
};

const FLAME = {
  motion: /* glsl */ `
    float life = fract(uTime * (0.6 + aSeed.x * 0.7) + aSeed.y);
    p += vec3((aSeed.z - 0.5) * 0.55 * (1.0 - life), life * (0.9 + aSeed.x), (aSeed.w - 0.5) * 0.55 * (1.0 - life));
    p.x += sin(uTime * 3.0 + aSeed.y * 20.0) * 0.08 * life;
    col = mix(vec3(1.0, 0.8, 0.35), vec3(0.9, 0.14, 0.02), life);
    alpha *= (1.0 - life) * 0.9;
    size *= 1.0 - life * 0.6;
  `,
  maxSize: 60,
};

function figureGeo() {
  const torso = new THREE.CapsuleGeometry(0.15, 0.45, 3, 8).rotateZ(-0.08).translate(0, 1.2, 0);
  const head = new THREE.SphereGeometry(0.115, 10, 8).translate(0.03, 1.7, 0);
  const legA = new THREE.CapsuleGeometry(0.065, 0.7, 2, 6).rotateZ(0.16).translate(0.07, 0.48, 0.09);
  const legB = new THREE.CapsuleGeometry(0.065, 0.7, 2, 6).rotateZ(-0.16).translate(-0.07, 0.48, -0.09);
  const armA = new THREE.CapsuleGeometry(0.05, 0.5, 2, 6).rotateZ(-0.2).translate(0.1, 1.15, 0.22);
  const armB = new THREE.CapsuleGeometry(0.05, 0.5, 2, 6).rotateZ(0.2).translate(-0.06, 1.15, -0.22);
  return mergeGeometries([torso, head, legA, legB, armA, armB])!;
}

const WALKERS = [0, 1.7, 2.9, 5.2, 6.4];
const SITTERS: [number, number, number][] = [[-1.7, 0.6, 1.1], [1.5, 1.2, -1.2], [0.4, -1.9, 0.1]];

const FOG = stops([[0, '#3a332c'], [0.08, '#c9b490'], [0.24, '#d8b98a'], [0.32, '#c9774a'], [0.38, '#3a2b3c'], [0.44, '#070a11'], [1, '#04060b']]);
const TOP = stops([[0, '#1a1613'], [0.08, '#5f8db3'], [0.25, '#57799e'], [0.33, '#2a2f55'], [0.42, '#02040a'], [1, '#010206']]);
const SUNC = stops([[0, '#6a4a34'], [0.08, '#ffe0aa'], [0.25, '#ffcf8a'], [0.33, '#ff8a40'], [0.4, '#30364a'], [1, '#1c2232']]);
const AMB = stops([[0, '#2a2622'], [0.08, '#59606a'], [0.28, '#5a5560'], [0.4, '#0d111b'], [1, '#080b12']]);

/**
 * Chapter 09. Sixty-six million years on a logarithmic scale: mammals,
 * upright apes, a first fire, then lights multiplying across the land faster
 * and faster as the clock runs out its last second.
 */
export default function HumanityScene({ shot }: SceneProps) {
  const u = useMemo(makeLandUniforms, []);
  const terrain = useRef<TerrainHandle>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const lights = useRef<THREE.ShaderMaterial>(null);
  const flame = useRef<THREE.ShaderMaterial>(null);
  const ember = useRef<THREE.ShaderMaterial>(null);
  const walkers = useRef<THREE.Group>(null);
  const sitters = useRef<THREE.Group>(null);

  const figure = useMemo(() => ({ geo: figureGeo(), walk: landMat(u, '#17120d'), sit: landMat(u, '#17120d') }), [u]);

  const roads = useMemo(() => {
    const pos: number[] = [];
    SITES.forEach((a, i) => {
      const near = SITES.map((b, j) => [Math.hypot(a[0] - b[0], a[1] - b[1]), j]).filter((d) => d[1] !== i).sort((p, q) => p[0] - q[0]).slice(0, 2);
      near.forEach(([, j]) => {
        if (j < i && SITES[j]) {
          const b = SITES[j];
          for (let k = 0; k < 16; k++) {
            for (const f of [k / 16, (k + 1) / 16]) {
              const x = lerp(a[0], b[0], f), z = lerp(a[1], b[1], f);
              pos.push(x, Math.max(heightAt(x, z), 0) + 0.3, z);
            }
          }
        }
      });
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    const mat = new THREE.LineBasicMaterial({ color: '#ffb46a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    return { geo, mat };
  }, []);

  useShot(shot, (t, time) => {
    mixStops(u.uFog.value, t, FOG);
    mixStops(u.uSunCol.value, t, SUNC);
    mixStops(u.uAmb.value, t, AMB);
    u.uFogD.value = lerp(0.03, 0.011, ramp(t, 0, 0.1));
    u.uSun.value.set(0.42, lerp(0.3, -0.12, ramp(t, 0.2, 0.4)), -0.82).normalize();
    if (sky.current) {
      mixStops(sky.current.uniforms.uTop.value, t, TOP);
      sky.current.uniforms.uStars.value = ramp(t, 0.34, 0.46);
      sky.current.uniforms.uSunSize.value = 1 + ramp(t, 0.2, 0.36) * 3;
    }
    const land = terrain.current?.land;
    if (land) {
      land.uniforms.uGreen.value = lerp(0.1, 0.62, ramp(t, 0.02, 0.12));
      (land.uniforms.uGrassA.value as THREE.Color).set('#5a5224');
      (land.uniforms.uGrassB.value as THREE.Color).set('#8a7a36');
    }
    // upright walkers cross the plain; their pace follows the timeline
    const walking = bell(t, 0.1, 0.34, 0.04);
    figure.walk.uniforms.uFade.value = walking;
    if (walkers.current) {
      walkers.current.visible = walking > 0.01;
      walkers.current.position.x = -16 + t * 60;
      walkers.current.children.forEach((c, i) => {
        const x = walkers.current!.position.x + WALKERS[i];
        c.position.y = heightAt(x, -45) + Math.abs(Math.sin(t * 240 + i)) * 0.06;
        c.rotation.z = Math.sin(t * 240 + i) * 0.04;
      });
    }
    const lit = ramp(t, 0.315, 0.36);
    figure.sit.uniforms.uFade.value = lit;
    if (sitters.current) sitters.current.visible = lit > 0.01;
    setU(flame.current, 'uFade', lit);
    setU(ember.current, 'uIntensity', lit * (0.9 + 0.25 * Math.sin(time * 9) * Math.sin(time * 5.3)));
    setU(lights.current, 'uT', t);
    roads.mat.opacity = ramp(t, 0.7, 0.84) * 0.5;
  });

  return (
    <>
      <SkyDome ref={sky} u={u} />
      <Terrain ref={terrain} u={u} />
      <group ref={walkers}>
        {WALKERS.map((x, i) => (
          <mesh key={i} geometry={figure.geo} material={figure.walk} position={[x, 0, -45 + (i % 2) * 0.8]} rotation-y={0} scale={1.4 - (i % 3) * 0.12} />
        ))}
      </group>
      <group ref={sitters}>
        {SITTERS.map((s, i) => (
          <mesh key={i} geometry={figure.geo} material={figure.sit} position={[FIRE[0] + s[0], heightAt(FIRE[0] + s[0], FIRE[2] + s[1]), FIRE[2] + s[1]]} rotation-y={Math.atan2(-s[1], s[0]) + Math.PI} scale={1.4} />
        ))}
      </group>
      <ParticleSystem ref={flame} count={420} seed={63} fill={fireFill} opts={FLAME} />
      <Glow ref={ember} position={[FIRE[0], FIRE[1] + 0.5, FIRE[2]]} color="#ff8a30" scale={7} intensity={0} />
      <ParticleSystem ref={lights} count={17000} seed={67} fill={lightFill} opts={LIGHTS} />
      <lineSegments geometry={roads.geo} material={roads.mat} frustumCulled={false} />
    </>
  );
}
