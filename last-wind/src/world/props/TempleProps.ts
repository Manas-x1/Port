/** Chapter 3 props: columns, wind fountains, the fallen and their cloths. OWNER: World. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { PALETTE } from '../../core/palette';
import { createRng } from '../../core/math';
import { applyModel } from '../ModelLibrary';

const P = PALETTE.silentArchitecture;

export const stoneMaterial = (color: number): THREE.MeshStandardMaterial =>
  new THREE.MeshStandardMaterial({ color, roughness: 0.93, flatShading: true });

export function part(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** A block that narrows upward, standing on y = 0. */
export function tapered(w0: number, d0: number, w1: number, d1: number, h: number): THREE.BufferGeometry {
  const g = new THREE.BoxGeometry(1, 1, 1);
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const up = p.getY(i) + 0.5;
    p.setXYZ(i, p.getX(i) * (w0 + (w1 - w0) * up), up * h, p.getZ(i) * (d0 + (d1 - d0) * up));
  }
  g.computeVertexNormals();
  return g;
}

/** Merges everything under `root` into one mesh per material: a whole building in a handful of draws. */
export function bake(root: THREE.Group): { group: THREE.Group; dispose(): void } {
  root.updateMatrixWorld(true);
  const byMaterial = new Map<THREE.Material, THREE.BufferGeometry[]>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const source = node.geometry as THREE.BufferGeometry;
    const g = source.index ? source.toNonIndexed() : source.clone();
    for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
    g.applyMatrix4(node.matrixWorld);
    source.dispose();
    const material = node.material as THREE.Material;
    const list = byMaterial.get(material);
    if (list) list.push(g);
    else byMaterial.set(material, [g]);
  });
  const group = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  for (const [material, list] of byMaterial) {
    const merged = mergeGeometries(list);
    for (const g of list) g.dispose();
    geometries.push(merged);
    const mesh = new THREE.Mesh(merged, material);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
  }
  return {
    group,
    dispose(): void {
      for (const g of geometries) g.dispose();
      for (const m of byMaterial.keys()) m.dispose();
    },
  };
}

/** An empty bronze banner hook reaching out along +Z. */
export function hook(bronze: THREE.Material, x: number, y: number, z: number, scale = 1): THREE.Group {
  const g = new THREE.Group();
  g.add(part(new THREE.BoxGeometry(0.14, 0.14, 1), bronze, 0, 0, 0.45));
  const curl = part(new THREE.TorusGeometry(0.26, 0.055, 5, 8, 4.2), bronze, 0, -0.24, 0.95);
  curl.rotation.y = Math.PI / 2;
  g.add(curl);
  g.position.set(x, y, z);
  g.scale.setScalar(scale);
  return g;
}

export function column(height: number, stone: THREE.Material, bronze: THREE.Material, broken = false): THREE.Group {
  const g = new THREE.Group();
  g.add(part(tapered(4, 4, 3.8, 3.8, 0.8), stone), part(new THREE.CylinderGeometry(1.45, 1.7, 1.1, 8), stone, 0, 1.3, 0));
  g.add(part(new THREE.CylinderGeometry(broken ? 1.02 : 0.92, 1.2, height - 2, 8), stone, 0, height / 2 + 0.8, 0));
  if (broken) {
    const top = part(new THREE.ConeGeometry(1.02, 1.6, 8, 1), stone, 0.2, height + 0.4, 0);
    top.rotation.z = 0.35;
    g.add(top);
  } else {
    g.add(part(new THREE.CylinderGeometry(1.9, 0.95, 1.5, 8), stone, 0, height - 0.6, 0), part(tapered(3.3, 3.3, 4.2, 4.2, 0.8), stone, 0, height + 0.1, 0));
    g.add(hook(bronze, 0, 9, 1));
  }
  return g;
}

/** A limp, torn strip of someone else's cloth: crumpled on the ground or hanging from a hook. */
export function deadCloth(seed: number, color: number, hanging: boolean): THREE.Mesh {
  const rng = createRng(seed);
  const g = new THREE.PlaneGeometry(0.85, 2.3, 5, 12);
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) / 0.85;
    const v = p.getY(i) / 2.3 + 0.5;
    const torn = v < 0.12 ? (rng() - 0.3) * 0.35 : 0;
    if (hanging) p.setXYZ(i, u * 0.85 * (0.35 + 0.65 * (1 - v)), -(1 - v) * 2.2 + torn, 0.14 * Math.sin(u * 9 + v * 2) * (1.1 - v));
    else p.setXYZ(i, u * 0.95 + 0.22 * Math.sin(v * 5), 0.06 + 0.11 * Math.abs(Math.sin(u * 7 + v * 6)) * (0.4 + 0.6 * rng()), (v - 0.5) * 2 + torn);
  }
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 1, side: THREE.DoubleSide, flatShading: true }));
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

type Vec = readonly [number, number, number];

function limb(material: THREE.Material, from: Vec, to: Vec, r = 0.035): THREE.Mesh {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const mesh = part(new THREE.CylinderGeometry(r, r * 1.3, a.distanceTo(b), 5), material);
  mesh.position.copy(a).lerp(b, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  return mesh;
}

/** The bones of another traveller. Forward is +Z. */
export function skeleton(pose: 'sitting' | 'reaching', bone: THREE.Material, gear: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  const body = new THREE.Group();
  const skull = part(new THREE.IcosahedronGeometry(0.15, 1), bone, 0, 0.76, 0.04);
  skull.scale.set(0.88, 1, 1.08);
  body.add(skull, part(new THREE.BoxGeometry(0.15, 0.07, 0.14), bone, 0, 0.63, 0.1));
  for (const x of [-0.055, 0.055]) body.add(part(new THREE.IcosahedronGeometry(0.038, 0), gear, x, 0.77, 0.175));
  body.add(limb(bone, [0, 0.05, 0], [0, 0.62, 0], 0.03));
  for (let i = 0; i < 5; i++) {
    const rib = part(new THREE.TorusGeometry(0.15 - Math.abs(i - 2) * 0.015, 0.017, 4, 9, 4.9), bone, 0, 0.23 + i * 0.075, 0.05);
    rib.rotation.set(Math.PI / 2, 0, Math.PI / 2);
    body.add(rib);
  }
  body.add(part(new THREE.BoxGeometry(0.28, 0.1, 0.16), bone, 0, 0.04, 0), limb(bone, [-0.2, 0.56, 0], [0.2, 0.56, 0], 0.024));
  body.add(part(new THREE.BoxGeometry(0.34, 0.4, 0.16), gear, 0, 0.36, -0.19));
  g.add(body);
  if (pose === 'sitting') {
    skull.rotation.x = 0.5;
    body.rotation.x = 0.12;
    body.position.y = 0.06;
    for (const s of [-1, 1]) {
      g.add(limb(bone, [s * 0.1, 0.1, 0], [s * 0.17, 0.4, 0.36]), limb(bone, [s * 0.17, 0.4, 0.36], [s * 0.15, 0.03, 0.62]));
      g.add(limb(bone, [s * 0.2, 0.6, 0.06], [s * 0.26, 0.32, 0.12], 0.026), limb(bone, [s * 0.26, 0.32, 0.12], [s * 0.12, 0.2, 0.34], 0.024));
    }
  } else {
    body.rotation.x = Math.PI / 2 - 0.08;
    body.position.y = 0.15;
    g.add(limb(bone, [0.2, 0.14, 0.56], [0.22, 0.09, 0.92], 0.026), limb(bone, [0.22, 0.09, 0.92], [0.12, 0.05, 1.28], 0.024));
    for (let f = -1; f <= 1; f++) g.add(limb(bone, [0.12, 0.05, 1.28], [0.1 + f * 0.05, 0.03, 1.42], 0.01));
    g.add(limb(bone, [-0.2, 0.14, 0.56], [-0.36, 0.07, 0.3], 0.026), limb(bone, [-0.36, 0.07, 0.3], [-0.2, 0.05, 0.08], 0.024));
    for (const s of [-1, 1]) g.add(limb(bone, [s * 0.1, 0.12, 0], [s * 0.14, 0.09, -0.45]), limb(bone, [s * 0.14, 0.09, -0.45], [s * 0.1, 0.05, -0.9]));
  }
  g.scale.setScalar(1.15);
  return g;
}

export interface WindFountain {
  readonly object: THREE.Group;
  /** 0..1: how hard it blows (brightens while it fills the cloth). */
  setFlow(amount: number): void;
  dispose(): void;
}

const AIR_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const AIR_FRAG = /* glsl */ `
uniform float uTime;
uniform float uFlow;
uniform vec3 uColor;
varying vec2 vUv;
float h(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float n(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), f.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  float a = vUv.x * 12.0;
  vec2 rise = vec2(vUv.y * 5.0, vUv.y * 3.0 - uTime * 2.2);
  float streak = mix(n(vec2(a, 0.0) + rise), n(vec2(a - 12.0, 0.0) + rise), smoothstep(0.85, 1.0, vUv.x));
  float alpha = smoothstep(0.48, 0.8, streak) * (1.0 - smoothstep(0.15, 1.0, vUv.y)) * smoothstep(0.0, 0.05, vUv.y);
  gl_FragColor = vec4(uColor, alpha * (0.26 + 0.2 * uFlow));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Air rising out of the pipes under the floor: the only wind in this place. */
export function createWindFountain(time: { value: number }): WindFountain {
  const object = new THREE.Group();
  const stone = stoneMaterial(P.stoneLight);
  const glow = new THREE.MeshBasicMaterial({ toneMapped: false });
  const color = new THREE.Color(0xcfe9e6);
  const uFlow = { value: 0 };
  const geometries: THREE.BufferGeometry[] = [];
  const add = (g: THREE.BufferGeometry, m: THREE.Material, y: number, shadow: boolean): THREE.Mesh => {
    geometries.push(g);
    const mesh = part(g, m, 0, y, 0);
    mesh.castShadow = mesh.receiveShadow = shadow;
    object.add(mesh);
    return mesh;
  };
  add(new THREE.CylinderGeometry(1.75, 2.05, 0.22, 10), stone, 0.02, true);
  add(new THREE.TorusGeometry(1.32, 0.07, 5, 28).rotateX(Math.PI / 2), glow, 0.14, false);
  add(new THREE.TorusGeometry(0.62, 0.05, 5, 22).rotateX(Math.PI / 2), glow, 0.14, false);
  const airs = [1.15, 0.6].map((r, i) => {
    const material = new THREE.ShaderMaterial({
      vertexShader: AIR_VERT,
      fragmentShader: AIR_FRAG,
      uniforms: { uTime: time, uFlow, uColor: { value: color } },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    add(new THREE.CylinderGeometry(r * 1.35, r, 6 - i, 24, 1, true), material, 3.1 - i * 0.5, false).renderOrder = 8;
    return material;
  });
  const setFlow = (amount: number): void => {
    uFlow.value = amount;
    glow.color.copy(color).multiplyScalar(0.75 + 0.6 * amount);
  };
  setFlow(0);
  applyModel({ object }, 'shared/fountain');
  return {
    object,
    setFlow,
    dispose() {
      for (const g of geometries) g.dispose();
      for (const m of airs) m.dispose();
      stone.dispose();
      glow.dispose();
    },
  };
}
