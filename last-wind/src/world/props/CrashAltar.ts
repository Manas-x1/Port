/**
 * The buried altar of Chapter 1: a small builders' plinth with a carved stele
 * (a figure following a strip of cloth) and a turning vane on its table.
 * Built at the origin, y = 0 at ground; the chapter positions `object`.
 */
import * as THREE from 'three';
import { PALETTE } from '../../core/palette';

export interface CrashAltar {
  readonly object: THREE.Group;
  /** 0 = buried under the sand, 1 = fully risen. */
  setRise(amount: number): void;
  /** Heading (radians, 0 = +Z) the vane points along, in the altar's local space. */
  setVaneHeading(heading: number): void;
  /** 0..1 glow of the carving and the vane seam. */
  setGlow(amount: number): void;
  dispose(): void;
}

const BURIED_DEPTH = 2.6;

export function createCrashAltar(): CrashAltar {
  const C = PALETTE.crashSite;
  const object = new THREE.Group();
  object.name = 'crash-altar';
  const body = new THREE.Group();
  object.add(body);

  const stone = new THREE.MeshStandardMaterial({ color: C.ancient, roughness: 0.95, metalness: 0, flatShading: true });
  const stoneDark = new THREE.MeshStandardMaterial({ color: C.rockDark, roughness: 1, metalness: 0, flatShading: true });
  const dark = new THREE.Color(0x24222a);
  const lit = new THREE.Color(C.glow).multiplyScalar(2.4);
  const glow = new THREE.MeshBasicMaterial({ color: dark.clone(), toneMapped: false });
  const geometries: THREE.BufferGeometry[] = [];

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, parent: THREE.Object3D, shadow = true): THREE.Mesh => {
    geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    parent.add(mesh);
    return mesh;
  };

  // Plinth: a stepped, tapered six-sided stack, sunk a little into the sand.
  add(new THREE.CylinderGeometry(1.15, 1.42, 0.5, 6), stoneDark, body).position.y = 0.05;
  add(new THREE.CylinderGeometry(0.66, 0.92, 0.95, 6), stone, body).position.y = 0.75;
  const table = add(new THREE.CylinderGeometry(1.0, 0.8, 0.24, 6), stone, body);
  table.position.y = 1.32;
  table.rotation.y = Math.PI / 6;

  // Stele behind the table, leaning back slightly, carrying the drawing.
  const stele = new THREE.Group();
  stele.position.set(0, 0.2, -1.25);
  stele.rotation.x = -0.1;
  body.add(stele);
  const slabGeometry = new THREE.CylinderGeometry(0.62, 0.95, 2.5, 4, 1);
  slabGeometry.rotateY(Math.PI / 4);
  slabGeometry.scale(1, 1, 0.24);
  add(slabGeometry, stone, stele).position.y = 1.25;

  // The drawing: a small figure (body, head, pack) and a streamer of cloth ahead of and above it.
  const mark = (w: number, h: number, x: number, y: number, tilt: number): void => {
    const m = add(new THREE.BoxGeometry(w, h, 0.03), glow, stele, false);
    m.position.set(x, y, 0.205 + (y - 1.25) * -0.03);
    m.rotation.z = tilt;
  };
  mark(0.07, 0.34, -0.28, 1.05, 0); // body
  mark(0.11, 0.11, -0.28, 1.31, Math.PI / 4); // head
  mark(0.06, 0.16, -0.36, 1.12, 0); // pack
  mark(0.05, 0.2, -0.24, 0.82, 0.25); // leg
  mark(0.05, 0.2, -0.32, 0.82, -0.25); // leg
  mark(0.2, 0.06, 0.02, 1.52, 0.5); // cloth, three rising strokes
  mark(0.2, 0.06, 0.18, 1.64, -0.3);
  mark(0.2, 0.06, 0.34, 1.62, 0.45);
  mark(0.5, 0.025, 0.05, 0.68, 0); // ground line

  // The vane: a low hexagonal cap with a pointer fin that turns on the table.
  const vane = new THREE.Group();
  vane.position.y = 1.47;
  body.add(vane);
  add(new THREE.CylinderGeometry(0.46, 0.52, 0.1, 6), stoneDark, vane);
  const finGeometry = new THREE.ConeGeometry(0.17, 0.95, 4);
  finGeometry.rotateX(Math.PI / 2);
  finGeometry.scale(1, 0.55, 1);
  add(finGeometry, stone, vane).position.set(0, 0.1, 0.2);
  add(new THREE.BoxGeometry(0.035, 0.02, 0.7), glow, vane, false).position.set(0, 0.16, 0.18);

  let rise = -1;
  const api: CrashAltar = {
    object,
    setRise(amount) {
      const value = THREE.MathUtils.clamp(amount, 0, 1);
      if (value === rise) return;
      rise = value;
      body.position.y = -BURIED_DEPTH * (1 - value);
      body.visible = value > 0.001;
    },
    setVaneHeading(heading) {
      vane.rotation.y = heading;
    },
    setGlow(amount) {
      glow.color.copy(dark).lerp(lit, THREE.MathUtils.clamp(amount, 0, 1));
    },
    dispose() {
      for (const geometry of geometries) geometry.dispose();
      stone.dispose();
      stoneDark.dispose();
      glow.dispose();
    },
  };
  api.setRise(0);
  return api;
}
