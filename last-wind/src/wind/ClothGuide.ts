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
import { TAU, clamp01, lerp, smoothstep } from '../core/math';
import type { ClothBeat, ClothReaction, ClothRoute, ClothState, Collider, Disposable, GameContext, ICloth, ITerrain, IWindSystem } from '../core/types';
import { ClothBehaviour } from './ClothBehaviour';
import { CLOTH_LOOK, ClothSimulation, type ClothWorld } from './ClothSimulation';
import { ClothStateMachine } from './ClothStateMachine';

/** The spiral the cloth flies round the resting explorer before it settles on their shoulders. */
const SPIRAL = {
  seconds: 4.2,
  /** Radius and height of the leading edge, from arrival to settling. */
  radius: [1.55, 0.58],
  height: [1.55, 0.95],
  /** Where the leading edge comes to rest (radians from straight behind); matches ClothSimulation.applyWrap. */
  end: -2.26,
  /** Share of the flight after which the fabric starts to close in. */
  settleFrom: 0.62,
} as const;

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
  worn = false;
  torn = 0;
  size = 1;
  patches = 0;
  wear = 0;
  snag: THREE.Vector3 | null = null;
  charge = 0;
  private readonly wornAt = new THREE.Vector3();
  /** On his back the cloth only knows the floor he stands on: a wall beside him must not lift it to its top. */
  private readonly floor: ITerrain = {
    heightAt: (x, z) => Math.min(this.ctx.terrain.heightAt(x, z), this.ctx.player.position.y + 0.25),
    normalAt: (x, z, out) => this.ctx.terrain.normalAt(x, z, out),
  };
  /** Point behind the seated explorer's shoulders that the cloth flies to before it wraps round them. */
  private readonly restAnchor = new THREE.Object3D();
  private spiralTime = 0;
  private spiralStart = 0;
  private spiralTurn = 0;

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
    this.endShroud();
    this.behaviour.setRoute(route, startIndex);
    this.syncTransform();
    this.placed = true;
    this.object.visible = true;
  }

  react(kind: ClothReaction, target?: THREE.Vector3): void {
    this.behaviour.react(kind, target);
  }

  placeAt(position: THREE.Vector3): void {
    this.endShroud();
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
    this.endShroud();
    this.behaviour.holdAt(anchor);
  }

  private endShroud(): void {
    this.behaviour.shroud = false;
    this.behaviour.shroudLed = false;
    this.spiralTime = 0;
    this.simulation.wrap.amount = 0;
  }

  /** While the explorer sits and rests, the cloth comes and wraps itself round them against the sand. */
  private updateShelter(dt: number): void {
    const behaviour = this.behaviour;
    const player = this.ctx.player;
    if (!behaviour.shroud) {
      if (!(this.worn || player.resting) || behaviour.held || (behaviour.captive && !this.worn)) return;
      this.moveRestAnchor();
      behaviour.holdAt(this.restAnchor);
      behaviour.shroud = true;
      behaviour.shroudLed = true;
    } else if (!player.resting && !this.worn) {
      this.endShroud();
      behaviour.holdAt(null);
      return;
    }
    if (behaviour.attached) this.spiralTime += dt;
    this.moveRestAnchor();
    const t = this.spiralTime / SPIRAL.seconds;
    const wrap = this.simulation.wrap;
    wrap.x = player.position.x;
    wrap.y = player.position.y;
    wrap.z = player.position.z;
    wrap.heading = player.heading;
    const ease = 1 - Math.exp(-5 * dt);
    wrap.stand += ((player.resting ? 0 : this.worn ? 1 : 0) - wrap.stand) * ease;
    wrap.billow += ((player.airborne ? 1 : 0) - wrap.billow) * ease;
    wrap.flow += (Math.min(1, player.speed / 6.2) - wrap.flow) * ease;
    if (wrap.amount > 0.5 && this.wornAt.distanceToSquared(player.position) < 9) {
      this.simulation.carry(player.position.x - this.wornAt.x, player.position.y - this.wornAt.y, player.position.z - this.wornAt.z);
    }
    this.wornAt.copy(player.position);

    wrap.amount = smoothstep(SPIRAL.settleFrom, 1.25, t);
    behaviour.shroudLed = t < 1;
  }

  /** Leads the cloth in from wherever it comes, then round the explorer in a closing, sinking spiral. */
  private moveRestAnchor(): void {
    const { position, heading } = this.ctx.player;
    if (this.spiralTime === 0) {
      // bearing of the cloth in the explorer's own frame, measured from straight behind
      const dx = this.position.x - position.x;
      const dz = this.position.z - position.z;
      const left = dx * Math.cos(heading) - dz * Math.sin(heading);
      const front = dx * Math.sin(heading) + dz * Math.cos(heading);
      this.spiralStart = Math.atan2(left, -front);
      // always the same way round (the fabric trails behind the leading edge), three quarters of a turn at least
      const turn = (((this.spiralStart - SPIRAL.end) % TAU) + TAU) % TAU;
      this.spiralTurn = turn < TAU * 0.75 ? turn + TAU : turn;
    }
    const t = clamp01(this.spiralTime / SPIRAL.seconds);
    const eased = 1 - (1 - t) * (1 - t);
    const angle = this.spiralStart - this.spiralTurn * eased;
    const radius = lerp(SPIRAL.radius[0], SPIRAL.radius[1], eased);
    const left = Math.sin(angle) * radius;
    const front = -Math.cos(angle) * radius;
    this.restAnchor.position.set(
      position.x + left * Math.cos(heading) + front * Math.sin(heading),
      position.y + lerp(SPIRAL.height[0], SPIRAL.height[1], eased) + 0.12 * Math.sin(t * 9) * (1 - t),
      position.z - left * Math.sin(heading) + front * Math.cos(heading),
    );
  }

  update(dt: number, elapsed: number): void {
    if (!this.placed || dt <= 0) return;
    this.simulation.mesh.material.emissiveIntensity = CLOTH_LOOK.emissiveFloor + 0.12 * this.charge;
    this.simulation.torn = this.torn;
    this.simulation.size = this.size;
    this.simulation.setHistory(this.patches, this.wear);
    this.simulation.snag = this.snag;
    this.updateShelter(dt);
    this.behaviour.update(dt, elapsed);
    const world = this.world;
    world.wind = this.ctx.wind;
    world.terrain = this.worn ? this.floor : this.ctx.terrain;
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
