/**
 * Every place of the journey, seen from the air: fields, city, temple, canyons, and the plain where he fell.
 * It is one long strip that is moved under the ship. Each place wakes when its wind comes back to it.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp01, createNoise2D, createRng, damp, fbm, lerp, smoothstep } from '../core/math';
import { createLightWall } from './props/LightWall';
import { instanceModel, model, type ModelPlacement } from './ModelLibrary';
import { bake, part, stoneMaterial, tapered } from './props/TempleProps';

/** How far along the strip (−Z) each place lies. */
export const PLACE_AT = [360, 670, 980, 1290, 1600] as const;
const HALF = 460;
const FLOOR = -7;

const noise = createNoise2D(701);
const COLORS = [0xf3ebd2, 0x7f8aa2, 0xa89a94, 0xb5543a, 0xdcb78e].map((c) => new THREE.Color(c));
const CLIFFS = [0xc9bd97, 0x5d6681, 0x7c7078, 0x7c2f28, 0xb98f6b].map((c) => new THREE.Color(c));

/** Which place `d` metres along belongs to: 0..4, with soft borders. */
function region(d: number, x: number): [number, number] {
  const f = (d + 38 * fbm(noise, x * 0.012, d * 0.012, 2) - PLACE_AT[0]) / 310;
  const i = Math.max(0, Math.min(4, Math.floor(f + 0.5)));
  const next = Math.min(4, i + 1);
  return [i, i === next ? 0 : smoothstep(0.38, 0.5, f - i)];
}

export function groundBelow(x: number, z: number): number {
  const d = -z;
  const side = smoothstep(90, 330, Math.abs(x));
  const swell = fbm(noise, x * 0.006, z * 0.006, 3);
  let h = 7 * swell + side * 26 * (0.4 + swell);
  // the canyons: two walls and a river of sand between them
  const c = 1 - smoothstep(120, 165, Math.abs(d - PLACE_AT[3]));
  if (c > 0) {
    const bed = Math.abs(x - 26 * Math.sin(d * 0.021));
    const wall = smoothstep(30, 44, bed + 10 * fbm(noise, x * 0.03, z * 0.03, 2));
    h += c * wall * (30 + 12 * Math.round(2 * fbm(noise, x * 0.011, z * 0.011, 2)));
  }
  // flat round the harbour, the spiral and the crash
  const flat = Math.max(1 - smoothstep(70, 130, Math.hypot(x, z)), 1 - smoothstep(66, 105, Math.hypot(x, d - PLACE_AT[0])), 1 - smoothstep(60, 110, Math.hypot(x, d - PLACE_AT[4])));
  return FLOOR + h * (1 - 0.94 * flat);
}

export class WorldBelow {
  readonly group = new THREE.Group();
  /** Where the cloths that belong to each place come down. */
  readonly landings: THREE.Vector3[][] = [];
  /** 0 asleep … 1 moving again, per place. */
  readonly wake = [0, 0, 0, 0, 0];
  readonly awake = [false, false, false, false, false];
  private readonly places = PLACE_AT.map(() => new THREE.Group());
  private readonly made: { dispose(): void }[] = [];
  private readonly lit: { material: THREE.MeshBasicMaterial; color: THREE.Color; place: number; blink?: boolean }[] = [];
  private readonly spiral: THREE.Mesh;
  private readonly spiralCount: number;
  private readonly mists: THREE.Mesh[] = [];
  private readonly mistMaterial: THREE.MeshBasicMaterial;
  private readonly beam;

  constructor(time: { value: number }) {
    const keep = <T extends { dispose(): void }>(t: T): T => (this.made.push(t), t);
    const rng = createRng(3107);
    // one group and one bake per place: only the places near the ship are drawn
    const stills = PLACE_AT.map(() => new THREE.Group());
    let here = 0;
    const add = (o: THREE.Object3D): void => void stills[here].add(o);
    for (const g of this.places) this.group.add(g);
    const lightOf = (color: number, place: number, blink = false): THREE.MeshBasicMaterial => {
      const material = keep(new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));
      this.lit.push({ material, color: new THREE.Color(color), place, blink });
      return material;
    };
    const instances = (id: string, places: ModelPlacement[]): void => {
      const made = instanceModel(id, places, false);
      if (made) {
        keep(made);
        this.places[here].add(made.group);
      }
    };

    // ---- the ground
    const length = PLACE_AT[4] + 620;
    const g = keep(new THREE.PlaneGeometry(HALF * 2, length, 92, 222).rotateX(-Math.PI / 2).translate(0, 0, 220 - length / 2));
    const p = g.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) p.setY(i, groundBelow(p.getX(i), p.getZ(i)));
    const ground = keep(g.toNonIndexed());
    ground.computeVertexNormals();
    const q = ground.getAttribute('position');
    const n = ground.getAttribute('normal');
    const colors = new Float32Array(q.count * 3);
    const a = new THREE.Color();
    for (let i = 0; i < q.count; i += 3) {
      const x = (q.getX(i) + q.getX(i + 1) + q.getX(i + 2)) / 3;
      const z = (q.getZ(i) + q.getZ(i + 1) + q.getZ(i + 2)) / 3;
      const [place, t] = region(-z, x);
      const steep = 1 - smoothstep(0.55, 0.9, n.getY(i));
      a.copy(COLORS[place]).lerp(COLORS[Math.min(4, place + 1)], t).lerp(CLIFFS[place], steep * 0.85);
      a.multiplyScalar(0.93 + 0.12 * rng());
      for (let k = 0; k < 3; k++) a.toArray(colors, (i + k) * 3);
    }
    ground.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const land = new THREE.Mesh(ground, keep(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true })));
    land.receiveShadow = true;
    this.group.add(land);

    // distances called `at` are metres along the strip
    const on = (x: number, at: number, lift = 0): THREE.Vector3 => new THREE.Vector3(x, groundBelow(x, -at) + lift, -at);

    // ---- the white fields: the spiral, the singing stones, tufts
    const S = PLACE_AT[0];
    here = 0;
    const pale = stoneMaterial(0xf1ead6);
    const points: number[] = [];
    const index: number[] = [];
    const TURNS = 3.4;
    const N = 420;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const angle = t * TURNS * Math.PI * 2;
      const r = 4 + 58 * t;
      const w = 1.1 + 1.3 * t;
      for (const s of [-1, 1]) points.push(Math.sin(angle) * (r + s * w), groundBelow(Math.sin(angle) * r, -S + Math.cos(angle) * r) + 0.9, -S + Math.cos(angle) * (r + s * w));
      if (i < N) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const spiral = keep(new THREE.BufferGeometry());
    spiral.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    spiral.setIndex(index);
    this.spiralCount = index.length;
    this.spiral = new THREE.Mesh(spiral, keep(new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfff0c4).multiplyScalar(1.15), side: THREE.DoubleSide, toneMapped: false })));
    this.places[here].add(this.spiral);
    for (const [x, at, h] of [[-96, -40, 15], [88, -66, 13], [-104, 62, 17], [112, 30, 14], [70, 96, 12]] as const) {
      const s = part(tapered(4, 3, 2, 1.8, h), pale);
      s.position.copy(on(x, S + at, -0.6));
      s.rotation.set(0.06, rng() * 6, 0.08);
      add(s);
    }
    const tuft = keep(new THREE.ConeGeometry(0.75, 3.4, 5).translate(0, 1.5, 0));
    const tuftMaterial = keep(new THREE.MeshStandardMaterial({ color: 0xf6efd9, emissive: 0xcdbf9a, emissiveIntensity: 0.55, roughness: 1, flatShading: true }));
    const tufts = new THREE.InstancedMesh(tuft, tuftMaterial, 1500);
    const m = new THREE.Matrix4();
    for (let i = 0; i < 1500; i++) {
      let x = 0;
      let at = 0;
      do {
        x = (rng() - 0.5) * 420;
        at = S + (rng() - 0.5) * 290;
      } while (Math.hypot(x, at - S) < 66);
      const v = on(x, at, -0.2);
      m.makeScale(0.6 + rng(), 0.6 + rng() * 0.9, 0.6 + rng()).setPosition(v);
      tufts.setMatrixAt(i, m);
    }
    keep(tufts);
    tufts.computeBoundingSphere();
    this.places[here].add(tufts);

    // ---- the city: towers, streets, lamps that are lit, and what is left of the fog
    const C = PLACE_AT[1];
    here = 1;
    const block = stoneMaterial(0x6c7690);
    const window = lightOf(0xffc878, 1);
    const towers: ModelPlacement[][] = [[], [], [], []];
    const houses: ModelPlacement[] = [];
    for (let i = 0; i < 34; i++) {
      const x = (rng() < 0.5 ? -1 : 1) * (30 + rng() * 170);
      const at = C + (rng() - 0.5) * 230;
      const s = 0.32 + rng() * 0.34;
      towers[i % 4].push({ position: on(x, at, -14 * s - 1), rotation: Math.floor(rng() * 4) * (Math.PI / 2) + (rng() - 0.5) * 0.1, scale: s });
      for (let k = 0; k < 5; k++) {
        const w = part(new THREE.BoxGeometry(0.9, 2, 0.9), window);
        w.position.copy(on(x, at, 6 + rng() * 60 * s)).add(new THREE.Vector3((rng() < 0.5 ? -1 : 1) * 7.3 * s, 0, (rng() - 0.5) * 9 * s));
        add(w);
      }
    }
    towers.forEach((list, i) => instances(`ch4/tower-${'abcd'[i]}`, list));
    if (!model('ch4/tower-a')) for (const { position, scale } of towers.flat()) add(part(tapered(16 * (scale as number), 16 * (scale as number), 12 * (scale as number), 12 * (scale as number), 100 * (scale as number)), block, position.x, position.y, position.z));
    const flame = lightOf(0xffd28a, 1);
    for (let i = 0; i < 14; i++) {
      for (const s of [-1, 1]) {
        const at = C - 110 + i * 17;
        if (rng() < 0.85) add(part(new THREE.OctahedronGeometry(0.9), flame).translateX(s * 11).translateY(on(s * 11, at, 6).y).translateZ(-at));
        houses.push({ position: on(s * (20 + rng() * 4), at, -0.3), rotation: s * (Math.PI / 2), scale: 0.9 + rng() * 0.4 });
      }
    }
    instances('ch4/house', houses);
    this.mistMaterial = keep(new THREE.MeshBasicMaterial({ color: 0xc3cde0, vertexColors: true, transparent: true, opacity: 0.4, depthWrite: false }));
    const mist = keep(new THREE.PlaneGeometry(620, 380, 20, 14).rotateX(-Math.PI / 2));
    const mistAt = mist.getAttribute('position');
    const veil = new Float32Array(mistAt.count * 4).fill(1);
    for (let i = 0; i < mistAt.count; i++) veil[i * 4 + 3] = 1 - smoothstep(0.35, 0.98, Math.hypot(mistAt.getX(i) / 310, mistAt.getZ(i) / 190));
    mist.setAttribute('color', new THREE.BufferAttribute(veil, 4));
    for (let i = 0; i < 3; i++) {
      const sheet = new THREE.Mesh(mist, this.mistMaterial);
      sheet.position.set(0, 3 + i * 6, -C);
      sheet.renderOrder = 1 + i * 0.1;
      this.mists.push(sheet);
      this.places[here].add(sheet);
    }

    // ---- the silent halls: colonnades, a long floor, the drop with its hooks
    const T = PLACE_AT[2];
    here = 2;
    const stone = stoneMaterial(0xb4a8a4);
    add(part(new THREE.BoxGeometry(30, 3, 200), stone, 0, groundBelow(0, -T) + 5, -T));
    const columns: ModelPlacement[] = [];
    const broken: ModelPlacement[] = [];
    const deck = groundBelow(0, -T) + 6.5;
    for (let i = 0; i < 12; i++) {
      for (const s of [-1, 1]) {
        const at = T - 92 + i * 17;
        (rng() < 0.75 ? columns : broken).push({ position: new THREE.Vector3(s * 12.5, deck, -at), rotation: rng() * 6, scale: 1 });
        if (rng() < 0.6) columns.push({ position: on(s * (30 + rng() * 60), at, -1), rotation: rng() * 6, scale: 0.8 + rng() * 0.5 });
      }
    }
    // plain ones: the real columns are carved far finer than anybody can see from up here
    const plain = keep(mergeGeometries([tapered(3.4, 3.4, 2.9, 2.9, 1.1), new THREE.CylinderGeometry(1, 1.2, 16, 10).toNonIndexed().translate(0, 9, 0), tapered(2.3, 2.3, 3.6, 3.6, 1.6).translate(0, 16.9, 0)].map((g) => (g.index ? g.toNonIndexed() : g))));
    const row = new THREE.InstancedMesh(plain, stone, columns.length + broken.length);
    const at = new THREE.Object3D();
    [...columns, ...broken].forEach((c, i) => {
      at.position.copy(c.position as THREE.Vector3);
      at.rotation.y = c.rotation as number;
      at.scale.setScalar(c.scale as number);
      // the broken ones only reach so high
      if (i >= columns.length) at.scale.y *= 0.34 + 0.12 * (i % 4);
      at.updateMatrix();
      row.setMatrixAt(i, at.matrix);
    });
    row.computeBoundingSphere();
    this.places[2].add(row);
    this.made.push(row);
    for (let i = 0; i < 5; i++) add(part(new THREE.BoxGeometry(27, 1.8, 3.4), stone, 0, deck + 19.4, -(T - 75 + i * 17)));
    const seam = lightOf(0x8fe6dc, 2);
    for (const s of [-1, 1]) add(part(new THREE.BoxGeometry(0.5, 0.3, 196), seam, s * 8.6, deck + 0.1, -T));

    // ---- the canyons: layered towers and the organ
    const R = PLACE_AT[3];
    here = 3;
    const reds = [0xc7633f, 0x9c3d2c, 0xd9825a].map(stoneMaterial);
    for (let i = 0; i < 26; i++) {
      const at = R + (rng() - 0.5) * 250;
      const bed = 26 * Math.sin(at * 0.021);
      const x = bed + (rng() < 0.5 ? -1 : 1) * (46 + rng() * 110);
      let y = groundBelow(x, -at) - 2;
      let w = 16 + rng() * 14;
      const turn = rng() * 3;
      for (let k = 0; k < 4; k++) {
        const h = 4 + rng() * 5;
        const layer = part(tapered(w, w * 0.8, w * 0.92, w * 0.72, h), reds[k % 3], x, y, -at);
        layer.rotation.y = turn;
        add(layer);
        y += h;
        w *= 0.78 + rng() * 0.16;
      }
    }
    const throat = lightOf(0xffa860, 3);
    for (let i = 0; i < 7; i++) {
      const x = 26 * Math.sin(R * 0.021) - 15 + i * 5;
      const h = 20 + 9 * Math.sin(i * 1.3 + 0.6);
      const y = groundBelow(26 * Math.sin(R * 0.021), -R) - 1;
      add(part(new THREE.CylinderGeometry(1.7, 2.1, h, 9), reds[1], x, y + h / 2, -R - 6));
      add(part(new THREE.CylinderGeometry(1.25, 1.25, 0.3, 9), throat, x, y + h + 0.1, -R - 6));
    }

    // ---- where he fell
    const F = PLACE_AT[4];
    here = 4;
    const scar = part(new THREE.CircleGeometry(1, 24).rotateX(-Math.PI / 2), stoneMaterial(0x5c4334));
    scar.scale.set(7, 1, 34);
    scar.position.copy(on(4, F - 32, 0.35));
    scar.rotation.y = 0.12;
    add(scar);
    const wreck = model('ch1/wreck');
    if (wreck) {
      wreck.position.copy(on(0, F, 0));
      wreck.scale.setScalar(1.7);
      wreck.rotation.y = 0.5;
      this.places[here].add(wreck);
    } else add(part(tapered(7, 15, 4, 11, 4), stoneMaterial(0xe6e0d2), 0, groundBelow(0, -F), -F));
    for (let i = 0; i < 8; i++) {
      const angle = (i / 26) * Math.PI * 2 + 2.2;
      instances(`ch1/barrier${i}`, [0, 1, 2].map((k) => ({ position: on(Math.sin(angle + k * 2.05) * (62 + rng() * 10), F + Math.cos(angle + k * 2.05) * (62 + rng() * 10), -0.5), rotation: rng() * 6, scale: 1.6 + rng() })));
    }
    const beacon = lightOf(0xff6a3c, 4, true);
    add(part(new THREE.CylinderGeometry(0.15, 0.2, 9, 5), stoneMaterial(0x96753f), 9, groundBelow(9, -F + 8) + 4.5, -F + 8));
    add(part(new THREE.SphereGeometry(0.85, 8, 6), beacon, 9, groundBelow(9, -F + 8) + 9.4, -F + 8));
    add(part(tapered(3.4, 2.2, 2.2, 1.4, 8), stoneMaterial(0x9a8f86), -26, groundBelow(-26, -F + 20) - 0.4, -F + 20));
    this.beam = keep(createLightWall(0xffcf96, time));
    this.beam.object.position.copy(on(-26, F - 21.4, 0));
    this.beam.object.scale.setScalar(1.4);
    this.places[here].add(this.beam.object);

    stills.forEach((still, i) => {
      const baked = keep(bake(still));
      for (const c of baked.group.children) c.castShadow = false;
      this.places[i].add(baked.group);
    });

    // ---- where each place's cloths come home to
    const spots: [number, number, number][][] = [
      [[-96, -40, 17], [88, -66, 15], [-104, 62, 19], [112, 30, 16], [70, 96, 14]],
      [[-11, -40, 10], [11, -12, 10], [-11, 24, 10], [11, 50, 10], [-11, 72, 10]],
      [[-9, -58, 27], [8, -24, 27], [-7, 10, 27], [9, -41, 27], [0, -7, 27]],
      [[4, 5, 34], [14, 5, 34], [24, 5, 30], [33, 5, 28], [9, 5, 36]],
      [[-26, -20, 11], [9, -8, 12], [18, 14, 6], [-14, 18, 6], [30, -16, 6]],
    ];
    spots.forEach((list, i) => this.landings.push(list.map(([x, at, lift]) => (i === 2 ? new THREE.Vector3(x, deck + 19, -(T + at)) : on(x, PLACE_AT[i] + at, lift)))));
  }

  /** `along`: how far the ship has come. */
  update(dt: number, elapsed: number, along: number): void {
    this.places.forEach((g, i) => (g.visible = PLACE_AT[i] - along < 620 && PLACE_AT[i] - along > -230));
    this.wake.forEach((w, i) => (this.wake[i] = damp(w, this.awake[i] ? 1 : 0, 0.8, dt)));
    for (const { material, color, place, blink } of this.lit) {
      const w = this.wake[place];
      const beat = blink ? 0.25 + 2.6 * Math.pow(Math.max(0, Math.sin(elapsed * 2.4)), 6) : 1;
      material.color.copy(color).multiplyScalar(lerp(0.16, 1.5, w) * beat);
    }
    this.spiral.geometry.setDrawRange(0, Math.floor((this.spiralCount * clamp01(this.wake[0] * 1.06)) / 6) * 6);
    // the fog over the city thins and slides away
    this.mistMaterial.opacity = 0.4 * (1 - 0.93 * this.wake[1]);
    this.mists.forEach((s, i) => (s.position.x = (i - 1) * 190 * this.wake[1] ** 2 + 6 * Math.sin(elapsed * 0.1 + i)));
    this.beam.setAmount(this.wake[4]);
    this.beam.setGain(0.7);
    this.beam.update(dt);
  }

  dispose(): void {
    for (const d of this.made) d.dispose();
    this.group.clear();
  }
}
