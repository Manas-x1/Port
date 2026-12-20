/** A path of small worn stones set in the sand, sparse and sunken toward both ends. OWNER: World. */
import * as THREE from 'three';
import type { ITerrain } from '../core/types';
import { createRng, randRange, smoothstep } from '../core/math';

const WIDTH = 1.5;
const STEP = 0.36;

export function createPebblePath(
  seed: number,
  line: readonly (readonly [number, number])[],
  terrain: ITerrain,
  colors: { light: THREE.ColorRepresentation; dark: THREE.ColorRepresentation },
): { mesh: THREE.InstancedMesh; dispose(): void } {
  const rng = createRng(seed);
  const curve = new THREE.CatmullRomCurve3(line.map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const length = curve.getLength();

  // One worn cobble: a low seven-sided dome with an uneven rim.
  const geometry = new THREE.CylinderGeometry(0.1, 0.17, 0.11, 7, 1).toNonIndexed();
  const p = geometry.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const wobble = 1 + 0.16 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 3 + 0.7);
    p.setXYZ(i, p.getX(i) * wobble, p.getY(i), p.getZ(i) * wobble);
  }
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, flatShading: true });

  const light = new THREE.Color(colors.light);
  const dark = new THREE.Color(colors.dark);
  const tint = new THREE.Color();
  const matrices: THREE.Matrix4[] = [];
  const tints: THREE.Color[] = [];
  const at = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const dummy = new THREE.Object3D();
  const rows = Math.floor(length / STEP);
  for (let r = 0; r <= rows; r++) {
    const u = r / rows;
    curve.getPointAt(u, at);
    curve.getTangentAt(u, tangent);
    // whole in the middle, going under the sand at the ends (slowly toward the north)
    const kept = smoothstep(0, 0.07, u) * (1 - smoothstep(0.5, 1, u));
    for (let c = 0; c < 4; c++) {
      if (rng() > 0.18 + 0.78 * kept) continue;
      const side = ((c + (r % 2) * 0.5) / 3.5 - 0.5) * WIDTH + randRange(rng, -0.07, 0.07);
      const along = randRange(rng, -0.07, 0.07);
      const x = at.x - tangent.z * side + tangent.x * along;
      const z = at.z + tangent.x * side + tangent.z * along;
      dummy.position.set(x, terrain.heightAt(x, z) + 0.015 - (1 - kept) * randRange(rng, 0.02, 0.07), z);
      dummy.rotation.set(randRange(rng, -0.09, 0.09), rng() * Math.PI * 2, randRange(rng, -0.09, 0.09));
      dummy.scale.set(randRange(rng, 0.8, 1.3), randRange(rng, 0.8, 1.15), randRange(rng, 0.8, 1.25));
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
      tints.push(tint.copy(light).lerp(dark, rng() * 0.6).clone());
    }
  }
  const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
  mesh.name = 'pebble-path';
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  matrices.forEach((matrix, i) => {
    mesh.setMatrixAt(i, matrix);
    mesh.setColorAt(i, tints[i]);
  });
  mesh.computeBoundingSphere();
  return {
    mesh,
    dispose(): void {
      geometry.dispose();
      material.dispose();
      mesh.dispose();
    },
  };
}
