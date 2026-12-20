// Little big-headed figures: the ones on the room's shelf and the people in the street.
import * as THREE from 'three';
import { face } from './paint';

export function makeFigure({ mat, add, cyl, group }, parent, { x = 0, y = 0, z = 0, ry = 0, hair, iris, coat, style, skin = '#ffe3d3', stand = true }) {
  const f = group(x, y, z, ry, parent), hm = mat(hair), cm = mat(coat), sm = mat(skin), ink = mat('#2c2a3c');
  if (stand) add(f, cyl(0.17, 0.19, 0.035, 28), ink, 0, 0.018, 0);
  for (const q of [-1, 1]) {
    add(f, new THREE.CapsuleGeometry(0.035, 0.07, 4, 10), ink, q * 0.05, 0.1, 0);
    add(f, new THREE.CapsuleGeometry(0.03, 0.1, 4, 10), cm, q * 0.115, 0.22, 0.01, 0, 0, q * 0.5);
    add(f, new THREE.SphereGeometry(0.03, 10, 8), sm, q * 0.15, 0.155, 0.015);
  }
  add(f, cyl(0.055, 0.105, 0.19, 20), cm, 0, 0.23, 0);
  const hd = group(0, 0.48, 0, 0, f);
  add(hd, new THREE.SphereGeometry(0.2, 36, 24), mat('', face(iris, skin))).scale.set(1, 0.94, 0.95);
  add(hd, new THREE.SphereGeometry(0.222, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.62), hm, 0, 0.012, -0.03, -0.62);
  // bangs: overlapping locks that fan out from the crown
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.32, lock = add(hd, new THREE.SphereGeometry(1, 16, 12), hm, Math.sin(a) * 0.178, 0.105, Math.cos(a) * 0.17 - 0.01);
    lock.rotation.set(-0.3, a, i * -0.07, 'YXZ');
    lock.scale.set(0.05, i % 2 ? 0.1 : 0.125, 0.035);
  }
  if (style === 0) add(hd, new THREE.SphereGeometry(0.215, 24, 18), hm, 0, -0.04, -0.05).scale.set(1.04, 1.02, 0.8);
  if (style === 1) for (const q of [-1, 1]) add(hd, new THREE.SphereGeometry(0.075, 16, 12), hm, q * 0.21, 0.02, -0.06, 0, 0, q * 0.3).scale.set(0.8, 1.9, 0.8);
  if (style === 2) for (let i = 0; i < 6; i++) add(hd, new THREE.ConeGeometry(0.06, 0.17, 7), hm, Math.cos(i) * 0.1, 0.2, Math.sin(i) * 0.1 - 0.04, Math.sin(i) * 0.7, 0, -Math.cos(i) * 0.7);
  return f;
}
