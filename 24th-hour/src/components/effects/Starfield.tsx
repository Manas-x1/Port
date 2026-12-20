'use client';

import type { Ref } from 'react';
import type * as THREE from 'three';
import { randDir } from '@/lib/animation/math';
import { ParticleSystem, type Fill } from './ParticleSystem';

const fill: Fill = (o, r) => {
  const d = randDir(r);
  const R = 420;
  o.p = [d[0] * R, d[1] * R, d[2] * R];
  o.size = 0.32 + Math.pow(r(), 7) * 1.5;
  const k = r(), b = 0.35 + 0.65 * r();
  const c = k < 0.14 ? [1, 0.74, 0.55] : k < 0.3 ? [0.68, 0.79, 1] : [1, 0.97, 0.92];
  o.c = [c[0] * b, c[1] * b, c[2] * b];
};

/** follows the camera, so it reads as an infinitely distant sky */
const OPTS = {
  motion: /* glsl */ `
    p += cameraPosition;
    alpha *= 0.72 + 0.28 * sin(uTime * (0.5 + aSeed.x * 2.2) + aSeed.y * 50.0);
  `,
  maxSize: 12,
};

/**
 * The same seed is used wherever a starfield appears, so the sky stays
 * recognisably the same sky from scene to scene.
 */
export function Starfield({ ref, count = 5200 }: { ref?: Ref<THREE.ShaderMaterial>; count?: number }) {
  return <ParticleSystem ref={ref} count={count} seed={7} fill={fill} opts={OPTS} order={-8} />;
}
