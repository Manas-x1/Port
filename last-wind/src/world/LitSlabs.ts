/**
 * A floor that is mostly gone. Small holes high in the west wall each throw one spot of evening light on one
 * stone, and those are the stones that still hold. OWNER: World.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createRng } from '../core/math';

export interface LitSlabsOptions {
  /** South-west corner; rows run north. */
  x: number;
  z: number;
  y: number;
  columns: number;
  rows: number;
  width: number;
  depth: number;
  /** [row, column] of the stones that hold. */
  safe: readonly (readonly [number, number])[];
  /** The inner face of the wall the light comes through, and the way the light goes. */
  wallX: number;
  ray: THREE.Vector3;
  colors: readonly number[];
  foot: number;
}

const G = 15;

export class LitSlabs {
  readonly group = new THREE.Group();
  /** Set for one frame: a stone has just started to go (1) or gone (2). */
  event: 0 | 1 | 2 = 0;
  readonly where = new THREE.Vector3();
  private readonly mesh: THREE.InstancedMesh;
  private readonly slabs: { x: number; z: number; safe: boolean; clock: number; fall: number; tilt: number; sink: number }[] = [];
  private readonly o = new THREE.Object3D();
  private readonly glow: THREE.ShaderMaterial;
  private readonly things: { dispose(): void }[] = [];

  constructor(private readonly options: LitSlabsOptions) {
    const { columns, rows, width, depth, safe, ray, wallX } = options;
    const rng = createRng(8181);
    const top = new THREE.BoxGeometry(width - 0.09, 0.46, depth - 0.09).translate(0, -0.23, 0);
    const post = new THREE.CylinderGeometry(0.55, 0.8, options.y - options.foot, 6).translate(0, -0.46 - (options.y - options.foot) / 2, 0);
    const geometry = mergeGeometries([top, post]);
    top.dispose();
    post.dispose();
    const material = new THREE.MeshStandardMaterial({ roughness: 0.94, flatShading: true });
    this.mesh = new THREE.InstancedMesh(geometry, material, columns * rows);
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    this.group.add(this.mesh);
    this.things.push(geometry, material, this.mesh);

    const spots: number[] = [];
    const spotUv: number[] = [];
    const beams: number[] = [];
    const beamUv: number[] = [];
    const tone = new THREE.Color();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < columns; c++) {
        const x = options.x + (c + 0.5) * width;
        const z = options.z - (r + 0.5) * depth;
        const holds = safe.some(([sr, sc]) => sr === r && sc === c);
        this.mesh.setColorAt(this.slabs.length, tone.setHex(options.colors[Math.floor(rng() * options.colors.length)]));
        this.slabs.push({ x, z, safe: holds, clock: -1, fall: 0, tilt: (rng() - 0.5) * 2, sink: rng() * 0.05 });
        if (!holds) continue;
        // follow the light back from the stone to the wall it came through
        const t = (x - wallX) / ray.x;
        const hole = new THREE.Vector3(wallX + 0.06, options.y - ray.y * t, z - ray.z * t);
        const w = 1.5;
        const d = 1.35;
        const put = (list: number[], uvs: number[], points: readonly (readonly [number, number, number])[], uv: readonly (readonly [number, number])[]): void => {
          for (const k of [0, 1, 2, 0, 2, 3]) {
            list.push(...points[k]);
            uvs.push(...uv[k]);
          }
        };
        const square = [[0, 0], [1, 0], [1, 1], [0, 1]] as const;
        put(spots, spotUv, [[x - w, options.y + 0.03, z + d], [x + w, options.y + 0.03, z + d], [x + w, options.y + 0.03, z - d], [x - w, options.y + 0.03, z - d]], square);
        // the opening itself
        const hh = w / 1.606;
        put(spots, spotUv, [[hole.x, hole.y - hh, hole.z + d], [hole.x, hole.y - hh, hole.z - d], [hole.x, hole.y + hh, hole.z - d], [hole.x, hole.y + hh, hole.z + d]], square.map(([u, v]) => [u * 0.5 + 0.25, v * 0.5 + 0.25] as const));
        // and the light between them, two crossed sheets
        put(beams, beamUv, [[hole.x, hole.y, hole.z + d * 0.8], [hole.x, hole.y, hole.z - d * 0.8], [x, options.y, z - d * 0.8], [x, options.y, z + d * 0.8]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
        put(beams, beamUv, [[hole.x, hole.y - hh * 0.8, hole.z], [hole.x, hole.y + hh * 0.8, hole.z], [x + w * 0.8, options.y, z], [x - w * 0.8, options.y, z]], [[0, 0], [1, 0], [1, 1], [0, 1]]);
      }
    }
    const build = (positions: number[], uvs: number[], fragment: string): THREE.ShaderMaterial => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      const m = new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color(0xffc583) } },
        vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: `uniform float uTime; uniform vec3 uColor; varying vec2 vUv; void main() { ${fragment} }`,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
      });
      const mesh = new THREE.Mesh(g, m);
      mesh.renderOrder = 7;
      this.group.add(mesh);
      this.things.push(g, m);
      return m;
    };
    this.glow = build(spots, spotUv, 'vec2 e = smoothstep(0.0, 0.13, vUv) * smoothstep(1.0, 0.87, vUv); gl_FragColor = vec4(uColor, e.x * e.y * (0.5 + 0.03 * sin(uTime * 1.3)));');
    build(beams, beamUv, 'float a = smoothstep(0.0, 0.3, vUv.x) * smoothstep(1.0, 0.7, vUv.x); gl_FragColor = vec4(uColor, a * (0.12 - 0.05 * vUv.y));');
    this.write(0);
  }

  topAt(x: number, z: number): number {
    const { width, depth, columns, rows } = this.options;
    const c = Math.floor((x - this.options.x) / width);
    const r = Math.floor((this.options.z - z) / depth);
    if (c < 0 || c >= columns || r < 0 || r >= rows) return -Infinity;
    return this.slabs[r * columns + c].fall === 0 ? this.options.y : -Infinity;
  }

  update(dt: number, elapsed: number, feet: THREE.Vector3, grounded: boolean): void {
    this.event = 0;
    const { width, depth, y } = this.options;
    this.glow.uniforms.uTime.value = elapsed;
    for (const s of this.slabs) {
      if (s.safe) continue;
      const on = grounded && Math.abs(feet.y - y) < 0.5 && Math.abs(feet.x - s.x) < width / 2 - 0.1 && Math.abs(feet.z - s.z) < depth / 2 - 0.1;
      if (on && s.clock < 0) {
        s.clock = 0;
        this.event = 1;
        this.where.set(s.x, y, s.z);
      }
      if (s.clock >= 0) s.clock += dt;
      if (s.clock > 0.5 && s.fall === 0) {
        s.fall = 0.001;
        this.event = 2;
        this.where.set(s.x, y, s.z);
      }
      if (s.fall > 0) s.fall += dt;
    }
    this.write(elapsed);
  }

  reset(): void {
    for (const s of this.slabs) {
      s.clock = -1;
      s.fall = 0;
    }
  }

  private write(elapsed: number): void {
    this.slabs.forEach((s, i) => {
      const shake = s.clock >= 0 && s.fall === 0 ? 0.035 * Math.sin(elapsed * 70 + i) : 0;
      this.o.position.set(s.x + shake, this.options.y - s.sink - (s.clock >= 0 ? 0.05 : 0) - 0.5 * G * s.fall * s.fall, s.z);
      this.o.rotation.set(s.tilt * 0.18 * s.fall, 0, s.tilt * 0.25 * s.fall);
      this.o.scale.setScalar(s.fall > 3 ? 0 : 1);
      this.o.updateMatrix();
      this.mesh.setMatrixAt(i, this.o.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    for (const t of this.things) t.dispose();
  }
}
