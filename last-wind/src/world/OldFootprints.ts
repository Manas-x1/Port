/** Footprints that are not his: long-strided, half filled in by the wind. OWNER: World. */
import * as THREE from 'three';
import type { ITerrain } from '../core/types';
import { createRng } from '../core/math';

const BOOT: readonly (readonly [number, number])[] = [
  [-0.05, -0.17], [0.05, -0.17], [0.07, -0.03], [0.076, 0.09], [0.045, 0.19], [-0.045, 0.19], [-0.076, 0.09], [-0.07, -0.03],
];

/** A line of prints along the points. `gone(t)` 0..1: how much the wind has taken at each part of the way. */
export function createOldFootprints(points: readonly (readonly [number, number])[], terrain: ITerrain, seed: number, gone: (t: number) => number): THREE.Mesh & { dispose(): void } {
  const rng = createRng(seed);
  const curve = new THREE.CatmullRomCurve3(points.map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const steps = Math.floor(curve.getLength() / 0.98);
  const positions: number[] = [];
  const colors: number[] = [];
  const at = new THREE.Vector3();
  const to = new THREE.Vector3();
  for (let i = 0; i < steps; i++) {
    const t = i / steps;
    const taken = Math.min(1, Math.max(0, gone(t)));
    if (rng() < taken * 0.75) continue;
    curve.getPointAt(t, at);
    curve.getTangentAt(t, to);
    const side = i % 2 === 0 ? 1 : -1;
    const x = at.x - to.z * side * 0.17;
    const z = at.z + to.x * side * 0.17;
    const yaw = Math.atan2(to.x, to.z) + (rng() - 0.5) * 0.12 - side * 0.1;
    const sin = Math.sin(yaw);
    const cos = Math.cos(yaw);
    const fade = 0.62 + 0.34 * taken + rng() * 0.05;
    // blown sand has crept over one end of each print
    const cut = -0.17 + 0.36 * taken * rng();
    const put = (px: number, pz: number, shade: number): void => {
      const lz = Math.max(pz, cut) * 1.12;
      const wx = x + px * 1.12 * cos + lz * sin;
      const wz = z - px * 1.12 * sin + lz * cos;
      positions.push(wx, terrain.heightAt(wx, wz) + 0.022, wz);
      colors.push(shade, shade * 0.975, shade * 0.95);
    };
    for (let k = 0; k < BOOT.length; k++) {
      const a = BOOT[k];
      const b = BOOT[(k + 1) % BOOT.length];
      put(0, 0.01, fade);
      put(b[0], b[1], Math.min(1, fade + 0.12));
      put(a[0], a[1], Math.min(1, fade + 0.12));
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  const material = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.DstColorFactor,
    blendDst: THREE.ZeroFactor,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    toneMapped: false,
    fog: false,
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'old-footprints';
  mesh.renderOrder = -11;
  return Object.assign(mesh, { dispose: () => (geometry.dispose(), material.dispose()) });
}
