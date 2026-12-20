/**
 * FabricChains — the scarf tails and tattered coat strips.
 * OWNER: Gameplay.
 *
 * Each strip is a short position-based chain simulated in WORLD space, pinned
 * to an anchor on the rig, dragged by the sampled wind and by the explorer's
 * own motion, and kept out of the torso and the ground. All strips share one
 * dynamic ribbon mesh (one draw call) that lives directly in the scene.
 *
 * No allocations per frame.
 */
import * as THREE from 'three';
import type { ITerrain } from '../core/types';
import { clamp01 } from '../core/math';
import type { ChainAnchor } from './ExplorerRig';

interface Chain {
  def: ChainAnchor;
  /** Index of this chain's first point in the shared arrays. */
  start: number;
  count: number;
  phase: number;
}

const BODY_RADIUS = 0.165;

export class FabricChains {
  readonly mesh: THREE.Mesh;

  private readonly chains: Chain[] = [];
  private readonly pos: Float32Array;
  private readonly prev: Float32Array;
  private readonly vertices: Float32Array;
  private readonly positionAttr: THREE.BufferAttribute;
  private readonly geometry: THREE.BufferGeometry;
  private readonly material: THREE.MeshStandardMaterial;
  private needsReset = true;
  private lastDt = 1 / 60;

  // scratch
  private readonly anchor = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly dir = new THREE.Vector3();
  private readonly tmp = new THREE.Vector3();
  private readonly capA = new THREE.Vector3();
  private readonly capB = new THREE.Vector3();

  constructor(defs: readonly ChainAnchor[]) {
    let points = 0;
    for (let i = 0; i < defs.length; i++) {
      const count = defs[i].segments + 1;
      this.chains.push({ def: defs[i], start: points, count, phase: i * 1.7 + 0.4 });
      points += count;
    }
    this.pos = new Float32Array(points * 3);
    this.prev = new Float32Array(points * 3);
    this.vertices = new Float32Array(points * 2 * 3);

    const colors = new Float32Array(points * 2 * 3);
    const normals = new Float32Array(points * 2 * 3);
    const indices: number[] = [];
    const root = new THREE.Color();
    const tip = new THREE.Color();
    const c = new THREE.Color();
    for (const chain of this.chains) {
      root.setHex(chain.def.colorRoot);
      tip.setHex(chain.def.colorTip);
      for (let i = 0; i < chain.count; i++) {
        const t = i / (chain.count - 1);
        c.copy(root).lerp(tip, t);
        // a slightly darker edge on one side keeps the ribbon readable when it twists
        for (let e = 0; e < 2; e++) {
          const o = ((chain.start + i) * 2 + e) * 3;
          const k = e === 0 ? 1 : 0.86;
          colors[o] = c.r * k;
          colors[o + 1] = c.g * k;
          colors[o + 2] = c.b * k;
          normals[o + 1] = 1;
        }
        if (i < chain.count - 1) {
          const a = (chain.start + i) * 2;
          indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
    }

    this.geometry = new THREE.BufferGeometry();
    this.positionAttr = new THREE.BufferAttribute(this.vertices, 3);
    this.positionAttr.setUsage(THREE.DynamicDrawUsage);
    this.geometry.setAttribute('position', this.positionAttr);
    this.geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    this.geometry.setIndex(indices);

    this.material = new THREE.MeshStandardMaterial({
      vertexColors: true,
      flatShading: true,
      roughness: 0.95,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    this.mesh = new THREE.Mesh(this.geometry, this.material);
    this.mesh.name = 'explorer-fabric';
    this.mesh.frustumCulled = false; // world-space vertices, always near the camera target
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = false;
    this.mesh.matrixAutoUpdate = false;
  }

  /** Re-hang every strip from its anchor on the next update (teleport, hard pose change). */
  shift(delta: THREE.Vector3): void {
    for (const list of [this.pos, this.prev, this.vertices]) {
      for (let i = 0; i < list.length; i += 3) {
        list[i] += delta.x;
        list[i + 1] += delta.y;
        list[i + 2] += delta.z;
      }
    }
    this.mesh.geometry.getAttribute('position').needsUpdate = true;
  }

  reset(): void {
    this.needsReset = true;
  }

  dispose(): void {
    this.mesh.removeFromParent();
    this.geometry.dispose();
    this.material.dispose();
  }

  /**
   * @param wind       world-space wind velocity at the explorer (m/s)
   * @param bodyLow    world position of the hips
   * @param bodyHigh   world position of the neck
   * @param groundY    terrain height under the explorer
   * Anchors' world matrices must be current.
   */
  update(dt: number, time: number, wind: THREE.Vector3, bodyLow: THREE.Vector3, bodyHigh: THREE.Vector3, groundY: number, terrain: ITerrain): void {
    if (dt <= 0) return;
    const pos = this.pos;
    const prev = this.prev;
    const invPrevDt = 1 / this.lastDt;
    const windSpeed = Math.hypot(wind.x, wind.z);
    const wnx = windSpeed > 1e-3 ? wind.x / windSpeed : 0;
    const wnz = windSpeed > 1e-3 ? wind.z / windSpeed : 1;

    // body capsule (hips → neck), used to keep strips from passing through the torso
    const a = this.capA.copy(bodyLow);
    const ab = this.capB.subVectors(bodyHigh, bodyLow);
    const abLenSq = Math.max(ab.lengthSq(), 1e-6);

    for (let ci = 0; ci < this.chains.length; ci++) {
      const chain = this.chains[ci];
      const def = chain.def;
      const start = chain.start * 3;
      const n = chain.count;
      const anchorMatrix = def.anchor.matrixWorld;
      const anchor = this.anchor.setFromMatrixPosition(anchorMatrix);

      if (this.needsReset) {
        for (let i = 0; i < n; i++) {
          const o = start + i * 3;
          pos[o] = prev[o] = anchor.x;
          pos[o + 1] = prev[o + 1] = anchor.y - def.segmentLength * i;
          pos[o + 2] = prev[o + 2] = anchor.z;
        }
      }

      // pin the root
      pos[start] = anchor.x;
      pos[start + 1] = anchor.y;
      pos[start + 2] = anchor.z;
      prev[start] = anchor.x;
      prev[start + 1] = anchor.y;
      prev[start + 2] = anchor.z;

      // ground under the tip (interpolated along the strip)
      const tipO = start + (n - 1) * 3;
      const tipGround = terrain.heightAt(pos[tipO], pos[tipO + 2]);
      const dragStep = Math.min(def.drag * dt, 0.9);
      const keep = Math.exp(-1.2 * dt);

      for (let i = 1; i < n; i++) {
        const o = start + i * 3;
        const along = i / (n - 1);
        let vx = (pos[o] - prev[o]) * invPrevDt;
        let vy = (pos[o + 1] - prev[o + 1]) * invPrevDt;
        let vz = (pos[o + 2] - prev[o + 2]) * invPrevDt;

        // air drag toward the wind velocity (this is also what makes the strips trail behind a running explorer)
        const rx = wind.x - vx;
        const ry = wind.y - vy;
        const rz = wind.z - vz;
        vx += rx * dragStep;
        vy += ry * dragStep * 0.6;
        vz += rz * dragStep;

        // flutter: grows with the air speed over the fabric and toward the free end
        const rel = Math.hypot(rx, rz);
        const f = rel * def.drag * 0.22 * along;
        const wave = time * (6.5 + ci * 0.8) + chain.phase - i * 1.25;
        vx += -wnz * Math.sin(wave) * f * dt;
        vz += wnx * Math.sin(wave) * f * dt;
        vy += (Math.cos(wave * 1.31) * f * 0.7 + rel * def.drag * 0.05 * along - def.gravity) * dt;

        vx *= keep;
        vy *= keep;
        vz *= keep;

        prev[o] = pos[o];
        prev[o + 1] = pos[o + 1];
        prev[o + 2] = pos[o + 2];
        pos[o] += vx * dt;
        pos[o + 1] += vy * dt;
        pos[o + 2] += vz * dt;
      }

      // constraints: follow-the-leader lengths, torso capsule, ground
      for (let iteration = 0; iteration < 2; iteration++) {
        for (let i = 1; i < n; i++) {
          const o = start + i * 3;
          const p = o - 3;
          let dx = pos[o] - pos[p];
          let dy = pos[o + 1] - pos[p + 1];
          let dz = pos[o + 2] - pos[p + 2];
          let d = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (d < 1e-6) {
            dx = 0;
            dy = -1;
            dz = 0;
            d = 1;
          }
          const k = def.segmentLength / d;
          pos[o] = pos[p] + dx * k;
          pos[o + 1] = pos[p + 1] + dy * k;
          pos[o + 2] = pos[p + 2] + dz * k;

          // torso capsule
          const px = pos[o] - a.x;
          const py = pos[o + 1] - a.y;
          const pz = pos[o + 2] - a.z;
          const t = clamp01((px * ab.x + py * ab.y + pz * ab.z) / abLenSq);
          const cx = px - ab.x * t;
          const cy = py - ab.y * t;
          const cz = pz - ab.z * t;
          const distSq = cx * cx + cy * cy + cz * cz;
          if (distSq < BODY_RADIUS * BODY_RADIUS && distSq > 1e-8) {
            const push = BODY_RADIUS / Math.sqrt(distSq) - 1;
            pos[o] += cx * push;
            pos[o + 1] += cy * push;
            pos[o + 2] += cz * push;
          }

          // ground
          const floor = groundY + (tipGround - groundY) * (i / (n - 1)) + 0.025;
          if (pos[o + 1] < floor) pos[o + 1] = floor;
        }
      }

      this.writeRibbon(chain, anchorMatrix, time, windSpeed);
    }

    this.needsReset = false;
    this.lastDt = dt;
    this.positionAttr.needsUpdate = true;
  }

  /** Two vertices per chain point; the width direction is carried down the strip from the anchor's X axis. */
  private writeRibbon(chain: Chain, anchorMatrix: THREE.Matrix4, time: number, windSpeed: number): void {
    const def = chain.def;
    const pos = this.pos;
    const out = this.vertices;
    const n = chain.count;
    const side = this.side.setFromMatrixColumn(anchorMatrix, 0).normalize();
    const dir = this.dir;
    const twistAmp = 0.25 + 0.5 * clamp01(windSpeed / 8);

    for (let i = 0; i < n; i++) {
      const o = (chain.start + i) * 3;
      const next = i < n - 1 ? o + 3 : o;
      const back = i < n - 1 ? o : o - 3;
      dir.set(pos[next] - pos[back], pos[next + 1] - pos[back + 1], pos[next + 2] - pos[back + 2]);
      if (dir.lengthSq() > 1e-10) {
        dir.normalize();
        // parallel transport: keep `side` perpendicular to the strip without flipping
        const t = this.tmp.copy(side).addScaledVector(dir, -side.dot(dir));
        if (t.lengthSq() > 1e-6) side.copy(t).normalize();
      }
      const along = i / (n - 1);
      // a little twist toward the free end so the ribbon catches the light as it flutters
      const twist = Math.sin(time * 5.2 + chain.phase * 2 - i * 0.9) * twistAmp * along;
      const cs = Math.cos(twist);
      const sn = Math.sin(twist);
      const nx = dir.y * side.z - dir.z * side.y;
      const ny = dir.z * side.x - dir.x * side.z;
      const nz = dir.x * side.y - dir.y * side.x;
      const sx = side.x * cs + nx * sn;
      const sy = side.y * cs + ny * sn;
      const sz = side.z * cs + nz * sn;

      const half = (def.widthRoot + (def.widthTip - def.widthRoot) * along) * 0.5;
      // ragged tip: the last point is pinched and skewed
      const skew = i === n - 1 ? 0.45 : 1;
      const v = (chain.start + i) * 6;
      out[v] = pos[o] - sx * half;
      out[v + 1] = pos[o + 1] - sy * half;
      out[v + 2] = pos[o + 2] - sz * half;
      out[v + 3] = pos[o] + sx * half * skew;
      out[v + 4] = pos[o + 1] + sy * half * skew;
      out[v + 5] = pos[o + 2] + sz * half * skew;
    }
  }
}
