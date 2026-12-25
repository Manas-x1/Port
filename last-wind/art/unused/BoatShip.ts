/** Not in the game: the first idea for Chapter VII's ship, a boat with a mast. The seed vessel in HarbourProps.ts replaced it. */
import * as THREE from 'three';
import { damp } from '../../src/core/math';
import { PALETTE } from '../../src/core/palette';
import { part, tapered } from '../../src/world/props/TempleProps';

const P = PALETTE.finalEscape;
/** Height of the deck above the harbour floor. */
export const DECK = 2.4;
const BOW = -11.5;
const STERN = 8.5;
const MAST = { z: -1.6, top: 19 };

/** Half the width of the hull at `z` (0 outside it). */
export function beam(z: number): number {
  if (z < BOW || z > STERN) return 0;
  const t = (z - BOW) / (STERN - BOW);
  return 3.7 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.62) + (t > 0.72 ? (t - 0.72) * 3.4 : 0);
}

/** The ship: a long dark hull like a seed, a mast with two bare yards, and seams that light up when it wakes. */
export class SeedShip {
  readonly object = new THREE.Group();
  /** Where a cape can be hoisted. */
  readonly mastTop = new THREE.Vector3(0, MAST.top + 0.4, MAST.z + 0.5);
  readonly mastFoot = new THREE.Vector3(0, DECK, MAST.z);
  /** Where the others' cloths belong, in ship space. */
  readonly slots: { position: THREE.Vector3; scale: THREE.Vector3; turn: number }[] = [];
  /** 0 dark … 1 awake. */
  awake = 0;
  private glow = 0;
  private readonly fins: THREE.Group[] = [];
  private readonly seam: THREE.MeshBasicMaterial;
  private readonly made: { dispose(): void }[] = [];

  constructor(bronze: THREE.Material) {
    const hull = this.keep(new THREE.MeshStandardMaterial({ color: 0x5b5468, roughness: 0.8, flatShading: true, side: THREE.DoubleSide }));
    const wood = this.keep(new THREE.MeshStandardMaterial({ color: 0xb58b5f, roughness: 0.9, flatShading: true }));
    this.seam = this.keep(new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }));

    // the hull: stations from bow to stern, each a rounded V
    const stations = 18;
    const ring = 9;
    const at = (i: number, j: number, grow = 0): THREE.Vector3 => {
      const z = BOW + ((STERN - BOW) * i) / stations;
      const w = Math.max(0.05, beam(z)) + grow;
      const lift = Math.pow(Math.max(0, 1 - i / 7), 2) * 2.7 + Math.pow(Math.max(0, (i - 13) / 5), 2) * 1.1;
      const a = (j / ring) * Math.PI;
      const keel = 2.2 * Math.pow(Math.sin((Math.PI * (i + 1.4)) / (stations + 2.8)), 0.5);
      return new THREE.Vector3(Math.cos(a) * w, DECK + 0.55 + lift * (0.55 + 0.45 * (1 - Math.sin(a))) - (keel + 0.55 + grow) * Math.pow(Math.sin(a), 0.75), z);
    };
    const skin: number[] = [];
    const face = (a: THREE.Vector3, b: THREE.Vector3, c: THREE.Vector3, d: THREE.Vector3): void => void skin.push(...a, ...b, ...c, ...a, ...c, ...d);
    for (let i = 0; i < stations; i++) for (let j = 0; j < ring; j++) face(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j));
    for (const i of [0, stations]) for (let j = 1; j < ring; j++) skin.push(...at(i, 0), ...at(i, j), ...at(i, j + 1));
    const skinGeometry = new THREE.BufferGeometry();
    skinGeometry.setAttribute('position', new THREE.Float32BufferAttribute(skin, 3));
    skinGeometry.computeVertexNormals();
    this.add(part(this.keep(skinGeometry), hull));
    // seams along it, and a rail
    for (const j of [2, 4.5, 7]) {
      const line = Array.from({ length: stations }, (_, i) => at(i + 0.3, j, 0.05));
      this.add(part(this.keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), 60, 0.055, 4)), this.seam)).castShadow = false;
    }
    for (const j of [0, ring]) {
      const rail = Array.from({ length: stations + 1 }, (_, i) => at(i, j));
      this.add(part(this.keep(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail), 60, 0.13, 5)), bronze));
    }
    // deck planks
    for (let z = BOW + 1.6; z < STERN - 0.2; z += 0.75) {
      const w = beam(z + 0.35) * 2 - 0.25;
      if (w > 0.6) this.add(part(this.keep(new THREE.BoxGeometry(w, 0.12, 0.7)), wood, 0, DECK - 0.06, z + 0.35));
    }
    // mast and yards
    this.add(part(this.keep(new THREE.CylinderGeometry(0.16, 0.34, MAST.top - DECK, 9)), wood, 0, (MAST.top + DECK) / 2, MAST.z));
    this.add(part(this.keep(new THREE.TorusGeometry(0.62, 0.09, 6, 20)), bronze, 0, MAST.top + 0.5, MAST.z));
    for (const [y, w] of [[MAST.top - 1.6, 13], [MAST.top - 8.4, 17.5]] as const) {
      this.add(part(this.keep(new THREE.CylinderGeometry(0.09, 0.09, w, 6).rotateZ(Math.PI / 2)), wood, 0, y, MAST.z - 0.4));
      this.add(part(this.keep(new THREE.BoxGeometry(0.6, 0.5, 0.9)), bronze, 0, y, MAST.z - 0.1));
      const n = w > 15 ? 10 : 8;
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * (w - 0.6);
        this.slots.push({ position: new THREE.Vector3(x, y - 0.05, MAST.z - 0.55 - 0.02 * (i % 2)), scale: new THREE.Vector3(2.35, 2.95, 2.6), turn: x * 0.035 });
      }
    }
    // two triangles of rope to the bow and the stern carry the last six
    for (const s of [0, 1, 2]) {
      this.slots.push({ position: new THREE.Vector3(0.1, MAST.top - 3.2 - s * 4, MAST.z - 2.4 - s * 2.5), scale: new THREE.Vector3(2, 1.5, 2), turn: 1.35 });
      this.slots.push({ position: new THREE.Vector3(-0.1, MAST.top - 3.6 - s * 3.8, MAST.z + 2 + s * 1.7), scale: new THREE.Vector3(1.8, 1.4, 2), turn: 1.75 });
    }
    // the tiller, and a lamp over it
    this.add(part(this.keep(new THREE.CylinderGeometry(0.06, 0.09, 1.5, 6).rotateX(-0.9)), wood, 0, DECK + 0.75, STERN - 1.6));
    this.add(part(this.keep(new THREE.CylinderGeometry(0.05, 0.07, 3, 6)), bronze, 0, DECK + 1.9, STERN - 0.2));
    this.add(part(this.keep(new THREE.SphereGeometry(0.2, 8, 6)), this.seam, 0, DECK + 3.4, STERN - 0.2));
    // leaves along the hull that open when it flies
    for (const side of [-1, 1]) {
      for (let k = 0; k < 3; k++) {
        const fin = new THREE.Group();
        const leaf = part(this.keep(tapered(0.22, 2.4, 0.08, 0.7, 6.4 - k * 0.9)), hull);
        const vein = part(this.keep(new THREE.BoxGeometry(0.1, 5.4 - k * 0.9, 0.09)), this.seam, side * 0.1, 2.8 - k * 0.4, 0);
        vein.castShadow = false;
        fin.add(leaf, vein);
        fin.position.set(side * (beam(-3.5 + k * 3.6) - 0.35), DECK - 1.1, -3.5 + k * 3.6);
        fin.rotation.set(0.35, 0, -side * 2.75);
        fin.userData.side = side;
        this.fins.push(fin);
        this.add(fin);
      }
    }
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
    this.seam.color.setHex(P.gold).multiplyScalar(0.03 + this.glow * (1.5 + 0.18 * Math.sin(elapsed * 2.2)));
    this.fins.forEach((f, i) => {
      const side = f.userData.side as number;
      // folded under the hull … spread like wings, breathing
      f.rotation.z = -side * (2.75 - 1.05 * this.glow + 0.07 * this.glow * Math.sin(elapsed * 1.6 + i));
    });
  }

  dispose(): void {
    for (const d of this.made) d.dispose();
  }
}

