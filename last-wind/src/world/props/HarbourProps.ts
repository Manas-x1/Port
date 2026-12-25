/** Chapter VII's things: the ship whose petals are bare, the planet from outside, and the house with the light on. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createRng, damp } from '../../core/math';
import { PALETTE } from '../../core/palette';
import { deadCloth, part, tapered } from './TempleProps';

const P = PALETTE.finalEscape;
/** Height of its floor above the harbour floor, and how far from the middle one can stand. */
export const DECK = 3.6;
export const FLOOR = 4.25;
const PETALS = 8;
/** The bud is open to the south: that is the way in, and where one looks in from. */
const GAP = 80;
const RIM = 4.4;
const LONG = 12.5;

/** A point on the middle rib of a folded petal; x = 0, y up, z away from the middle. */
const along = (t: number, target = new THREE.Vector3()): THREE.Vector3 => target.set(0, LONG * t, 1.25 * Math.sin(Math.PI * t) - 3.5 * Math.pow(t, 2.4));
const half = (t: number): number => 0.35 * (1 - t) + 1.55 * Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(t, 0.8))), 0.9);

/** The ship: a tall seed standing on its point. Its petals are bare ribs, folded shut; cloth has to fill them. */
export class SeedVessel {
  readonly object = new THREE.Group();
  /** The end of the stem in the middle: where a cape can be hoisted. */
  readonly stemTop = new THREE.Vector3(0, 18.1, -2.1);
  readonly stemFoot = new THREE.Vector3(0, DECK, -1.2);
  /** Where the others' cloths belong: three to a petal, one from the tip down and two from the root up. */
  readonly slots: { anchor: THREE.Object3D; scale: THREE.Vector3; tip: boolean }[] = [];
  /** 0 dark … 1 awake. */
  awake = 0;
  /** 0 a bud … 1 a flower. */
  open = 0;
  private glow = 0;
  private spread = 0;
  private readonly petals: THREE.Group[] = [];
  private readonly sepals: THREE.Group[] = [];
  private readonly seam: THREE.MeshBasicMaterial;
  private readonly made: { dispose(): void }[] = [];

  constructor(bronze: THREE.Material) {
    const shell = this.keep(new THREE.MeshStandardMaterial({ color: 0x5b5468, roughness: 0.75, flatShading: true, side: THREE.DoubleSide }));
    const pale = this.keep(new THREE.MeshStandardMaterial({ color: 0x9a8a78, roughness: 0.9, flatShading: true }));
    this.seam = this.keep(new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
    const lathe = (points: [number, number][], segments: number, from = 0, length = Math.PI * 2): THREE.BufferGeometry =>
      this.keep(new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments, from, length));
    const tube = (points: THREE.Vector3[], r: number, segments = 28): THREE.BufferGeometry => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), segments, r, 5);

    // the seed itself, and a rim with a doorway in it
    const body: [number, number][] = [[0.05, 0.2], [0.8, 0.5], [2.5, 1.25], [4.05, 2.35], [4.75, 3.3], [4.6, DECK]];
    this.add(part(lathe(body, 20), shell));
    this.add(part(lathe([[4.62, DECK - 0.3], [4.8, DECK + 0.45], [4.45, DECK + 0.55], [4.28, DECK - 0.05]], 20, 0.4, Math.PI * 2 - 0.8), bronze));
    for (let i = 0; i < 10; i++) {
      const a = ((i + 0.5) / 10) * Math.PI * 2;
      const line = body.slice(1).map(([r, y]) => new THREE.Vector3(Math.sin(a) * (r + 0.03), y, Math.cos(a) * (r + 0.03)));
      this.add(part(this.keep(tube(line, 0.05)), this.seam)).castShadow = false;
    }
    // the floor: plates like the inside of a shell, with a line of light wound over them
    for (const [r0, r1, n] of [[0.02, 1.5, 6], [1.53, 2.95, 12], [2.98, 4.32, 18]] as const) {
      for (let i = 0; i < n; i++) this.add(part(this.keep(new THREE.RingGeometry(r0, r1, 2, 1, (i / n) * Math.PI * 2 + 0.012, (Math.PI * 2) / n - 0.024).rotateX(-Math.PI / 2)), pale, 0, DECK - 0.015 * (i % 2), 0)).castShadow = false;
    }
    const wound = Array.from({ length: 60 }, (_, i) => new THREE.Vector3(Math.sin(i * 0.23) * (0.9 + i * 0.054), DECK + 0.012, Math.cos(i * 0.23) * (0.9 + i * 0.054)));
    this.add(part(this.keep(tube(wound, 0.03, 160)), this.seam)).castShadow = false;

    // the stem: it bends over at the end, like something that was in bud
    const stem = [this.stemFoot, new THREE.Vector3(0, 8, -1.35), new THREE.Vector3(0, 14, -0.95), new THREE.Vector3(0, 17.6, -0.9), new THREE.Vector3(0, 18.7, -1.45), this.stemTop];
    this.add(part(this.keep(tube(stem, 0.13, 60)), bronze));
    this.add(part(this.keep(new THREE.CylinderGeometry(0.15, 0.42, 3.4, 8)), shell, 0, DECK + 1.6, -1.22));
    this.add(part(this.keep(tube(stem.map((p) => p.clone().add(new THREE.Vector3(0, 0, 0.13))), 0.035, 60)), this.seam)).castShadow = false;

    // one petal: two edges, a middle rib, and veins between them
    const T = Array.from({ length: 15 }, (_, i) => i / 14);
    const edge = (side: number): THREE.Vector3[] => T.map((t) => along(t).setX(side * half(t)));
    const veins = [0.3, 0.52, 0.72].flatMap((t) => [-1, 1].map((side) => tube([along(t - 0.07), along(t).setX((side * half(t)) / 2), along(t + 0.03).setX(side * half(t + 0.03))], 0.03, 6)));
    const frame = this.keep(mergeGeometries([tube(edge(-1), 0.1), tube(edge(1), 0.1), ...veins]));
    const rib = this.keep(tube(T.map((t) => along(t)), 0.045));
    for (let i = 0; i < PETALS; i++) {
      const a = ((-180 + GAP / 2 + ((i + 0.5) * (360 - GAP)) / PETALS) * Math.PI) / 180;
      const petal = new THREE.Group();
      petal.rotation.order = 'YXZ';
      petal.position.set(Math.sin(a) * RIM, DECK + 0.45, -Math.cos(a) * RIM);
      petal.rotation.y = Math.PI - a;
      const light = part(rib, this.seam);
      light.castShadow = false;
      petal.add(part(frame, bronze), light);
      this.petals.push(petal);
      this.add(petal);
    }
    // `shift`: neighbouring cloths come from different people
    for (const [from, to, width, side, shift] of [[0.985, 0.47, 3.5, 0, 0], [0.03, 0.54, 1.95, -1, 3], [0.03, 0.56, 1.95, 1, 5]] as const) {
      const start = along(from);
      const y = start.clone().sub(along(to));
      const length = y.length();
      y.normalize();
      const x = new THREE.Vector3(1, 0, 0);
      const turn = new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y));
      for (let i = 0; i < PETALS; i++) {
        const anchor = new THREE.Object3D();
        anchor.position.copy(start).x = side * 0.2;
        anchor.quaternion.setFromRotationMatrix(turn).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -side * 0.1));
        this.petals[(i + shift) % PETALS].add(anchor);
        this.slots.push({ anchor, scale: new THREE.Vector3(width, length / 2.2, 1.7), tip: side === 0 });
      }
    }
    // the husk under it: six leaves that let go when it wakes
    const leaf = this.keep(tapered(1.7, 0.2, 0.25, 0.08, 5.2));
    const vein = this.keep(new THREE.BoxGeometry(0.09, 4.4, 0.08));
    for (let i = 0; i < 6; i++) {
      const a = ((i + 0.5) / 6) * Math.PI * 2;
      const sepal = new THREE.Group();
      sepal.rotation.order = 'YXZ';
      sepal.position.set(Math.sin(a) * 2.7, 1.15, Math.cos(a) * 2.7);
      sepal.rotation.y = a;
      const light = part(vein, this.seam, 0, 2.4, 0.1);
      light.castShadow = false;
      sepal.add(part(leaf, shell), light);
      this.sepals.push(sepal);
      this.add(sepal);
    }
    this.update(0, 0);
  }

  private keep<T extends { dispose(): void }>(thing: T): T {
    this.made.push(thing);
    return thing;
  }

  private add<T extends THREE.Object3D>(o: T): T {
    this.object.add(o);
    return o;
  }

  update(dt: number, elapsed: number): void {
    this.glow = damp(this.glow, this.awake, 0.9, dt);
    this.spread = damp(this.spread, this.open, 0.75, dt);
    this.seam.color.setHex(P.gold).multiplyScalar(0.03 + this.glow * (1.5 + 0.18 * Math.sin(elapsed * 2.2)));
    this.petals.forEach((p, i) => (p.rotation.x = 0.93 * this.spread + 0.03 * this.spread * Math.sin(elapsed * 1.4 + i * 1.9)));
    this.sepals.forEach((s, i) => (s.rotation.x = 0.8 + 1.1 * this.glow + 0.05 * this.glow * Math.sin(elapsed * 1.6 + i)));
  }

  /** Skips the opening (a saved game is picked up in the air). */
  settle(): void {
    this.glow = this.awake;
    this.spread = this.open;
  }

  dispose(): void {
    for (const d of this.made) d.dispose();
  }
}

/** The whole world, seen from outside it. */
export class Planet {
  readonly mesh: THREE.Mesh;
  readonly stars: THREE.Points;
  private readonly uniforms = {
    uTime: { value: 0 },
    uSun: { value: new THREE.Vector3(-0.72, 0.32, 0.62).normalize() },
    uShow: { value: 0 },
    uRed: { value: 0 },
  };
  private readonly starMaterial: THREE.PointsMaterial;

  constructor() {
    const material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      transparent: true,
      vertexShader: /* glsl */ `
varying vec3 vN; varying vec3 vP; varying vec3 vV;
void main() {
  vP = position;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vV = normalize(cameraPosition - w.xyz);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
      fragmentShader: /* glsl */ `
uniform float uTime, uShow, uRed; uniform vec3 uSun;
varying vec3 vN; varying vec3 vP; varying vec3 vV;
float hash(vec3 p) { return fract(sin(dot(p, vec3(17.1, 113.5, 71.7))) * 43758.5453); }
float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
void main() {
  vec3 p = normalize(vP);
  // land in the colours he walked through
  float land = fbm(p * 2.6 + 3.0);
  vec3 col = mix(vec3(0.24, 0.42, 0.45), vec3(0.80, 0.62, 0.42), smoothstep(0.40, 0.55, land));
  col = mix(col, vec3(0.62, 0.25, 0.16), smoothstep(0.55, 0.66, land));
  col = mix(col, vec3(0.90, 0.85, 0.72), smoothstep(0.52, 0.68, fbm(p * 3.4 - 5.0)));
  // the weather turns round the place where the machine stood
  vec3 eye = normalize(vec3(-0.18, 0.30, 0.93));
  float d = acos(clamp(dot(p, eye), -1.0, 1.0));
  vec3 tx = normalize(cross(vec3(0.0, 1.0, 0.0), eye)); vec3 ty = cross(eye, tx);
  float ang = atan(dot(p, ty), dot(p, tx));
  float swirl = ang + 5.2 * log(d + 0.09) - uTime * 0.05;
  float arms = 0.5 + 0.5 * cos(swirl * 2.0 + 2.2 * fbm(p * 5.0));
  float fine = fbm(p * 34.0 + 3.0 * fbm(p * 9.0));
  float cloud = smoothstep(0.46, 1.02, arms * exp(-d * 0.95) * 1.1 + 0.62 * fbm(p * vec3(3.0, 6.5, 3.0) + vec3(uTime * 0.012, 0.0, 0.0)) + 0.42 * (fine - 0.5));
  col *= 0.86 + 0.34 * fbm(p * 22.0);
  col = mix(col, vec3(0.95, 0.92, 0.87) * (0.80 + 0.28 * fine), cloud * 0.92);
  float day = dot(normalize(vN), uSun);
  float lit = smoothstep(-0.10, 0.55, day);
  vec3 shade = mix(vec3(0.020, 0.030, 0.065), vec3(1.0, 0.93, 0.80), lit);
  shade += vec3(0.75, 0.32, 0.10) * smoothstep(-0.12, 0.10, day) * (1.0 - smoothstep(0.10, 0.42, day)) * 0.55;
  col *= shade * 0.92;
  // one red thread, running out along the wind
  float turn = 5.2 * log(d + 0.09) + ang;
  float thread = 1.0 - smoothstep(0.0, 0.10, abs(sin((turn - uTime * 0.05) * 0.5)));
  float reach = smoothstep(uRed * 1.5, uRed * 1.5 - 0.12, d) * smoothstep(0.015, 0.05, d);
  col = mix(col, vec3(1.0, 0.16, 0.10), thread * reach * 0.95 * (0.35 + 0.65 * lit));
  float rim = pow(1.0 - max(dot(normalize(vN), vV), 0.0), 2.6);
  col += vec3(0.45, 0.78, 0.86) * rim * (0.10 + 1.15 * smoothstep(-0.2, 0.5, day));
  gl_FragColor = vec4(col, uShow);
  #include <colorspace_fragment>
}`,
    });
    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 128, 96), material);
    this.mesh.frustumCulled = false;
    const rng = createRng(77);
    const points: number[] = [];
    const colors: number[] = [];
    for (let i = 0; i < 1500; i++) {
      const v = new THREE.Vector3(rng() - 0.5, rng() - 0.5, rng() - 0.5).normalize().multiplyScalar(1250);
      points.push(v.x, v.y, v.z);
      const b = 0.25 + 0.75 * rng() ** 3;
      colors.push(b, b * (0.9 + 0.1 * rng()), b * (0.8 + 0.25 * rng()));
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    this.starMaterial = new THREE.PointsMaterial({ size: 2.1, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
    this.stars = new THREE.Points(g, this.starMaterial);
    this.stars.frustumCulled = false;
    this.stars.renderOrder = -1;
  }

  /** `show` 0..1 for the planet and the stars; `red` 0..1 how far the red thread has run. */
  set(elapsed: number, show: number, stars: number, red: number): void {
    this.uniforms.uTime.value = elapsed;
    this.uniforms.uShow.value = show;
    this.uniforms.uRed.value = red;
    this.starMaterial.opacity = stars;
    this.mesh.visible = show > 0.004;
    this.stars.visible = stars > 0.004;
    (this.mesh.material as THREE.ShaderMaterial).depthWrite = show > 0.98;
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    (this.mesh.material as THREE.Material).dispose();
    this.stars.geometry.dispose();
    this.starMaterial.dispose();
  }
}

/** Home: a small house on a hill at night. By its door there is a hook. */
export class LitHouse {
  readonly object = new THREE.Group();
  readonly door = new THREE.Vector3(0, 0, 3.6);
  /** The strip of red on the hook, if it came home with him. */
  readonly strip: THREE.Mesh;
  private readonly rest: Float32Array;
  private readonly made: { dispose(): void }[] = [];

  constructor() {
    const keep = <T extends { dispose(): void }>(t: T): T => (this.made.push(t), t);
    const paint = (color: number): THREE.MeshStandardMaterial => keep(new THREE.MeshStandardMaterial({ color, roughness: 1, flatShading: true }));
    const [wall, roof, wood, grass, path] = [paint(0x8d8791), paint(0x3d3f55), paint(0x5a4a44), paint(0x34506a), paint(0x6d7890)];
    const light = keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffc673).multiplyScalar(1.5), toneMapped: false }));
    const put = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, turn = 0): THREE.Mesh => {
      const mesh = part(keep(g), m, x, y, z);
      mesh.rotation.y = turn;
      this.object.add(mesh);
      return mesh;
    };
    // the hill
    const hill = new THREE.CircleGeometry(170, 60).rotateX(-Math.PI / 2);
    const h = hill.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < h.count; i++) h.setY(i, homeHeight(h.getX(i), h.getZ(i)) - 0.03);
    const disc = new THREE.PlaneGeometry(260, 260, 60, 60).rotateX(-Math.PI / 2);
    const d = disc.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < d.count; i++) d.setY(i, homeHeight(d.getX(i), d.getZ(i)));
    disc.computeVertexNormals();
    hill.dispose();
    put(disc, grass, 0, 0, 0);
    const rng = createRng(9);
    for (let z = 5; z < 34; z += 1.25) put(new THREE.CylinderGeometry(0.45 + rng() * 0.2, 0.55, 0.1, 6), path, Math.sin(z * 0.16) * 1.5 + (rng() - 0.5) * 0.4, homeHeight(0, z) + 0.03, z, rng() * 6);
    // the house
    put(tapered(8, 6, 7.8, 5.8, 3.4), wall, 0, 0, 0);
    const gable = new THREE.CylinderGeometry(0.01, 4.3, 2.9, 4, 1).rotateY(Math.PI / 4);
    gable.scale(1.62, 1, 1.2);
    put(gable, roof, 0, 4.75, 0);
    put(new THREE.BoxGeometry(0.9, 2.4, 0.9), wall, 2.3, 5.4, -0.8);
    put(new THREE.BoxGeometry(1.5, 2.5, 0.16), wood, 0, 1.25, 2.98);
    put(new THREE.BoxGeometry(1.9, 0.18, 1.5), wood, 0, 0.08, 3.6);
    for (const x of [-2.4, 2.4]) {
      put(new THREE.BoxGeometry(1.5, 1.25, 0.14), wood, x, 1.85, 2.94);
      const pane = put(new THREE.BoxGeometry(1.22, 0.98, 0.12), light, x, 1.85, 3);
      pane.castShadow = false;
      put(new THREE.BoxGeometry(0.07, 1, 0.16), wood, x, 1.85, 3.01);
    }
    put(new THREE.SphereGeometry(0.15, 8, 6), light, 1.05, 2.45, 3.25);
    // the line in the garden, with nothing on it
    for (const x of [6.4, 11]) put(new THREE.CylinderGeometry(0.06, 0.08, 2.4, 5), wood, x, homeHeight(x, 6) + 1.2, 6);
    put(new THREE.CylinderGeometry(0.015, 0.015, 4.6, 4).rotateZ(Math.PI / 2), wood, 8.7, homeHeight(8.7, 6) + 2.25, 6);
    put(new THREE.TorusGeometry(0.12, 0.03, 5, 12), paint(0x2e2018), -1.1, 2.05, 3.12);
    put(new THREE.BoxGeometry(0.1, 0.34, 0.08), paint(0x2e2018), -1.1, 2.24, 3.02);
    const window = new THREE.PointLight(0xffb866, 58, 34, 1.5);
    window.position.set(0, 2.6, 6);
    this.object.add(window);
    this.strip = deadCloth(41, 0xc2241c, true);
    const red = this.strip.material as THREE.MeshStandardMaterial;
    red.emissive.set(0xc2241c);
    red.emissiveIntensity = 0.35;
    this.strip.scale.set(0.42, 0.62, 0.6);
    this.strip.position.set(-1.1, 2.05, 3.22);
    this.rest = (this.strip.geometry.getAttribute('position').array as Float32Array).slice();
    this.object.add(this.strip);
    keep(this.strip.geometry);
    keep(red);
  }

  /** The strip stirs, though nothing else does. */
  update(elapsed: number, stir: number): void {
    if (!this.strip.visible) return;
    const p = this.strip.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const y = this.rest[i * 3 + 1];
      const free = Math.min(1, -y / 2.2);
      p.setXYZ(i, this.rest[i * 3] - stir * free * 1.5, y * (1 - 0.35 * stir * free), this.rest[i * 3 + 2] + stir * free * 0.35 * Math.sin(elapsed * 4.5 + y * 3));
    }
    p.needsUpdate = true;
    this.strip.geometry.computeVertexNormals();
  }

  dispose(): void {
    for (const d of this.made) d.dispose();
  }
}

export function homeHeight(x: number, z: number): number {
  const r = Math.max(0, Math.hypot(x, z) - 9);
  return -r * r * 0.0035 + (r > 0 ? 0.25 * Math.sin(x * 0.09) * Math.cos(z * 0.11) * Math.min(1, r / 20) : 0);
}
