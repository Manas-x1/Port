/**
 * ExplorerRig — the procedural low-poly explorer and its joint hierarchy.
 * OWNER: Gameplay.
 *
 * A helmeted, back-packed crash survivor: wide teal visor band, fabric hood over
 * the back of the helmet, ragged shoulder mantle over a layered coat of tapered
 * panels, a chunky pack with bedroll and whip antenna, long slim legs in heavy
 * boots, and a red neck scarf. Built entirely from faceted lofts (FacetBuilder).
 *
 * Space: forward = +Z, up = +Y, the figure's LEFT is +X. Side index 0 = left,
 * 1 = right; SIDE_SIGN gives the X sign.
 *
 *   root ─ tilt ─ hips ─┬─ spine ─ chest ─┬─ head
 *                       │                 ├─ upArm[s] ─ lowArm[s]
 *                       │                 └─ antenna
 *                       ├─ upLeg[s] ─ lowLeg[s] ─ foot[s]
 *                       └─ coat panels
 */
import * as THREE from 'three';
import { EXPLORER } from '../core/palette';
import { FacetBuilder } from './FacetBuilder';

export const SIDE_SIGN: readonly [number, number] = [1, -1];

export const RIG = {
  upLeg: 0.43,
  lowLeg: 0.43,
  ankle: 0.08,
  /** Distance ankle → ball of the foot / heel (for heel-rise and heel-strike lift). */
  ball: 0.11,
  heel: 0.05,
  hipHalf: 0.092,
  /** Hip joint height when standing relaxed. */
  standHip: 0.94,
  spineOffset: 0.07,
  chestOffset: 0.15,
  neckOffset: 0.27,
  shoulderX: 0.2,
  shoulderY: 0.2,
  upArm: 0.27,
  lowArm: 0.25,
  /** Helmet centre above the neck pivot. */
  helmetY: 0.155,
} as const;

export interface CoatPanel {
  group: THREE.Group;
  /** Azimuth around the waist (0 = front, positive toward the figure's left). */
  azimuth: number;
  /** Rest outward flare in radians. */
  rest: number;
  /** Smoothed current flare. */
  flare: number;
}

export interface ChainAnchor {
  anchor: THREE.Object3D;
  segments: number;
  segmentLength: number;
  widthRoot: number;
  widthTip: number;
  colorRoot: number;
  colorTip: number;
  /** How strongly the air drags the strip (1/s) and how heavy it hangs (m/s²). */
  drag: number;
  gravity: number;
}

/** The helmet is deliberately a little oversized: it is what reads first when the figure is tiny. */
const HELMET_SCALE = 1.15;

const V = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z);

function mixHex(a: number, b: number, t: number): number {
  return new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
}

export class ExplorerRig {
  readonly root = new THREE.Group();
  readonly tilt = new THREE.Group();
  readonly hips = new THREE.Group();
  readonly spine = new THREE.Group();
  readonly chest = new THREE.Group();
  readonly head = new THREE.Group();
  readonly antenna = new THREE.Group();
  readonly upArm: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()];
  readonly lowArm: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()];
  readonly upLeg: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()];
  readonly lowLeg: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()];
  readonly foot: [THREE.Group, THREE.Group] = [new THREE.Group(), new THREE.Group()];
  readonly panels: CoatPanel[] = [];
  readonly chains: ChainAnchor[] = [];

  readonly bodyMaterial: THREE.MeshStandardMaterial;
  readonly visorMaterial: THREE.MeshStandardMaterial;
  private readonly geometries: THREE.BufferGeometry[] = [];

  constructor() {
    this.bodyMaterial = new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 0.93,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    this.visorMaterial = new THREE.MeshStandardMaterial({
      color: EXPLORER.visor,
      emissive: EXPLORER.visor,
      emissiveIntensity: 0.32,
      flatShading: true,
      roughness: 0.22,
      metalness: 0.15,
      side: THREE.DoubleSide,
    });

    this.root.name = 'explorer';
    this.root.add(this.tilt);
    this.tilt.add(this.hips);
    this.hips.position.set(0, RIG.standHip, 0);
    this.hips.rotation.order = 'YXZ';

    this.hips.add(this.spine);
    this.spine.position.set(0, RIG.spineOffset, 0);
    this.spine.rotation.order = 'YXZ';

    this.spine.add(this.chest);
    this.chest.position.set(0, RIG.chestOffset, 0);
    this.chest.rotation.order = 'YXZ';

    this.chest.add(this.head);
    this.head.position.set(0, RIG.neckOffset, 0);
    this.head.rotation.order = 'YXZ';

    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      this.chest.add(this.upArm[s]);
      this.upArm[s].position.set(sign * RIG.shoulderX, RIG.shoulderY, 0);
      this.upArm[s].add(this.lowArm[s]);
      this.lowArm[s].position.set(0, -RIG.upArm, 0);

      this.hips.add(this.upLeg[s]);
      this.upLeg[s].position.set(sign * RIG.hipHalf, 0, 0);
      this.upLeg[s].add(this.lowLeg[s]);
      this.lowLeg[s].position.set(0, -RIG.upLeg, 0);
      this.lowLeg[s].add(this.foot[s]);
      this.foot[s].position.set(0, -RIG.lowLeg, 0);
    }

    this.buildHips();
    this.buildTorso();
    this.buildHead();
    this.buildArms();
    this.buildLegs();
    this.buildCoat();
  }

  dispose(): void {
    for (const geometry of this.geometries) geometry.dispose();
    this.geometries.length = 0;
    this.bodyMaterial.dispose();
    this.visorMaterial.dispose();
    this.root.removeFromParent();
  }

  // ---------------------------------------------------------------- helpers

  private addMesh(parent: THREE.Object3D, builder: FacetBuilder, material: THREE.Material = this.bodyMaterial): THREE.Mesh {
    const geometry = builder.build();
    this.geometries.push(geometry);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    parent.add(mesh);
    return mesh;
  }

  // ------------------------------------------------------------------ parts

  private buildHips(): void {
    const b = new FacetBuilder(11);
    b.setColor(EXPLORER.suitDark);
    b.loft(
      [
        { y: -0.1, rx: 0.1, rz: 0.085 },
        { y: -0.03, rx: 0.137, rz: 0.105 },
        { y: 0.07, rx: 0.132, rz: 0.102 },
      ],
      { sides: 6, phase: Math.PI / 6, capStart: true, capEnd: true },
    );
    // belt + buckle
    b.loft(
      [
        { y: 0.028, rx: 0.147, rz: 0.115, color: EXPLORER.strap },
        { y: 0.078, rx: 0.145, rz: 0.113 },
      ],
      { sides: 8, phase: Math.PI / 8 },
    );
    b.push().translate(0.01, 0.052, 0.112).setColor(EXPLORER.pack);
    b.boxLoft([
      { y: -0.022, hx: 0.028, hz: 0.01 },
      { y: 0.022, hx: 0.028, hz: 0.01 },
    ]);
    b.pop();
    // hip pouch (right) and canteen (left, behind)
    b.push().translate(-0.158, -0.02, 0.02).setColor(EXPLORER.pack);
    b.boxLoft([
      { y: -0.055, hx: 0.028, hz: 0.042 },
      { y: 0.03, hx: 0.034, hz: 0.05 },
      { y: 0.045, hx: 0.03, hz: 0.046, color: EXPLORER.strap },
    ]);
    b.pop();
    b.push().translate(0.125, -0.035, -0.095).setColor(EXPLORER.helmet);
    b.loft(
      [
        { y: -0.065, rx: 0.03, rz: 0.03 },
        { y: -0.04, rx: 0.044, rz: 0.04 },
        { y: 0.03, rx: 0.044, rz: 0.04 },
        { y: 0.055, rx: 0.018, rz: 0.018, color: EXPLORER.strap },
        { y: 0.075, rx: 0.018, rz: 0.018 },
      ],
      { sides: 5, capStart: true, capEnd: true },
    );
    b.pop();
    this.addMesh(this.hips, b);
  }

  private buildTorso(): void {
    // ---- lower torso (spine)
    const s = new FacetBuilder(21);
    s.setColor(EXPLORER.suit);
    s.loft(
      [
        { y: -0.04, rx: 0.128, rz: 0.1 },
        { y: 0.07, rx: 0.138, rz: 0.106 },
        { y: 0.17, rx: 0.152, rz: 0.116 },
      ],
      { sides: 8, phase: Math.PI / 8, capStart: true },
    );
    this.addMesh(this.spine, s);

    // ---- upper torso, mantle, pack, scarf (chest)
    const b = new FacetBuilder(31);
    b.setColor(EXPLORER.suit);
    b.loft(
      [
        { y: -0.03, rx: 0.15, rz: 0.114 },
        { y: 0.09, rx: 0.172, rz: 0.126 },
        { y: 0.19, rx: 0.176, rz: 0.118 },
        { y: 0.245, rx: 0.115, rz: 0.092, color: EXPLORER.suitDark },
        { y: 0.285, rx: 0.068, rz: 0.068 },
      ],
      { sides: 8, phase: Math.PI / 8, capEnd: true },
    );

    // harness straps and chest unit
    for (const sign of SIDE_SIGN) {
      b.push().translate(sign * 0.088, 0.085, 0.127).rotate(-0.06, 0, sign * 0.1).setColor(EXPLORER.strap);
      b.boxLoft([
        { y: -0.125, hx: 0.017, hz: 0.008, cz: -0.006 },
        { y: 0.0, hx: 0.017, hz: 0.008, cz: 0.003 },
        { y: 0.115, hx: 0.017, hz: 0.008, cz: -0.012 },
      ]);
      b.pop();
    }
    b.push().translate(-0.055, 0.105, 0.134).setColor(EXPLORER.pack);
    b.boxLoft([
      { y: -0.03, hx: 0.04, hz: 0.012 },
      { y: 0.03, hx: 0.036, hz: 0.01 },
    ]);
    b.pop();

    // ragged shoulder mantle — the upper layer of the coat
    b.setColor(EXPLORER.suitDark);
    b.loft(
      [
        { y: 0.264, rx: 0.092, rz: 0.086, color: mixHex(EXPLORER.suitDark, EXPLORER.suit, 0.25) },
        { y: 0.212, rx: 0.214, rz: 0.158, cz: -0.006, color: EXPLORER.suitDark },
        { y: 0.122, rx: 0.288, rz: 0.205, cz: -0.014 },
      ],
      {
        sides: 9,
        shape: (ring, index, p) => {
          if (ring !== 2) return;
          const ragged = index % 2 === 1;
          p.y += ragged ? -0.05 - (index % 3) * 0.012 : 0.014;
          const k = ragged ? 0.93 : 1.03;
          p.x *= k;
          p.z = (p.z + 0.014) * k - 0.014;
        },
      },
    );

    // left shoulder pad (asymmetry reads well when tiny)
    b.push().translate(0.218, 0.232, 0.0).rotate(0, 0, -0.35).setColor(EXPLORER.pack);
    b.loft(
      [
        { y: -0.035, rx: 0.078, rz: 0.074 },
        { y: 0.018, rx: 0.062, rz: 0.06 },
        { y: 0.046, rx: 0.02, rz: 0.02 },
      ],
      { sides: 5, capEnd: true },
    );
    b.pop();

    // backpack
    b.push().translate(0, 0, -0.2);
    b.setColor(EXPLORER.pack);
    b.boxLoft([
      { y: -0.03, hx: 0.108, hz: 0.062 },
      { y: 0.05, hx: 0.136, hz: 0.086 },
      { y: 0.235, hx: 0.13, hz: 0.082, color: mixHex(EXPLORER.pack, EXPLORER.helmet, 0.45) },
      { y: 0.305, hx: 0.1, hz: 0.06 },
    ]);
    for (const sign of SIDE_SIGN) {
      b.push().translate(sign * 0.152, 0.075, 0.0).setColor(mixHex(EXPLORER.pack, EXPLORER.suitDark, 0.35));
      b.boxLoft([
        { y: -0.055, hx: 0.024, hz: 0.048 },
        { y: 0.06, hx: 0.03, hz: 0.055 },
        { y: 0.075, hx: 0.022, hz: 0.045, color: EXPLORER.strap },
      ]);
      b.pop();
    }
    // bedroll lashed across the top
    b.push().translate(0, 0.368, 0.004).rotate(0, 0, Math.PI / 2);
    const roll = mixHex(EXPLORER.suit, 0xb9ad98, 0.45);
    b.setColor(roll);
    b.loft(
      [
        { y: -0.185, rx: 0.05, rz: 0.05, color: roll },
        { y: -0.17, rx: 0.06, rz: 0.06, color: roll },
        { y: -0.105, rx: 0.063, rz: 0.063, color: EXPLORER.strap },
        { y: -0.075, rx: 0.06, rz: 0.06, color: roll },
        { y: 0.075, rx: 0.063, rz: 0.063, color: EXPLORER.strap },
        { y: 0.105, rx: 0.06, rz: 0.06, color: roll },
        { y: 0.17, rx: 0.06, rz: 0.06, color: roll },
        { y: 0.185, rx: 0.05, rz: 0.05 },
      ],
      { sides: 6, capStart: true, capEnd: true },
    );
    b.pop();
    b.pop();

    // scarf wrap, bib and knot
    b.setColor(EXPLORER.scarf);
    b.loft(
      [
        { y: 0.23, rx: 0.108, rz: 0.1, cz: 0.012 },
        { y: 0.262, rx: 0.12, rz: 0.11, cz: 0.014 },
        { y: 0.3, rx: 0.098, rz: 0.092, cz: 0.01 },
      ],
      { sides: 7, phase: 0.3 },
    );
    b.quad(V(-0.078, 0.25, 0.112), V(0.07, 0.252, 0.114), V(0.05, 0.19, 0.134), V(-0.03, 0.15, 0.137));
    b.push().translate(0.072, 0.256, -0.094);
    b.loft(
      [
        { y: -0.035, rx: 0.012, rz: 0.012 },
        { y: -0.005, rx: 0.04, rz: 0.034 },
        { y: 0.03, rx: 0.014, rz: 0.014 },
      ],
      { sides: 5, capStart: true, capEnd: true },
    );
    b.pop();
    this.addMesh(this.chest, b);

    // ---- whip antenna (own group so it can wobble)
    this.chest.add(this.antenna);
    this.antenna.position.set(-0.1, 0.29, -0.245);
    const a = new FacetBuilder(41);
    a.setColor(EXPLORER.helmet);
    a.boxLoft([
      { y: -0.02, hx: 0.016, hz: 0.016 },
      { y: 0.035, hx: 0.012, hz: 0.012 },
    ]);
    a.loft(
      [
        { y: 0.03, rx: 0.009, rz: 0.009 },
        { y: 0.5, rx: 0.005, rz: 0.005 },
      ],
      { sides: 3 },
    );
    a.setColor(EXPLORER.strap);
    a.loft(
      [
        { y: 0.49, rx: 0.003, rz: 0.003 },
        { y: 0.515, rx: 0.017, rz: 0.017 },
        { y: 0.545, rx: 0.003, rz: 0.003 },
      ],
      { sides: 4 },
    );
    this.addMesh(this.antenna, a);

    // scarf tails: one long, one short, both from the knot behind the left shoulder
    const longTail = new THREE.Object3D();
    longTail.position.set(0.078, 0.25, -0.118);
    longTail.rotation.y = 0.35;
    this.chest.add(longTail);
    this.chains.push({
      anchor: longTail,
      segments: 7,
      segmentLength: 0.1,
      widthRoot: 0.1,
      widthTip: 0.05,
      colorRoot: EXPLORER.scarf,
      colorTip: mixHex(EXPLORER.scarf, 0x5a1612, 0.45),
      drag: 3.2,
      gravity: 4.6,
    });
    const shortTail = new THREE.Object3D();
    shortTail.position.set(0.05, 0.243, -0.122);
    shortTail.rotation.y = -0.4;
    this.chest.add(shortTail);
    this.chains.push({
      anchor: shortTail,
      segments: 4,
      segmentLength: 0.085,
      widthRoot: 0.075,
      widthTip: 0.04,
      colorRoot: mixHex(EXPLORER.scarf, 0x5a1612, 0.2),
      colorTip: mixHex(EXPLORER.scarf, 0x5a1612, 0.5),
      drag: 2.8,
      gravity: 5.4,
    });
  }

  private buildHead(): void {
    const b = new FacetBuilder(51);
    const hy = RIG.helmetY;
    // neck seal
    b.setColor(EXPLORER.suitDark);
    b.loft(
      [
        { y: -0.025, rx: 0.07, rz: 0.07 },
        { y: 0.05, rx: 0.088, rz: 0.092 },
      ],
      { sides: 6 },
    );
    // helmet shell — slightly long at the back
    b.push().translate(0, hy, 0.005).scale(HELMET_SCALE, HELMET_SCALE * 0.98, HELMET_SCALE);
    b.setColor(EXPLORER.helmet);
    b.loft(
      [
        { y: -0.125, rx: 0.085, rz: 0.095, cz: -0.01 },
        { y: -0.07, rx: 0.14, rz: 0.15 },
        { y: 0.0, rx: 0.155, rz: 0.168, cz: -0.004 },
        { y: 0.075, rx: 0.14, rz: 0.152, cz: -0.01 },
        { y: 0.128, rx: 0.085, rz: 0.098, cz: -0.018 },
      ],
      { sides: 8, phase: Math.PI / 8, capStart: true, capEnd: true },
    );

    // fabric hood over the back and crown, ragged at the nape
    const hoodRows: { y: number; rx: number; rz: number }[] = [
      { y: 0.14, rx: 0.098, rz: 0.112 },
      { y: 0.082, rx: 0.154, rz: 0.168 },
      { y: 0.0, rx: 0.171, rz: 0.186 },
      { y: -0.08, rx: 0.16, rz: 0.172 },
      { y: -0.155, rx: 0.128, rz: 0.142 },
    ];
    const hoodCols = 7;
    const hood: THREE.Vector3[][] = [];
    for (let r = 0; r < hoodRows.length; r++) {
      const row = hoodRows[r];
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= hoodCols; i++) {
        const angle = THREE.MathUtils.degToRad(92 + (176 * i) / hoodCols);
        const ragged = r === hoodRows.length - 1 ? (i % 2 === 0 ? -0.03 : 0.012) : 0;
        points.push(V(Math.sin(angle) * row.rx, row.y + ragged, Math.cos(angle) * row.rz - 0.014));
      }
      hood.push(points);
    }
    const hoodColor = mixHex(EXPLORER.suit, EXPLORER.suitDark, 0.3);
    b.setColor(hoodColor);
    b.polyLoft(hood, { closed: false });
    b.fan(hood[0], hoodColor);

    // chin breather — gives the face a direction
    b.push().translate(0, -0.088, 0.118).setColor(EXPLORER.pack);
    b.boxLoft([
      { y: -0.032, hx: 0.04, hz: 0.026 },
      { y: 0.0, hx: 0.05, hz: 0.034 },
      { y: 0.03, hx: 0.04, hz: 0.02 },
    ]);
    b.pop();
    // comm unit on the left
    b.push().translate(0.158, -0.005, -0.02).setColor(EXPLORER.strap);
    b.boxLoft([
      { y: -0.04, hx: 0.018, hz: 0.034 },
      { y: 0.04, hx: 0.018, hz: 0.028 },
    ]);
    b.setColor(EXPLORER.helmet);
    b.loft(
      [
        { y: 0.04, rx: 0.006, rz: 0.006, cz: -0.01 },
        { y: 0.15, rx: 0.004, rz: 0.004, cz: -0.02 },
      ],
      { sides: 3 },
    );
    b.pop();
    b.pop();
    this.addMesh(this.head, b);

    // visor — a wide rounded band, its own glinting material
    const v = new FacetBuilder(52);
    v.jitter = 0;
    const visorRows: { y: number; rx: number; rz: number }[] = [
      { y: -0.058, rx: 0.156, rz: 0.172 },
      { y: 0.002, rx: 0.167, rz: 0.187 },
      { y: 0.062, rx: 0.155, rz: 0.17 },
    ];
    const visorCols = 6;
    const visor: THREE.Vector3[][] = [];
    for (const row of visorRows) {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= visorCols; i++) {
        const angle = THREE.MathUtils.degToRad(-74 + (148 * i) / visorCols);
        points.push(V(Math.sin(angle) * row.rx * HELMET_SCALE, hy + row.y * HELMET_SCALE * 0.98, Math.cos(angle) * row.rz * HELMET_SCALE + 0.005));
      }
      visor.push(points);
    }
    v.polyLoft(visor, { closed: false });
    this.addMesh(this.head, v, this.visorMaterial);
  }

  private buildArms(): void {
    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      const u = new FacetBuilder(61 + s);
      u.setColor(EXPLORER.suit);
      u.loft(
        [
          { y: 0.035, rx: 0.068, rz: 0.072 },
          { y: -0.12, rx: 0.062, rz: 0.066 },
          { y: -0.27, rx: 0.052, rz: 0.056 },
        ],
        { sides: 5, capStart: true, capEnd: true },
      );
      if (s === 1) {
        u.loft(
          [
            { y: -0.08, rx: 0.068, rz: 0.072, color: EXPLORER.strap },
            { y: -0.112, rx: 0.066, rz: 0.07 },
          ],
          { sides: 5 },
        );
      }
      this.addMesh(this.upArm[s], u);

      const l = new FacetBuilder(63 + s);
      l.setColor(EXPLORER.suit);
      l.loft(
        [
          { y: 0.0, rx: 0.052, rz: 0.056 },
          { y: -0.13, rx: 0.05, rz: 0.053, color: EXPLORER.strap },
          { y: -0.16, rx: 0.063, rz: 0.065, color: EXPLORER.suitDark },
          { y: -0.25, rx: 0.048, rz: 0.05 },
        ],
        { sides: 5, capStart: true },
      );
      l.setColor(EXPLORER.suitDark);
      l.loft(
        [
          { y: -0.25, rx: 0.05, rz: 0.036 },
          { y: -0.3, rx: 0.056, rz: 0.038 },
          { y: -0.35, rx: 0.034, rz: 0.024 },
        ],
        { sides: 4, phase: Math.PI / 4, capEnd: true },
      );
      if (s === 0) {
        // wrist unit on the left forearm
        l.push().translate(sign * 0.053, -0.085, 0.0).setColor(EXPLORER.pack);
        l.boxLoft([
          { y: -0.04, hx: 0.012, hz: 0.03 },
          { y: 0.04, hx: 0.012, hz: 0.028 },
        ]);
        l.pop();
      }
      this.addMesh(this.lowArm[s], l);
    }
  }

  private buildLegs(): void {
    for (let s = 0; s < 2; s++) {
      const sign = SIDE_SIGN[s];
      const u = new FacetBuilder(71 + s);
      u.setColor(EXPLORER.suitDark);
      u.loft(
        [
          { y: 0.03, rx: 0.086, rz: 0.094 },
          { y: -0.2, rx: 0.075, rz: 0.082 },
          { y: -0.43, rx: 0.06, rz: 0.064 },
        ],
        { sides: 6, phase: Math.PI / 6, capStart: true, capEnd: true },
      );
      if (s === 0) {
        u.push().translate(sign * 0.081, -0.17, 0.0).setColor(mixHex(EXPLORER.suit, EXPLORER.suitDark, 0.4));
        u.boxLoft([
          { y: -0.06, hx: 0.02, hz: 0.045 },
          { y: 0.045, hx: 0.022, hz: 0.05 },
          { y: 0.058, hx: 0.018, hz: 0.044, color: EXPLORER.strap },
        ]);
        u.pop();
      }
      this.addMesh(this.upLeg[s], u);

      const l = new FacetBuilder(73 + s);
      l.setColor(EXPLORER.suitDark);
      l.loft(
        [
          { y: 0.0, rx: 0.06, rz: 0.064 },
          { y: -0.13, rx: 0.064, rz: 0.073, cz: -0.008 },
          { y: -0.23, rx: 0.056, rz: 0.06 },
        ],
        { sides: 6, phase: Math.PI / 6, capStart: true },
      );
      // tall boot with a strap cuff and one wrap
      l.setColor(EXPLORER.helmet);
      l.loft(
        [
          { y: -0.19, rx: 0.08, rz: 0.084, color: EXPLORER.strap },
          { y: -0.23, rx: 0.077, rz: 0.081, color: EXPLORER.helmet },
          { y: -0.31, rx: 0.07, rz: 0.076, color: EXPLORER.strap },
          { y: -0.335, rx: 0.07, rz: 0.075, color: EXPLORER.helmet },
          { y: -0.43, rx: 0.062, rz: 0.068 },
        ],
        { sides: 6, phase: Math.PI / 6, capStart: true, capEnd: true },
      );
      // knee pad
      l.push().translate(0, -0.005, 0.056).setColor(EXPLORER.strap);
      l.loft(
        [
          { y: -0.06, rx: 0.042, rz: 0.018 },
          { y: 0.0, rx: 0.055, rz: 0.03 },
          { y: 0.05, rx: 0.04, rz: 0.016 },
        ],
        { sides: 5, capStart: true, capEnd: true },
      );
      l.pop();
      this.addMesh(this.lowLeg[s], l);

      // boot: wedge with a raised heel block and a tapered toe
      const f = new FacetBuilder(75 + s);
      f.setColor(EXPLORER.helmet);
      const sole = -RIG.ankle;
      f.polyLoft(
        [
          [V(-0.058, sole, -0.088), V(0.058, sole, -0.088), V(0.07, sole, 0.04), V(0.05, sole, 0.19), V(-0.05, sole, 0.19), V(-0.07, sole, 0.04)],
          [
            V(-0.06, sole + 0.032, -0.09),
            V(0.06, sole + 0.032, -0.09),
            V(0.072, sole + 0.032, 0.04),
            V(0.052, sole + 0.024, 0.195),
            V(-0.052, sole + 0.024, 0.195),
            V(-0.072, sole + 0.032, 0.04),
          ],
          [V(-0.055, 0.008, -0.074), V(0.055, 0.008, -0.074), V(0.06, 0.004, 0.045), V(0.04, -0.036, 0.17), V(-0.04, -0.036, 0.17), V(-0.06, 0.004, 0.045)],
        ],
        { capStart: true, capEnd: true, colors: [mixHex(EXPLORER.helmet, 0x000000, 0.35), EXPLORER.helmet] },
      );
      this.addMesh(this.foot[s], f);
    }
  }

  /** The lower coat: overlapping tapered panels hung from the belt, each free to flare. */
  private buildCoat(): void {
    const defs: { az: number; len: number; top: number; bottom: number; dark: boolean; chain?: boolean }[] = [
      { az: 0.56, len: 0.33, top: 0.17, bottom: 0.12, dark: false },
      { az: -0.56, len: 0.36, top: 0.17, bottom: 0.11, dark: true },
      { az: 1.42, len: 0.42, top: 0.19, bottom: 0.14, dark: true },
      { az: -1.42, len: 0.4, top: 0.19, bottom: 0.13, dark: false, chain: true },
      { az: 2.36, len: 0.47, top: 0.2, bottom: 0.14, dark: false, chain: true },
      { az: -2.36, len: 0.45, top: 0.2, bottom: 0.15, dark: true, chain: true },
      { az: Math.PI, len: 0.52, top: 0.2, bottom: 0.14, dark: false },
    ];
    const waistX = 0.148;
    const waistZ = 0.116;
    const light = EXPLORER.suit;
    const dark = mixHex(EXPLORER.suit, EXPLORER.suitDark, 0.75);
    const hem = mixHex(EXPLORER.suitDark, 0x2a2623, 0.35);

    defs.forEach((def, index) => {
      const group = new THREE.Group();
      group.rotation.order = 'YXZ';
      group.position.set(Math.sin(def.az) * waistX, 0.062, Math.cos(def.az) * waistZ);
      const rest = 0.2 + (index % 3) * 0.025;
      group.rotation.set(-rest, def.az, 0);
      this.hips.add(group);

      const base = def.dark ? dark : light;
      const over = def.dark ? light : dark;
      const b = new FacetBuilder(81 + index);
      const L = def.len;
      const t = def.top * 0.5;
      const m = (def.top + def.bottom) * 0.27;
      const w = def.bottom * 0.5;
      const lean = index % 2 === 0 ? 1 : -1;

      // under layer: long, tapering, torn at the hem
      const topL = V(-t, 0, 0);
      const topR = V(t, 0, 0);
      const midL = V(-m, -L * 0.52, 0.016);
      const midR = V(m, -L * 0.5, 0.016);
      const botL = V(-w, -L * (lean > 0 ? 0.9 : 0.8), 0.004);
      const botC = V(w * 0.15 * lean, -L, 0.0);
      const botR = V(w, -L * (lean > 0 ? 0.8 : 0.92), 0.004);
      b.setColor(base);
      b.quad(topL, topR, midR, midL);
      b.setColor(mixHex(base, hem, 0.45));
      b.tri(midL, midR, botC);
      b.tri(midL, botC, botL);
      b.tri(midR, botR, botC);

      // over layer: a shorter flap in the other tone
      const o = L * (0.42 + (index % 2) * 0.1);
      b.setColor(over);
      b.quad(V(-t * 0.82, 0.004, 0.014), V(t * 0.82, 0.004, 0.014), V(m * 0.8, -o * 0.75, 0.03), V(-m * 0.86, -o, 0.03));

      this.addMesh(group, b);
      this.panels.push({ group, azimuth: def.az, rest, flare: rest });

      if (def.chain) {
        const anchor = new THREE.Object3D();
        anchor.position.set(w * 0.15 * lean, -L * 0.9, 0.002);
        group.add(anchor);
        this.chains.push({
          anchor,
          segments: 5,
          segmentLength: 0.052 + (index % 3) * 0.007,
          widthRoot: def.bottom * 0.8,
          widthTip: 0.05,
          colorRoot: mixHex(base, hem, 0.5),
          colorTip: hem,
          drag: 1.5,
          gravity: 8.5,
        });
      }
    });
  }
}
