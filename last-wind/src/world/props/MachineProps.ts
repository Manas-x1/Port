/** Parts of the wind machine: stone fans, a capstan for two, and the map in its floor. OWNER: World. */
import * as THREE from 'three';
import type { GameContext } from '../../core/types';
import { TAU, createRng, damp, smoothstep } from '../../core/math';
import { bake, deadCloth, part, tapered } from './TempleProps';

// ------------------------------------------------------------------ fans

export interface RotorOptions {
  position: THREE.Vector3;
  blades: number;
  hub: number;
  radius: number;
  width: number;
  thickness?: number;
  /** Radians the blades are tipped about their own length. */
  tilt?: number;
}

/** A great fan lying flat. Its blades can be stood on, and they carry whoever stands there. */
export class Rotor {
  readonly object = new THREE.Group();
  angle = 0;
  speed = 0;
  private turned = 0;
  private readonly baked: { group: THREE.Group; dispose(): void };

  constructor(readonly o: RotorOptions, stone: THREE.Material, bronze: THREE.Material) {
    const g = new THREE.Group();
    const thick = o.thickness ?? 0.8;
    g.add(part(new THREE.CylinderGeometry(o.hub, o.hub * 0.8, thick * 2.6, 12), stone, 0, -thick * 1.3, 0));
    g.add(part(new THREE.TorusGeometry(o.hub * 0.82, 0.14, 5, 26).rotateX(Math.PI / 2), bronze, 0, 0.02, 0));
    for (let i = 0; i < o.blades; i++) {
      const arm = new THREE.Group();
      arm.rotation.y = (i / o.blades) * TAU;
      const length = o.radius - o.hub * 0.8;
      const blade = part(new THREE.BoxGeometry(o.width, thick, length, 1, 1, 3), stone);
      const p = blade.geometry.getAttribute('position') as THREE.BufferAttribute;
      // narrower at the root, worn at the tip
      for (let k = 0; k < p.count; k++) {
        const t = p.getZ(k) / length + 0.5;
        p.setX(k, p.getX(k) * (0.72 + 0.28 * smoothstep(0, 0.4, t)));
      }
      blade.position.set(0, -thick / 2, o.hub * 0.8 + length / 2);
      blade.rotation.z = o.tilt ?? 0;
      const spine = part(new THREE.BoxGeometry(0.3, 0.22, length * 0.92), bronze, 0, o.tilt ? 0.3 : -thick - 0.05, o.hub * 0.8 + length / 2);
      const cap = part(new THREE.BoxGeometry(o.width * 1.03, thick * 1.15, 0.5), bronze, 0, -thick / 2, o.radius - 0.6);
      cap.rotation.z = o.tilt ?? 0;
      arm.add(blade, spine, cap);
      g.add(arm);
    }
    this.baked = bake(g);
    this.object.add(this.baked.group);
    this.object.position.copy(o.position);
  }

  update(dt: number): void {
    this.turned = this.speed * dt;
    this.angle = (this.angle + this.turned) % TAU;
    this.object.rotation.y = this.angle;
  }

  topAt(x: number, z: number): number {
    const dx = x - this.o.position.x;
    const dz = z - this.o.position.z;
    const r = Math.hypot(dx, dz);
    if (r < this.o.hub) return this.o.position.y;
    if (r > this.o.radius) return -Infinity;
    const step = TAU / this.o.blades;
    const a = Math.atan2(dx, dz) - this.angle;
    const off = a - Math.round(a / step) * step;
    return Math.abs(Math.sin(off)) * r < this.o.width / 2 + 0.25 ? this.o.position.y : -Infinity;
  }

  /** Takes a passenger along with this frame's turn. */
  carry(p: THREE.Vector3): void {
    const { x, z } = this.o.position;
    const c = Math.cos(this.turned);
    const s = Math.sin(this.turned);
    const dx = p.x - x;
    const dz = p.z - z;
    p.x = x + dx * c + dz * s;
    p.z = z + dz * c - dx * s;
  }

  dispose(): void {
    this.baked.dispose();
  }
}

// --------------------------------------------------------------- capstan

const BAR = 3.9;
const HANDS = 1.02;

/** Four bars on a post. He pushes one round; the cape fills like a sail on the bar across from him. */
export class Capstan {
  readonly object = new THREE.Group();
  /** Where the cape is tied while he pushes. */
  readonly far = new THREE.Object3D();
  held = false;
  /** 0..1 of the way round it has to go. */
  amount = 0;
  /** True for one frame. */
  done = false;
  private readonly head = new THREE.Group();
  private readonly guide = new THREE.Vector3();
  private readonly baked: { group: THREE.Group; dispose(): void };
  private last = 0;
  private spin = 0;
  private sound = 0;

  constructor(
    private readonly ctx: GameContext,
    readonly position: THREE.Vector3,
    private readonly turns: number,
    stone: THREE.Material,
    bronze: THREE.Material,
    base: THREE.Group,
  ) {
    const foot = new THREE.Group();
    foot.position.copy(position);
    foot.add(part(new THREE.CylinderGeometry(1.5, 1.8, 0.35, 12), stone, 0, 0.12, 0), part(new THREE.TorusGeometry(BAR - 0.1, 0.05, 4, 40).rotateX(Math.PI / 2), bronze, 0, 0.03, 0));
    base.add(foot);
    const g = new THREE.Group();
    g.add(part(new THREE.CylinderGeometry(0.6, 0.85, 1.8, 10), stone, 0, 0.95, 0), part(new THREE.CylinderGeometry(0.7, 0.7, 0.3, 10), bronze, 0, HANDS + 0.2, 0));
    g.add(part(new THREE.CylinderGeometry(0.13, 0.2, 3.4, 7), bronze, 0, 3.4, 0));
    for (let i = 0; i < 4; i++) {
      const bar = part(new THREE.CylinderGeometry(0.1, 0.14, BAR, 6).rotateX(Math.PI / 2), bronze, 0, HANDS + 0.2, BAR / 2);
      const arm = new THREE.Group();
      arm.rotation.y = (i / 4) * TAU;
      arm.add(bar, part(new THREE.BoxGeometry(0.34, 0.34, 0.5), stone, 0, HANDS + 0.2, BAR - 0.1));
      g.add(arm);
    }
    // the spar the cape is tied to stands over the bar across from him
    const spar = part(tapered(0.16, 0.16, 0.12, 0.12, BAR), bronze, 0, 4.7, 0);
    spar.rotation.x = -Math.PI / 2;
    g.add(spar);
    this.baked = bake(g);
    this.head.add(this.baked.group, this.far);
    this.far.position.set(0, 4.55, -BAR + 0.4);
    this.object.add(this.head);
    this.object.position.copy(position);
    ctx.collision.add({ id: `capstan:${position.x}:${position.z}`, kind: 'circle', x: position.x, z: position.z, radius: 1.1, top: position.y + 3 });
  }

  grab(): void {
    if (this.held || this.amount >= 1) return;
    const p = this.ctx.player.position;
    this.last = Math.atan2(p.x - this.position.x, p.z - this.position.z);
    this.held = true;
    this.spin = 0;
    this.ctx.audio.play('metal-creak', { position: this.position, volume: 0.7 });
  }

  finish(): void {
    this.amount = 1;
    this.held = false;
  }

  update(dt: number): void {
    this.done = false;
    const { player, audio } = this.ctx;
    if (!this.held) {
      this.spin = damp(this.spin, 0, 1.2, dt);
      this.head.rotation.y += this.spin * dt;
      return;
    }
    const p = player.position;
    const dx = p.x - this.position.x;
    const dz = p.z - this.position.z;
    const r = Math.hypot(dx, dz) || 1;
    const angle = Math.atan2(dx, dz);
    let step = angle - this.last;
    step -= Math.round(step / TAU) * TAU;
    this.last = angle;
    // his hands stay on the bar: a little ahead of him
    const ahead = 0.62 / BAR;
    let turn = angle + ahead - this.head.rotation.y;
    turn -= Math.round(turn / TAU) * TAU;
    this.head.rotation.y += turn * Math.min(1, dt * 12);
    if (step > 0) this.amount += step / (this.turns * TAU);
    this.spin = damp(this.spin, step / Math.max(dt, 1e-4), 6, dt);
    // round, and kept on the ring
    this.guide.set(dz / r + (dx / r) * (BAR - 0.55 - r) * 1.4, 0, -dx / r + (dz / r) * (BAR - 0.55 - r) * 1.4).normalize();
    player.guide = this.guide;
    player.carriage = 'shove';
    this.sound -= dt * Math.min(1.4, Math.abs(this.spin));
    if (this.sound <= 0) {
      this.sound = 0.5;
      audio.play('stone-grind', { position: this.position, volume: 0.28, pitch: -3 + 6 * this.amount });
    }
    if (this.amount >= 1) {
      this.amount = 1;
      this.done = true;
      this.release();
    }
  }

  release(): void {
    this.held = false;
    this.ctx.player.guide = null;
    this.ctx.player.carriage = 'none';
  }

  dispose(): void {
    if (this.held) this.release();
    this.baked.dispose();
    this.ctx.collision.remove(`capstan:${this.position.x}:${this.position.z}`);
  }
}

// --------------------------------------------------------------- the map

export interface MapPlace {
  /** Map space: −1..1, z grows toward the door. */
  x: number;
  z: number;
}

/** Every wind of the planet, cut into the floor and lit from under it; and one red line, which is his. */
export class WindMap {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private readonly textures: THREE.CanvasTexture[] = [];

  constructor(inner: number, outer: number, places: readonly MapPlace[], time: { value: number }) {
    const size = 1024;
    const rng = createRng(6006);
    const hole = inner / outer;
    const canvas = (): [HTMLCanvasElement, CanvasRenderingContext2D] => {
      const c = document.createElement('canvas');
      c.width = c.height = size;
      const g = c.getContext('2d')!;
      g.fillStyle = '#000';
      g.fillRect(0, 0, size, size);
      g.lineCap = 'round';
      return [c, g];
    };
    const px = (v: number): number => (v * 0.5 + 0.5) * size;
    /** Red = the line, green = how far along it: a wide pass lays the green down first so its edges stay clean. */
    const draw = (g: CanvasRenderingContext2D, line: readonly (readonly [number, number])[], width: number, pass: 0 | 1): void => {
      for (let i = 1; i < line.length; i++) {
        const along = Math.round((i / line.length) * 255);
        g.strokeStyle = pass ? `rgb(255,${along},0)` : `rgb(0,${along},0)`;
        g.lineWidth = pass ? width : width + 7;
        g.beginPath();
        g.moveTo(px(line[i - 1][0]), px(line[i - 1][1]));
        g.lineTo(px(line[i][0]), px(line[i][1]));
        g.stroke();
      }
    };
    const [winds, w] = canvas();
    const lines: [number, number][][] = [];
    for (let i = 0; i < 74; i++) {
      const a0 = (i / 74) * TAU + rng() * 0.06;
      let r = 0.985;
      let a = a0;
      const line: [number, number][] = [];
      const bend = 0.8 + 0.5 * Math.sin(a0 * 3);
      while (r > hole * 0.98 && line.length < 400) {
        line.push([Math.sin(a) * r, Math.cos(a) * r]);
        const swirl = 0.5 + bend * (1 - r) + 0.55 * Math.sin(r * 9 + a0 * 4) * r;
        a += (0.008 * swirl) / Math.max(r, 0.2);
        r -= 0.0065;
      }
      lines.push(line);
    }
    lines.forEach((l) => draw(w, l, 2.5, 0));
    lines.forEach((l, i) => draw(w, l, 1.6 + (i % 5 === 0 ? 2 : 0), 1));

    const [journey, j] = canvas();
    const curve = new THREE.CatmullRomCurve3(places.map((p) => new THREE.Vector3(p.x, 0, p.z)));
    const path = curve.getPoints(220).map((v) => [v.x, v.z] as [number, number]);
    draw(j, path, 6, 0);
    draw(j, path, 6, 1);
    places.forEach((p, i) => {
      const along = Math.round((i / (places.length - 1)) * 250);
      for (const [r, lit] of [[17, 0], [13, 255], [8, 0], [5, 255]] as const) {
        j.fillStyle = `rgb(${lit},${along},0)`;
        j.beginPath();
        j.arc(px(p.x), px(p.z), r, 0, TAU);
        j.fill();
      }
    });
    this.textures = [winds, journey].map((c) => {
      const t = new THREE.CanvasTexture(c);
      t.flipY = false;
      t.anisotropy = 8;
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      return t;
    });
    const geometry = new THREE.RingGeometry(inner, outer, 72, 1).rotateX(-Math.PI / 2);
    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: time,
        uWake: { value: 0 },
        uJourney: { value: 0 },
        uPull: { value: 1 },
        uWinds: { value: this.textures[0] },
        uPath: { value: this.textures[1] },
        uSize: { value: outer },
      },
      vertexShader: 'varying vec2 vMap; uniform float uSize; void main() { vMap = position.xz / uSize; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uTime, uWake, uJourney, uPull; uniform sampler2D uWinds, uPath; varying vec2 vMap;
        void main() {
          vec2 uv = vMap * 0.5 + 0.5;
          vec4 wind = texture2D(uWinds, uv);
          vec4 path = texture2D(uPath, uv);
          float from = distance(vMap, vec2(0.0, 1.0));
          float awake = smoothstep(from, from + 0.18, uWake * 2.4);
          float front = exp(-pow((uWake * 2.4 - from - 0.08) * 9.0, 2.0)) * step(uWake, 0.99);
          float run = fract(wind.g * 2.0 - uTime * 0.16 * uPull);
          float glow = wind.r * (0.16 + awake * (0.5 + 1.3 * pow(run, 5.0) * uPull) + front * 2.0);
          float walked = path.r * smoothstep(path.g - 0.01, path.g + 0.01, uJourney);
          float tip = exp(-pow((path.g - uJourney) * 26.0, 2.0)) * step(0.004, uJourney) * step(uJourney, 0.995);
          vec3 c = vec3(0.32, 0.82, 0.80) * glow;
          c = mix(c, vec3(1.0, 0.17, 0.09) * (0.95 + 1.6 * tip), walked);
          c += vec3(0.55, 0.5, 0.42) * path.r * 0.12 * (1.0 - walked) * awake;
          float edge = smoothstep(1.0, 0.94, length(vMap));
          gl_FragColor = vec4(c * edge, 1.0);
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.renderOrder = 2;
  }

  /** `pull`: 1 = every wind runs to the tower, 0 = nothing moves any more. */
  set(wake: number, journey: number, pull: number): void {
    const u = this.mesh.material.uniforms;
    u.uWake.value = wake;
    u.uJourney.value = journey;
    u.uPull.value = pull;
  }

  dispose(): void {
    for (const t of this.textures) t.dispose();
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

// ----------------------------------------------------------- the taken

export const DEAD_DYES = [0x9a7330, 0x2f6a6a, 0x6c4a86, 0x9c9a86, 0x8a4b3a, 0x4f6d8c, 0x7d8a63, 0xa86f7d] as const;

/** Cloths of everyone who came before, streaming from one point each. They let go when they are told to. */
export class LostCloths {
  readonly group = new THREE.Group();
  readonly meshes: THREE.Mesh[] = [];
  private readonly rest: Float32Array[] = [];

  constructor(count: number, seed: number) {
    for (let i = 0; i < count; i++) {
      const m = deadCloth(seed + i, DEAD_DYES[i % DEAD_DYES.length], true);
      const material = m.material as THREE.MeshStandardMaterial;
      material.emissive.set(DEAD_DYES[i % DEAD_DYES.length]);
      material.emissiveIntensity = 0.1;
      this.rest.push((m.geometry.getAttribute('position').array as Float32Array).slice());
      this.meshes.push(m);
      this.group.add(m);
    }
  }

  /** Lets the fabric of one cloth wave; `power` 0 = hanging still. */
  wave(index: number, elapsed: number, power: number): void {
    const rest = this.rest[index];
    const p = this.meshes[index].geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = rest[i * 3];
      const y = rest[i * 3 + 1];
      const z = rest[i * 3 + 2];
      const free = Math.min(1, -y / 2.2);
      const w = Math.sin(elapsed * (5 + 3 * power) + y * 3.1 + index * 1.7 + x * 1.5);
      p.setXYZ(i, x + 0.12 * power * free * Math.cos(elapsed * 4 + y * 2 + index), y, z + 0.34 * power * free * w);
    }
    p.needsUpdate = true;
    this.meshes[index].geometry.computeVertexNormals();
  }

  dispose(): void {
    for (const m of this.meshes) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    }
  }
}
