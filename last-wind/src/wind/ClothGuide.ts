/**
 * THE LAST WIND — the red cloth, as the rest of the game sees it.
 * OWNER: Wind & Cloth.
 *
 * Thin facade over three layers:
 *   ClothSimulation   — the fabric itself (Verlet particles, wind, collisions, mesh)
 *   ClothStateMachine — the public state + per-state movement character
 *   ClothBehaviour    — route logic and personality (flies the carrier the fabric follows)
 */
import * as THREE from 'three';
import { clamp01 } from '../core/math';
import type { ClothBeat, ClothReaction, ClothRoute, ClothState, Collider, Disposable, GameContext, ICloth, ITerrain, IWindSystem } from '../core/types';
import { ClothBehaviour } from './ClothBehaviour';
import { ClothSimulation, type ClothWorld } from './ClothSimulation';
import { ClothStateMachine } from './ClothStateMachine';

export class ClothGuide implements ICloth, Disposable {
  readonly object = new THREE.Group();
  /** Centroid of the fabric (live reference). */
  readonly position = new THREE.Vector3();

  /** Exposed for QA / debug tooling only — game code should stay on the ICloth surface. */
  readonly simulation: ClothSimulation;
  readonly behaviour: ClothBehaviour;

  private readonly ctx: GameContext;
  private readonly machine: ClothStateMachine;
  private readonly sunDir = new THREE.Vector3();
  private readonly sunTarget = new THREE.Vector3();
  /** Reused every frame (no per-frame allocation); filled from the context before each step. */
  private readonly world: { wind: IWindSystem | null; terrain: ITerrain | null; colliders: readonly Collider[] } = {
    wind: null,
    terrain: null,
    colliders: [],
  };
  private placed = false;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    this.simulation = new ClothSimulation();
    this.machine = new ClothStateMachine(ctx.events, () => this.behaviour.currentBeat);
    this.behaviour = new ClothBehaviour(ctx, this.simulation, this.machine);

    this.object.name = 'cloth-guide';
    this.object.add(this.simulation.mesh);
    this.object.visible = false; // nothing to show until the first route / placement
    ctx.scene.add(this.object);
  }

  get state(): ClothState {
    return this.machine.state;
  }

  get beatIndex(): number {
    return this.behaviour.beatIndex;
  }

  get currentBeat(): ClothBeat | null {
    return this.behaviour.currentBeat;
  }

  get energy(): number {
    return this.simulation.energy;
  }

  get temperament(): number {
    return this.behaviour.temperament;
  }

  set temperament(value: number) {
    this.behaviour.temperament = clamp01(value);
  }

  setRoute(route: ClothRoute, startIndex = 0): void {
    this.behaviour.setRoute(route, startIndex);
    this.syncTransform();
    this.placed = true;
    this.object.visible = true;
  }

  react(kind: ClothReaction, target?: THREE.Vector3): void {
    this.behaviour.react(kind, target);
  }

  placeAt(position: THREE.Vector3): void {
    this.behaviour.placeAt(position);
    this.syncTransform();
    this.placed = true;
    this.object.visible = true;
  }

  holdAt(anchor: THREE.Object3D | THREE.Vector3 | null): void {
    if (anchor && !this.placed) {
      // nothing on screen yet: there is no flight to show, so it simply starts at the anchor
      if (anchor instanceof THREE.Vector3) this.sunTarget.copy(anchor);
      else anchor.getWorldPosition(this.sunTarget);
      this.placeAt(this.sunTarget);
    }
    this.behaviour.holdAt(anchor);
  }

  update(dt: number, elapsed: number): void {
    if (!this.placed || dt <= 0) return;
    this.behaviour.update(dt, elapsed);
    const world = this.world;
    world.wind = this.ctx.wind;
    world.terrain = this.ctx.terrain;
    world.colliders = this.ctx.collision.colliders;
    this.simulation.step(dt, world as ClothWorld);
    this.syncTransform();
    this.updateSun();
  }

  /** The mesh stores particles relative to the centroid, so the group simply rides the centroid. */
  private syncTransform(): void {
    this.position.copy(this.simulation.centroid);
    this.object.position.copy(this.position);
  }

  /** Feeds the sun to the fabric shader (back-lit translucency). */
  private updateSun(): void {
    const sun = this.ctx.atmosphere.sun;
    const camera = this.ctx.camera.camera;
    sun.getWorldPosition(this.sunDir);
    sun.target.getWorldPosition(this.sunTarget);
    this.sunDir.sub(this.sunTarget);
    if (this.sunDir.lengthSq() < 1e-8) this.sunDir.set(0.3, 1, 0.2);
    this.sunDir.normalize().transformDirection(camera.matrixWorldInverse);
    this.simulation.setSun(this.sunDir, sun.color, sun.intensity);
  }

  dispose(): void {
    this.ctx.scene.remove(this.object);
    this.simulation.dispose();
  }
}
