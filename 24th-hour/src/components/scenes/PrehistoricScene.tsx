'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { SceneProps } from '@/types/scene';
import { useShot } from '@/hooks/useTimeline';
import { Q } from '@/lib/animation/state';
import { fbm2, lerp, ramp, rng, sat } from '@/lib/animation/math';
import { heightAt } from '@/lib/three/height';
import { mixStops, stops } from '@/lib/three/color';
import { Glow, setU } from '@/components/effects/ParticleSystem';
import { SkyDome, Terrain, landMat, makeLandUniforms, type TerrainHandle } from '@/components/effects/Terrain';

/** Tall bare trunks with a small layered crown: conifers of an older world. */
function treeGeo() {
  const trunk = new THREE.CylinderGeometry(0.07, 0.17, 5, 6).translate(0, 2.5, 0);
  const c1 = new THREE.ConeGeometry(1.35, 1.2, 7).translate(0, 4.9, 0);
  const c2 = new THREE.ConeGeometry(1.0, 1.1, 7).translate(0, 5.7, 0);
  const c3 = new THREE.ConeGeometry(0.6, 1.0, 7).translate(0, 6.4, 0);
  return mergeGeometries([trunk, c1, c2, c3])!;
}

/** A sauropod built as a tube of varying radius along a spine, plus legs. */
function sauropodGeo() {
  const spine = [[-9, 2, 0], [-6, 3, 0], [-3.2, 3.9, 0], [0, 4.3, 0], [2.6, 4.5, 0], [4.2, 5.6, 0], [5.6, 7.6, 0], [6.8, 9.6, 0], [7.8, 10.3, 0], [8.6, 10.1, 0]];
  const curve = new THREE.CatmullRomCurve3(spine.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const N = 48, M = 10;
  const radius = (s: number) => {
    const taper = 0.1 + 0.3 * Math.sin(Math.PI * Math.min(1, s * 1.08));
    const body = Math.exp(-Math.pow((s - 0.42) / 0.16, 2)) * 1.45;
    const head = Math.exp(-Math.pow((s - 0.95) / 0.04, 2)) * 0.13;
    return Math.max(0.05, taper + body + head) * (s > 0.985 ? 0.55 : 1);
  };
  const frames = curve.computeFrenetFrames(N, false);
  const pos: number[] = [], idx: number[] = [];
  const P = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    curve.getPointAt(i / N, P);
    const r = radius(i / N), n = frames.normals[i], b = frames.binormals[i];
    for (let j = 0; j < M; j++) {
      const a = (j / M) * Math.PI * 2, c = Math.cos(a) * r, s = Math.sin(a) * r * 0.82;
      pos.push(P.x + n.x * c + b.x * s, P.y + n.y * c + b.y * s, P.z + n.z * c + b.z * s);
    }
  }
  for (let i = 0; i < N; i++)
    for (let j = 0; j < M; j++) {
      const a = i * M + j, b = i * M + ((j + 1) % M), c = a + M, d = b + M;
      idx.push(a, c, b, b, c, d);
    }
  const body = new THREE.BufferGeometry();
  body.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  body.setIndex(idx);
  body.computeVertexNormals();
  const legs = [[-2.7, 0.85], [-2.7, -0.85], [2.1, 0.8], [2.1, -0.8]].map(([x, z]) => {
    const g = new THREE.CylinderGeometry(0.44, 0.34, 4.3, 7).translate(x, 2.1, z);
    g.deleteAttribute('uv');
    return g;
  });
  const g = mergeGeometries([body, ...legs])!;
  g.computeVertexNormals();
  return g;
}

const HERD: [number, number, number, number][] = [
  [2, -52, 0.3, 1],
  [-10, -61, 0.55, 0.85],
  [10, -46, 0.15, 0.45],
];

const FOG = stops([[0, '#8a7f6c'], [0.22, '#97a492'], [0.8, '#a3b5a4'], [0.93, '#e8d6b0'], [1, '#fff1d6']]);
const TOP = stops([[0, '#5f6c78'], [0.25, '#44789a'], [0.85, '#4b7fa4'], [1, '#c9a070']]);
const SUNC = stops([[0, '#ffd9b0'], [0.3, '#ffe6b8'], [0.85, '#ffe6b8'], [1, '#fff6e0']]);
const AMB = stops([[0, '#5a5650'], [0.3, '#4a5a5e'], [1, '#5a5a56']]);

/**
 * Chapter 08. The camera comes ashore on bare rock, watches it turn green,
 * passes through the first forests into the age of dinosaurs, and looks up
 * as the asteroid arrives.
 */
export default function PrehistoricScene({ shot }: SceneProps) {
  const u = useMemo(makeLandUniforms, []);
  const terrain = useRef<TerrainHandle>(null);
  const sky = useRef<THREE.ShaderMaterial>(null);
  const rock = useRef<THREE.ShaderMaterial>(null);
  const herd = useRef<(THREE.Mesh | null)[]>([]);

  const forest = useMemo(() => {
    const n = Math.floor(2600 * Q.mult);
    const r = rng(51);
    const geo = treeGeo();
    const mat = landMat(u, '#1c2b17', true);
    const mesh = new THREE.InstancedMesh(geo, mat, n);
    const delay = new Float32Array(n);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    let i = 0, guard = 0;
    while (i < n && guard++ < n * 40) {
      const x = (r() - 0.5) * 340, z = (r() - 0.5) * 340;
      const h = heightAt(x, z);
      if (h < 0.9 || h > 17) continue;
      if (fbm2(x * 0.03 + 5, z * 0.03, 3) < 0.4) continue;
      // keep the plain, and the camera's view of it, open
      if (Math.hypot(x, z + 50) < 26 || Math.hypot(x + 14, z + 36) < 16) continue;
      p.set(x, h - 0.15, z);
      q.setFromAxisAngle(up, r() * 6.28);
      const sc = 0.7 + r() * 1.2;
      s.set(sc, sc * (0.85 + r() * 0.45), sc);
      mesh.setMatrixAt(i, m.compose(p, q, s));
      // forests spread from the lowlands upward
      delay[i] = sat(0.05 + (h / 17) * 0.45 + r() * 0.3);
      i++;
    }
    mesh.count = i;
    geo.setAttribute('aDelay', new THREE.InstancedBufferAttribute(delay, 1));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    return { mesh, mat };
  }, [u]);

  const dino = useMemo(() => ({ geo: sauropodGeo(), mat: landMat(u, '#2b3026') }), [u]);

  useShot(shot, (t, time) => {
    mixStops(u.uFog.value, t, FOG);
    mixStops(u.uSunCol.value, t, SUNC);
    mixStops(u.uAmb.value, t, AMB);
    u.uFogD.value = lerp(0.014, 0.011, ramp(t, 0, 0.3)) + ramp(t, 0.93, 1) * 0.02;
    u.uSun.value.set(0.42, 0.3, -0.82).normalize();
    if (sky.current) mixStops(sky.current.uniforms.uTop.value, t, TOP);
    setU(terrain.current?.land, 'uGreen', ramp(t, 0.1, 0.52));
    forest.mat.uniforms.uGrow.value = ramp(t, 0.2, 0.6);
    dino.mat.uniforms.uFade.value = ramp(t, 0.46, 0.58);
    HERD.forEach((h, i) => {
      const m = herd.current[i];
      if (!m) return;
      // the herd's walk is tied to the timeline, so it reverses with the scroll
      const x = h[0] + (t - 0.6) * 9 * Math.cos(h[2]), z = h[1] - (t - 0.6) * 9 * Math.sin(h[2]);
      m.position.set(x, heightAt(x, z) - 0.25 + Math.sin(time * 1.1 + i * 2) * 0.05 * h[3], z);
    });
    // the impactor: a new, brighter light in the sky
    const k = ramp(t, 0.8, 1);
    setU(rock.current, 'uIntensity', k * k * 9);
    setU(rock.current, 'uScale', 16 + k * 90);
    rock.current && (rock.current.uniforms.uRays.value = 0.6 + k);
  });

  return (
    <>
      <SkyDome ref={sky} u={u} />
      <Terrain ref={terrain} u={u} />
      <primitive object={forest.mesh} />
      {HERD.map((h, i) => (
        <mesh key={i} ref={(m) => { herd.current[i] = m; }} geometry={dino.geo} material={dino.mat} rotation-y={h[2]} scale={h[3]} />
      ))}
      <Glow ref={rock} position={[26, 66, -200]} color="#fff0d0" scale={16} intensity={0} rays={0.6} />
    </>
  );
}
