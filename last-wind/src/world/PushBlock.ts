/** A heavy block on a worn groove: lean on it and it goes, one way or the other. OWNER: World. */
import * as THREE from 'three';
import type { GameContext } from '../core/types';
import { clamp } from '../core/math';

const SPEED = 1.15;

export interface PushBlockOptions {
  id: string;
  object: THREE.Object3D;
  /** Where it starts, and where the groove ends. */
  from: THREE.Vector3;
  to: THREE.Vector3;
  /** Half width, along x and z. */
  half: number;
  height: number;
}

export class PushBlock {
  /** 0 = where it started, 1 = at the end of the groove. */
  amount = 0;
  private readonly along = new THREE.Vector3();
  private readonly length: number;
  private sound = 0;
  private leaning = false;

  constructor(
    private readonly ctx: GameContext,
    readonly options: PushBlockOptions,
  ) {
    this.along.subVectors(options.to, options.from);
    this.length = this.along.length();
    this.along.normalize();
    this.place();
  }

  get x(): number {
    return this.options.object.position.x;
  }

  get z(): number {
    return this.options.object.position.z;
  }

  /** For the chapter's floor: its top, or -Infinity beside it. */
  topAt(x: number, z: number): number {
    const { half, height, from } = this.options;
    return Math.abs(x - this.x) <= half && Math.abs(z - this.z) <= half ? from.y + height : -Infinity;
  }

  set(amount: number): void {
    this.amount = clamp(amount, 0, 1);
    this.place();
  }

  update(dt: number): void {
    const { player, input, camera, audio } = this.ctx;
    const p = player.position;
    const reach = this.options.half + 0.62;
    const dx = this.x - p.x;
    const dz = this.z - p.z;
    const yaw = camera.yaw;
    const wx = Math.cos(yaw) * input.move.x - Math.sin(yaw) * input.move.y;
    const wz = -Math.sin(yaw) * input.move.x - Math.cos(yaw) * input.move.y;
    const beside = Math.max(Math.abs(dx), Math.abs(dz)) < reach && Math.abs(p.y - this.options.from.y) < 0.6;
    // which face he is on decides the way it can go; the groove decides whether it does
    const onX = Math.abs(dx) > Math.abs(dz);
    const lean = onX ? wx * Math.sign(dx) : wz * Math.sign(dz);
    const way = (onX ? this.along.x * Math.sign(dx) : this.along.z * Math.sign(dz)) > 0.5 ? 1 : (onX ? this.along.x * Math.sign(dx) : this.along.z * Math.sign(dz)) < -0.5 ? -1 : 0;
    const free = way > 0 ? this.amount < 1 : way < 0 && this.amount > 0;
    const leaning = beside && free && player.controlEnabled && !player.airborne && !player.climbing && lean > 0.45;
    if (leaning) {
      const before = this.amount;
      this.amount = clamp(this.amount + (way * SPEED * dt) / this.length, 0, 1);
      if (this.amount !== before) {
        this.place();
        this.sound -= dt;
        if (this.sound <= 0) {
          this.sound = 1.5;
          audio.play('stone-grind', { position: this.options.object.position, volume: 0.45 });
        }
      }
    }
    if (leaning !== this.leaning) {
      this.leaning = leaning;
      player.carriage = leaning ? 'shove' : 'none';
    }
  }

  private place(): void {
    this.options.object.position.copy(this.options.from).addScaledVector(this.along, this.amount * this.length);
  }
}
