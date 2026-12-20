/**
 * CameraRig — the cinematic isometric camera.
 * OWNER: Art Direction & Lighting.
 *
 * A long-lens perspective camera on an orbit around a smoothed focus point:
 *   position = focus + (sin yaw · cos pitch, sin pitch, cos yaw · cos pitch) × distance
 *
 * Layers, in order:
 *   1. base framing        setFraming() targets, eased
 *   2. interests           landmarks pull the focus and bias the framing while the player is near
 *   3. cloth bias          the red cloth gets up to a quarter of the frame's attention within 35 m
 *   4. composition         the explorer sits a little below centre: the world ahead gets the room
 *   5. motion              look-ahead, critically damped follow lag, soft vertical damping, sprint pull-back
 *   6. shots               playShot() eases to a cinematic pose, holds, and eases back
 *   7. life + safety       barely perceptible breathing drift; never below the terrain
 *
 * `yaw` always reports the exploration orbit (layers 1–2), never a shot's or the breathing drift,
 * so camera-relative controls do not twist while the camera performs.
 */
import * as THREE from 'three';
import { DEFAULT_FRAMING, PLAYER_SPEED } from '../core/defaults';
import { angleDelta, clamp, clamp01, damp, easeInOutSine, lerp, smoothstep } from '../core/math';
import type {
  CameraFraming,
  CameraInterest,
  CameraShot,
  GameContext,
  ICameraRig,
  ICloth,
  IPlayer,
  ITerrain,
} from '../core/types';
import { Spring } from './Spring';

// ------------------------------------------------------------------ tuning

const NEAR = 1;
const FAR = 1500;

/** Focus sits around the explorer's chest. */
const FOCUS_HEIGHT = 1.0;
/** Horizontal follow lag (s). At walking pace the focus trails ~1 m before look-ahead. */
const FOLLOW_SMOOTH = 0.32;
/** Vertical follow lag (s): dunes roll under the frame instead of bobbing it. */
const FOLLOW_SMOOTH_Y = 1.05;
/** Look-ahead builds and turns slowly so direction changes glide. */
const LOOK_SMOOTH = 0.85;
/** Player this far below centre, as a fraction of the half frame height. */
const COMPOSE_BELOW = 0.22;
/** Interests / cloth may displace the focus by at most this fraction of the half frame height. */
const SHIFT_FRACTION = 0.5;
/** Interest fade rate (1/s). ~3 s to settle — reveals unfold, they never snap. */
const INTEREST_LAMBDA = 0.9;
const CLOTH_NEAR = 22;
const CLOTH_FAR = 35;
const CLOTH_MAX_PULL = 0.25;
const SPRINT_PULLBACK = 3.2;
const SPRINT_FOV = 1.0;
/** Camera stays this far above the ground; the sight line keeps a smaller margin. */
const GROUND_CLEARANCE = 2.5;
const SIGHT_CLEARANCE = 1.0;
/** A jump larger than this in one frame is a teleport: cut, do not sweep. */
const TELEPORT_DISTANCE = 30;
/** Below this aspect ratio the lens widens so the horizontal view does not collapse (portrait / narrow windows). */
const MIN_ASPECT = 1.3;
const MAX_FOV = 58;
const DEFAULT_FRAMING_BLEND = 2;
const DEFAULT_SHOT_BLEND = 2.5;

const PHASE_IN = 0;
const PHASE_HOLD = 1;
const PHASE_OUT = 2;

// ------------------------------------------------------------------ helpers

class Pose {
  readonly focus = new THREE.Vector3();
  yaw = DEFAULT_FRAMING.yaw;
  pitch = DEFAULT_FRAMING.pitch;
  distance = DEFAULT_FRAMING.distance;
  fov = DEFAULT_FRAMING.fov;

  copy(other: Pose): this {
    this.focus.copy(other.focus);
    this.yaw = other.yaw;
    this.pitch = other.pitch;
    this.distance = other.distance;
    this.fov = other.fov;
    return this;
  }

  /** this = mix(a, b, t). Parameters are blended (not positions), so the camera arcs rather than cutting through. */
  mix(a: Pose, b: Pose, t: number): this {
    this.focus.lerpVectors(a.focus, b.focus, t);
    this.yaw = a.yaw + angleDelta(a.yaw, b.yaw) * t;
    this.pitch = lerp(a.pitch, b.pitch, t);
    this.distance = lerp(a.distance, b.distance, t);
    this.fov = lerp(a.fov, b.fov, t);
    return this;
  }
}

interface InterestState {
  interest: CameraInterest;
  /** Smoothed 0..1 presence. */
  proximity: number;
  removing: boolean;
}

function copyFraming(from: CameraFraming, to: CameraFraming): void {
  to.distance = from.distance;
  to.pitch = from.pitch;
  to.yaw = from.yaw;
  to.lookAhead = from.lookAhead;
  to.fov = from.fov;
}

function sanitiseFraming(f: CameraFraming): void {
  f.distance = clamp(f.distance, 4, 400);
  f.pitch = clamp(f.pitch, 0.03, 1.5);
  f.fov = clamp(f.fov, 8, 70);
  f.lookAhead = clamp(f.lookAhead, 0, 20);
}

const _targetPos = new THREE.Vector3();
const _desired = new THREE.Vector3();
const _shift = new THREE.Vector3();
const _shotTarget = new THREE.Vector3();
const _offset = new THREE.Vector3();
const _position = new THREE.Vector3();

export class CameraRig implements ICameraRig {
  readonly camera: THREE.PerspectiveCamera;

  private readonly ctx: GameContext;
  private target: THREE.Object3D | null = null;
  private aspect = 16 / 9;
  private clock = 0;
  private paused = false;
  private initialised = false;
  /** False until the first update: the constructor must not reach into other systems. */
  private ready = false;
  private snapPending = true;
  private readonly lastTarget = new THREE.Vector3();
  private readonly unsubscribe: () => void;

  // base framing (setFraming)
  private readonly baseFrom: CameraFraming = { ...DEFAULT_FRAMING };
  private readonly baseTo: CameraFraming = { ...DEFAULT_FRAMING };
  private readonly base: CameraFraming = { ...DEFAULT_FRAMING };
  private baseElapsed = 0;
  private baseDuration = 0;
  private baseActive = false;

  /** base + interest bias, recomputed every frame. */
  private readonly framing: CameraFraming = { ...DEFAULT_FRAMING };
  private readonly interests: InterestState[] = [];

  // motion
  private readonly focusX = new Spring();
  private readonly focusY = new Spring();
  private readonly focusZ = new Spring();
  private readonly lookX = new Spring();
  private readonly lookZ = new Spring();
  private sprint = 0;
  private clothPull = 0;
  private lift = 0;

  // poses
  private readonly explore = new Pose();
  private readonly shotPose = new Pose();
  private readonly snapshot = new Pose();
  private readonly live = new Pose();
  private exploreYaw = DEFAULT_FRAMING.yaw;

  // shot
  private shot: CameraShot | null = null;
  private shotPhase = PHASE_IN;
  private shotTime = 0;
  private shotIn = 0;
  private shotHold = 0;
  private shotOut = 0;
  private shotFromSnapshot = false;
  private shotResolve: (() => void) | null = null;
  private readonly shotFocusX = new Spring();
  private readonly shotFocusY = new Spring();
  private readonly shotFocusZ = new Spring();

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    this.camera = new THREE.PerspectiveCamera(DEFAULT_FRAMING.fov, this.aspect, NEAR, FAR);
    this.camera.name = 'CameraRig';

    this.explore.focus.set(0, FOCUS_HEIGHT, 0);
    this.live.copy(this.explore);
    this.place(this.live, 0);

    this.unsubscribe = ctx.events.on('game:pause', (payload) => {
      this.paused = payload.paused;
    });
  }

  // --------------------------------------------------------------- interface

  get yaw(): number {
    return this.exploreYaw;
  }

  get inShot(): boolean {
    return this.shot !== null;
  }

  follow(target: THREE.Object3D): void {
    if (this.target === target) return;
    this.target = target;
    if (!this.initialised) this.snapPending = true;
  }

  setFraming(framing: Partial<CameraFraming>, blendSeconds = DEFAULT_FRAMING_BLEND): void {
    copyFraming(this.base, this.baseFrom);
    if (framing.distance !== undefined) this.baseTo.distance = framing.distance;
    if (framing.pitch !== undefined) this.baseTo.pitch = framing.pitch;
    if (framing.yaw !== undefined) this.baseTo.yaw = framing.yaw;
    if (framing.lookAhead !== undefined) this.baseTo.lookAhead = framing.lookAhead;
    if (framing.fov !== undefined) this.baseTo.fov = framing.fov;
    sanitiseFraming(this.baseTo);
    if (blendSeconds > 0) {
      this.baseElapsed = 0;
      this.baseDuration = blendSeconds;
      this.baseActive = true;
    } else {
      this.baseActive = false;
      copyFraming(this.baseTo, this.base);
    }
  }

  playShot(shot: CameraShot): Promise<void> {
    if (this.shot) {
      // chained: start from wherever the camera is right now, and release whoever awaited the old shot
      this.snapshot.copy(this.live);
      this.shotFromSnapshot = true;
      this.resolveShot();
    } else {
      this.shotFromSnapshot = false;
    }

    const blendIn = shot.blendIn ?? DEFAULT_SHOT_BLEND;
    const blendOut = shot.blendOut ?? DEFAULT_SHOT_BLEND;
    this.shot = shot;
    this.shotPhase = PHASE_IN;
    this.shotTime = 0;
    this.shotIn = Number.isFinite(blendIn) ? Math.max(0, blendIn) : DEFAULT_SHOT_BLEND;
    this.shotHold = Number.isFinite(shot.hold) ? Math.max(0, shot.hold) : 0;
    this.shotOut = Number.isFinite(blendOut) ? Math.max(0, blendOut) : DEFAULT_SHOT_BLEND;

    this.readShotTarget(shot, _shotTarget);
    this.shotFocusX.reset(_shotTarget.x);
    this.shotFocusY.reset(_shotTarget.y);
    this.shotFocusZ.reset(_shotTarget.z);

    return new Promise<void>((resolve) => {
      this.shotResolve = resolve;
    });
  }

  addInterest(interest: CameraInterest): void {
    for (let i = 0; i < this.interests.length; i++) {
      const state = this.interests[i];
      if (state.interest.id === interest.id) {
        state.interest = interest;
        state.removing = false;
        return;
      }
    }
    this.interests.push({ interest, proximity: 0, removing: false });
  }

  /** Interests fade out rather than vanish (they are dropped once their influence reaches zero). */
  clearInterests(): void {
    for (let i = 0; i < this.interests.length; i++) this.interests[i].removing = true;
  }

  snap(): void {
    this.cancelShot();
    if (this.baseActive) {
      this.baseActive = false;
      copyFraming(this.baseTo, this.base);
    }
    this.snapPending = true;
    this.step(0);
  }

  shift(delta: THREE.Vector3): void {
    this.focusX.value += delta.x;
    this.focusY.value += delta.y;
    this.focusZ.value += delta.z;
    this.lastTarget.add(delta);
    for (const pose of [this.explore, this.shotPose, this.snapshot, this.live]) pose.focus.add(delta);
    this.camera.position.add(delta);
    this.camera.updateMatrixWorld(true);
  }

  resize(width: number, height: number): void {
    this.aspect = Math.max(0.1, width / Math.max(1, height));
    this.camera.aspect = this.aspect;
    this.camera.fov = this.lensFov(this.live.fov);
    this.camera.updateProjectionMatrix();
  }

  update(dt: number, _elapsed: number): void {
    this.step(dt);
  }

  dispose(): void {
    this.unsubscribe();
    this.cancelShot();
    this.interests.length = 0;
    this.target = null;
  }

  // ------------------------------------------------------------------- frame

  private step(dt: number): void {
    this.ready = true;
    // The breathing drift runs on wall-clock time: it is purely a view effect, and it keeps the
    // frame alive under the pause menu (where the game hands us dt = 0).
    this.clock = performance.now() * 0.001;
    this.advanceBase(dt);
    this.updateExplore(dt);
    this.updateShot(dt);
    this.place(this.live, dt);
    this.snapPending = false;
  }

  private advanceBase(dt: number): void {
    if (!this.baseActive) return;
    this.baseElapsed += dt;
    const t = clamp01(this.baseElapsed / this.baseDuration);
    const k = easeInOutSine(t);
    const a = this.baseFrom;
    const b = this.baseTo;
    this.base.distance = lerp(a.distance, b.distance, k);
    this.base.pitch = lerp(a.pitch, b.pitch, k);
    this.base.yaw = a.yaw + angleDelta(a.yaw, b.yaw) * k;
    this.base.lookAhead = lerp(a.lookAhead, b.lookAhead, k);
    this.base.fov = lerp(a.fov, b.fov, k);
    if (t >= 1) this.baseActive = false;
  }

  /** Exploration pose: where the camera wants to be when nothing cinematic is happening. */
  private updateExplore(dt: number): void {
    const player: IPlayer | undefined = this.ctx.player;
    const cloth: ICloth | undefined = this.ctx.cloth;
    if (!this.target && player) this.target = player.object;
    const target = this.target;

    const f = this.framing;
    copyFraming(this.base, f);

    if (!target) {
      this.explore.yaw = f.yaw;
      this.explore.pitch = f.pitch;
      this.explore.distance = f.distance;
      this.explore.fov = f.fov;
      this.exploreYaw = f.yaw;
      return;
    }

    target.getWorldPosition(_targetPos);
    const px = _targetPos.x;
    const py = _targetPos.y;
    const pz = _targetPos.z;

    // a teleport (chapter load, restore) is a cut
    if (!this.initialised) {
      this.snapPending = true;
    } else {
      const jx = px - this.lastTarget.x;
      const jy = py - this.lastTarget.y;
      const jz = pz - this.lastTarget.z;
      if (jx * jx + jy * jy + jz * jz > TELEPORT_DISTANCE * TELEPORT_DISTANCE) this.snapPending = true;
    }
    this.lastTarget.set(px, py, pz);
    this.initialised = true;
    const snap = this.snapPending;

    // ---- interests: pull the focus, bias the framing ------------------------
    _shift.set(0, 0, 0);
    let dDistance = 0;
    let dPitch = 0;
    let dYaw = 0;
    let dLook = 0;
    let dFov = 0;
    let presence = 0;
    for (let i = this.interests.length - 1; i >= 0; i--) {
      const state = this.interests[i];
      const interest = state.interest;
      const ix = interest.position.x - px;
      const iz = interest.position.z - pz;
      const dist = Math.hypot(ix, iz);
      const wanted = state.removing ? 0 : 1 - smoothstep(interest.radius * 0.45, interest.radius, dist);
      state.proximity = snap ? wanted : damp(state.proximity, wanted, INTEREST_LAMBDA, dt);
      if (state.removing && state.proximity < 0.002) {
        this.interests.splice(i, 1);
        continue;
      }
      const p = state.proximity;
      const eased = p * p * (3 - 2 * p);
      if (eased <= 0) continue;

      const pull = eased * clamp01(interest.weight);
      _shift.x += ix * pull;
      _shift.z += iz * pull;
      _shift.y += (interest.position.y - (py + FOCUS_HEIGHT)) * pull * 0.5;

      const bias = interest.framing;
      if (bias) {
        if (bias.distance !== undefined) dDistance += (bias.distance - this.base.distance) * eased;
        if (bias.pitch !== undefined) dPitch += (bias.pitch - this.base.pitch) * eased;
        if (bias.yaw !== undefined) dYaw += angleDelta(this.base.yaw, bias.yaw) * eased;
        if (bias.lookAhead !== undefined) dLook += (bias.lookAhead - this.base.lookAhead) * eased;
        if (bias.fov !== undefined) dFov += (bias.fov - this.base.fov) * eased;
      }
      presence += eased;
    }
    // overlapping interests share the frame instead of stacking
    const share = presence > 1 ? 1 / presence : 1;
    f.distance += dDistance * share;
    f.pitch += dPitch * share;
    f.yaw += dYaw * share;
    f.lookAhead += dLook * share;
    f.fov += dFov * share;
    sanitiseFraming(f);

    // ---- cloth: keep it in frame without letting it steal the frame ----------
    let clothTarget = 0;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    if (cloth && cloth.beatIndex >= 0) {
      cx = cloth.position.x - px;
      cy = cloth.position.y - (py + FOCUS_HEIGHT);
      cz = cloth.position.z - pz;
      clothTarget = CLOTH_MAX_PULL * (1 - smoothstep(CLOTH_NEAR, CLOTH_FAR, Math.hypot(cx, cz)));
    }
    this.clothPull = snap ? clothTarget : damp(this.clothPull, clothTarget, 1.2, dt);
    _shift.x += cx * this.clothPull;
    _shift.y += cy * this.clothPull * 0.4;
    _shift.z += cz * this.clothPull;

    // soft limit: however strong the pulls, the explorer stays comfortably inside the frame
    const halfFrame = f.distance * Math.tan(THREE.MathUtils.degToRad(f.fov) * 0.5);
    const maxShift = halfFrame * SHIFT_FRACTION;
    const shiftLength = _shift.length();
    if (shiftLength > 1e-4) _shift.multiplyScalar((maxShift * (1 - Math.exp(-shiftLength / maxShift))) / shiftLength);

    // ---- motion ---------------------------------------------------------------
    let vx = 0;
    let vz = 0;
    if (player && target === player.object) {
      vx = player.velocity.x;
      vz = player.velocity.z;
    }
    const speed = Math.hypot(vx, vz);

    let lookTargetX = 0;
    let lookTargetZ = 0;
    if (speed > 0.15) {
      const reach = (f.lookAhead * clamp(speed / PLAYER_SPEED.walk, 0, 1.6)) / speed;
      lookTargetX = vx * reach;
      lookTargetZ = vz * reach;
    }

    const sprintTarget = smoothstep(PLAYER_SPEED.walk + 0.4, PLAYER_SPEED.sprint - 0.4, speed);
    this.sprint = snap ? sprintTarget : damp(this.sprint, sprintTarget, 1.1, dt);

    // composition: push the focus "up-screen" so the explorer rests below centre
    const compose = (COMPOSE_BELOW * halfFrame) / Math.max(Math.sin(f.pitch), 0.35);
    const forwardX = -Math.sin(f.yaw);
    const forwardZ = -Math.cos(f.yaw);

    if (snap) {
      this.lookX.reset(lookTargetX);
      this.lookZ.reset(lookTargetZ);
    } else {
      this.lookX.step(lookTargetX, LOOK_SMOOTH, dt);
      this.lookZ.step(lookTargetZ, LOOK_SMOOTH, dt);
    }

    _desired.set(
      px + this.lookX.value + forwardX * compose + _shift.x,
      py + FOCUS_HEIGHT + _shift.y,
      pz + this.lookZ.value + forwardZ * compose + _shift.z,
    );

    if (snap) {
      this.focusX.reset(_desired.x);
      this.focusY.reset(_desired.y);
      this.focusZ.reset(_desired.z);
    } else {
      this.focusX.step(_desired.x, FOLLOW_SMOOTH, dt);
      this.focusY.step(_desired.y, FOLLOW_SMOOTH_Y, dt);
      this.focusZ.step(_desired.z, FOLLOW_SMOOTH, dt);
    }

    this.explore.focus.set(this.focusX.value, this.focusY.value, this.focusZ.value);
    this.explore.yaw = f.yaw;
    this.explore.pitch = f.pitch;
    this.explore.distance = f.distance + this.sprint * SPRINT_PULLBACK;
    this.explore.fov = f.fov + this.sprint * SPRINT_FOV;
    this.exploreYaw = f.yaw;
  }

  // ------------------------------------------------------------------- shots

  private readShotTarget(shot: CameraShot, out: THREE.Vector3): THREE.Vector3 {
    const raw = typeof shot.target === 'function' ? shot.target() : shot.target;
    out.copy(raw);
    const keep = clamp01(shot.keepPlayer ?? 0);
    if (keep > 0 && this.initialised) {
      out.x = lerp(out.x, this.lastTarget.x, keep);
      out.y = lerp(out.y, this.lastTarget.y + FOCUS_HEIGHT, keep);
      out.z = lerp(out.z, this.lastTarget.z, keep);
    }
    return out;
  }

  private updateShot(dt: number): void {
    const shot = this.shot;
    if (!shot) {
      this.live.copy(this.explore);
      return;
    }

    if (!this.paused) this.shotTime += dt;

    // phase bookkeeping (loops so zero-length phases fall straight through)
    let weight = 1;
    let done = false;
    for (;;) {
      if (this.shotPhase === PHASE_IN) {
        if (this.shotTime < this.shotIn) {
          weight = easeInOutSine(this.shotTime / this.shotIn);
          break;
        }
        this.shotTime -= this.shotIn;
        this.shotPhase = PHASE_HOLD;
      } else if (this.shotPhase === PHASE_HOLD) {
        if (this.shotTime < this.shotHold) {
          weight = 1;
          break;
        }
        this.shotTime -= this.shotHold;
        this.shotPhase = PHASE_OUT;
        // from here on the blend is against the live exploration pose
        this.shotFromSnapshot = false;
      } else {
        if (this.shotTime < this.shotOut) {
          weight = 1 - easeInOutSine(this.shotTime / this.shotOut);
          break;
        }
        weight = 0;
        done = true;
        break;
      }
    }

    // the shot's own pose: exploration framing with the shot's overrides, on a lightly smoothed target
    this.readShotTarget(shot, _shotTarget);
    const pose = this.shotPose;
    pose.focus.set(
      this.shotFocusX.step(_shotTarget.x, 0.4, dt),
      this.shotFocusY.step(_shotTarget.y, 0.4, dt),
      this.shotFocusZ.step(_shotTarget.z, 0.4, dt),
    );
    const override = shot.framing;
    pose.yaw = override?.yaw ?? this.framing.yaw;
    pose.pitch = clamp(override?.pitch ?? this.framing.pitch, 0.03, 1.5);
    pose.distance = clamp(override?.distance ?? this.framing.distance, shot.close ? 1.4 : 4, 400);
    pose.fov = clamp(override?.fov ?? this.framing.fov, 8, 70);

    const from = this.shotPhase === PHASE_IN && this.shotFromSnapshot ? this.snapshot : this.explore;
    this.live.mix(from, pose, weight);

    if (done) {
      this.live.copy(this.explore);
      this.shot = null;
      this.resolveShot();
    }
  }

  private resolveShot(): void {
    const resolve = this.shotResolve;
    this.shotResolve = null;
    if (resolve) resolve();
  }

  private cancelShot(): void {
    this.shot = null;
    this.shotFromSnapshot = false;
    this.resolveShot();
  }

  // --------------------------------------------------------------- placement

  /** Vertical fov actually given to the lens (wider on narrow / portrait viewports). */
  private lensFov(fov: number): number {
    if (this.aspect >= MIN_ASPECT) return fov;
    const half = Math.atan((Math.tan(THREE.MathUtils.degToRad(fov) * 0.5) * MIN_ASPECT) / this.aspect);
    return Math.min(MAX_FOV, THREE.MathUtils.radToDeg(half) * 2);
  }

  private place(pose: Pose, dt: number): void {
    const t = this.clock;
    // breathing: three slow, incommensurate drifts — a held frame is never frozen
    const yaw = pose.yaw + Math.sin(t * 0.37) * 0.0032 + Math.sin(t * 0.23 + 1.3) * 0.0018;
    const pitch = clamp(pose.pitch + Math.sin(t * 0.29 + 0.7) * 0.0022, 0.02, 1.52);
    const distance = pose.distance + Math.sin(t * 0.19 + 2.1) * 0.14;

    const cosPitch = Math.cos(pitch);
    _offset.set(Math.sin(yaw) * cosPitch, Math.sin(pitch), Math.cos(yaw) * cosPitch).multiplyScalar(distance);
    _position.copy(pose.focus).add(_offset);

    // keep the camera and its sight line above the terrain
    const terrain: ITerrain | undefined = this.ready ? this.ctx.terrain : undefined;
    if (terrain) {
      let needed = 0;
      for (let i = 3; i >= 1; i--) {
        const k = i / 3; // 1 = at the camera, toward the focus after that
        const sx = pose.focus.x + _offset.x * k;
        const sz = pose.focus.z + _offset.z * k;
        const lineY = pose.focus.y + _offset.y * k;
        const close = this.shot?.close === true;
        const margin = close ? 0.3 : i === 3 ? GROUND_CLEARANCE : SIGHT_CLEARANCE;
        const deficit = terrain.heightAt(sx, sz) + margin - lineY;
        if (deficit > 0) needed = Math.max(needed, deficit / k);
      }
      if (this.snapPending || dt <= 0) {
        if (this.snapPending) this.lift = needed;
      } else {
        // rise quickly, settle slowly
        this.lift = damp(this.lift, needed, needed > this.lift ? 7 : this.shot?.close ? 4 : 1.2, dt);
      }
      _position.y += this.lift;
      // hard floor, whatever the smoothing is doing
      const floor = terrain.heightAt(_position.x, _position.z) + (this.shot?.close ? 0.3 : SIGHT_CLEARANCE);
      if (_position.y < floor) _position.y = floor;
    }

    const camera = this.camera;
    camera.position.copy(_position);
    camera.lookAt(pose.focus);

    const fov = this.lensFov(pose.fov);
    if (Math.abs(camera.fov - fov) > 1e-3) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
    camera.updateMatrixWorld();
  }
}
