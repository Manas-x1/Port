/**
 * The song that opens the Low Door. The great cliff plays four notes; five stone pipes stand in front of it.
 * Play the same four and the door goes down. OWNER: World.
 */
import * as THREE from 'three';
import type { GameContext, Interactable } from '../core/types';
import { createRng } from '../core/math';
import { part, stoneMaterial } from './props/TempleProps';

/** Left to right, low to high (semitones). */
const PITCH = [-12, -7, -5, 0, 2] as const;
/** The four notes, by pipe. */
export const SONG = [3, 4, 2, 0] as const;
const BEAT = 0.78;
const PIPE_HEIGHT = [4.6, 3.9, 3.4, 2.7, 2.3] as const;

export interface OrganPuzzleOptions {
  /** Feet of the five pipes, left to right. */
  feet: readonly THREE.Vector3[];
  /** Which way their mouths look. */
  facing: number;
  /** Threshold of the door (its middle, on the floor) in world space; the door faces +Z. */
  door: THREE.Vector3;
  stone: number;
  stoneDark: number;
  bronze: number;
  glow: THREE.ColorRepresentation;
  /** The great pipe that answers each small one. */
  answer: (pipe: number, glow: number) => void;
  /** Where the cliff's own voice comes from. */
  voice: THREE.Vector3;
}

export class OrganPuzzle {
  readonly group = new THREE.Group();
  readonly interactables: Interactable[] = [];
  /** 0 shut … 1 down in the floor. */
  open = 0;
  solved = false;
  /** Right notes so far. */
  progress = 0;
  private awake = false;
  private demo = -1;
  private rest = 1.2;
  private clock = 0;
  private spoken = 0;
  private readonly light = new Float32Array(PITCH.length);
  private readonly hint = new Float32Array(PITCH.length);
  private readonly mouths: THREE.MeshBasicMaterial[] = [];
  private readonly studs: THREE.MeshBasicMaterial[] = [];
  private readonly slab = new THREE.Group();
  private readonly geometries: THREE.BufferGeometry[] = [];
  private readonly materials: THREE.Material[] = [];
  private readonly glow: THREE.Color;
  private readonly dark = new THREE.Color(0x1c0f10);

  constructor(private readonly ctx: GameContext, private readonly o: OrganPuzzleOptions) {
    const rng = createRng(733);
    this.glow = new THREE.Color(o.glow);
    const stone = stoneMaterial(o.stone);
    const dark = stoneMaterial(o.stoneDark);
    const bronze = new THREE.MeshStandardMaterial({ color: o.bronze, roughness: 0.55, metalness: 0.35, flatShading: true });
    this.materials.push(stone, dark, bronze);
    const add = (to: THREE.Object3D, g: THREE.BufferGeometry, m: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh => {
      this.geometries.push(g);
      const mesh = part(g, m, x, y, z);
      to.add(mesh);
      return mesh;
    };
    o.feet.forEach((foot, i) => {
      const pipe = new THREE.Group();
      const h = PIPE_HEIGHT[i];
      const r = 0.42 + h * 0.075;
      // rough rock at the foot, worked stone above the mouth, like the great ones
      const base = new THREE.CylinderGeometry(r * 1.08, r * 1.55, 0.85, 8, 2);
      const p = base.getAttribute('position') as THREE.BufferAttribute;
      for (let k = 0; k < p.count; k++) p.setXYZ(k, p.getX(k) * (0.93 + rng() * 0.14), p.getY(k), p.getZ(k) * (0.93 + rng() * 0.14));
      add(pipe, base, dark, 0, 0.35);
      add(pipe, new THREE.CylinderGeometry(r * 0.9, r, h - 0.75, 10), stone, 0, 0.75 + (h - 0.75) / 2);
      add(pipe, new THREE.CylinderGeometry(r * 1.08, r * 1.0, 0.2, 10), bronze, 0, h - 0.05);
      add(pipe, new THREE.CylinderGeometry(r * 0.66, r * 0.66, 0.05, 10), dark, 0, h + 0.06);
      const light = new THREE.MeshBasicMaterial({ color: this.dark, toneMapped: false });
      this.mouths.push(light);
      this.materials.push(light);
      add(pipe, new THREE.BoxGeometry(r * 0.95, 0.42, 0.06), light, 0, 1.28, r * 0.93).castShadow = false;
      add(pipe, new THREE.BoxGeometry(r * 1.15, 0.1, 0.2), bronze, 0, 1.54, r * 0.92);
      add(pipe, new THREE.BoxGeometry(r * 1.05, 0.08, 0.26), bronze, 0, 1.03, r * 0.94);
      add(pipe, new THREE.BoxGeometry(0.07, h - 2.1 > 0.2 ? h - 2.1 : 0.2, 0.05), light, 0, 1.72 + Math.max(0.2, h - 2.1) / 2, r * 0.95).castShadow = false;
      pipe.position.copy(foot);
      pipe.rotation.y = o.facing;
      this.group.add(pipe);
      const out = new THREE.Vector3(Math.sin(o.facing), 0, Math.cos(o.facing));
      this.interactables.push({
        id: `ch2-pipe-${i}`,
        position: foot.clone().addScaledVector(out, r + 0.35).add(new THREE.Vector3(0, 1.2, 0)),
        radius: 2,
        enabled: false,
        once: false,
        setHighlight: (amount) => void (this.hint[i] = amount),
        onInteract: () => this.play(i),
      });
    });

    // the door: one slab, cut to the stepped arch, four studs on it for the four notes
    add(this.slab, new THREE.BoxGeometry(3.86, 4.86, 0.5), stone, 0, 2.43);
    add(this.slab, new THREE.BoxGeometry(2.5, 0.62, 0.5), stone, 0, 5.15);
    add(this.slab, new THREE.BoxGeometry(1.2, 0.62, 0.5), stone, 0, 5.74);
    add(this.slab, new THREE.TorusGeometry(1.2, 0.07, 6, 28), bronze, 0, 2.7, 0.27);
    add(this.slab, new THREE.TorusGeometry(0.62, 0.05, 6, 22), bronze, 0, 2.7, 0.27);
    for (let i = 0; i < SONG.length; i++) {
      const lamp = new THREE.MeshBasicMaterial({ color: this.dark, toneMapped: false });
      this.studs.push(lamp);
      this.materials.push(lamp);
      const x = (i - (SONG.length - 1) / 2) * 0.72;
      add(this.slab, new THREE.CylinderGeometry(0.24, 0.24, 0.1, 10).rotateX(Math.PI / 2), bronze, x, 0.95, 0.27);
      add(this.slab, new THREE.CylinderGeometry(0.17, 0.17, 0.13, 10).rotateX(Math.PI / 2), lamp, x, 0.95, 0.28).castShadow = false;
    }
    this.slab.position.copy(o.door).add(new THREE.Vector3(0, 0, -1.85));
    this.group.add(this.slab);
  }

  /** The cliff is awake: it begins to play. */
  wake(): void {
    if (this.awake) return;
    this.awake = true;
    this.rest = 1.6;
    for (const i of this.interactables) i.enabled = !this.solved;
  }

  /** From a save. */
  setOpen(): void {
    this.solved = true;
    this.open = 1;
    this.progress = SONG.length;
    this.awake = true;
    for (const i of this.interactables) i.enabled = false;
  }

  private sound(i: number, at: THREE.Vector3, volume: number): void {
    this.ctx.audio.play('pipe', { position: at, volume, pitch: PITCH[i] });
    this.light[i] = 1.4;
    this.o.answer(i, 1.35);
  }

  private play(i: number): void {
    if (this.solved) return;
    this.demo = -1;
    this.rest = 9;
    this.sound(i, this.interactables[i].position, 0.75);
    if (SONG[this.progress] === i) this.progress++;
    else if (this.progress > 0) {
      // wrong: the door lets go of what it had, and the cliff plays it again
      this.progress = SONG[0] === i ? 1 : 0;
      if (this.progress === 0) this.rest = 2.2;
    } else this.rest = 2.6;
    if (this.progress === SONG.length) {
      this.solved = true;
      this.clock = 0;
      this.spoken = 0;
      for (const it of this.interactables) it.enabled = false;
    }
  }

  update(dt: number, elapsed: number, near: boolean): void {
    if (this.awake && !this.solved && near) {
      if (this.demo < 0) {
        this.rest -= dt;
        // it does not play over the top of him
        if (this.rest <= 0 && this.progress === 0) this.demo = 0;
        else if (this.rest <= 0) {
          this.progress = 0;
          this.rest = 1;
        }
      } else {
        const before = Math.floor(this.demo / BEAT);
        this.demo += dt;
        const now = Math.floor(this.demo / BEAT);
        if (this.demo === dt || now !== before) {
          if (now < SONG.length) this.sound(SONG[now], this.o.voice, 0.6);
          else {
            this.demo = -1;
            this.rest = 7.5;
          }
        }
      }
    }
    if (this.solved && this.open < 1) {
      this.clock += dt;
      // the whole cliff says it back, and then the stone moves
      const due = Math.min(PITCH.length, Math.floor((this.clock - 0.9) / 0.16) + 1);
      while (this.spoken < due) this.sound(this.spoken++, this.o.voice, 0.5);
      if (this.clock > 2.2) {
        if (this.open === 0) this.ctx.audio.play('door', { position: this.o.door, volume: 0.9 });
        this.open = Math.min(1, this.open + dt / 4.2);
      }
    }
    const e = this.open * this.open * (3 - 2 * this.open);
    this.slab.position.y = this.o.door.y - 6.3 * e;
    this.slab.position.x = this.o.door.x + (this.open > 0 && this.open < 1 ? 0.02 * Math.sin(elapsed * 55) : 0);
    this.slab.visible = this.open < 1;
    for (let i = 0; i < PITCH.length; i++) {
      this.light[i] = Math.max(0, this.light[i] - dt * 1.1);
      const hold = this.solved ? 0.55 : 0.1 + 0.05 * Math.sin(elapsed * 1.5 + i);
      const k = this.awake ? Math.max(hold, this.light[i], 0.45 * this.hint[i]) : 0;
      this.mouths[i].color.copy(this.dark).lerp(this.glow, Math.min(1, k)).multiplyScalar(1 + 0.7 * Math.max(0, k - 0.5));
    }
    for (let i = 0; i < SONG.length; i++) {
      const m = this.studs[i];
      m.color.lerp(i < this.progress ? this.glow : this.dark, Math.min(1, dt * 8));
    }
  }

  dispose(): void {
    for (const g of this.geometries) g.dispose();
    for (const m of this.materials) m.dispose();
  }
}
