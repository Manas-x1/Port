'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { T } from '@/lib/animation/state';
import { damp, lerp } from '@/lib/animation/math';
import { SHOTS } from '@/data/timeline';

const pos = new THREE.Vector3(), look = new THREE.Vector3(), off = new THREE.Vector3();
const ptr = { x: 0, y: 0 };

/**
 * Flies the camera. Each shot's keyframes become two smooth splines (where
 * the camera is, and what it looks at); the shot's local progress picks a
 * point on them. On top of that sit a slow handheld drift and a little
 * pointer parallax, so the frame is never perfectly still.
 */
export function CameraController() {
  const paths = useMemo(
    () =>
      SHOTS.map((s) => ({
        pos: new THREE.CatmullRomCurve3(s.cam.map((k) => new THREE.Vector3(k[0], k[1], k[2])), false, 'centripetal'),
        look: new THREE.CatmullRomCurve3(s.cam.map((k) => new THREE.Vector3(k[3], k[4], k[5])), false, 'centripetal'),
        fov: s.cam.map((k) => k[6] ?? 50),
      })),
    [],
  );

  useFrame((state, delta) => {
    const cam = state.camera as THREE.PerspectiveCamera;
    const shot = SHOTS[T.shot], path = paths[T.shot], t = T.shotT;
    path.pos.getPoint(t, pos);
    path.look.getPoint(t, look);

    const f = t * (path.fov.length - 1), i = Math.min(path.fov.length - 2, Math.floor(f));
    // widen the lens on portrait screens so subjects stay in frame
    const portrait = cam.aspect < 1 ? lerp(1.4, 1, cam.aspect) : 1;
    const fov = lerp(path.fov[i], path.fov[i + 1], f - i) * portrait;
    if (Math.abs(cam.fov - fov) > 0.01) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }

    cam.position.copy(pos);
    cam.lookAt(look);

    const amp = shot.parallax * (T.reduced ? 0 : 1);
    const dt = Math.min(delta, 0.1);
    ptr.x = damp(ptr.x, T.pointer.x, 2.5, dt);
    ptr.y = damp(ptr.y, T.pointer.y, 2.5, dt);
    off.set(
      (ptr.x + Math.sin(T.time * 0.21) * 0.3) * amp,
      (ptr.y * 0.6 + Math.cos(T.time * 0.17) * 0.25) * amp,
      0,
    ).applyQuaternion(cam.quaternion);
    cam.position.add(off);
    if (shot.floor) cam.position.y = Math.max(cam.position.y, shot.floor(cam.position.x, cam.position.z));
    cam.lookAt(look);
  }, -2);

  return null;
}
