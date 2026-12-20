/**
 * FootFx — fading footprints and small dust puffs under the explorer's feet.
 * OWNER: Gameplay.
 *
 * Both are fixed pools drawn as one InstancedMesh each (two draw calls total).
 * Footprints darken the ground with multiply blending, so "fading" is just the
 * instance colour drifting back to white — no per-instance alpha needed. Puffs
 * are tiny faceted blobs that swell and shrink.
 *
 * No allocations per frame.
 */
import * as THREE from 'three';
import type { ITerrain, SurfaceType } from '../core/types';
import { clamp01, createRng } from '../core/math';

const PRINT_COUNT = 64;
const PRINT_LIFE = 16;
const PUFF_COUNT = 28;

export class FootFx {
  readonly group = new THREE.Group();

  private readonly prints: THREE.InstancedMesh;
  private readonly printAge = new Float32Array(PRINT_COUNT).fill(-1);
  private readonly printStrength = new Float32Array(PRINT_COUNT);
  private printCursor = 0;
  private printsAlive = 0;
  private printTick = 0;

  private readonly puffs: THREE.InstancedMesh;
  private readonly puffAge = new Float32Array(PUFF_COUNT).fill(-1);
  private readonly puffLife = new Float32Array(PUFF_COUNT);
  private readonly puffSize = new Float32Array(PUFF_COUNT);
  private readonly puffPos = new Float32Array(PUFF_COUNT * 3);
  private readonly puffVel = new Float32Array(PUFF_COUNT * 3);
  private readonly puffSpin = new Float32Array(PUFF_COUNT);
  private puffCursor = 0;
  private puffsAlive = 0;

  private readonly rng = createRng(7741);
  private readonly printGeometry: THREE.BufferGeometry;
  private readonly printMaterial: THREE.MeshBasicMaterial;
  private readonly puffGeometry: THREE.BufferGeometry;
  private readonly puffMaterial: THREE.MeshStandardMaterial;

  // scratch
  private readonly m = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly qYaw = new THREE.Quaternion();
  private readonly p = new THREE.Vector3();
  private readonly s = new THREE.Vector3();
  private readonly n = new THREE.Vector3();
  private readonly up = new THREE.Vector3(0, 1, 0);
  private readonly color = new THREE.Color();
  private readonly printDark = new THREE.Color(0.7, 0.67, 0.64);
  private readonly white = new THREE.Color(1, 1, 1);
  private readonly zero = new THREE.Matrix4().makeScale(0, 0, 0);

  constructor() {
    this.group.name = 'explorer-foot-fx';

    // ---- footprints: a boot-shaped flat polygon
    const outline: [number, number][] = [
      [-0.045, -0.125],
      [0.045, -0.125],
      [0.056, -0.02],
      [0.05, 0.06],
      [0.036, 0.135],
      [-0.036, 0.135],
      [-0.05, 0.06],
      [-0.056, -0.02],
    ];
    const positions: number[] = [];
    for (let i = 0; i < outline.length; i++) {
      const a = outline[i];
      const b = outline[(i + 1) % outline.length];
      positions.push(0, 0, 0, b[0], 0, b[1], a[0], 0, a[1]);
    }
    this.printGeometry = new THREE.BufferGeometry();
    this.printGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    this.printMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.DstColorFactor,
      blendDst: THREE.ZeroFactor,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      toneMapped: false,
      fog: false,
      side: THREE.DoubleSide,
    });
    this.prints = new THREE.InstancedMesh(this.printGeometry, this.printMaterial, PRINT_COUNT);
    this.prints.name = 'footprints';
    this.prints.frustumCulled = false;
    this.prints.renderOrder = -10;
    this.prints.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < PRINT_COUNT; i++) {
      this.prints.setMatrixAt(i, this.zero);
      this.prints.setColorAt(i, this.white);
    }
    this.prints.count = PRINT_COUNT;
    this.group.add(this.prints);

    // ---- dust puffs
    this.puffGeometry = new THREE.IcosahedronGeometry(1, 0);
    this.puffMaterial = new THREE.MeshStandardMaterial({
      color: 0xe9dfcc,
      flatShading: true,
      roughness: 1,
      metalness: 0,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    this.puffs = new THREE.InstancedMesh(this.puffGeometry, this.puffMaterial, PUFF_COUNT);
    this.puffs.name = 'foot-dust';
    this.puffs.frustumCulled = false;
    this.puffs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < PUFF_COUNT; i++) this.puffs.setMatrixAt(i, this.zero);
    this.group.add(this.puffs);
  }

  setDustColor(color: THREE.ColorRepresentation): void {
    this.puffMaterial.color.set(color);
  }

  /** Wipe everything (chapter change / teleport far away). */
  /** Carries prints and puffs along by `delta`, each print keeping its own height above the ground. */
  shift(delta: THREE.Vector3, terrain: ITerrain): void {
    const m = this.prints.instanceMatrix.array as Float32Array;
    for (let i = 0; i < PRINT_COUNT; i++) {
      if (this.printAge[i] < 0) continue;
      const o = i * 16 + 12;
      const before = terrain.heightAt(m[o], m[o + 2]);
      m[o] += delta.x;
      m[o + 2] += delta.z;
      m[o + 1] += terrain.heightAt(m[o], m[o + 2]) - before;
    }
    this.prints.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < PUFF_COUNT; i++) {
      this.puffPos[i * 3] += delta.x;
      this.puffPos[i * 3 + 1] += delta.y;
      this.puffPos[i * 3 + 2] += delta.z;
    }
  }

  clear(): void {
    for (let i = 0; i < PRINT_COUNT; i++) {
      this.printAge[i] = -1;
      this.prints.setMatrixAt(i, this.zero);
    }
    for (let i = 0; i < PUFF_COUNT; i++) {
      this.puffAge[i] = -1;
      this.puffs.setMatrixAt(i, this.zero);
    }
    this.printsAlive = 0;
    this.puffsAlive = 0;
    this.prints.instanceMatrix.needsUpdate = true;
    this.puffs.instanceMatrix.needsUpdate = true;
  }

  dispose(): void {
    this.group.removeFromParent();
    this.prints.dispose();
    this.puffs.dispose();
    this.printGeometry.dispose();
    this.printMaterial.dispose();
    this.puffGeometry.dispose();
    this.puffMaterial.dispose();
  }

  /**
   * One footfall.
   * @param position  world position of the foot on the ground
   * @param side      0 = left, 1 = right
   * @param intensity 0..1 (speed)
   */
  step(position: THREE.Vector3, heading: number, side: number, surface: SurfaceType, intensity: number, terrain: ITerrain, vx: number, vz: number): void {
    if (surface === 'sand') {
      const i = this.printCursor;
      this.printCursor = (i + 1) % PRINT_COUNT;
      if (this.printAge[i] < 0) this.printsAlive++;
      this.printAge[i] = 0;
      this.printStrength[i] = 0.55 + 0.45 * intensity;

      const n = terrain.normalAt(position.x, position.z, this.n);
      this.q.setFromUnitVectors(this.up, n);
      this.qYaw.setFromAxisAngle(this.up, heading + (side === 0 ? 0.1 : -0.1));
      this.q.multiply(this.qYaw);
      this.p.copy(position).addScaledVector(n, 0.014);
      const scale = 1 + 0.12 * intensity;
      this.s.set(side === 0 ? scale : -scale, 1, scale + 0.15 * intensity);
      this.m.compose(this.p, this.q, this.s);
      this.prints.setMatrixAt(i, this.m);
      this.prints.instanceMatrix.needsUpdate = true;
      this.writePrintColor(i);
    }

    if (surface === 'sand' || surface === 'grass') {
      const count = intensity > 0.72 ? 3 : intensity > 0.45 ? 1 : 0;
      for (let k = 0; k < count; k++) this.spawnPuff(position, intensity, vx, vz);
    }
  }

  update(dt: number, wind: THREE.Vector3): void {
    if (this.printsAlive > 0) {
      let alive = 0;
      let changed = false;
      // colours only need refreshing a few times a second
      this.printTick = (this.printTick + 1) % 4;
      for (let i = 0; i < PRINT_COUNT; i++) {
        let age = this.printAge[i];
        if (age < 0) continue;
        age += dt;
        if (age >= PRINT_LIFE) {
          this.printAge[i] = -1;
          this.prints.setMatrixAt(i, this.zero);
          this.prints.instanceMatrix.needsUpdate = true;
          continue;
        }
        this.printAge[i] = age;
        alive++;
        if (this.printTick === i % 4) {
          this.writePrintColor(i);
          changed = true;
        }
      }
      this.printsAlive = alive;
      if (changed && this.prints.instanceColor) this.prints.instanceColor.needsUpdate = true;
    }

    if (this.puffsAlive > 0) {
      let alive = 0;
      const drag = Math.exp(-2.4 * dt);
      for (let i = 0; i < PUFF_COUNT; i++) {
        let age = this.puffAge[i];
        if (age < 0) continue;
        age += dt;
        const life = this.puffLife[i];
        if (age >= life) {
          this.puffAge[i] = -1;
          this.puffs.setMatrixAt(i, this.zero);
          continue;
        }
        this.puffAge[i] = age;
        alive++;
        const o = i * 3;
        const vel = this.puffVel;
        vel[o] = vel[o] * drag + wind.x * 0.5 * dt;
        vel[o + 1] = vel[o + 1] * drag + 0.25 * dt;
        vel[o + 2] = vel[o + 2] * drag + wind.z * 0.5 * dt;
        const pos = this.puffPos;
        pos[o] += vel[o] * dt;
        pos[o + 1] += vel[o + 1] * dt;
        pos[o + 2] += vel[o + 2] * dt;

        const t = age / life;
        const swell = Math.sin(Math.PI * Math.pow(t, 0.55));
        const size = this.puffSize[i] * swell;
        this.p.set(pos[o], pos[o + 1], pos[o + 2]);
        this.q.setFromAxisAngle(this.up, this.puffSpin[i] + age * 1.3);
        this.s.set(size, size * 0.72, size);
        this.m.compose(this.p, this.q, this.s);
        this.puffs.setMatrixAt(i, this.m);
      }
      this.puffsAlive = alive;
      this.puffs.instanceMatrix.needsUpdate = true;
    }
  }

  // --------------------------------------------------------------- private

  private writePrintColor(i: number): void {
    const t = clamp01(this.printAge[i] / PRINT_LIFE);
    // hold, then fade back to "no change" (white under multiply blending)
    const fade = t < 0.35 ? 0 : (t - 0.35) / 0.65;
    const strength = this.printStrength[i] * (1 - fade * fade * (3 - 2 * fade));
    this.color.copy(this.white).lerp(this.printDark, strength);
    this.prints.setColorAt(i, this.color);
    if (this.prints.instanceColor) this.prints.instanceColor.needsUpdate = true;
  }

  private spawnPuff(position: THREE.Vector3, intensity: number, vx: number, vz: number): void {
    const rng = this.rng;
    const i = this.puffCursor;
    this.puffCursor = (i + 1) % PUFF_COUNT;
    if (this.puffAge[i] < 0) this.puffsAlive++;
    this.puffAge[i] = 0;
    this.puffLife[i] = 0.55 + rng() * 0.45;
    this.puffSize[i] = (0.07 + rng() * 0.07) * (0.6 + 0.6 * intensity);
    this.puffSpin[i] = rng() * Math.PI * 2;
    const o = i * 3;
    this.puffPos[o] = position.x + (rng() - 0.5) * 0.16;
    this.puffPos[o + 1] = position.y + 0.04 + rng() * 0.05;
    this.puffPos[o + 2] = position.z + (rng() - 0.5) * 0.16;
    // kicked up and back, away from the direction of travel
    this.puffVel[o] = -vx * (0.12 + rng() * 0.1) + (rng() - 0.5) * 0.7;
    this.puffVel[o + 1] = 0.35 + rng() * 0.5;
    this.puffVel[o + 2] = -vz * (0.12 + rng() * 0.1) + (rng() - 0.5) * 0.7;
  }
}
