/**
 * THE LAST WIND — cloth behaviour states.
 * OWNER: Wind & Cloth.
 *
 * The state machine itself is deliberately small: it owns the public
 * `ClothState`, how long the cloth has been in it, and the `cloth:state`
 * event. What makes each state FEEL different lives in STATE_CHARACTER — one
 * row of movement character per state (pace, height, flutter energy, how the
 * fabric holds itself). ClothBehaviour decides the transitions.
 *
 * Transition map (who moves the cloth where — see ClothBehaviour):
 *
 *   travel (DRIFTING | LEADING | RUSHING, by beat.travel)
 *     ├─ player falls behind / hop used up ............→ WAITING (mid-route pause)
 *     ├─ quiet moment, player walking close ...........→ COMPANION → back to travel
 *     └─ reaches the beat .............................→ by beat.kind:
 *          rest→RESTING  caught→CAUGHT  wait→WAITING  investigate→INVESTIGATING
 *          circle→CIRCLING  reveal→REVEALING  companion→COMPANION
 *          hide→HIDING  escape→ESCAPING
 *   WAITING (pause)
 *     ├─ player comes close / walks past ..............→ gust → travel (sometimes only a short hop)
 *     ├─ long wait ....................................→ RESTING (sinks to the ground)
 *     ├─ player stands still for a while ..............→ COMPANION (floats over, "visit")
 *     └─ player far away for a long time ..............→ REACTING → gust → RETURNING → WAITING
 *   at a beat
 *     └─ player within releaseRadius AND hold elapsed AND requiresFlag
 *                                                     → gust → (lift) → travel to the next beat
 *   any state ── react() ─→ REACTING ─→ the state it interrupted
 *     (a snagged cloth stays CAUGHT while it reacts — it flinches on its pin)
 *   holdAt(anchor) ─→ RETURNING (flies to the anchor on a gust) ─→ COMPANION (carried, Object3D anchor)
 *                     or REVEALING (flown from a fixed point); holdAt(null) ─→ gust ─→ travel resumes
 *   setRoute() / placeAt() are hard placements: the state is set silently, no `cloth:state`.
 */
import type { EventBus } from '../core/Events';
import type { ClothBeat, ClothBeatKind, ClothState, GameEvents } from '../core/types';

/** Movement character of one state. Flight values steer the carrier; the rest feed ClothSimParams. */
export interface StateCharacter {
  /** Cruise speed of the leading edge (m/s). */
  speed: number;
  /** Steering responsiveness (1/s). Low = lazy, wind-borne; high = purposeful. */
  accel: number;
  /** Preferred height of the leading edge above the ground (m). */
  height: number;
  /** Vertical wander amplitude (m). */
  bob: number;
  /** Lateral weave of the flight path (radians of heading swing). */
  weave: number;
  /** Roll wander of the leading edge (radians) — how much the ribbon twists as it flies. */
  roll: number;
  /** Continuous roll of the leading edge (rad/s): sends twists travelling down the streamer. */
  spin: number;
  /** 0..1 procedural flutter energy. */
  flutter: number;
  /** Fabric gravity (m/s²). */
  gravity: number;
  /** Upward buoyancy (m/s²). */
  loft: number;
  /** How much of the world wind the fabric feels. */
  windScale: number;
  /** How strongly the tail streams out behind the direction of travel (apparent head-wind factor). */
  trail: number;
  /** 0..1 internal tension (bend stiffness). */
  stiffness: number;
  /** -1..1 fold. */
  curl: number;
  /** 0..1 width of the held leading edge. */
  spread: number;
  /** Carrier grip on the leading edge (1/s). 0 = free fabric. */
  hold: number;
  /** Air drag (1/s). */
  drag: number;
}

/**
 * THE tuning table. Each state reads differently at a glance:
 *  RESTING       — on the ground / draped, heavy, almost no wind, barely breathing.
 *  DRIFTING      — slow, low, loose and bunched; tumbles.
 *  WAITING       — hovers in place, opened toward the player, gentle.
 *  LEADING       — a little faster than a walk, mid height, loops and dips.
 *  RUSHING       — gust-borne: fast, low, stretched taut, rapid small flutter.
 *  CAUGHT        — pinned corner, full wind, whipping.
 *  RETURNING     — brisk and direct, higher than leading so it is seen coming.
 *  REACTING      — neutral base; the reaction kind modulates it.
 *  CIRCLING      — steady banked orbit.
 *  INVESTIGATING — slow, close, attentive, little flutter.
 *  REVEALING     — slow and deliberate, held high and wide open like a raised banner.
 *  HIDING        — very low, crumpled, nearly still.
 *  ESCAPING      — climbing, loose, light.
 *  COMPANION     — player-paced, shoulder height, relaxed.
 */
export const STATE_CHARACTER: Record<ClothState, StateCharacter> = {
  RESTING: { speed: 0, accel: 2, height: 0.25, bob: 0, weave: 0, roll: 0, spin: 0, flutter: 0.035, gravity: 9.8, loft: 0, windScale: 0.1, trail: 0, stiffness: 0.2, curl: 0, spread: 0.6, hold: 0, drag: 2.6 },
  DRIFTING: { speed: 2.7, accel: 1.1, height: 1.25, bob: 0.65, weave: 0.85, roll: 1.0, spin: 1.25, flutter: 0.34, gravity: 3.4, loft: 0.9, windScale: 0.55, trail: 0.55, stiffness: 0.16, curl: 0.35, spread: 0.45, hold: 5, drag: 1.0 },
  WAITING: { speed: 1.5, accel: 2.0, height: 1.45, bob: 0.22, weave: 0.2, roll: 0.25, spin: 0, flutter: 0.22, gravity: 3.6, loft: 0.9, windScale: 0.5, trail: 0.25, stiffness: 0.4, curl: 0.05, spread: 0.82, hold: 8, drag: 1.4 },
  LEADING: { speed: 4.7, accel: 2.2, height: 2.6, bob: 0.85, weave: 0.9, roll: 0.55, spin: 0.5, flutter: 0.52, gravity: 2.6, loft: 1.0, windScale: 0.6, trail: 0.9, stiffness: 0.42, curl: 0, spread: 0.85, hold: 10, drag: 0.8 },
  RUSHING: { speed: 10.5, accel: 3.4, height: 1.6, bob: 0.25, weave: 0.16, roll: 0.3, spin: 1.1, flutter: 0.9, gravity: 1.5, loft: 0.6, windScale: 0.9, trail: 1.25, stiffness: 0.85, curl: 0.2, spread: 0.5, hold: 16, drag: 0.5 },
  CAUGHT: { speed: 0, accel: 2, height: 1.5, bob: 0, weave: 0, roll: 0, spin: 0, flutter: 0.78, gravity: 7.5, loft: 0, windScale: 1.15, trail: 0, stiffness: 0.3, curl: 0, spread: 0.5, hold: 0, drag: 0.6 },
  RETURNING: { speed: 6.8, accel: 2.6, height: 3.4, bob: 0.5, weave: 0.3, roll: 0.4, spin: 0.6, flutter: 0.6, gravity: 2.4, loft: 1.0, windScale: 0.5, trail: 1.0, stiffness: 0.5, curl: 0, spread: 0.8, hold: 12, drag: 0.8 },
  REACTING: { speed: 2.0, accel: 3.0, height: 2.2, bob: 0.2, weave: 0.1, roll: 0.3, spin: 0, flutter: 0.5, gravity: 3.0, loft: 1.0, windScale: 0.5, trail: 0.4, stiffness: 0.45, curl: 0, spread: 0.8, hold: 10, drag: 1.0 },
  CIRCLING: { speed: 3.4, accel: 2.4, height: 2.6, bob: 0.7, weave: 0.1, roll: 0.5, spin: 0.45, flutter: 0.58, gravity: 2.6, loft: 1.0, windScale: 0.5, trail: 0.95, stiffness: 0.45, curl: 0, spread: 0.85, hold: 10, drag: 0.8 },
  INVESTIGATING: { speed: 1.6, accel: 2.2, height: 1.4, bob: 0.18, weave: 0.12, roll: 0.2, spin: 0, flutter: 0.24, gravity: 3.2, loft: 1.0, windScale: 0.35, trail: 0.3, stiffness: 0.5, curl: 0.1, spread: 0.7, hold: 9, drag: 1.5 },
  REVEALING: { speed: 2.2, accel: 1.2, height: 4.0, bob: 0.14, weave: 0.06, roll: 0.06, spin: 0, flutter: 0.2, gravity: 4.5, loft: 0, windScale: 1.0, trail: 0.15, stiffness: 0.9, curl: 0, spread: 1, hold: 16, drag: 1.2 },
  HIDING: { speed: 3.0, accel: 2.0, height: 0.45, bob: 0.04, weave: 0.1, roll: 0.1, spin: 0, flutter: 0.06, gravity: 8, loft: 0, windScale: 0.1, trail: 0.1, stiffness: 0.08, curl: 0.9, spread: 0.25, hold: 5, drag: 2.4 },
  ESCAPING: { speed: 5.5, accel: 2.0, height: 12, bob: 0.6, weave: 0.4, roll: 0.6, spin: 0.9, flutter: 0.7, gravity: 1.6, loft: 2.4, windScale: 0.8, trail: 0.9, stiffness: 0.35, curl: 0, spread: 0.8, hold: 10, drag: 0.7 },
  COMPANION: { speed: 4.0, accel: 2.4, height: 1.9, bob: 0.32, weave: 0.22, roll: 0.35, spin: 0.22, flutter: 0.3, gravity: 3.0, loft: 1.1, windScale: 0.45, trail: 0.45, stiffness: 0.4, curl: 0, spread: 0.8, hold: 8, drag: 1.1 },
};

/** What the cloth does once it has reached a beat of each kind. */
export const KIND_STATE: Record<ClothBeatKind, ClothState> = {
  rest: 'RESTING',
  caught: 'CAUGHT',
  wait: 'WAITING',
  investigate: 'INVESTIGATING',
  circle: 'CIRCLING',
  reveal: 'REVEALING',
  companion: 'COMPANION',
  hide: 'HIDING',
  escape: 'ESCAPING',
};

/** How the cloth travels for each `beat.travel` value. */
export const TRAVEL_STATE: Record<'drift' | 'lead' | 'rush', ClothState> = {
  drift: 'DRIFTING',
  lead: 'LEADING',
  rush: 'RUSHING',
};

export class ClothStateMachine {
  private current: ClothState = 'RESTING';
  private last: ClothState = 'RESTING';
  private elapsed = 0;

  constructor(
    private readonly events: EventBus<GameEvents>,
    private readonly getBeat: () => ClothBeat | null,
  ) {}

  get state(): ClothState {
    return this.current;
  }

  get previous(): ClothState {
    return this.last;
  }

  /** Seconds spent in the current state. */
  get time(): number {
    return this.elapsed;
  }

  get character(): StateCharacter {
    return STATE_CHARACTER[this.current];
  }

  /** Switches state and emits `cloth:state`. Returns false if already there. */
  set(next: ClothState): boolean {
    if (next === this.current) return false;
    const from = this.current;
    this.last = from;
    this.current = next;
    this.elapsed = 0;
    this.events.emit('cloth:state', { from, to: next, beat: this.getBeat() });
    return true;
  }

  /** Silent switch (hard placement on load): no event. */
  force(next: ClothState): void {
    this.last = this.current;
    this.current = next;
    this.elapsed = 0;
  }

  update(dt: number): void {
    this.elapsed += dt;
  }
}
