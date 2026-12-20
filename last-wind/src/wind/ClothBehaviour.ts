/**
 * THE LAST WIND — the cloth's personality.
 * OWNER: Wind & Cloth.
 *
 * This layer never touches fabric particles. It flies an invisible "carrier"
 * (a point with a velocity, a heading and a roll) through the world and tells
 * the simulation how the fabric should hold itself; the leading edge is drawn
 * softly to the carrier and everything else follows physically. That is what
 * keeps the cloth from reading as a waypoint sprite.
 *
 * Route beats are loose attractors. Between them the cloth paces itself against
 * the explorer (master prompt §8): it waits, sometimes hops only a little
 * further, occasionally drops back to float alongside, visits a player who has
 * stopped, comes back — visibly, by wind, never by teleport — for one who is
 * lost, and lifts itself into view when something hides it for too long.
 */
import * as THREE from 'three';
import { PLAYER_SPEED } from '../core/defaults';
import { angleDelta, clamp, clamp01, createRng, damp, dampAngle, easeInOutSine, easeOutCubic, hashString, lerp, smoothstep, TAU } from '../core/math';
import type { ClothBeat, ClothReaction, ClothRoute, ClothState, GameContext } from '../core/types';
import { clothIndex, type ClothSimulation } from './ClothSimulation';
import { KIND_STATE, STATE_CHARACTER, TRAVEL_STATE, type ClothStateMachine } from './ClothStateMachine';

/** Math.hypot allocates on every call in V8 — this does not. */
const hyp = (x: number, z: number): number => Math.sqrt(x * x + z * z);

/** Director-facing pacing / personality tuning. Pairs are [temperament 0, temperament 1]. */
export const CLOTH_TUNING = {
  /** Fair navigation: the cloth never gets further ahead than this without stopping to wait (m). */
  maxLead: 45,
  /** Same, while gust-borne (a rush may finish a slightly longer leg). */
  rushMaxLead: 46,
  /** Gap to the player at which a leading cloth stops and waits (m). */
  pauseGap: [13, 26] as readonly [number, number],
  /** Gap beyond which it starts slowing down (m). */
  comfortGap: [8, 15] as readonly [number, number],
  /** How far it flies before it wants to stop and check on the player (m). */
  hopLength: [11, 42] as readonly [number, number],
  /** How close the player must come to a waiting cloth before it moves on (m). */
  resumeRadius: [6.5, 9] as readonly [number, number],
  /** Inside this gap a leading cloth matches a sprinting player to stay ahead (m). */
  closeGap: 5,
  /** Chance that it stops to look back at the end of a hop even though the player is right behind it. */
  lookBackChance: [0.4, 0.1] as readonly [number, number],
  /** Chance that a waiting cloth only drifts a few metres further when approached (§8.7). */
  teaseChance: [0.4, 0.15] as readonly [number, number],
  /** Seconds a mid-route wait lasts before the cloth sinks to the ground and rests. */
  restAfter: [10, 18] as readonly [number, number],
  /** Lost player (§8.5): further than this from the cloth (m) … */
  lostRadius: 40,
  /** … for this long (s, randomised) before it comes back. Nearby exploring never triggers it. */
  lostDelay: [13, 21] as readonly [number, number],
  /** Seconds before it will come back again. */
  returnCooldown: 45,
  /** Where it stops when it comes back: this far from the player, on the route side (m). */
  returnStandOff: 11,
  /** Player standing still (§8.7): after this long (s, randomised) the cloth may float over … */
  stillDelay: [7, 12] as readonly [number, number],
  /** … with this probability, if the gap is inside this range (m). */
  visitChance: 0.6,
  visitRange: [9, 32] as readonly [number, number],
  visitCooldown: 45,
  /** Quiet companion interlude while leading (§8.8): chance per second while the player follows closely. */
  interludeChance: 0.07,
  /** Seconds out of the player's sight before the cloth starts lifting itself into view (§8.4). */
  hiddenGrace: 2.5,
  /** Extra hover height at full "I am hidden" lift (m). */
  hiddenLift: 5.5,
  /** Gust power used to release the cloth toward a lead / drift / rush leg. */
  releaseGust: { drift: [0.22, 0.32], lead: [0.32, 0.5], rush: [0.85, 0.85] } as Readonly<Record<'drift' | 'lead' | 'rush', readonly [number, number]>>,
  /** Default temperament until the director sets one (chapter 1 is hesitant). */
  defaultTemperament: 0.2,
} as const;

type Phase = 'idle' | 'travel' | 'pause' | 'beat' | 'releasing' | 'notice' | 'return' | 'visit' | 'held' | 'done';
type HoldAnchor = THREE.Object3D | THREE.Vector3;
type PerchMode = 'land' | 'sit' | 'lift';
type TravelStyle = 'drift' | 'lead' | 'rush';

const PIN_CORNER = clothIndex(0, 0);
const PIN_BUNCH_A = clothIndex(1, 0);
const PIN_BUNCH_B = clothIndex(0, 1);
const PIN_DRAPE = clothIndex(4, 4);
const PIN_HEAD = clothIndex(4, 0);
const PIN_HEAD_A = clothIndex(2, 0);
const PIN_HEAD_B = clothIndex(6, 0);
const HEAD_HEIGHT = 1.6;
const REACTION_SECONDS: Record<ClothReaction, number> = { startle: 1.3, still: 3.2, joy: 1.8, attend: 2.8 };

export class ClothBehaviour {
  /** 0 = hesitant (short hops, frequent waiting), 1 = confident (long flights). */
  temperament: number = CLOTH_TUNING.defaultTemperament;
  beatIndex = -1;

  private readonly ctx: GameContext;
  private readonly sim: ClothSimulation;
  private readonly machine: ClothStateMachine;
  private rng = createRng(0x1a57c107);

  private beats: ClothBeat[] = [];
  private phase: Phase = 'idle';
  private phaseTime = 0;
  /** The state the route logic wants; the public state is REACTING while a reaction plays over it. */
  private baseState: ClothState = 'DRIFTING';
  private time = 0;

  // carrier
  private readonly cp = new THREE.Vector3();
  private readonly cv = new THREE.Vector3();
  private heading = 0;
  private tumble = 0;
  private turnRate = 0;
  /** True while nothing holds the leading edge (resting, perched, caught). The carrier then shadows the fabric. */
  private free = false;
  private silent = false;
  private liftKick = 0;
  private overfly = 0;

  // per-frame motion command
  private cmdX = 0;
  private cmdZ = 0;
  private cmdY = 0;
  private cmdAbs = false;
  private cmdHeight = 1.5;
  private cmdSpeed = 0;
  private cmdAccel = 2;
  private cmdWeave = 0;
  private cmdBob = 0;
  private cmdSlow = 2.5;
  private cmdFace = Number.NaN;
  private cmdRise = 2.2;
  private cmdVis = 0;
  private readonly mod = { flutter: 1, wind: 1, gravity: 0, hold: 1, stiffness: 0, curl: 0, spread: 1, drag: 0, trail: 1 };
  private readonly burst = new THREE.Vector3();

  // senses
  private gap = 0;
  private ground = 0;
  private gust = 0;
  private playerSpeed = 0;
  private playerActive = false;
  private stillTime = 0;
  private movingTime = 0;
  private hiddenTime = 0;
  private visLift = 0;
  private losTimer = 0;
  private lostTime = 0;
  private returnCooldown = 0;
  private visitCooldown = 0;

  // travel
  private hopLeft = 0;
  private legLength = 0;
  private liftDelay = 0;
  private rushSpent = false;
  private interludeUsed = false;
  private interludeTime = 0;
  private chanceTimer = 0;
  private loopIn = 6;
  private loopTime = 0;
  private dipIn = 4;
  private dipTime = 0;
  private hesitateIn = 4;
  private hesitateTime = 0;
  private stuckTimer = 0;
  private stuckTime = 0;
  private progressRef = 0;
  private companionSide = 1;
  private weavePhase = 0;

  // pause
  private readonly anchor = new THREE.Vector3();
  private anchorTop = Number.NaN;
  private restAfter = 12;
  private pauseMin = 1.5;
  private settled = false;
  private tease = false;
  private resumeRadius = 7;
  private stillDelay = 9;
  private visitRoll = false;
  private lostDelay = 16;

  // beat
  private arrivedEmitted = false;
  private beatTime = 0;
  private perchMode: PerchMode = 'land';
  private perchTimer = 0;
  private nextLift = 6;
  private liftTimer = 0;
  private catchTime = 0;
  private readonly pinFrom = new THREE.Vector3();
  private struggleIn = 1;
  private tugTime = 0;
  private tugDuration = 0.5;
  private tugAngle = 0;
  private beaconIn = 8;
  private orbitDir = 1;
  private investAngle = 0;
  private investTimer = 0;
  private nosing = false;
  private peekIn = 6;
  private peekTime = 0;
  private releaseDelay = 0.7;

  // return
  private readonly returnOrigin = new THREE.Vector3();
  private noticeY = 0;

  // held (carried in the explorer's hands / tied to a hook)
  private holdAnchor: HoldAnchor | null = null;
  private holdAttached = false;
  /** Held as a shawl round the resting explorer (ClothGuide shapes the fabric) instead of by a knot. */
  shroud = false;
  /** While shrouding: the leading edge is still led round the explorer (the spiral) rather than let go. */
  shroudLed = false;
  private holdBlend = 0;
  private holdFromDone = false;
  private readonly holdPoint = new THREE.Vector3();
  private readonly holdLast = new THREE.Vector3();

  // reaction overlay
  private reaction: ClothReaction | null = null;
  private reactTime = 0;
  private readonly reactTarget = new THREE.Vector3();
  private readonly reactOrigin = new THREE.Vector3();
  private reactSide = 1;

  private readonly idleAnchor = new THREE.Vector3();
  private readonly v1 = new THREE.Vector3();
  private readonly v2 = new THREE.Vector3();
  private readonly windHere = new THREE.Vector3();

  constructor(ctx: GameContext, sim: ClothSimulation, machine: ClothStateMachine) {
    this.ctx = ctx;
    this.sim = sim;
    this.machine = machine;
  }

  get currentBeat(): ClothBeat | null {
    return this.beatIndex >= 0 && this.beatIndex < this.beats.length ? this.beats[this.beatIndex] : null;
  }

  /** QA: internal phase name. */
  get phaseName(): string {
    return this.phase;
  }

  /** QA: carrier position (live reference). */
  get carrierPosition(): THREE.Vector3 {
    return this.cp;
  }

  // ================================================================ public

  setRoute(route: ClothRoute, startIndex = 0): void {
    this.beats = route.beats;
    let seed = 0x1a57c107;
    for (let i = 0; i < this.beats.length; i++) seed = (seed ^ hashString(this.beats[i].id)) >>> 0;
    this.rng = createRng((seed + startIndex * 7919) >>> 0);
    this.reaction = null;
    this.resetTimers();

    if (this.beats.length === 0) {
      this.beatIndex = -1;
      this.phase = 'idle';
      this.baseState = 'DRIFTING';
      this.machine.force('DRIFTING');
      return;
    }

    this.beatIndex = clamp(Math.floor(startIndex), 0, this.beats.length - 1);
    const beat = this.beats[this.beatIndex];
    const windHeading = Math.atan2(this.ctx.wind.direction.x, this.ctx.wind.direction.z);

    // Lay the fabric out from the beat, trailing downwind, then let it settle into the beat's pose.
    this.v1.copy(beat.position);
    if (beat.kind === 'circle' || beat.kind === 'investigate') {
      this.v1.x += beat.circleRadius ?? 2.5;
    } else if (beat.kind === 'companion') {
      this.v1.copy(this.ctx.player.position);
      this.v1.x += 2;
      this.v1.y += 1.9;
    }
    this.sim.reset(this.v1, windHeading + Math.PI);
    this.cp.copy(this.v1);
    this.cv.set(0, 0, 0);
    this.heading = windHeading;
    this.idleAnchor.copy(this.v1);

    this.phase = 'beat';
    this.phaseTime = 0;
    this.beatTime = 0;
    this.arrivedEmitted = true; // starting at a beat is not an arrival (no replayed story on load)
    this.silent = true; // hard placement is not a transition: no cloth:state event
    this.enterKind(beat, true);
    this.silent = false;
    this.machine.force(this.baseState);
    this.snapCharacter();
    this.sim.prewarm(4, this.world());
  }

  placeAt(position: THREE.Vector3): void {
    const windHeading = Math.atan2(this.ctx.wind.direction.x, this.ctx.wind.direction.z);
    this.sim.reset(position, windHeading + Math.PI);
    this.cp.copy(position);
    this.cv.set(0, 0, 0);
    this.heading = windHeading;
    this.idleAnchor.copy(position);
    this.reaction = null;
    this.resetTimers();
    this.silent = true;
    if (this.currentBeat) {
      this.beginTravel(false);
    } else {
      this.phase = 'idle';
      this.setBase('DRIFTING');
    }
    this.silent = false;
    this.machine.force(this.baseState);
    this.snapCharacter();
  }

  react(kind: ClothReaction, target?: THREE.Vector3): void {
    this.reaction = kind;
    this.reactTime = 0;
    this.reactOrigin.copy(this.cp);
    if (target) this.reactTarget.copy(target);
    else this.reactTarget.copy(this.ctx.player.position).setY(this.ctx.player.position.y + HEAD_HEIGHT);
    this.reactSide = this.rng() < 0.5 ? -1 : 1;
    this.publish();
  }

  /**
   * Hold the leading edge at a (possibly moving) anchor; the rest of the fabric stays simulated and the
   * route is suspended. The cloth flies to the anchor on a gust unless it is already within ~1.5 m.
   * `null` lets go: a gust lifts it and the route resumes where it left off.
   * While held the public state is COMPANION for an Object3D anchor (carried) and REVEALING for a
   * fixed Vector3 (flown from a hook like a banner).
   */
  holdAt(anchor: HoldAnchor | null): void {
    if (anchor === this.holdAnchor) return;
    if (!anchor) {
      this.holdAnchor = null;
      if (this.phase === 'held') this.releaseHold();
      return;
    }
    if (this.phase !== 'held') this.holdFromDone = this.phase === 'done';
    this.holdAnchor = anchor;
    this.phase = 'held';
    this.phaseTime = 0;
    this.holdAttached = false;
    this.holdBlend = 0;
    // whatever had it lets go; the carrier picks the fabric up exactly where it is
    if (this.free) this.sim.head(this.cp);
    this.sim.unpinAll();
    this.free = false;
    this.settled = false;
    this.perchMode = 'land';
    this.interludeTime = 0;
    this.readHoldAnchor();
    this.holdLast.copy(this.holdPoint);
    if (this.cp.distanceTo(this.holdPoint) > 1.5) {
      this.ctx.wind.triggerGust(0.35, 2.2, Math.atan2(this.holdPoint.x - this.cp.x, this.holdPoint.z - this.cp.z));
      this.liftKick = 0.8;
      this.setBase('RETURNING');
    } else {
      this.setBase(this.holdState());
    }
  }

  /** The cloth has reached its anchor. */
  get attached(): boolean {
    return this.phase === 'held' && this.holdAttached;
  }

  /** Snagged on something that only the story can free it from. */
  get captive(): boolean {
    const beat = this.currentBeat;
    return (
      this.phase === 'beat' && beat?.kind === 'caught' && !!beat.requiresFlag && !this.ctx.story.getFlag(beat.requiresFlag)
    );
  }

  /** True while an anchor holds the cloth (or it is on its way to one). */
  get held(): boolean {
    return this.phase === 'held';
  }

  update(dt: number, elapsed: number): void {
    if (dt <= 0) return;
    this.time = elapsed;
    this.phaseTime += dt;
    this.sense(dt);
    this.resetCommand();

    switch (this.phase) {
      case 'idle':
        this.updateIdle();
        break;
      case 'travel':
        this.updateTravel(dt);
        break;
      case 'pause':
        this.updatePause(dt);
        break;
      case 'beat':
        this.updateBeat(dt, false);
        break;
      case 'releasing':
        this.updateBeat(dt, true);
        if (this.phaseTime >= this.releaseDelay) this.finishRelease();
        break;
      case 'notice':
        this.updateNotice();
        break;
      case 'return':
        this.updateReturn();
        break;
      case 'visit':
        this.updateVisit(dt);
        break;
      case 'held':
        this.updateHeld(dt);
        break;
      case 'done':
        this.updateDone(dt);
        break;
    }

    this.updateReaction(dt);
    this.moveCarrier(dt);
    this.applyCharacter(dt, false);
    this.machine.update(dt);
  }

  // ================================================================ senses

  private world() {
    return { wind: this.ctx.wind, terrain: this.ctx.terrain, colliders: this.ctx.collision.colliders };
  }

  private sense(dt: number): void {
    const player = this.ctx.player;
    const pp = player.position;
    if (this.free) this.sim.head(this.cp);
    this.gap = hyp(this.cp.x - pp.x, this.cp.z - pp.z);
    this.ground = this.ctx.terrain.heightAt(this.cp.x, this.cp.z);
    this.gust = this.ctx.wind.gust;
    this.ctx.wind.sample(this.cp, this.windHere);
    this.playerSpeed = player.speed;
    this.playerActive = player.state !== 'lying' && player.state !== 'waking';

    if (this.playerActive && this.playerSpeed < 0.3) {
      this.stillTime += dt;
      this.movingTime = 0;
    } else {
      this.stillTime = 0;
      this.movingTime += dt;
    }

    // line of sight, a few times a second (§8.4)
    this.losTimer -= dt;
    if (this.losTimer <= 0) {
      this.losTimer = 0.25;
      if (this.playerActive && this.gap > 6 && this.isHidden()) this.hiddenTime = Math.min(this.hiddenTime + 0.25, CLOTH_TUNING.hiddenGrace + 5);
      else this.hiddenTime = Math.max(0, this.hiddenTime - 0.6);
    }
    const lift = smoothstep(CLOTH_TUNING.hiddenGrace, CLOTH_TUNING.hiddenGrace + 3.5, this.hiddenTime);
    this.visLift = damp(this.visLift, lift, 1.2, dt);

    if (this.playerActive && this.gap > CLOTH_TUNING.lostRadius) this.lostTime += dt;
    else this.lostTime = Math.max(0, this.lostTime - dt * 2);
    this.returnCooldown = Math.max(0, this.returnCooldown - dt);
    this.visitCooldown = Math.max(0, this.visitCooldown - dt);
    this.liftKick = damp(this.liftKick, 0, 1.3, dt);
  }

  private isHidden(): boolean {
    const head = this.v1.copy(this.ctx.player.position);
    head.y += HEAD_HEIGHT;
    const c = this.sim.centroid;
    if (this.ctx.collision.occluded(head, c)) return true;
    const terrain = this.ctx.terrain;
    for (let k = 1; k <= 6; k++) {
      const t = k / 7;
      const y = lerp(head.y, c.y, t);
      if (terrain.heightAt(lerp(head.x, c.x, t), lerp(head.z, c.z, t)) > y + 0.15) return true;
    }
    return false;
  }

  private resetTimers(): void {
    const r = this.rng;
    this.loopIn = lerp(5, 10, r());
    this.dipIn = lerp(3, 7, r());
    this.hesitateIn = lerp(2.5, 7, r());
    this.loopTime = this.dipTime = this.hesitateTime = 0;
    this.weavePhase = r() * TAU;
    this.hiddenTime = this.visLift = this.lostTime = 0;
    this.stillTime = this.movingTime = 0;
    this.returnCooldown = this.visitCooldown = 0;
    this.liftKick = this.overfly = this.liftDelay = 0;
    this.interludeTime = 0;
    this.tumble = 0;
    this.free = false;
    this.settled = false;
    this.anchorTop = Number.NaN;
    this.burst.set(0, 0, 0);
    this.holdAnchor = null;
    this.holdAttached = false;
  }

  private pair(range: readonly [number, number]): number {
    return lerp(range[0], range[1], clamp01(this.temperament));
  }

  private between(range: readonly [number, number]): number {
    return lerp(range[0], range[1], this.rng());
  }

  private setBase(state: ClothState): void {
    this.baseState = state;
    this.publish();
  }

  /**
   * Public state = REACTING while a reaction plays over the base state — except while snagged:
   * a pinned cloth that flinches is still CAUGHT (and must not sound as if it had been released).
   */
  private publish(): void {
    if (this.silent) return;
    this.machine.set(this.reaction && this.baseState !== 'CAUGHT' ? 'REACTING' : this.baseState);
  }

  // =============================================================== command

  private resetCommand(): void {
    this.cmdX = this.cp.x;
    this.cmdZ = this.cp.z;
    this.cmdAbs = false;
    this.cmdHeight = 1.5;
    this.cmdSpeed = 0;
    this.cmdAccel = 2;
    this.cmdWeave = 0;
    this.cmdBob = 0;
    this.cmdSlow = 2.5;
    this.cmdFace = Number.NaN;
    this.cmdRise = 2.2;
    this.cmdVis = 0;
    const m = this.mod;
    m.flutter = m.wind = m.hold = m.spread = m.trail = 1;
    m.gravity = m.stiffness = m.curl = m.drag = 0;
    this.burst.set(0, 0, 0);
  }

  /** Loads the flight character of the current base state into the command. */
  private fly(x: number, z: number): void {
    const ch = STATE_CHARACTER[this.baseState];
    this.cmdX = x;
    this.cmdZ = z;
    this.cmdSpeed = ch.speed;
    this.cmdAccel = ch.accel;
    this.cmdWeave = ch.weave;
    this.cmdBob = ch.bob;
    this.cmdHeight = ch.height;
  }

  private headingToPlayer(): number {
    const pp = this.ctx.player.position;
    return Math.atan2(pp.x - this.cp.x, pp.z - this.cp.z);
  }

  // ================================================================== idle

  private updateIdle(): void {
    this.setBase('DRIFTING');
    const t = this.time;
    this.fly(this.idleAnchor.x + Math.sin(t * 0.13) * 6, this.idleAnchor.z + Math.cos(t * 0.17 + 1) * 6);
    this.cmdSpeed *= 0.6;
  }

  // ================================================================ travel

  private hopLength(): number {
    return this.pair(CLOTH_TUNING.hopLength) * lerp(0.8, 1.25, this.rng());
  }

  private travelStyle(beat: ClothBeat): TravelStyle {
    return beat.travel ?? 'lead';
  }

  private beginTravel(gusty: boolean): void {
    const beat = this.currentBeat;
    if (!beat) {
      this.phase = 'idle';
      return;
    }
    const style = this.travelStyle(beat);
    this.phase = 'travel';
    this.phaseTime = 0;
    this.free = false;
    this.settled = false;
    this.perchMode = 'land';
    this.sim.unpinAll();
    this.setBase(TRAVEL_STATE[style === 'rush' && this.rushSpent ? 'lead' : style]);
    this.hopLeft = this.hopLength();
    this.approachPoint(beat, this.v1);
    this.legLength = hyp(this.v1.x - this.cp.x, this.v1.z - this.cp.z);
    this.progressRef = this.legLength;
    this.stuckTime = this.stuckTimer = 0;
    this.overfly = 0;
    this.interludeTime = 0;
    this.chanceTimer = 1;
    if (gusty) this.liftKick = 1.1;
  }

  /** Where the carrier heads for a beat (absolute world position). */
  private approachPoint(beat: ClothBeat, out: THREE.Vector3): THREE.Vector3 {
    const b = beat.position;
    if (beat.kind === 'circle' || beat.kind === 'investigate') {
      const r = beat.circleRadius ?? 2.5;
      let dx = this.cp.x - b.x;
      let dz = this.cp.z - b.z;
      const d = hyp(dx, dz);
      if (d < 0.001) {
        dx = 1;
        dz = 0;
      } else {
        dx /= d;
        dz /= d;
      }
      return out.set(b.x + dx * r, b.y, b.z + dz * r);
    }
    if (beat.kind === 'companion') return this.companionPoint(out, b);
    return out.copy(b);
  }

  /** A spot beside and slightly ahead of the player. `toward` biases "ahead" to the route. */
  private companionPoint(out: THREE.Vector3, toward: THREE.Vector3 | null): THREE.Vector3 {
    const player = this.ctx.player;
    const pp = player.position;
    let fx = Math.sin(player.heading);
    let fz = Math.cos(player.heading);
    if (toward) {
      const dx = toward.x - pp.x;
      const dz = toward.z - pp.z;
      const d = hyp(dx, dz);
      if (d > 3) {
        fx = lerp(fx, dx / d, 0.6);
        fz = lerp(fz, dz / d, 0.6);
        const n = hyp(fx, fz) || 1;
        fx /= n;
        fz /= n;
      }
    }
    if (this.playerSpeed < 0.3) {
      // the player has stopped: idle slowly around them instead of holding formation
      const a = this.time * 0.22 * this.companionSide + this.weavePhase;
      return out.set(pp.x + Math.sin(a) * 3, pp.y + 1.9, pp.z + Math.cos(a) * 3);
    }
    const side = this.companionSide;
    return out.set(pp.x + fx * 1.7 + fz * 2.1 * side, pp.y + 1.9, pp.z + fz * 1.7 - fx * 2.1 * side);
  }

  private pickCompanionSide(): void {
    const player = this.ctx.player;
    const fx = Math.sin(player.heading);
    const fz = Math.cos(player.heading);
    const dx = this.cp.x - player.position.x;
    const dz = this.cp.z - player.position.z;
    this.companionSide = dx * fz - dz * fx >= 0 ? 1 : -1;
  }

  private updateTravel(dt: number): void {
    const beat = this.currentBeat;
    if (!beat) {
      this.phase = 'idle';
      return;
    }
    const style = this.travelStyle(beat);
    const target = this.approachPoint(beat, this.v1);
    const pp = this.ctx.player.position;
    const dist = hyp(target.x - this.cp.x, target.z - this.cp.z);
    const playerToTarget = hyp(target.x - pp.x, target.z - pp.z);
    const ahead = dist < playerToTarget - 1;
    const toCompanion = beat.kind === 'companion';

    // the wind is still gathering under it: rise first, then go
    if (this.liftDelay > 0) {
      this.liftDelay -= dt;
      this.fly(this.cp.x, this.cp.z);
      this.cmdSpeed = 0;
      this.cmdHeight = Math.max(1.2, STATE_CHARACTER[this.baseState].height * 0.6);
      this.mod.flutter = 1.5;
      return;
    }

    // ---- quiet companion interlude (§8.8)
    if (this.interludeTime > 0) {
      this.interludeTime -= dt;
      const point = this.companionPoint(this.v2, beat.position);
      this.fly(point.x, point.z);
      this.cmdSpeed = Math.max(2.4, this.playerSpeed * 1.15 + 1.2);
      this.cmdSlow = 1.6;
      if (this.interludeTime <= 0 || this.stillTime > 2 || dist < 14) {
        this.interludeTime = 0;
        this.setBase(TRAVEL_STATE[style === 'rush' ? 'lead' : style]);
        this.ctx.wind.triggerGust(0.2, 1.6, Math.atan2(target.x - this.cp.x, target.z - this.cp.z));
        this.liftKick = 0.8;
      }
      return;
    }

    // ---- arrival
    const arriveRadius = beat.kind === 'caught' ? 0.9 : toCompanion ? 2.6 : 1.3;
    if (dist < arriveRadius && Math.abs(this.cp.y - target.y) < 1.5) {
      this.arrive(beat);
      return;
    }

    // ---- fair navigation (§8.10): stop and wait rather than leave the player behind
    if (this.playerActive && !toCompanion && ahead) {
      const rushing = this.baseState === 'RUSHING';
      const pauseGap = Math.min(this.pair(CLOTH_TUNING.pauseGap), CLOTH_TUNING.maxLead);
      let wantsPause = rushing ? this.gap > CLOTH_TUNING.rushMaxLead && dist > 10 : dist > 7 && this.gap > pauseGap;
      if (!rushing && !wantsPause && this.hopLeft <= 0 && dist > 9) {
        // end of a hop. If the player has dropped back it waits for them; if they are right behind,
        // it sometimes still stops for a moment to look back — less often as it grows confident.
        const fallenBack = this.gap > this.pair(CLOTH_TUNING.resumeRadius) + 2;
        if (fallenBack || this.rng() < this.pair(CLOTH_TUNING.lookBackChance)) wantsPause = true;
        else this.hopLeft = this.hopLength();
      }
      if (wantsPause) {
        if (rushing) this.rushSpent = true;
        this.beginPause(false);
        return;
      }
    }

    const ch = STATE_CHARACTER[this.baseState];
    this.fly(target.x, target.z);
    let speed = ch.speed * lerp(0.92, 1.08, this.temperament);
    const comfort = this.pair(CLOTH_TUNING.comfortGap);
    const pauseAt = this.pair(CLOTH_TUNING.pauseGap);

    if (this.baseState === 'LEADING') {
      if (!ahead) speed = Math.max(speed * 1.35, this.playerSpeed * 1.35 + 1);
      else if (this.gap < CLOTH_TUNING.closeGap) speed = Math.max(speed, this.playerSpeed * 1.22 + 0.4);
      else speed *= lerp(1, 0.6, smoothstep(comfort, pauseAt, this.gap));
    } else if (this.baseState === 'DRIFTING') {
      if (!ahead || this.gap < 4) speed = Math.max(speed, Math.min(this.playerSpeed * 1.05, PLAYER_SPEED.walk * 1.25));
      else speed *= lerp(1, 0.7, smoothstep(comfort, pauseAt, this.gap));
    }
    speed *= 1 + 0.3 * this.gust;

    const meander = this.baseState !== 'RUSHING';
    if (meander) {
      // hesitation — the less confident it is, the more often it falters mid-flight
      this.hesitateIn -= dt;
      if (this.hesitateIn <= 0) {
        this.hesitateIn = lerp(3, 8, this.rng());
        if (this.rng() > this.temperament * 0.9 + 0.15) this.hesitateTime = lerp(0.5, 1.1, this.rng());
      }
      if (this.hesitateTime > 0) {
        this.hesitateTime -= dt;
        speed *= 0.3;
      }
      // dips toward the ground
      this.dipIn -= dt;
      if (this.dipIn <= 0 && dist > 9) {
        this.dipIn = lerp(4, 8.5, this.rng());
        this.dipTime = 1.4;
      }
      // loops (leading only): a full turn on itself, never a straight line
      this.loopIn -= dt;
      if (this.loopIn <= 0) {
        this.loopIn = lerp(4, 8.5, this.rng());
        if (this.baseState === 'LEADING' && dist > 13 && ahead) this.loopTime = 1.9;
      }
    }

    this.cmdSpeed = speed;
    this.cmdWeave = ch.weave * lerp(1.25, 0.8, this.temperament);
    this.cmdRise = this.baseState === 'RUSHING' ? 4 : 2.2;

    // height: free flight far out, easing onto the beat's own height as it closes in
    let height = ch.height * lerp(0.82, 1.12, this.temperament);
    if (this.dipTime > 0) {
      this.dipTime -= dt;
      height -= (height - 0.95) * Math.sin(Math.PI * clamp01(1 - this.dipTime / 1.4));
    }
    height += this.overfly;
    const k = smoothstep(1.5, 7.5, dist);
    this.cmdAbs = true;
    this.cmdY = lerp(target.y + 0.25, this.ground + height, k);
    this.cmdBob = ch.bob * k;
    this.cmdVis = CLOTH_TUNING.hiddenLift * 0.5 * k;
    this.cmdSlow = this.baseState === 'RUSHING' ? 4 : 2.5;

    this.hopLeft -= hyp(this.cv.x, this.cv.z) * dt;

    // stuck against something: climb over it
    this.stuckTimer += dt;
    if (this.stuckTimer >= 1) {
      this.stuckTimer = 0;
      if (dist > this.progressRef - 0.35 && speed > 1) this.stuckTime += 1;
      else this.stuckTime = Math.max(0, this.stuckTime - 1);
      this.progressRef = dist;
    }
    this.overfly = damp(this.overfly, smoothstep(2, 5, this.stuckTime) * 14, 1.5, dt);

    // ---- maybe drop back and float alongside for a while
    if (this.baseState === 'LEADING' && !this.interludeUsed && this.legLength > 28 && this.phaseTime > 5) {
      this.chanceTimer -= dt;
      if (this.chanceTimer <= 0) {
        this.chanceTimer = 1;
        const close = this.gap < 8 && ahead && this.playerSpeed > 2 && dist > 18;
        if (close && this.rng() < CLOTH_TUNING.interludeChance) {
          this.interludeUsed = true;
          this.interludeTime = lerp(6, 10, this.rng());
          this.pickCompanionSide();
          this.setBase('COMPANION');
        }
      }
    }
  }

  // ================================================================= pause

  private beginPause(returned: boolean): void {
    this.phase = 'pause';
    this.phaseTime = 0;
    this.setBase('WAITING');
    this.free = false;
    this.settled = false;
    this.anchor.copy(this.cp);
    this.anchorTop = Number.NaN;
    this.restAfter = this.between(CLOTH_TUNING.restAfter);
    this.pauseMin = lerp(1.2, 2.6, this.rng());
    this.tease = !returned && this.rng() < this.pair(CLOTH_TUNING.teaseChance);
    this.resumeRadius = this.pair(CLOTH_TUNING.resumeRadius) + lerp(-0.8, 0.8, this.rng());
    this.stillDelay = this.between(CLOTH_TUNING.stillDelay);
    this.visitRoll = this.rng() < CLOTH_TUNING.visitChance;
    this.lostDelay = this.between(CLOTH_TUNING.lostDelay);
    if (returned) this.findLandmark();
  }

  /** §8.5 step 5: prefer to wait above something the player can pick out. */
  private findLandmark(): void {
    const colliders = this.ctx.collision.colliders;
    const pp = this.ctx.player.position;
    let best = 81;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      if (c.top === undefined) continue;
      const dx = c.x - this.cp.x;
      const dz = c.z - this.cp.z;
      const d2 = dx * dx + dz * dz;
      if (d2 >= best) continue;
      const rise = c.top - this.ctx.terrain.heightAt(c.x, c.z);
      if (rise < 0.4 || rise > 4.5) continue;
      const dp = hyp(c.x - pp.x, c.z - pp.z);
      if (dp < 5 || dp > 17) continue;
      best = d2;
      this.anchor.set(c.x, c.top, c.z);
      this.anchorTop = c.top;
    }
  }

  private updatePause(_dt: number): void {
    const beat = this.currentBeat;
    const pp = this.ctx.player.position;
    const t = this.time;

    if (this.settled) {
      // on the ground, draped — RESTING. Something hid it for too long: lift back into view.
      this.free = true;
      if (this.hiddenTime > CLOTH_TUNING.hiddenGrace + 2) {
        this.settled = false;
        this.free = false;
        this.setBase('WAITING');
        this.restAfter = this.phaseTime + this.between(CLOTH_TUNING.restAfter);
        this.ctx.wind.triggerGust(0.25, 1.8);
        this.liftKick = 0.8;
      }
    } else {
      // hover in place, turned toward the player, leaning a little their way
      const lx = pp.x - this.anchor.x;
      const lz = pp.z - this.anchor.z;
      const ld = hyp(lx, lz) || 1;
      const lean = 0.9 + this.visLift * 5;
      this.fly(
        this.anchor.x + (lx / ld) * lean + Math.sin(t * 0.5 + this.weavePhase) * 0.6,
        this.anchor.z + (lz / ld) * lean + Math.sin(t * 0.83 + this.weavePhase) * 0.45,
      );
      this.cmdFace = this.headingToPlayer();
      this.cmdSlow = 1.2;
      this.cmdVis = CLOTH_TUNING.hiddenLift;
      if (!Number.isNaN(this.anchorTop)) {
        this.cmdAbs = true;
        this.cmdY = this.anchorTop + 0.8;
      }
      if (this.phaseTime > this.restAfter && this.hiddenTime < 0.5 && Number.isNaN(this.anchorTop)) {
        this.settled = true;
        this.free = true;
        this.setBase('RESTING');
      }
    }

    if (!this.playerActive) return;

    // resume when the player has come close, or has simply walked on past
    let passed = false;
    if (beat) {
      const target = this.approachPoint(beat, this.v1);
      const dist = hyp(target.x - this.cp.x, target.z - this.cp.z);
      passed = hyp(target.x - pp.x, target.z - pp.z) < dist - 1.5;
    }
    if ((this.gap < this.resumeRadius || passed) && this.phaseTime > this.pauseMin) {
      this.resumeTravel(this.tease && !passed);
      return;
    }

    // §8.7: the player has stopped — sometimes float over and keep them company
    if (
      this.visitRoll &&
      this.visitCooldown <= 0 &&
      this.phaseTime > 4 &&
      this.stillTime > this.stillDelay &&
      this.gap > CLOTH_TUNING.visitRange[0] &&
      this.gap < CLOTH_TUNING.visitRange[1]
    ) {
      this.beginVisit();
      return;
    }

    // §8.5: the player is lost
    if (this.lostTime > this.lostDelay && this.returnCooldown <= 0) this.beginNotice();
  }

  private resumeTravel(tease: boolean): void {
    const beat = this.currentBeat;
    const wasSettled = this.settled;
    let heading: number | undefined;
    if (beat) heading = Math.atan2(beat.position.x - this.cp.x, beat.position.z - this.cp.z);
    // a real wait ends with a proper gust; a brief look-back only needs a breath of air
    const waited = smoothstep(2, 6, this.phaseTime);
    this.ctx.wind.triggerGust(lerp(0.14, lerp(0.25, 0.4, this.temperament), waited), 1.8, heading);
    this.beginTravel(true);
    this.liftDelay = wasSettled ? 0.75 : 0.35;
    // "if the player approaches, it may drift a little further" — a short hop, then it settles again
    if (tease) this.hopLeft = lerp(4, 7, this.rng());
  }

  // ============================================================ lost player

  private beginNotice(): void {
    this.phase = 'notice';
    this.phaseTime = 0;
    this.sim.unpinAll();
    this.free = false;
    this.settled = false;
    this.returnOrigin.copy(this.cp);
    this.noticeY = Math.max(this.cp.y, this.ground + 1.2) + 2.2;
    this.setBase('REACTING');
  }

  private updateNotice(): void {
    // steps 1–2: it has stopped; it rises, turns toward the player and shivers
    this.fly(this.returnOrigin.x, this.returnOrigin.z);
    this.cmdAbs = true;
    this.cmdY = this.noticeY;
    this.cmdFace = this.headingToPlayer();
    this.cmdSlow = 1;
    this.mod.flutter = 1.7;
    if (this.phaseTime > 1.5) {
      // step 3: a new gust, blowing from the route toward the player
      this.ctx.wind.triggerGust(0.5, 3, this.headingToPlayer());
      this.phase = 'return';
      this.phaseTime = 0;
      this.setBase('RETURNING');
    }
  }

  private updateReturn(): void {
    // step 4: it comes back from the direction of the route …
    const pp = this.ctx.player.position;
    let nx = this.returnOrigin.x - pp.x;
    let nz = this.returnOrigin.z - pp.z;
    const n = hyp(nx, nz) || 1;
    nx /= n;
    nz /= n;
    const stand = Math.min(CLOTH_TUNING.returnStandOff, n * 0.6);
    const sx = pp.x + nx * stand;
    const sz = pp.z + nz * stand;
    this.fly(sx, sz);
    this.cmdSpeed = Math.max(this.cmdSpeed, this.playerSpeed + 2.8);
    this.cmdVis = CLOTH_TUNING.hiddenLift * 0.7;
    const d = hyp(sx - this.cp.x, sz - this.cp.z);
    if (d < 2.2 || this.gap < stand * 0.85 || this.phaseTime > 40) {
      // … step 5: and waits somewhere visible. It does not nag: a long cooldown follows.
      this.returnCooldown = CLOTH_TUNING.returnCooldown;
      this.lostTime = 0;
      this.beginPause(true);
    }
  }

  // ================================================================= visit

  private beginVisit(): void {
    this.phase = 'visit';
    this.phaseTime = 0;
    this.sim.unpinAll();
    this.free = false;
    this.settled = false;
    this.visitCooldown = CLOTH_TUNING.visitCooldown;
    this.pickCompanionSide();
    this.setBase('COMPANION');
    this.ctx.wind.triggerGust(0.2, 1.6, this.headingToPlayer());
    this.liftKick = 0.7;
  }

  private updateVisit(dt: number): void {
    const pp = this.ctx.player.position;
    let nx = this.cp.x - pp.x;
    let nz = this.cp.z - pp.z;
    const n = hyp(nx, nz) || 1;
    nx /= n;
    nz /= n;
    // settle a few metres away and idle slowly around the player
    const turn = 0.16 * this.companionSide * dt;
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    const rx = nx * cos + nz * sin;
    const rz = nz * cos - nx * sin;
    this.fly(pp.x + rx * 3.1, pp.z + rz * 3.1);
    this.cmdSpeed = n > 6 ? 2.8 : 1.4;
    this.cmdHeight = 1.7;
    this.cmdFace = this.headingToPlayer();
    this.cmdSlow = 2;
    this.cmdVis = CLOTH_TUNING.hiddenLift * 0.5;
    const moved = this.movingTime > 0.7 && this.playerSpeed > 1;
    if (moved || this.phaseTime > 26) {
      // the player walks again (or it has lingered long enough): back to showing the way
      this.beginTravel(true);
    }
  }

  // ================================================================== held

  private holdState(): ClothState {
    return this.holdAnchor instanceof THREE.Vector3 ? 'REVEALING' : 'COMPANION';
  }

  private readHoldAnchor(): void {
    const anchor = this.holdAnchor;
    if (!anchor) return;
    if (anchor instanceof THREE.Vector3) this.holdPoint.copy(anchor);
    else anchor.getWorldPosition(this.holdPoint);
  }

  private updateHeld(dt: number): void {
    this.readHoldAnchor();
    const point = this.holdPoint;

    if (!this.holdAttached) {
      // on its way: carried over by the gust, easing down onto the anchor
      this.free = false;
      const dist = hyp(point.x - this.cp.x, point.z - this.cp.z);
      if (dist > 4) this.setBase('RETURNING');
      const ch = STATE_CHARACTER[this.baseState];
      this.fly(point.x, point.z);
      this.cmdSpeed = Math.max(STATE_CHARACTER.RETURNING.speed * Math.min(1, 0.35 + dist / 8), this.playerSpeed + 2.5);
      const k = smoothstep(1.5, 7, dist);
      this.cmdAbs = true;
      this.cmdY = lerp(point.y + 0.12, this.ground + ch.height, k);
      this.cmdBob = ch.bob * k;
      this.cmdWeave = ch.weave * k;
      this.cmdSlow = 1.2;
      this.cmdRise = 3;
      this.cmdVis = CLOTH_TUNING.hiddenLift * 0.5 * k;
      if (this.cp.distanceTo(point) < 0.9) {
        this.holdAttached = true;
        this.holdBlend = 0;
        this.sim.particle(PIN_HEAD, this.pinFrom);
        this.holdLast.copy(point);
        this.setBase(this.holdState());
        this.free = true;
      }
      return;
    }

    // attached: the middle of the leading edge is gathered at the anchor, everything else is fabric
    this.free = true;
    if (this.holdLast.distanceToSquared(point) > 16) {
      // the anchor was teleported (a cut): follow it with a hard reset rather than a 30 m streak
      this.sim.reset(point, this.heading + Math.PI);
      this.holdBlend = 1;
    }
    this.holdLast.copy(point);
    this.holdBlend += dt;
    if (this.shroud && !this.shroudLed) {
      this.sim.unpinAll();
      this.mod.gravity = 1;
      this.mod.wind = 0.55;
      this.mod.flutter = 0.8;
      return;
    }
    const k = easeOutCubic(clamp01(this.holdBlend / 0.35));
    const grip = this.v2.copy(this.pinFrom).lerp(point, k);
    this.sim.pin(0, PIN_HEAD, grip, true);
    this.sim.pin(1, PIN_HEAD_A, grip, false, 70);
    this.sim.pin(2, PIN_HEAD_B, grip, false, 70);
    if (this.baseState === 'COMPANION') {
      // carried: hangs from the hands and trails behind the walk instead of floating
      this.mod.gravity = 2.5;
      this.mod.wind = 1.3;
    }
  }

  private releaseHold(): void {
    if (this.holdAttached) this.sim.head(this.cp);
    this.sim.unpinAll();
    this.free = false;
    this.holdAttached = false;
    this.cv.set(this.windHere.x * 0.25, 0, this.windHere.z * 0.25);
    this.ctx.wind.triggerGust(0.3, 2);
    if (this.holdFromDone) {
      this.phase = 'done';
      this.phaseTime = 0;
      this.liftKick = 1;
    } else if (this.currentBeat) {
      this.beginTravel(true);
    } else {
      this.phase = 'idle';
      this.idleAnchor.copy(this.cp);
    }
  }

  // ================================================================== beat

  private arrive(beat: ClothBeat): void {
    this.phase = 'beat';
    this.phaseTime = 0;
    if (!this.arrivedEmitted) {
      this.arrivedEmitted = true;
      this.beatTime = 0;
      this.ctx.events.emit('cloth:beat-arrived', { beat, index: this.beatIndex });
    }
    this.enterKind(beat, false);
  }

  private enterKind(beat: ClothBeat, instant: boolean): void {
    this.setBase(KIND_STATE[beat.kind]);
    this.lostDelay = this.between(CLOTH_TUNING.lostDelay);
    this.stillDelay = this.between(CLOTH_TUNING.stillDelay);
    this.visitRoll = this.rng() < CLOTH_TUNING.visitChance;
    switch (beat.kind) {
      case 'caught':
        this.sim.particle(PIN_CORNER, this.pinFrom);
        this.catchTime = instant ? 1 : 0;
        if (instant) {
          // already snagged (chapter start / restore): hold it from the first simulated step
          this.pinFrom.copy(beat.position);
          this.pinSnag(beat.position);
        }
        this.struggleIn = lerp(0.8, 2, this.rng());
        this.tugTime = 0;
        this.beaconIn = lerp(7, 12, this.rng());
        this.free = true;
        break;
      case 'rest':
      case 'wait':
        if (instant) {
          this.perchMode = 'sit';
          this.perchTimer = 0;
          this.nextLift = lerp(5, 9, this.rng());
          this.sim.pin(0, PIN_DRAPE, this.perchPoint(beat, this.v2), false, 9);
          this.free = true;
        } else {
          this.perchMode = 'land';
          this.perchTimer = 0;
          this.free = false;
        }
        break;
      case 'circle':
      case 'escape': {
        const b = beat.position;
        // keep turning the way it was already going
        const cross = (this.cp.x - b.x) * this.cv.z - (this.cp.z - b.z) * this.cv.x;
        this.orbitDir = Math.abs(cross) > 0.05 ? (cross > 0 ? -1 : 1) : this.rng() < 0.5 ? -1 : 1;
        this.free = false;
        break;
      }
      case 'investigate':
        this.investAngle = Math.atan2(this.cp.x - beat.position.x, this.cp.z - beat.position.z);
        this.investTimer = lerp(1.5, 3, this.rng());
        this.nosing = false;
        this.free = false;
        break;
      case 'hide':
        this.peekIn = lerp(4, 8, this.rng());
        this.peekTime = 0;
        this.free = false;
        break;
      case 'companion':
        this.pickCompanionSide();
        this.free = false;
        break;
      case 'reveal':
        this.free = false;
        break;
    }
  }

  private perchPoint(beat: ClothBeat, out: THREE.Vector3): THREE.Vector3 {
    return out.copy(beat.position).setY(beat.position.y + 0.1);
  }

  private updateBeat(dt: number, releasing: boolean): void {
    const beat = this.currentBeat;
    if (!beat) {
      this.phase = 'idle';
      return;
    }
    this.beatTime += dt;
    this.performKind(beat, dt, releasing);
    if (releasing) {
      this.mod.flutter *= 1.5;
      this.mod.wind *= 1.25;
      return;
    }
    if (!this.playerActive) return;

    // ---- release: player close AND hold elapsed AND story flag
    const pp = this.ctx.player.position;
    const b = beat.position;
    const c = this.sim.centroid;
    const toBeat = hyp(pp.x - b.x, pp.z - b.z);
    const toCloth = hyp(pp.x - c.x, pp.z - c.z);
    const radius = beat.releaseRadius ?? 6;
    const near = beat.kind === 'companion' ? toBeat < radius : Math.min(toBeat, toCloth) < radius;
    const flagOk = !beat.requiresFlag || this.ctx.story.getFlag(beat.requiresFlag);
    if (near && flagOk && this.beatTime >= (beat.hold ?? 1.5)) {
      this.startRelease(beat);
      return;
    }

    const waitsForPlayer = beat.kind === 'rest' || beat.kind === 'wait' || beat.kind === 'investigate' || beat.kind === 'circle' || beat.kind === 'reveal';
    if (!waitsForPlayer) return;

    if (
      beat.kind === 'wait' &&
      this.visitRoll &&
      this.visitCooldown <= 0 &&
      this.stillTime > this.stillDelay &&
      this.gap > Math.max(CLOTH_TUNING.visitRange[0], radius + 3) &&
      this.gap < CLOTH_TUNING.visitRange[1]
    ) {
      this.beginVisit();
      return;
    }
    if (this.lostTime > this.lostDelay && this.returnCooldown <= 0) this.beginNotice();
  }

  private performKind(beat: ClothBeat, dt: number, releasing: boolean): void {
    switch (beat.kind) {
      case 'caught':
        this.performCaught(beat, dt, releasing);
        break;
      case 'rest':
        this.performPerch(beat, dt, false, releasing);
        break;
      case 'wait':
        this.performPerch(beat, dt, true, releasing);
        break;
      case 'circle':
        this.performCircle(beat);
        break;
      case 'investigate':
        this.performInvestigate(beat, dt);
        break;
      case 'reveal':
        this.performReveal(beat);
        break;
      case 'hide':
        this.performHide(beat, dt);
        break;
      case 'escape':
        this.performEscape(beat);
        break;
      case 'companion':
        this.performCompanion(beat.position);
        break;
    }
  }

  /** One corner held hard, its two neighbours gathered to the same point so the load is shared (a knot, not a spike). */
  private pinSnag(point: THREE.Vector3): void {
    this.sim.pin(0, PIN_CORNER, point, true);
    this.sim.pin(1, PIN_BUNCH_A, point, false, 70);
    this.sim.pin(2, PIN_BUNCH_B, point, false, 70);
  }

  /** §8.3 — snagged by one corner, fighting the wind; harder in gusts and when someone comes near. */
  private performCaught(beat: ClothBeat, dt: number, releasing: boolean): void {
    this.free = true;
    this.catchTime += dt;
    const k = easeOutCubic(clamp01(this.catchTime / 0.4));
    const snag = this.v2.copy(this.pinFrom).lerp(beat.position, k);
    this.pinSnag(snag);

    const near = this.gap < (beat.releaseRadius ?? 6) + 8 ? 0.5 : 0;
    const agitation = near + this.gust * 1.2 + (releasing ? 1.2 : 0);
    this.struggleIn -= dt * (1 + agitation);
    if (this.struggleIn <= 0) {
      this.struggleIn = lerp(1.2, 3.2, this.rng());
      this.tugDuration = lerp(0.35, 0.7, this.rng());
      this.tugTime = this.tugDuration;
      this.tugAngle = this.rng() * TAU;
    }
    if (this.tugTime > 0) {
      this.tugTime -= dt;
      const p = Math.sin(Math.PI * clamp01(1 - this.tugTime / this.tugDuration));
      // tugs scale with the air that is there to pull: in dead air it only stirs
      const power = Math.min(9, 0.6 + 4.5 * agitation + 9 * this.ctx.wind.strength) * p;
      this.burst.set(Math.sin(this.tugAngle) * power, 0.55 * power, Math.cos(this.tugAngle) * power);
    }
    this.mod.flutter = 1 + 0.35 * agitation;

    // far-off player: now and then a gust makes it whip, so it can be found (§8.4)
    if (!releasing && this.playerActive && this.gap > 30) {
      this.beaconIn -= dt;
      if (this.beaconIn <= 0) {
        this.beaconIn = lerp(8, 13, this.rng());
        this.ctx.wind.triggerGust(0.3, 2.2);
      }
    }
  }

  /**
   * §8.1 — draped over its perch. `rest` lies still; `wait` now and then lifts off, turns toward
   * the player and settles again. Either one rises into view if something hides it for too long.
   */
  private performPerch(beat: ClothBeat, dt: number, beckon: boolean, releasing: boolean): void {
    const perch = this.perchPoint(beat, this.v2);
    const kindState = KIND_STATE[beat.kind];
    this.perchTimer += dt;

    if (this.perchMode === 'land') {
      this.free = false;
      this.fly(perch.x, perch.z);
      this.cmdAbs = true;
      this.cmdY = perch.y + 0.15;
      this.cmdSpeed = 1.6;
      this.cmdSlow = 1.4;
      this.cmdWeave = 0;
      this.cmdBob = 0;
      const d = this.cp.distanceTo(perch);
      if (d < 0.5 || this.perchTimer > 4) {
        this.perchMode = 'sit';
        this.perchTimer = 0;
        this.nextLift = lerp(5, 9, this.rng());
        this.sim.pin(0, PIN_DRAPE, perch, false, 9);
        this.free = true;
        this.setBase(kindState);
      }
      return;
    }

    if (this.perchMode === 'sit') {
      this.free = true;
      this.sim.pin(0, PIN_DRAPE, perch, false, 9);
      if (beckon) this.mod.gravity = 2.5; // hangs from the perch rather than streaming flat
      const radius = beat.releaseRadius ?? 6;
      const hidden = this.hiddenTime > CLOTH_TUNING.hiddenGrace + 1.5 && this.gap > radius;
      const beckons = beckon && this.playerActive && this.gap > radius + 3 && this.perchTimer > this.nextLift;
      if (releasing || hidden || beckons) {
        this.perchMode = 'lift';
        this.perchTimer = 0;
        this.liftTimer = hidden ? 3.5 : lerp(1.8, 2.8, this.rng());
        this.sim.unpin(0);
        this.free = false;
        this.setBase('WAITING');
        if (!releasing && beckons) this.ctx.wind.triggerGust(0.15, 1.5);
      }
      return;
    }

    // lift: hovering just above the perch, leaning toward the player
    this.free = false;
    const pp = this.ctx.player.position;
    const lx = pp.x - perch.x;
    const lz = pp.z - perch.z;
    const ld = hyp(lx, lz) || 1;
    this.fly(perch.x + (lx / ld) * 0.9, perch.z + (lz / ld) * 0.9);
    this.cmdAbs = true;
    this.cmdY = perch.y + (releasing ? 0.7 : 1.25);
    this.cmdVis = CLOTH_TUNING.hiddenLift;
    this.cmdSpeed = 1.4;
    this.cmdSlow = 1;
    this.cmdFace = this.headingToPlayer();
    if (releasing) return;
    if (this.hiddenTime < 0.5) this.liftTimer -= dt;
    if (this.liftTimer <= 0) {
      this.perchMode = 'land';
      this.perchTimer = 0;
    }
  }

  /** §8.6 — orbiting a point of interest. */
  private performCircle(beat: ClothBeat): void {
    const b = beat.position;
    const r = (beat.circleRadius ?? 2.5) * (1 + 0.12 * Math.sin(this.time * 0.5));
    const ch = STATE_CHARACTER.CIRCLING;
    const speed = ch.speed * (0.85 + 0.25 * Math.sin(this.time * 0.23 + this.weavePhase));
    const here = Math.atan2(this.cp.x - b.x, this.cp.z - b.z);
    const aim = here + this.orbitDir * clamp((speed / Math.max(r, 0.5)) * 0.9, 0.3, 0.95);
    this.fly(b.x + Math.sin(aim) * r, b.z + Math.cos(aim) * r);
    this.cmdSpeed = speed;
    this.cmdSlow = 0.05;
    this.cmdAbs = true;
    this.cmdY = Math.max(b.y, this.ground + 1.2) + Math.sin(this.time * 0.6) * ch.bob;
    this.cmdBob = 0;
    this.cmdWeave = 0;
  }

  /** §8.6 — close, slow, attentive: hovers by the object, noses in, moves round to another side. */
  private performInvestigate(beat: ClothBeat, dt: number): void {
    const b = beat.position;
    const r = beat.circleRadius ?? 2.5;
    this.investTimer -= dt;
    if (this.investTimer <= 0) {
      this.nosing = !this.nosing;
      this.investTimer = this.nosing ? lerp(1.6, 2.8, this.rng()) : lerp(2.2, 4, this.rng());
      if (!this.nosing) this.investAngle += lerp(1.3, 2.5, this.rng()) * (this.rng() < 0.5 ? -1 : 1);
    }
    const reach = this.nosing ? Math.min(0.8, r * 0.4) : r;
    this.fly(b.x + Math.sin(this.investAngle) * reach, b.z + Math.cos(this.investAngle) * reach);
    this.cmdAbs = true;
    this.cmdY = Math.max(b.y + (this.nosing ? 0.15 : 0.6), this.ground + 0.6);
    this.cmdFace = Math.atan2(b.x - this.cp.x, b.z - this.cp.z);
    this.cmdSlow = 1.2;
    if (this.nosing) this.mod.flutter = 0.6;
  }

  /** Held high and open, turned toward the player, like a banner raised to show the way. */
  private performReveal(beat: ClothBeat): void {
    const b = beat.position;
    this.fly(b.x, b.z);
    this.cmdAbs = true;
    this.cmdY = b.y + 0.25 * Math.sin(this.time * 0.4);
    this.cmdFace = this.headingToPlayer();
    this.cmdSlow = 3;
    this.cmdWeave = 0;
  }

  /** Crumpled low behind its cover; peeks out now and then so it can still be found. */
  private performHide(beat: ClothBeat, dt: number): void {
    const b = beat.position;
    this.fly(b.x, b.z);
    this.peekIn -= dt;
    if (this.peekIn <= 0) {
      this.peekIn = lerp(5, 9, this.rng());
      this.peekTime = 1.4;
    }
    let peek = 0;
    if (this.peekTime > 0) {
      this.peekTime -= dt;
      peek = Math.sin(Math.PI * clamp01(1 - this.peekTime / 1.4)) * 1.5;
      this.mod.curl = -0.6;
      this.mod.spread = 2.4;
    }
    this.cmdAbs = true;
    this.cmdY = Math.max(b.y, this.ground + 0.4) + peek;
    this.cmdSlow = 1.5;
    this.cmdRise = 3.5;
  }

  /** Climbing away in a widening spiral. */
  private performEscape(beat: ClothBeat): void {
    const b = beat.position;
    const climb = Math.min(STATE_CHARACTER.ESCAPING.height, this.beatTime * 2.4);
    const r = 2 + Math.min(2.5, this.beatTime * 0.3);
    const here = Math.atan2(this.cp.x - b.x, this.cp.z - b.z);
    const aim = here + this.orbitDir * 0.8;
    this.fly(b.x + Math.sin(aim) * r, b.z + Math.cos(aim) * r);
    this.cmdSlow = 0.05;
    this.cmdAbs = true;
    this.cmdY = Math.max(b.y, this.ground + 1) + climb;
    this.cmdRise = 1.6;
  }

  /** §8.8 — floating beside / just ahead of the player. */
  private performCompanion(toward: THREE.Vector3 | null): void {
    const point = this.companionPoint(this.v2, toward);
    this.fly(point.x, point.z);
    this.cmdSpeed = Math.max(2.2, this.playerSpeed * 1.2 + 1);
    this.cmdSlow = 1.6;
    this.cmdHeight = 1.9;
    this.cmdVis = CLOTH_TUNING.hiddenLift * 0.5;
    if (this.playerSpeed < 0.3) this.cmdFace = this.headingToPlayer();
  }

  // =============================================================== release

  /** A release is always the wind's doing: a gust first, then the fabric lifts. */
  private startRelease(beat: ClothBeat): void {
    const next = this.beatIndex + 1 < this.beats.length ? this.beats[this.beatIndex + 1] : null;
    const style: TravelStyle = next ? this.travelStyle(next) : 'lead';
    const power = this.pair(CLOTH_TUNING.releaseGust[style]);
    const heading = next ? Math.atan2(next.position.x - this.cp.x, next.position.z - this.cp.z) : undefined;
    this.ctx.wind.triggerGust(power, style === 'rush' ? 3.4 : 2.2, heading);
    this.releaseDelay = style === 'rush' ? 0.7 : beat.kind === 'caught' ? 0.45 : 0.35;
    this.phase = 'releasing';
    this.phaseTime = 0;
  }

  private finishRelease(): void {
    const beat = this.currentBeat;
    if (!beat) return;
    const index = this.beatIndex;
    this.ctx.events.emit('cloth:beat-released', { beat, index });

    if (this.free) this.sim.head(this.cp);
    this.sim.unpinAll();
    this.free = false;
    this.cv.set(this.windHere.x * 0.25, 0, this.windHere.z * 0.25);

    if (index + 1 >= this.beats.length) {
      this.phase = 'done';
      this.phaseTime = 0;
      this.ctx.events.emit('cloth:route-complete', {});
      this.pickCompanionSide();
      return;
    }
    this.beatIndex = index + 1;
    this.arrivedEmitted = false;
    this.beatTime = 0;
    this.rushSpent = false;
    this.interludeUsed = false;
    this.beginTravel(true);
  }

  /** After the last beat: keep showing what it was showing, or simply stay with the player. */
  private updateDone(dt: number): void {
    const beat = this.currentBeat;
    if (beat && (beat.kind === 'reveal' || beat.kind === 'circle' || beat.kind === 'investigate' || beat.kind === 'hide' || beat.kind === 'escape')) {
      this.setBase(KIND_STATE[beat.kind]);
      this.performKind(beat, dt, false);
      return;
    }
    this.setBase('COMPANION');
    this.performCompanion(null);
  }

  // ============================================================== reaction

  private updateReaction(dt: number): void {
    const kind = this.reaction;
    if (!kind) return;
    this.reactTime += dt;
    const p = this.reactTime / REACTION_SECONDS[kind];
    if (p >= 1) {
      this.reaction = null;
      this.publish();
      return;
    }

    switch (kind) {
      case 'startle': {
        // flinch up and away
        let ax = this.cp.x - this.reactTarget.x;
        let az = this.cp.z - this.reactTarget.z;
        const d = hyp(ax, az) || 1;
        ax /= d;
        az /= d;
        const env = Math.sin(Math.PI * Math.min(1, p * 1.1));
        const snap = Math.max(0, 1 - p * 3.5);
        this.cmdX += ax * 2.4 * env;
        this.cmdZ += az * 2.4 * env;
        if (!this.cmdAbs) {
          this.cmdAbs = true;
          this.cmdY = this.ground + this.cmdHeight;
        }
        this.cmdY += 1.9 * env;
        this.cmdSpeed = Math.max(this.cmdSpeed, 6.5);
        this.cmdAccel = 6;
        this.cmdRise = 6;
        this.cmdSlow = 0.6;
        this.mod.flutter *= 2.1;
        this.burst.x += ax * 7 * snap;
        this.burst.y += 5 * snap;
        this.burst.z += az * 7 * snap;
        break;
      }
      case 'still': {
        // unusually calm: hangs where it is, almost motionless
        const calm = smoothstep(0, 0.12, p) * (1 - smoothstep(0.85, 1, p));
        this.cmdX = lerp(this.cmdX, this.reactOrigin.x, calm);
        this.cmdZ = lerp(this.cmdZ, this.reactOrigin.z, calm);
        if (!this.cmdAbs) {
          this.cmdAbs = true;
          this.cmdY = this.ground + this.cmdHeight;
        }
        this.cmdY = lerp(this.cmdY, this.reactOrigin.y, calm);
        this.cmdSpeed *= 1 - calm * 0.9;
        this.cmdWeave *= 1 - calm;
        this.cmdBob *= 1 - calm;
        this.cmdVis = 0;
        this.mod.flutter *= 1 - calm * 0.97;
        this.mod.wind *= 1 - calm * 0.95;
        this.mod.trail *= 1 - calm;
        this.mod.drag += 2.6 * calm;
        this.mod.gravity += 2 * calm;
        this.burst.multiplyScalar(1 - calm);
        break;
      }
      case 'joy': {
        // a quick rising spiral
        const a = p * TAU * 2 * this.reactSide;
        const r = 1.25 * Math.sin(Math.PI * p);
        this.cmdX = this.reactOrigin.x + Math.sin(a) * r;
        this.cmdZ = this.reactOrigin.z + Math.cos(a) * r;
        this.cmdAbs = true;
        this.cmdY = Math.max(this.reactOrigin.y, this.ground + 1.2) + 2.0 * Math.sin(Math.PI * Math.min(1, p * 1.05));
        this.cmdSpeed = 8;
        this.cmdAccel = 7;
        this.cmdRise = 5;
        this.cmdSlow = 0.4;
        this.cmdWeave = 0;
        this.mod.flutter *= 1.6;
        this.burst.y += 3 * Math.sin(Math.PI * p);
        break;
      }
      case 'attend': {
        // turns toward the thing and holds, leaning in
        let ax = this.reactTarget.x - this.reactOrigin.x;
        let az = this.reactTarget.z - this.reactOrigin.z;
        const d = hyp(ax, az) || 1;
        ax /= d;
        az /= d;
        const lean = Math.min(1.2, d * 0.4) * smoothstep(0, 0.25, p);
        this.cmdX = this.reactOrigin.x + ax * lean;
        this.cmdZ = this.reactOrigin.z + az * lean;
        if (!this.cmdAbs) {
          this.cmdAbs = true;
          this.cmdY = this.ground + this.cmdHeight;
        }
        this.cmdY = lerp(this.cmdY, Math.max(this.reactOrigin.y, this.ground + 1.1), 0.8);
        this.cmdSpeed = 2;
        this.cmdSlow = 1.2;
        this.cmdWeave = 0;
        this.cmdBob *= 0.3;
        this.cmdFace = Math.atan2(this.reactTarget.x - this.cp.x, this.reactTarget.z - this.cp.z);
        this.mod.flutter *= 0.45;
        this.mod.wind *= 0.6;
        this.mod.spread *= 1.2;
        // the free end streams away from what it is looking at
        this.burst.x -= ax * 2.2;
        this.burst.z -= az * 2.2;
        break;
      }
    }
  }

  // =============================================================== carrier

  private moveCarrier(dt: number): void {
    const cp = this.cp;
    const cv = this.cv;
    const t = this.time;
    const ch = STATE_CHARACTER[this.baseState];

    if (this.free) {
      // nothing holds the fabric: shadow it, so a later lift starts exactly where it lies
      this.sim.head(cp);
      cv.multiplyScalar(Math.exp(-6 * dt));
      this.turnRate = 0;
    } else {
      const dx = this.cmdX - cp.x;
      const dz = this.cmdZ - cp.z;
      const dist = hyp(dx, dz);
      let angle = Math.atan2(dx, dz);
      if (this.cmdWeave > 0) {
        const wave = Math.sin(t * 0.62 + this.weavePhase) * 0.7 + Math.sin(t * 1.17 + this.weavePhase * 2.3) * 0.3;
        angle += this.cmdWeave * wave * smoothstep(2.5, 11, dist);
      }
      let speed = this.cmdSpeed * Math.min(1, dist / Math.max(0.01, this.cmdSlow));
      let loopLift = 0;
      if (this.loopTime > 0) {
        // a full turn on itself, rising over the top
        this.loopTime -= dt;
        const p = clamp01(1 - this.loopTime / 1.9);
        angle += TAU * easeInOutSine(p);
        speed = Math.max(speed, 3.6);
        loopLift = Math.sin(Math.PI * p) * 1.3;
      }
      const k = 1 - Math.exp(-this.cmdAccel * dt);
      cv.x += (Math.sin(angle) * speed - cv.x) * k;
      cv.z += (Math.cos(angle) * speed - cv.z) * k;
      cp.x += cv.x * dt;
      cp.z += cv.z * dt;

      const floor = this.avoidObstacles();
      this.ground = this.ctx.terrain.heightAt(cp.x, cp.z);
      let targetY = this.cmdAbs ? this.cmdY : this.ground + this.cmdHeight;
      if (this.cmdBob > 0) targetY += this.cmdBob * (Math.sin(t * 0.9 + this.weavePhase) * 0.6 + Math.sin(t * 0.37 + 1.3) * 0.4);
      targetY += loopLift + this.liftKick + this.visLift * this.cmdVis;
      targetY = Math.max(targetY, this.ground + 0.4, floor);
      const y0 = cp.y;
      cp.y = damp(cp.y, targetY, this.cmdRise, dt);
      if (cp.y < this.ground + 0.3) cp.y = this.ground + 0.3;
      cv.y = (cp.y - y0) / dt;

      const horizontal = hyp(cv.x, cv.z);
      const previous = this.heading;
      if (horizontal > 0.6) this.heading = dampAngle(this.heading, Math.atan2(cv.x, cv.z), 6, dt);
      else if (!Number.isNaN(this.cmdFace)) this.heading = dampAngle(this.heading, this.cmdFace, 2.5, dt);
      const turned = horizontal > 0.6 ? angleDelta(previous, this.heading) / dt : 0;
      this.turnRate = damp(this.turnRate, turned, 4, dt);
    }

    // the leading edge: across the direction of travel, banking into turns, rolling as it wanders
    if (ch.spin > 0 && !this.free) {
      this.tumble += dt * ch.spin; // the edge keeps rolling over: twists travel down the streamer
    } else {
      const settle = Math.round(this.tumble / Math.PI) * Math.PI;
      this.tumble = damp(this.tumble, settle, 2, dt);
    }
    const wander = Math.sin(t * 0.7 + this.weavePhase) * 0.6 + Math.sin(t * 1.9 + 0.4) * 0.4;
    const roll = this.tumble + ch.roll * wander + clamp(-this.turnRate * 0.35, -0.7, 0.7);
    const sideX = Math.cos(this.heading);
    const sideZ = -Math.sin(this.heading);
    const cr = Math.cos(roll);
    const carrier = this.sim.carrier;
    carrier.position.copy(cp);
    carrier.right.set(sideX * cr, Math.sin(roll), sideZ * cr);
  }

  /**
   * Keeps the carrier out of solid things. Low obstacles are flown over (returns the height to
   * clear), tall ones are slid around. The obstacle the cloth is heading for is ignored.
   */
  private avoidObstacles(): number {
    const colliders = this.ctx.collision.colliders;
    const cp = this.cp;
    const cv = this.cv;
    const margin = 0.8;
    let floor = -Infinity;
    for (let i = 0; i < colliders.length; i++) {
      const c = colliders[i];
      const dx = cp.x - c.x;
      const dz = cp.z - c.z;
      if (c.kind === 'circle') {
        const r = (c.radius ?? 0.5) + margin;
        const d2 = dx * dx + dz * dz;
        if (d2 >= r * r) continue;
        const tx = this.cmdX - c.x;
        const tz = this.cmdZ - c.z;
        if (tx * tx + tz * tz < r * r) continue; // it is meant to go there
        const top = c.top ?? this.ctx.terrain.heightAt(c.x, c.z) + 3;
        if (cp.y > top + 0.5) continue;
        if (top - cp.y < 2.5) {
          floor = Math.max(floor, top + 0.9);
          continue;
        }
        const d = Math.sqrt(d2) || 0.001;
        const nx = dx / d;
        const nz = dz / d;
        cp.x = c.x + nx * r;
        cp.z = c.z + nz * r;
        const into = cv.x * nx + cv.z * nz;
        if (into < 0) {
          cv.x -= nx * into;
          cv.z -= nz * into;
        }
      } else {
        const hx = (c.halfX ?? 0.5) + margin;
        const hz = (c.halfZ ?? 0.5) + margin;
        const rot = c.rotation ?? 0;
        const cos = Math.cos(rot);
        const sin = Math.sin(rot);
        const lx = dx * cos - dz * sin;
        const lz = dx * sin + dz * cos;
        if (Math.abs(lx) >= hx || Math.abs(lz) >= hz) continue;
        const tx = this.cmdX - c.x;
        const tz = this.cmdZ - c.z;
        if (Math.abs(tx * cos - tz * sin) < hx && Math.abs(tx * sin + tz * cos) < hz) continue;
        const top = c.top ?? this.ctx.terrain.heightAt(c.x, c.z) + 3;
        if (cp.y > top + 0.5) continue;
        if (top - cp.y < 2.5) {
          floor = Math.max(floor, top + 0.9);
          continue;
        }
        let nlx = lx;
        let nlz = lz;
        let nx = 0;
        let nz = 0;
        if (hx - Math.abs(lx) < hz - Math.abs(lz)) {
          const s = lx < 0 ? -1 : 1;
          nlx = s * hx;
          nx = s * cos;
          nz = -s * sin;
        } else {
          const s = lz < 0 ? -1 : 1;
          nlz = s * hz;
          nx = s * sin;
          nz = s * cos;
        }
        cp.x = c.x + nlx * cos + nlz * sin;
        cp.z = c.z - nlx * sin + nlz * cos;
        const into = cv.x * nx + cv.z * nz;
        if (into < 0) {
          cv.x -= nx * into;
          cv.z -= nz * into;
        }
      }
    }
    return floor;
  }

  // ============================================================= character

  /** Blends the simulation toward the movement character of the current state. */
  private applyCharacter(dt: number, snap: boolean): void {
    const ch = STATE_CHARACTER[this.baseState];
    const m = this.mod;
    const p = this.sim.params;
    const carrier = this.sim.carrier;
    const k = snap ? 1 : 1 - Math.exp(-3.5 * dt);
    const t = this.time;

    p.gravity += (ch.gravity + m.gravity - p.gravity) * k;
    p.loft += (ch.loft - p.loft) * k;
    p.windScale += (ch.windScale * m.wind - p.windScale) * k;
    p.drag += (ch.drag + m.drag - p.drag) * k;
    p.flutter += (clamp01(ch.flutter * m.flutter * (0.8 + 0.5 * this.gust)) - p.flutter) * k;
    p.stiffness += (clamp01(ch.stiffness + m.stiffness) - p.stiffness) * k;
    // a drifting cloth folds and opens again as it tumbles
    const curl = this.baseState === 'DRIFTING' ? ch.curl * Math.sin(t * 0.8 + this.weavePhase) * 1.6 : ch.curl;
    p.curl += (clamp(curl + m.curl, -1, 1) - p.curl) * k;

    const breathe = 0.84 + 0.16 * Math.sin(t * 1.1 + this.weavePhase);
    carrier.spread += (clamp01(ch.spread * m.spread * breathe) - carrier.spread) * k;
    const grip = this.free ? 0 : ch.hold * m.hold;
    // the wind takes hold gradually and lets go quickly
    const gk = snap ? 1 : 1 - Math.exp(-(grip > carrier.strength ? 2.4 : 9) * dt);
    carrier.strength += (grip - carrier.strength) * gk;

    const trail = ch.trail * m.trail;
    this.sim.apparentWind.set(this.burst.x - this.cv.x * trail, this.burst.y - this.cv.y * trail * 0.5, this.burst.z - this.cv.z * trail);
  }

  private snapCharacter(): void {
    this.resetCommand();
    this.applyCharacter(0, true);
    this.sim.carrier.position.copy(this.cp);
  }
}
