/**
 * Player — the explorer: movement, state, actions and body language.
 * OWNER: Gameplay.
 *
 * Movement is camera-relative and heading-driven: input sets a wish direction,
 * the body turns toward it at a limited rate and moves along its own facing, so
 * the feet never skate sideways. The model, animation, fabric and foot effects
 * live in sibling files (ExplorerRig, ExplorerAnimator, FabricChains, FootFx).
 */
import * as THREE from 'three';
import type { Carriage, GameContext, IPlayer, ITerrain, PlayerAction, PlayerState, SurfaceType } from '../core/types';
import { PLAYER_SPEED } from '../core/defaults';
import { angleDelta, clamp, clamp01, createRng, damp, easeInOutCubic, headingFromXZ, lerp, smoothstep } from '../core/math';
import { ExplorerRig } from './ExplorerRig';
import { ExplorerAnimator, INSPECT_DURATION, KNEEL_DURATION, LOOK_AROUND_DURATION, RAISE_HAND_DURATION, REACH_DURATION, SIT_DOWN, SIT_DURATION, SIT_RISE_START, STUMBLE_DURATION, WAKE_DURATION } from './ExplorerAnimator';
import type { BodyAction } from './ExplorerAnimator';
import { FabricChains } from './FabricChains';
import { FootFx } from './FootFx';
import { REACH_SHOULDER, STAND_SHOULDER } from './Pose';

/** Movement / behaviour tuning. Exposed so the director can adjust feel in one place. */
export const PLAYER_TUNING = {
  /** Collision radius passed to ctx.collision.resolve. */
  radius: 0.45,
  /** Exponential approach rates for speeding up / slowing down (1/s). */
  accel: 5,
  decel: 7,
  /** Max turn rates (rad/s) at standstill and at full sprint. */
  turnSlow: 10,
  turnFast: 5.5,
  /** Terrain-following rate for the root's Y (1/s). The body itself tracks the ground exactly through the feet. */
  groundFollow: 16,
  /** Width of the soft band inside the chapter bounds (m). */
  boundsMargin: 7,
  /** Uphill slowdown at a grade of ~0.7 (35°) and steep-downhill caution. */
  uphillSlow: 0.5,
  downhillSlow: 0.18,
  /** The explorer glances at the cloth when it is closer than this (m). */
  clothGlanceRange: 40,
  /** Stumbling: minimum speed, chance scale per second at full risk, and cooldown (s). */
  stumbleSpeed: 4.6,
  stumbleChance: 0.3,
  stumbleCooldown: 12,
  /** Speed above which the state reads 'run'. */
  runSpeed: 4.5,
  /** walkTo: default arrival radius (m) and the distance over which it eases down to arrive gently (m). */
  walkStopDistance: 0.4,
  walkEaseDistance: 1.6,
} as const;

/** Length of each timed one-shot body action; 0 for states that are not timed here. */
const ACTION_DURATION: Record<BodyAction, number> = {
  none: 0,
  lying: 0,
  wake: WAKE_DURATION,
  inspect: INSPECT_DURATION,
  kneel: KNEEL_DURATION,
  reach: REACH_DURATION,
  'raise-hand': RAISE_HAND_DURATION,
  sit: SIT_DURATION,
};

/** Seconds of standing idle before the explorer sits down to rest. */
const SIT_AFTER_IDLE = 30;

/** Optional capability InteractionSystem looks for on ctx.player (not part of IPlayer). */
export interface FacingCapable {
  /** Turn the body toward a world point (and reach for it during `inspect`); null releases. */
  face(target: THREE.Vector3 | null): void;
}

export function isFacingCapable(value: unknown): value is FacingCapable {
  return typeof value === 'object' && value !== null && typeof (value as { face?: unknown }).face === 'function';
}

export class Player implements IPlayer, FacingCapable {
  readonly object: THREE.Object3D;
  readonly position: THREE.Vector3;
  readonly velocity = new THREE.Vector3();
  controlEnabled = true;
  confidence = 0.25;

  private readonly ctx: GameContext;
  private readonly rig: ExplorerRig;
  private readonly animator: ExplorerAnimator;
  private readonly fabric: FabricChains;
  private readonly fx: FootFx;
  private readonly rng = createRng(90210);
  private readonly unsubscribe: () => void;

  private headingValue = 0;
  private speedValue = 0;
  private stateValue: PlayerState = 'idle';
  /** Commanded speed along the heading. */
  private moveSpeed = 0;
  private confidenceSm = 0.25;
  private snapY = true;
  private dustColorSet = false;
  private visible = true;

  // scripted walk (walkTo)
  private walkActive = false;
  private readonly walkTarget = new THREE.Vector3();
  private walkSprint = false;
  private walkStop = 0.4;
  private walkTime = 0;
  private walkTimeout = 0;
  private walkResolve: (() => void) | null = null;

  // actions
  private bodyAction: BodyAction = 'none';
  private actionTime = 0;
  private actionResolve: (() => void) | null = null;
  private stumbleTime = -1;
  private stumbleSide = 1;
  private stumbleResolve: (() => void) | null = null;
  private stumbleCooldown = 4;
  private lookAroundTime = -1;
  private lookAroundSign = 1;
  private lookAroundResolve: (() => void) | null = null;
  private idleTime = 0;
  /** Seconds without moving (not reset by look-arounds); drives the sit-down rest. */
  private restTime = 0;
  private nextIdleLook = 9;

  // looking
  private lookTarget: THREE.Vector3 | null = null;
  private readonly faceTarget = new THREE.Vector3();
  private hasFaceTarget = false;
  private glanceOn = true;
  private glanceTimer = 2;
  private scanYaw = 0;

  // wind reaction
  stormExposure = 0;
  ledges = false;
  fallLimit = 60;
  readonly push = new THREE.Vector3();
  carriage: Carriage = 'none';
  climb = 0;
  guide: THREE.Vector3 | null = null;
  private tetherValue: { anchor: THREE.Vector3; length: number } | null = null;
  private readonly swingVelocity = new THREE.Vector3();
  private readonly swingArm = new THREE.Vector3();
  /** Speed he was thrown at (a let-go swing, the foot of a slide); bleeds away in the air. */
  private flung = 0;
  private climbPress = 0;
  private climbTime = -1;
  private climbSeconds = 1;
  private readonly climbFrom = new THREE.Vector3();
  private readonly climbTo = new THREE.Vector3();
  private airborneValue = false;
  private fallSpeed = 0;
  /** What the feet see: never far below the body at a ledge, and nothing at all in the air. */
  private readonly footing: ITerrain = {
    heightAt: (x, z) => (this.airborneValue ? this.position.y - 0.1 : Math.max(this.ctx.terrain.heightAt(x, z), this.position.y - 0.3)),
    normalAt: (x, z, out) => (this.airborneValue ? out.set(0, 1, 0) : this.ctx.terrain.normalAt(x, z, out)),
  };
  private shieldAmount = 0;
  private shieldHold = 0;
  private shieldSide = 1;

  // scratch
  private readonly wind = new THREE.Vector3();
  private readonly normal = new THREE.Vector3(0, 1, 0);
  private readonly probe = new THREE.Vector3();
  private readonly bodyLow = new THREE.Vector3();
  private readonly bodyHigh = new THREE.Vector3();

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    this.rig = new ExplorerRig();
    this.object = this.rig.root;
    this.position = this.object.position;
    this.animator = new ExplorerAnimator(this.rig);
    this.animator.onStep = (side: number): void => this.onFootfall(side);
    this.fabric = new FabricChains(this.rig.chains);
    this.fx = new FootFx();

    ctx.scene.add(this.object);
    ctx.scene.add(this.fabric.mesh);
    ctx.scene.add(this.fx.group);

    this.unsubscribe = ctx.events.on('chapter:loaded', () => {
      this.dustColorSet = false;
    });
  }

  // ------------------------------------------------------------ IPlayer API

  get heading(): number {
    return this.headingValue;
  }

  get speed(): number {
    return this.speedValue;
  }

  get airborne(): boolean {
    return this.airborneValue;
  }

  leap(up: number): void {
    this.airborneValue = true;
    this.fallSpeed = -up;
  }

  get climbing(): boolean {
    return this.climbTime >= 0;
  }

  get tether(): { anchor: THREE.Vector3; length: number } | null {
    return this.tetherValue;
  }

  set tether(line: { anchor: THREE.Vector3; length: number } | null) {
    if (line === this.tetherValue) return;
    if (line) {
      if (!this.tetherValue) this.swingVelocity.copy(this.velocity);
      this.airborneValue = true;
      this.climbTime = -1;
    } else {
      const v = this.swingVelocity;
      const across = Math.hypot(v.x, v.z);
      this.moveSpeed = across;
      this.flung = across;
      if (across > 1) this.headingValue = headingFromXZ(v.x, v.z);
      this.fallSpeed = -v.y;
    }
    this.tetherValue = line;
  }

  get resting(): boolean {
    return this.bodyAction === 'sit' && this.actionTime >= SIT_DOWN * 0.6 && this.actionTime < SIT_RISE_START;
  }

  get state(): PlayerState {
    return this.stateValue;
  }

  teleport(position: THREE.Vector3, heading: number): void {
    const far = this.position.distanceToSquared(position) > 15 * 15;
    this.position.copy(position);
    this.headingValue = heading;
    this.object.rotation.y = heading;
    this.velocity.set(0, 0, 0);
    this.moveSpeed = 0;
    this.speedValue = 0;
    this.snapY = true;
    this.airborneValue = false;
    this.fallSpeed = 0;
    this.tetherValue = null;
    this.guide = null;
    this.flung = 0;
    this.climbTime = -1;
    this.push.set(0, 0, 0);
    this.idleTime = 0;
    this.hasFaceTarget = false;
    this.endWalk();
    // lying / waking survive a teleport (chapter load); every other one-shot is simply over
    if (this.bodyAction !== 'lying' && this.bodyAction !== 'wake') this.finishBodyAction();
    this.endStumble();
    this.endLookAround();
    if (this.bodyAction === 'none') this.stateValue = 'idle';
    this.animator.snap();
    this.fabric.reset();
    if (far) this.fx.clear();
  }

  shift(delta: THREE.Vector3): void {
    this.position.add(delta);
    if (this.hasFaceTarget) this.faceTarget.add(delta);
    for (const foot of this.animator.footWorld) foot.add(delta);
    this.fabric.shift(delta);
    this.fx.shift(delta, this.ctx.terrain);
    this.object.updateMatrixWorld(true);
  }

  lookAt(target: THREE.Vector3 | null): void {
    this.lookTarget = target;
  }

  face(target: THREE.Vector3 | null): void {
    if (target) {
      this.faceTarget.copy(target);
      this.hasFaceTarget = true;
    } else {
      this.hasFaceTarget = false;
    }
  }

  setLying(): void {
    this.endWalk();
    this.finishBodyAction();
    this.endStumble();
    this.endLookAround();
    this.bodyAction = 'lying';
    this.actionTime = 0;
    this.stateValue = 'lying';
    this.moveSpeed = 0;
    this.speedValue = 0;
    this.velocity.set(0, 0, 0);
    this.hasFaceTarget = false;
    this.animator.snap();
    this.fabric.reset();
  }

  play(action: PlayerAction): Promise<void> {
    switch (action) {
      case 'wake': {
        const wasLying = this.bodyAction === 'lying';
        this.endWalk();
        this.finishBodyAction();
        this.endStumble();
        this.endLookAround();
        this.bodyAction = 'wake';
        this.actionTime = 0;
        this.stateValue = 'waking';
        this.moveSpeed = 0;
        if (!wasLying) {
          this.animator.snap();
          this.fabric.reset();
        }
        return new Promise<void>((resolve) => {
          this.actionResolve = resolve;
        });
      }
      case 'inspect':
      case 'kneel':
      case 'reach':
      case 'raise-hand': {
        if (this.bodyAction === 'lying' || this.bodyAction === 'wake') return Promise.resolve();
        this.endWalk();
        this.finishBodyAction();
        this.endStumble();
        this.endLookAround();
        this.bodyAction = action;
        this.actionTime = 0;
        // PlayerState has no entry of its own for these: all of them read as the busy 'inspect' state
        this.stateValue = 'inspect';
        // plant the feet: shed most of the momentum at once so the pose does not skate
        this.moveSpeed *= 0.3;
        return new Promise<void>((resolve) => {
          this.actionResolve = resolve;
        });
      }
      case 'stumble': {
        if (this.bodyAction !== 'none') return Promise.resolve();
        this.endStumble();
        this.stumbleTime = 0;
        this.stumbleSide = this.rng() < 0.5 ? -1 : 1;
        this.stumbleCooldown = PLAYER_TUNING.stumbleCooldown;
        return new Promise<void>((resolve) => {
          this.stumbleResolve = resolve;
        });
      }
      case 'look-around': {
        if (this.bodyAction === 'lying' || this.bodyAction === 'wake') return Promise.resolve();
        this.endLookAround();
        this.lookAroundTime = 0;
        this.lookAroundSign = this.rng() < 0.5 ? -1 : 1;
        return new Promise<void>((resolve) => {
          this.lookAroundResolve = resolve;
        });
      }
      default:
        return Promise.resolve();
    }
  }

  walkTo(target: THREE.Vector3, options?: { sprint?: boolean; stopDistance?: number }): Promise<void> {
    this.endWalk();
    // cannot walk from the ground: the story must wake the explorer first
    if (this.bodyAction === 'lying') return Promise.resolve();
    const stop = Math.max(0.05, options?.stopDistance ?? PLAYER_TUNING.walkStopDistance);
    const distance = Math.hypot(target.x - this.position.x, target.z - this.position.z);
    if (distance <= stop) return Promise.resolve();
    const sprint = options?.sprint === true;
    this.walkTarget.copy(target);
    this.walkSprint = sprint;
    this.walkStop = stop;
    this.walkTime = 0;
    this.walkTimeout = (distance / (sprint ? PLAYER_SPEED.sprint : PLAYER_SPEED.walk)) * 2 + 3;
    this.walkActive = true;
    return new Promise<void>((resolve) => {
      this.walkResolve = resolve;
    });
  }

  setVisible(visible: boolean): void {
    if (visible === this.visible) return;
    this.visible = visible;
    this.object.visible = visible;
    this.fabric.mesh.visible = visible;
    this.fx.group.visible = visible;
    if (visible) {
      // come back clean: no stale trail, fabric hanging from where the body is now
      this.fx.clear();
      this.fabric.reset();
    }
  }

  dispose(): void {
    this.unsubscribe();
    this.endWalk();
    this.finishBodyAction();
    this.endStumble();
    this.endLookAround();
    this.fabric.dispose();
    this.fx.dispose();
    this.rig.dispose();
  }

  // ----------------------------------------------------------------- update

  update(dt: number, elapsed: number): void {
    if (dt <= 0) return;
    const ctx = this.ctx;
    const terrain = ctx.terrain;
    const position = this.position;
    const tuning = PLAYER_TUNING;

    this.confidenceSm = damp(this.confidenceSm, clamp01(this.confidence), 1.2, dt);
    const conf = this.confidenceSm;

    if (!this.dustColorSet && ctx.atmosphere) {
      this.fx.setDustColor(ctx.atmosphere.current.dustColor);
      this.dustColorSet = true;
    }

    this.advanceActions(dt);
    const stumble = this.stumbleEnvelope();

    // ------------------------------------------------------- wish direction
    const canMove = this.controlEnabled && this.bodyAction === 'none' && this.climbTime < 0;
    let wishX = 0;
    let wishZ = 0;
    let sprint = false;
    // A scripted walk owns the legs: input is ignored and control need not be enabled.
    const scripted = this.walkActive;
    if (scripted) {
      // waits out a one-shot action that is still playing; the clock only runs while it can walk
      if (this.bodyAction === 'none') {
        const dx = this.walkTarget.x - position.x;
        const dz = this.walkTarget.z - position.z;
        const remaining = Math.hypot(dx, dz);
        this.walkTime += dt;
        if (remaining <= this.walkStop || this.walkTime >= this.walkTimeout) {
          this.endWalk();
        } else {
          // ease down over the last stretch so the arrival is a settle, not a stop
          const pace = clamp((remaining - this.walkStop * 0.5) / tuning.walkEaseDistance, 0.28, 1);
          wishX = (dx / remaining) * pace;
          wishZ = (dz / remaining) * pace;
          sprint = this.walkSprint;
        }
      }
    } else if (canMove) {
      const input = ctx.input;
      const mx = input.move.x;
      const my = input.move.y;
      if (mx !== 0 || my !== 0) {
        const yaw = ctx.camera.yaw;
        const sinYaw = Math.sin(yaw);
        const cosYaw = Math.cos(yaw);
        wishX = cosYaw * mx - sinYaw * my;
        wishZ = -sinYaw * mx - cosYaw * my;
        sprint = input.sprint;
        if (this.guide) {
          const m = Math.hypot(mx, my);
          wishX = this.guide.x * m;
          wishZ = this.guide.z * m;
        }
      }
    }

    // Soft world edge: outward intent fades to nothing across the margin and tips gently back inward.
    // (A scripted walk is trusted to know where it is going, including past the edge.)
    const bounds = ctx.chapter && !scripted ? ctx.chapter.bounds : null;
    if (bounds && (wishX !== 0 || wishZ !== 0)) {
      const margin = tuning.boundsMargin;
      const magnitude = Math.min(1, Math.hypot(wishX, wishZ));
      if (wishX > 0) wishX = softEdge(wishX, bounds.maxX - position.x, margin, magnitude);
      else if (wishX < 0) wishX = -softEdge(-wishX, position.x - bounds.minX, margin, magnitude);
      if (wishZ > 0) wishZ = softEdge(wishZ, bounds.maxZ - position.z, margin, magnitude);
      else if (wishZ < 0) wishZ = -softEdge(-wishZ, position.z - bounds.minZ, margin, magnitude);
    }
    const wishLength = Math.min(1, Math.hypot(wishX, wishZ));

    // ------------------------------------------------------- slope under the feet
    const n = terrain.normalAt(position.x, position.z, this.normal);
    const ny = Math.max(n.y, 0.2);
    let dirX = Math.sin(this.headingValue);
    let dirZ = Math.cos(this.headingValue);
    const grade = -(n.x * dirX + n.z * dirZ) / ny; // rise per metre travelled
    const slopeFactor = 1 - tuning.uphillSlow * smoothstep(0.08, 0.7, grade) - tuning.downhillSlow * smoothstep(0.45, 0.9, -grade);

    // ------------------------------------------------------- heading + speed
    const previousHeading = this.headingValue;
    const previousSpeed = this.moveSpeed;
    let targetSpeed = 0;
    let wantHeading = false;
    let targetHeading = previousHeading;

    if (wishLength > 0.02) {
      targetHeading = headingFromXZ(wishX, wishZ);
      wantHeading = true;
      const delta = angleDelta(previousHeading, targetHeading);
      // slow right down to pivot on sharp reversals instead of sweeping a wide arc
      const alignment = smoothstep(-0.3, 0.7, Math.cos(delta));
      const top = Math.max(sprint || this.airborneValue ? PLAYER_SPEED.sprint : PLAYER_SPEED.walk, this.flung);
      targetSpeed = top * wishLength * slopeFactor * lerp(0.25, 1, alignment) * (1 - 0.6 * stumble);
    } else if (this.bodyAction === 'inspect' || this.bodyAction === 'reach') {
      // turn to whatever is being touched
      const aim = this.aimPoint();
      if (aim) {
        const dx = aim.x - position.x;
        const dz = aim.z - position.z;
        if (dx * dx + dz * dz > 0.04) {
          targetHeading = headingFromXZ(dx, dz);
          wantHeading = true;
        }
      }
    }

    if (wantHeading) {
      const delta = angleDelta(previousHeading, targetHeading);
      const turnMax = lerp(tuning.turnSlow, tuning.turnFast, clamp01(this.moveSpeed / PLAYER_SPEED.sprint)) * (0.85 + 0.15 * conf) * dt;
      const step = clamp(delta * (1 - Math.exp(-14 * dt)), -turnMax, turnMax);
      this.headingValue = previousHeading + step;
      if (this.headingValue > Math.PI) this.headingValue -= Math.PI * 2;
      else if (this.headingValue < -Math.PI) this.headingValue += Math.PI * 2;
    }

    if (this.bodyAction === 'lying' || this.bodyAction === 'wake') {
      this.moveSpeed = 0;
    } else {
      const rate = targetSpeed > this.moveSpeed ? tuning.accel : tuning.decel;
      let next = damp(this.moveSpeed, targetSpeed, rate, dt);
      // a small linear term so the exponential tail does not linger
      next += clamp(targetSpeed - next, -1.4 * dt, 1.4 * dt);
      this.moveSpeed = next < 0.01 && targetSpeed === 0 ? 0 : next;
    }

    this.flung = this.airborneValue ? Math.max(0, this.flung - 1.1 * dt) : 0;

    // ------------------------------------------------------- integrate
    const prevX = position.x;
    const prevY = position.y;
    const prevZ = position.z;
    dirX = Math.sin(this.headingValue);
    dirZ = Math.cos(this.headingValue);
    const tether = this.tetherValue;
    const climbing = this.climbTime >= 0;
    const pushed = !tether && !climbing && this.push.lengthSq() > 1e-6;
    if (climbing) this.advanceClimb(dt);
    else if (tether) this.swing(tether, wishX, wishZ, dt);
    else if (this.moveSpeed > 0 || pushed) {
      position.x += (dirX * this.moveSpeed + this.push.x) * dt;
      position.z += (dirZ * this.moveSpeed + this.push.z) * dt;
      if (bounds) {
        // never travel further out than the edge (but never yank a player who starts outside it)
        position.x = clamp(position.x, Math.min(bounds.minX, prevX), Math.max(bounds.maxX, prevX));
        position.z = clamp(position.z, Math.min(bounds.minZ, prevZ), Math.max(bounds.maxZ, prevZ));
      }
    }
    if (this.bodyAction !== 'lying' && this.bodyAction !== 'wake' && !climbing) {
      const y = position.y;
      ctx.collision.resolve(position, tuning.radius);
      position.y = y;
    }

    if (this.ledges && !climbing) {
      if (pushed) this.blockLedges(prevX, prevZ, Math.sign(position.x - prevX), Math.sign(position.z - prevZ));
      else this.blockLedges(prevX, prevZ, dirX, dirZ);
    }
    if (this.climb > 0 && !climbing && !tether) this.tryClimb(wishX, wishZ, wishLength, dt);

    const movedX = position.x - prevX;
    const movedZ = position.z - prevZ;
    // what his own legs covered: being shoved or carried is not walking
    const distance = tether || climbing ? 0 : pushed ? Math.hypot(movedX - this.push.x * dt, movedZ - this.push.z * dt) : Math.hypot(movedX, movedZ);
    const actualSpeed = distance / dt;
    // pushed back by an obstacle: bleed the commanded speed so the legs do not run on the spot
    if (!tether && !climbing && actualSpeed < this.moveSpeed * 0.6) this.moveSpeed = damp(this.moveSpeed, actualSpeed, 10, dt);

    const ground = terrain.heightAt(position.x, position.z);
    if (this.snapY) {
      position.y = ground;
      this.snapY = false;
      this.velocity.set(0, 0, 0);
    } else {
      if (tether || climbing) this.fallSpeed = 0;
      else if (this.ledges) this.fall(ground, dt);
      else if (this.carriage === 'slide') position.y = damp(position.y, ground, 45, dt);
      else position.y = damp(position.y, ground, tuning.groundFollow, dt);
      this.velocity.set(movedX / dt, (position.y - prevY) / dt, movedZ / dt);
    }
    this.speedValue = actualSpeed;
    this.object.rotation.y = this.headingValue;

    // ------------------------------------------------------- state
    if (this.bodyAction === 'lying') this.stateValue = 'lying';
    else if (this.bodyAction === 'wake') this.stateValue = 'waking';
    else if (this.bodyAction !== 'none') this.stateValue = 'inspect';
    else if (this.stumbleTime >= 0) this.stateValue = 'stumble';
    else if (actualSpeed > tuning.runSpeed || (this.stateValue === 'run' && actualSpeed > tuning.runSpeed - 0.6)) this.stateValue = 'run';
    else if (actualSpeed > 0.2 || (this.stateValue === 'walk' && actualSpeed > 0.08)) this.stateValue = 'walk';
    else this.stateValue = 'idle';

    // ------------------------------------------------------- stumbling on rough ground
    this.stumbleCooldown -= dt;
    if (this.bodyAction === 'none' && !this.walkActive && this.stumbleTime < 0 && this.stumbleCooldown <= 0 && actualSpeed > tuning.stumbleSpeed) {
      const ahead = terrain.heightAt(position.x + dirX * 0.9, position.z + dirZ * 0.9);
      const bump = Math.abs(ahead - (ground + grade * 0.9));
      const cross = Math.abs(n.x * dirZ - n.z * dirX) / ny;
      const risk = smoothstep(0.3, 0.65, Math.abs(grade) + cross * 0.6) + smoothstep(0.07, 0.25, bump);
      if (risk > 0.05 && this.rng() < risk * tuning.stumbleChance * dt) void this.play('stumble');
    }

    // ------------------------------------------------------- wind on the body
    this.probe.set(position.x, position.y + 1.2, position.z);
    const wind = ctx.wind.sample(this.probe, this.wind);
    const cosH = dirZ;
    const sinH = dirX;
    const windLocalX = wind.x * cosH - wind.z * sinH;
    const windLocalZ = wind.x * sinH + wind.z * cosH;
    const windSpeed = Math.hypot(wind.x, wind.z);
    const gust = ctx.wind.gust;

    const wantShield = this.bodyAction === 'none' && this.stumbleTime < 0 ? smoothstep(0.4, 0.75, gust) * smoothstep(4, 6.5, windSpeed) : 0;
    if (wantShield > 0.5 || this.stormExposure > 0.5) this.shieldHold = 1.1;
    else this.shieldHold -= dt;
    const shieldTarget = this.bodyAction !== 'none' ? 0 : Math.max(wantShield, this.shieldHold > 0 ? 1 : 0);
    if (this.shieldAmount < 0.05 && shieldTarget > 0) {
      // raise the arm on the side the wind is coming FROM
      this.shieldSide = windLocalX < 0 ? 0 : 1;
    }
    this.shieldAmount = damp(this.shieldAmount, shieldTarget, 8, dt);

    // ------------------------------------------------------- where to look
    this.updateLook(dt, conf);

    // ------------------------------------------------------- animate
    const P = this.animator.params;
    P.time = elapsed;
    P.speed = actualSpeed;
    P.distance = this.airborneValue ? distance * 0.22 : distance;
    P.turnRate = angleDelta(previousHeading, this.headingValue) / dt;
    P.accel = (this.moveSpeed - previousSpeed) / dt;
    P.heading = this.headingValue;
    P.confidence = conf;
    P.windX = windLocalX;
    P.windZ = windLocalZ;
    P.shield = this.shieldAmount;
    P.shieldSide = this.shieldSide;
    P.action = this.bodyAction;
    P.actionTime = this.actionTime;
    P.carriage = this.carriageNow();
    P.climb = climbing ? clamp01(this.climbTime / this.climbSeconds) : 0;
    P.stumble = stumble;
    P.stumbleSide = this.stumbleSide;
    this.updateReach();
    this.animator.update(dt, position, this.ledges ? this.footing : terrain);

    // ------------------------------------------------------- fabric + feet
    this.object.updateMatrixWorld(true);
    this.bodyLow.setFromMatrixPosition(this.rig.hips.matrixWorld);
    this.bodyHigh.setFromMatrixPosition(this.rig.head.matrixWorld);
    this.fabric.update(dt, elapsed, wind, this.bodyLow, this.bodyHigh, ground, terrain);
    this.fx.update(dt, wind);
  }

  // ---------------------------------------------------------------- actions

  private advanceActions(dt: number): void {
    if (this.bodyAction === 'wake') {
      this.actionTime += dt;
      if (this.actionTime >= WAKE_DURATION) {
        this.bodyAction = 'none';
        this.stateValue = 'idle';
        this.idleTime = 0;
        const resolve = this.actionResolve;
        this.actionResolve = null;
        this.ctx.events.emit('player:woke', {});
        if (resolve) resolve();
      }
    } else if (this.bodyAction !== 'none' && this.bodyAction !== 'lying') {
      this.actionTime += dt;
      if (this.actionTime >= ACTION_DURATION[this.bodyAction]) {
        this.hasFaceTarget = false;
        this.finishBodyAction();
      }
    }

    if (this.stumbleTime >= 0) {
      this.stumbleTime += dt;
      if (this.stumbleTime >= STUMBLE_DURATION) this.endStumble();
    }

    if (this.lookAroundTime >= 0) {
      this.lookAroundTime += dt;
      if (this.lookAroundTime >= LOOK_AROUND_DURATION) this.endLookAround();
    }

    // left alone for half a minute, the explorer sits down; any movement input gets them up again
    const move = this.ctx.input.move;
    const wantsMove = this.controlEnabled && move.x * move.x + move.y * move.y > 0.01;
    if (this.bodyAction === 'sit') {
      if ((wantsMove || !this.controlEnabled) && this.actionTime >= SIT_DOWN && this.actionTime < SIT_RISE_START) {
        this.actionTime = SIT_RISE_START;
      }
      this.restTime = 0;
    } else if (this.stateValue === 'idle' && this.bodyAction === 'none' && this.controlEnabled && !wantsMove && this.stumbleTime < 0) {
      this.restTime += dt;
      if (this.restTime >= SIT_AFTER_IDLE) {
        this.restTime = 0;
        this.endLookAround();
        this.bodyAction = 'sit';
        this.actionTime = 0;
        this.stateValue = 'inspect';
        this.moveSpeed = 0;
      }
    } else {
      this.restTime = 0;
    }

    // an explorer left standing for a while takes in the surroundings
    if (this.stateValue === 'idle' && this.bodyAction === 'none' && !this.lookTarget && this.lookAroundTime < 0) {
      this.idleTime += dt;
      if (this.idleTime > this.nextIdleLook) {
        this.idleTime = 0;
        this.nextIdleLook = lerp(6.5, 15, this.confidenceSm) + this.rng() * 6;
        this.lookAroundTime = 0;
        this.lookAroundSign = this.rng() < 0.5 ? -1 : 1;
      }
    } else if (this.stateValue !== 'idle') {
      this.idleTime = 0;
    }
  }

  /** Ends a wake / inspect in progress (or clears the lying pose) and settles its promise. */
  private finishBodyAction(): void {
    const resolve = this.actionResolve;
    this.actionResolve = null;
    if (this.bodyAction !== 'none') {
      this.bodyAction = 'none';
      this.stateValue = 'idle';
    }
    this.actionTime = 0;
    if (resolve) resolve();
  }

  /** Ends a scripted walk (arrived, timed out or cancelled) and settles its promise. */
  private endWalk(): void {
    this.walkActive = false;
    const resolve = this.walkResolve;
    this.walkResolve = null;
    if (resolve) resolve();
  }

  /** The world point an inspect / reach is aimed at, if any. */
  private aimPoint(): THREE.Vector3 | null {
    if (this.hasFaceTarget) return this.faceTarget;
    // a story-driven reach has no interactable: aim at the current look target when it is within arm's reach-ish
    const look = this.lookTarget;
    if (this.bodyAction === 'reach' && look) {
      const dx = look.x - this.position.x;
      const dz = look.z - this.position.z;
      if (dx * dx + dz * dz < 16) return look;
    }
    return null;
  }

  private endStumble(): void {
    this.stumbleTime = -1;
    const resolve = this.stumbleResolve;
    this.stumbleResolve = null;
    if (resolve) resolve();
  }

  private endLookAround(): void {
    this.lookAroundTime = -1;
    const resolve = this.lookAroundResolve;
    this.lookAroundResolve = null;
    if (resolve) resolve();
  }

  /** 0..1: a sharp lurch that recovers over the rest of the stumble. */
  private stumbleEnvelope(): number {
    if (this.stumbleTime < 0) return 0;
    const u = clamp01(this.stumbleTime / STUMBLE_DURATION);
    return u < 0.22 ? easeInOutCubic(u / 0.22) : 1 - easeInOutCubic((u - 0.22) / 0.78);
  }

  // ---------------------------------------------------------------- looking

  private updateLook(dt: number, conf: number): void {
    const P = this.animator.params;
    const position = this.position;
    let target: THREE.Vector3 | null = null;
    let weight = 1;
    let follow = lerp(6.5, 4.2, conf);

    // attention drifts on and off the cloth; an uncertain explorer checks around more
    this.glanceTimer -= dt;
    if (this.glanceTimer <= 0) {
      this.glanceOn = !this.glanceOn;
      if (this.glanceOn) {
        this.glanceTimer = 2.2 + this.rng() * 2.4 + conf * 1.5;
        this.scanYaw = 0;
      } else {
        this.glanceTimer = (1.1 + this.rng() * 1.8) * (0.7 + 0.6 * conf);
        this.scanYaw = (this.rng() - 0.5) * 1.5 * (1 - conf);
      }
    }

    if (this.lookAroundTime >= 0) {
      P.lookYaw = this.lookAroundYaw();
      P.lookPitch = -0.06;
      P.lookSpeed = 9;
      return;
    }

    if (this.bodyAction === 'reach') {
      // the pose itself looks up at the hand, and the body has turned to the target
      P.lookYaw = 0;
      P.lookPitch = 0;
      P.lookSpeed = 6;
      return;
    }

    if (this.bodyAction === 'inspect' && this.hasFaceTarget) {
      target = this.faceTarget;
      follow = 8;
    } else if (this.lookTarget) {
      target = this.lookTarget;
    } else if (this.bodyAction === 'none') {
      const cloth = this.ctx.cloth;
      if (cloth && this.glanceOn) {
        const dx = cloth.position.x - position.x;
        const dz = cloth.position.z - position.z;
        const distSq = dx * dx + dz * dz;
        const range = PLAYER_TUNING.clothGlanceRange;
        if (distSq < range * range && distSq > 1.5) {
          target = cloth.position;
          weight = 0.85;
        }
      }
    }

    let yaw = this.bodyAction === 'none' ? this.scanYaw : 0;
    let pitch = 0;
    if (target) {
      const dx = target.x - position.x;
      const dz = target.z - position.z;
      const dy = target.y - (position.y + 1.5);
      const relative = angleDelta(this.headingValue, headingFromXZ(dx, dz));
      // never wring the neck for something behind: let it go until the body has turned
      const behind = smoothstep(1.9, 2.5, Math.abs(relative));
      const w = weight * (1 - behind);
      yaw = lerp(yaw, clamp(relative, -1.25, 1.25), w);
      pitch = clamp(-Math.atan2(dy, Math.max(0.5, Math.hypot(dx, dz))), -0.6, 0.6) * w;
    }
    P.lookYaw = yaw;
    P.lookPitch = pitch;
    P.lookSpeed = follow;
  }

  /** Left, hold, right, hold, centre. */
  private lookAroundYaw(): number {
    const t = this.lookAroundTime;
    const a = 0.95 * this.lookAroundSign;
    const b = -0.8 * this.lookAroundSign;
    if (t < 0.7) return a * easeInOutCubic(t / 0.7);
    if (t < 1.4) return a;
    if (t < 2.4) return lerp(a, b, easeInOutCubic(t - 1.4));
    if (t < 2.9) return b;
    return b * (1 - easeInOutCubic(clamp01((t - 2.9) / 0.7)));
  }

  /** Aim the working (right) hand for inspect / reach / raise-hand, clamped to arm's length. */
  private updateReach(): void {
    const action = this.bodyAction;
    if (action !== 'inspect' && action !== 'reach' && action !== 'raise-hand') return;
    const P = this.animator.params;

    if (action === 'raise-hand') {
      // open hand out in front at shoulder height
      P.reachX = STAND_SHOULDER.x - 0.03;
      P.reachY = STAND_SHOULDER.y + 0.02;
      P.reachZ = STAND_SHOULDER.z + 0.43;
      return;
    }

    const up = action === 'reach';
    const shoulder = up ? STAND_SHOULDER : REACH_SHOULDER;
    const reachLength = up ? 0.5 : 0.48;
    // defaults: straight up and a little forward / forward at knee-to-waist height
    let lx = up ? -0.16 : -0.08;
    let ly = up ? shoulder.y + 0.47 : 0.66;
    let lz = up ? 0.2 : 0.6;

    const aim = this.aimPoint();
    if (aim) {
      const dx = aim.x - this.position.x;
      const dz = aim.z - this.position.z;
      const cosH = Math.cos(this.headingValue);
      const sinH = Math.sin(this.headingValue);
      // world → root-local
      const tx = clamp(dx * cosH - dz * sinH, -0.35, 0.25);
      const tz = Math.max(up ? 0.08 : 0.35, dx * sinH + dz * cosH);
      const height = aim.y - this.position.y;
      const ty = up ? clamp(height, shoulder.y + 0.2, 2.6) : clamp(height, 0.25, 1.25);
      const sx = tx - shoulder.x;
      const sy = ty - shoulder.y;
      const sz = tz - shoulder.z;
      const length = Math.hypot(sx, sy, sz);
      const k = length > reachLength ? reachLength / length : 1;
      lx = shoulder.x + sx * k;
      ly = shoulder.y + sy * k;
      lz = shoulder.z + sz * k;
    }
    P.reachX = lx;
    P.reachY = ly;
    P.reachZ = lz;
  }

  // ------------------------------------------------------------------ steps

  private carriageNow(): Carriage {
    if (this.climbTime >= 0) return 'climb';
    if (this.tetherValue) return 'hang';
    if (this.carriage !== 'none') return this.carriage;
    if (!this.airborneValue) return 'none';
    return this.fallSpeed > 13 ? 'fall' : 'glide';
  }

  /** A pendulum on a line that can go slack. Holding a direction pumps it: he pulls on the way there and rides the way back. */
  private swing(line: { anchor: THREE.Vector3; length: number }, wishX: number, wishZ: number, dt: number): void {
    const v = this.swingVelocity;
    const p = this.position;
    const arm = this.swingArm;
    const pull = v.x * wishX + v.z * wishZ > -0.5 ? 8.5 : 1;
    v.x += wishX * pull * dt;
    v.z += wishZ * pull * dt;
    if (wishX !== 0 || wishZ !== 0) {
      // keep the swing on the line he is leaning along
      const side = (v.x * wishZ - v.z * wishX) * Math.min(1, dt * 1.6);
      v.x -= side * wishZ;
      v.z += side * wishX;
    }
    v.y -= 17 * dt;
    v.multiplyScalar(Math.exp(-0.16 * dt));
    if (v.lengthSq() > 144) v.setLength(12);
    p.addScaledVector(v, dt);
    arm.subVectors(p, line.anchor);
    const d = arm.length();
    if (d > line.length) {
      arm.multiplyScalar(1 / d);
      // eased in, so a long grab reels him up to the line instead of snapping him to it
      p.addScaledVector(arm, -(d - line.length) * Math.min(1, dt * 14));
      const out = v.dot(arm);
      if (out > 0) v.addScaledVector(arm, -out);
    }
  }

  /** Walls he can get a hand on: walked into for a moment, or just missed from the air. */
  private tryClimb(wishX: number, wishZ: number, wish: number, dt: number): void {
    const p = this.position;
    const terrain = this.ctx.terrain;
    if (wish < 0.3 || this.carriage === 'shove' || this.bodyAction !== 'none' || (this.airborneValue && this.fallSpeed < -1)) {
      this.climbPress = 0;
      return;
    }
    const nx = wishX / Math.hypot(wishX, wishZ);
    const nz = wishZ / Math.hypot(wishX, wishZ);
    const x = p.x + nx * 0.85;
    const z = p.z + nz * 0.85;
    const top = terrain.heightAt(x, z);
    const rise = top - p.y;
    if (rise < 0.6 || rise > this.climb || this.ctx.collision.blocked(x, z, 0.25)) {
      this.climbPress = 0;
      return;
    }
    this.climbPress += dt;
    if (this.climbPress < (this.airborneValue ? 0.02 : 0.16)) return;
    this.climbPress = 0;
    this.climbTime = 0;
    this.climbSeconds = 0.55 + 0.32 * rise;
    this.climbFrom.copy(p);
    this.climbTo.set(x, top, z);
    this.headingValue = headingFromXZ(nx, nz);
    this.moveSpeed = 0;
    this.airborneValue = false;
    this.fallSpeed = 0;
  }

  private advanceClimb(dt: number): void {
    this.climbTime += dt;
    const t = clamp01(this.climbTime / this.climbSeconds);
    const up = easeInOutCubic(clamp01(t / 0.74));
    const over = smoothstep(0.5, 1, t);
    this.position.set(
      lerp(this.climbFrom.x, this.climbTo.x, over),
      lerp(this.climbFrom.y, this.climbTo.y, up),
      lerp(this.climbFrom.z, this.climbTo.z, over),
    );
    if (t >= 1) {
      this.climbTime = -1;
      this.onFootfall(0);
    }
  }

  /** A step up higher than a knee is a wall; slide along it. */
  private blockLedges(prevX: number, prevZ: number, dirX: number, dirZ: number): void {
    const p = this.position;
    const terrain = this.ctx.terrain;
    const reach = this.moveSpeed > 0.05 ? 0.35 : 0;
    const high = (x: number, z: number): boolean => terrain.heightAt(x, z) - p.y > (this.airborneValue ? 1.15 : 0.6);
    if (!high(p.x + dirX * reach, p.z + dirZ * reach) && !high(p.x, p.z)) return;
    if (!high(p.x + Math.sign(dirX) * 0.35, prevZ)) p.z = prevZ;
    else if (!high(prevX, p.z + Math.sign(dirZ) * 0.35)) p.x = prevX;
    else {
      p.x = prevX;
      p.z = prevZ;
    }
  }

  private fall(ground: number, dt: number): void {
    const p = this.position;
    if (!this.airborneValue) {
      if (p.y - ground < 0.6) {
        p.y = damp(p.y, ground, PLAYER_TUNING.groundFollow, dt);
        return;
      }
      this.airborneValue = true;
      this.fallSpeed = 0;
    }
    this.fallSpeed = Math.min(this.fallSpeed + 17 * dt, this.fallLimit);
    p.y -= this.fallSpeed * dt;
    if (p.y <= ground && this.fallSpeed >= 0) {
      p.y = ground;
      this.airborneValue = false;
      this.onFootfall(0);
      this.onFootfall(1);
    }
  }

  private onFootfall(side: number): void {
    if (!this.visible || this.airborneValue) return;
    const ctx = this.ctx;
    const terrain = ctx.terrain;
    const foot = this.animator.footWorld[side];
    const surface: SurfaceType = terrain.surfaceAt ? terrain.surfaceAt(foot.x, foot.z) : 'sand';
    const intensity = clamp01(0.25 + 0.75 * (this.speedValue / PLAYER_SPEED.sprint));
    ctx.events.emit('player:step', { foot: side === 0 ? 'L' : 'R', surface, intensity });
    this.fx.step(foot, this.headingValue, side, surface, intensity, terrain, this.velocity.x, this.velocity.z);
  }
}

/**
 * Scales an outward wish component down to zero across the margin and adds a
 * small inward bias deep inside it, so the explorer slows into the edge and
 * drifts back rather than hitting a wall. `distance` = metres left to the edge.
 */
function softEdge(outward: number, distance: number, margin: number, magnitude: number): number {
  if (distance >= margin) return outward;
  const k = clamp01(distance / margin);
  const open = k * k * (3 - 2 * k);
  return outward * open - (1 - k) * (1 - k) * 0.45 * magnitude;
}
