/**
 * Flying with the cape: gathered wind (three leaps), gliding, fountains and draughts that fill it, bronze
 * hooks to swing from, and the way back up after a fall. OWNER: World.
 * The chapter says where things are and when the cape can hold wind; everything else happens here.
 */
import * as THREE from 'three';
import type { GameContext } from '../core/types';
import { createWindFountain, type WindFountain } from './props/TempleProps';

export const MAX_CHARGES = 3;
export const LEAP = 11.6;
export const GLIDE = 1.7;

/** How far off, and how far above his feet, a hook can be caught. */
const REACH = 6.4;
const HOOK_LOW = 1.6;
const HOOK_HIGH = 8.5;
/** The line he ends up on: the cape, stretched, and his arms. */
const LINE = 3.9;

/** Hold Space near a hook to swing from it by the cape; let go to be thrown. */
export class HookSwing {
  /** The hook he hangs from, or null. */
  held: THREE.Vector3 | null = null;
  /** Times he has swung (chapters use the first one). */
  swings = 0;
  private line: { anchor: THREE.Vector3; length: number } | null = null;
  private last: THREE.Vector3 | null = null;
  private rest = 0;
  private readonly glints: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>[];
  private readonly geometry = new THREE.TorusGeometry(0.34, 0.035, 5, 18);

  constructor(
    private readonly ctx: GameContext,
    group: THREE.Group,
    readonly hooks: readonly THREE.Vector3[],
  ) {
    this.glints = hooks.map((h) => {
      const m = new THREE.Mesh(this.geometry, new THREE.MeshBasicMaterial({ color: 0xffd9a0, toneMapped: false, transparent: true, depthWrite: false }));
      m.position.copy(h);
      group.add(m);
      return m;
    });
  }

  update(dt: number, elapsed: number, able: boolean): void {
    const { player, input, camera, audio } = this.ctx;
    const p = player.position;
    this.rest -= dt;
    if (!player.airborne) this.last = null;
    let near: THREE.Vector3 | null = null;
    let best = REACH;
    this.hooks.forEach((h, i) => {
      const across = Math.hypot(h.x - p.x, h.z - p.z);
      const up = h.y - p.y;
      if (across < best && up > HOOK_LOW && up < HOOK_HIGH) {
        best = across;
        near = h;
      }
      const glint = this.glints[i];
      glint.quaternion.copy(camera.camera.quaternion);
      const close = able ? Math.max(0, 1 - Math.max(0, across - 5) / 16) : 0;
      glint.material.opacity = close * (h === this.held ? 0.25 : 0.55 + 0.35 * Math.sin(elapsed * 3.4));
      glint.scale.setScalar(1 + 0.12 * Math.sin(elapsed * 3.4));
      glint.visible = close > 0.02;
    });
    if (this.held) {
      const line = this.line;
      if (line) line.length += (LINE - line.length) * Math.min(1, dt * 3);
      if (!able || !player.controlEnabled || !input.jumpHeld) this.release();
      return;
    }
    if (!able || !player.airborne || !player.controlEnabled || !input.jumpHeld || !near) return;
    if (near === this.last && this.rest > 0) return;
    this.held = near;
    this.swings++;
    this.line = { anchor: near, length: Math.max(LINE, p.distanceTo(near)) };
    player.tether = this.line;
    this.ctx.cloth.snag = near;
    audio.play('cloth-snap', { position: near, volume: 0.7 });
    audio.play('metal-creak', { position: near, volume: 0.35 });
  }

  release(): void {
    if (!this.held) return;
    const { player, cloth, audio } = this.ctx;
    this.last = this.held;
    this.held = null;
    this.rest = 1.4;
    cloth.snag = null;
    const rising = player.velocity.y;
    player.tether = null;
    // thrown: whatever upward speed there was, and a little of the wind's own
    if (rising > -3) player.leap(Math.min(12, Math.max(0, rising) * 1.05 + 4.2));
    audio.play('cloth-release', { position: player.position, volume: 0.7 });
  }

  dispose(): void {
    if (this.held) {
      this.ctx.player.tether = null;
      this.ctx.cloth.snag = null;
      this.held = null;
    }
    this.geometry.dispose();
    for (const g of this.glints) g.material.dispose();
  }
}

export interface Draught {
  x: number;
  z: number;
  foot: number;
  top: number;
  radius?: number;
  /** Air only: no ring of stone at its foot. */
  bare?: boolean;
}

export interface CapeFlightOptions {
  group: THREE.Group;
  /** Rings in the floor that fill the cape, and where a fall brings him back to: x, z, and the height where floors lie above each other. */
  fountains?: readonly (readonly [number, number, number?])[];
  /** Columns of rising air. */
  draughts?: readonly Draught[];
  hooks?: readonly THREE.Vector3[];
  /** Where a fall brings him back to until a fountain is reached. */
  start: THREE.Vector3;
  heading: number;
  /** Metres below the checkpoint at which a fall is given up; Infinity = the ground is everywhere. */
  fallBelow?: number;
}

export class CapeFlight {
  charges = 0;
  readonly checkpoint: THREE.Vector3;
  readonly swing: HookSwing;
  falling = false;
  /** Set for one frame when he enters a draught. */
  lifted = false;
  readonly fountains: { prop: WindFountain; x: number; z: number; y?: number; flow: number }[];
  readonly draughts: (Draught & { prop: WindFountain; radius: number; open: boolean })[];
  private readonly wisps: THREE.Mesh[];
  private readonly wispMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xd8f4f0).multiplyScalar(1.7), toneMapped: false });
  private readonly wispGeometry = new THREE.TorusGeometry(0.62, 0.016, 4, 22, 1.5).rotateX(Math.PI / 2);
  private fillIn = 0;
  private inDraught = false;

  constructor(
    private readonly ctx: GameContext,
    private readonly options: CapeFlightOptions,
  ) {
    const { group } = options;
    const time = ctx.wind.uniforms.uTime;
    this.checkpoint = options.start.clone();
    this.swing = new HookSwing(ctx, group, options.hooks ?? []);
    this.fountains = (options.fountains ?? []).map(([x, z, y]) => {
      const prop = createWindFountain(time);
      prop.object.position.set(x, 0, z);
      group.add(prop.object);
      return { prop, x, z, y, flow: 0 };
    });
    this.draughts = (options.draughts ?? []).map((d) => {
      const prop = createWindFountain(time);
      const radius = d.radius ?? 4.6;
      const tall = (d.top - d.foot) / 6.2;
      prop.object.position.set(d.x, d.foot, d.z);
      prop.object.scale.set(radius / 1.5, tall, radius / 1.5);
      // only the air is tall: the ring in the ground keeps its thickness
      for (const ring of [...prop.object.children.slice(0, 3), ...prop.object.children.filter((c) => c.name.startsWith('model:'))]) {
        ring.scale.y = 1 / tall;
        ring.position.y /= tall;
        if (d.bare) ring.visible = false;
      }
      group.add(prop.object);
      return { ...d, radius, prop, open: true };
    });
    this.wisps = Array.from({ length: MAX_CHARGES }, () => {
      const m = new THREE.Mesh(this.wispGeometry, this.wispMaterial);
      m.visible = false;
      group.add(m);
      return m;
    });
  }

  /** `whole`: the cape is on his back and can hold wind. */
  update(dt: number, elapsed: number, whole: boolean): void {
    const { player, input, cloth, audio, terrain } = this.ctx;
    const p = player.position;
    cloth.charge = whole ? this.charges / MAX_CHARGES : 0;

    for (const f of this.fountains) {
      const floor = f.y ?? terrain.heightAt(f.x, f.z);
      f.prop.object.position.y = floor;
      const filling = whole && !player.airborne && Math.hypot(f.x - p.x, f.z - p.z) < 1.8 && Math.abs(p.y - floor) < 2;
      f.flow += ((filling ? 1 : 0) - f.flow) * Math.min(1, dt * 4);
      f.prop.setFlow(f.flow);
      if (!filling) continue;
      this.checkpoint.set(f.x, floor, f.z);
      this.fill(dt);
    }

    this.lifted = false;
    let inside = false;
    for (const d of this.draughts) {
      d.prop.object.visible = d.open;
      if (!d.open) continue;
      const within = whole && Math.hypot(d.x - p.x, d.z - p.z) < d.radius && p.y > d.foot - 1.5 && p.y < d.top;
      d.prop.setFlow(within ? 0.8 : 0.3);
      if (!within || !player.controlEnabled || this.swing.held) continue;
      inside = true;
      if (p.y < d.top - 2) {
        player.leap(Math.min(17, 5 + (d.top - p.y) * 0.8));
        this.charges = MAX_CHARGES;
      }
    }
    if (inside && !this.inDraught) {
      this.lifted = true;
      audio.play('gust', { position: p, volume: 0.8 });
    }
    this.inDraught = inside;

    this.swing.update(dt, elapsed, whole);
    if (!this.swing.held && whole && player.controlEnabled && !player.climbing && input.jumpPressed && this.charges > 0) {
      this.charges--;
      player.leap(LEAP);
      audio.play('gust', { position: p, volume: 0.6 });
    }
    player.fallLimit = whole && input.jumpHeld ? GLIDE : 42;
    if (!this.falling && p.y < this.checkpoint.y - (this.options.fallBelow ?? 14)) void this.fallen(whole);

    this.wisps.forEach((w, i) => {
      w.visible = whole && !this.swing.held && i < this.charges;
      w.position.set(p.x, p.y + 0.55 + i * 0.42 + 0.06 * Math.sin(elapsed * 2 + i), p.z);
      w.rotation.y = elapsed * (2.1 + i * 0.3) + i * 2.1;
    });
  }

  /** One more leap every so often, each a step higher. */
  fill(dt: number): void {
    this.fillIn -= dt;
    if (this.charges >= MAX_CHARGES || this.fillIn > 0) return;
    this.charges++;
    this.fillIn = 0.4;
    this.ctx.audio.play('pipe', { position: this.ctx.player.position, volume: 0.5, pitch: [0, 4, 7][this.charges - 1] });
  }

  /** A short dark, and back to the last fountain with the cape full. */
  private async fallen(whole: boolean): Promise<void> {
    const { player, camera, ui } = this.ctx;
    this.falling = true;
    player.controlEnabled = false;
    await ui.fadeTo(1, 0.35);
    player.teleport(this.checkpoint, this.options.heading);
    camera.snap();
    if (whole) this.charges = MAX_CHARGES;
    player.controlEnabled = true;
    this.falling = false;
    await ui.fadeTo(0, 0.6);
  }

  dispose(): void {
    this.swing.dispose();
    for (const f of this.fountains) f.prop.dispose();
    for (const d of this.draughts) d.prop.dispose();
    this.wispGeometry.dispose();
    this.wispMaterial.dispose();
    this.ctx.player.fallLimit = 60;
    this.ctx.cloth.charge = 0;
  }
}
