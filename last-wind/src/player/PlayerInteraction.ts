/**
 * InteractionSystem — proximity glow and "press E to touch".
 * OWNER: Gameplay.
 *
 * There is no floating prompt: every interactable is told how close the
 * explorer is (`setHighlight(0..1)`) and glows by itself. The nearest enabled
 * one inside its radius is announced through `interact:available`, and E makes
 * the explorer turn to it, crouch and touch it; the interactable's own
 * `onInteract` fires as the hand arrives.
 */
import type { GameContext, Interactable, Updatable } from '../core/types';
import { damp, smoothstep } from '../core/math';
import { isFacingCapable } from './Player';

/** Tuning for the interaction feel. */
export const INTERACTION_TUNING = {
  /** The glow starts ramping at this multiple of the interactable's radius. */
  highlightRange: 2.5,
  /** How quickly the glow follows proximity (1/s). */
  highlightFollow: 6,
  /** Seconds into the inspect animation at which the hand "arrives" and onInteract fires. */
  touchAt: 0.8,
  /** Safety net: never stay locked longer than this after a touch (s). */
  maxBusy: 12,
} as const;

export class InteractionSystem implements Updatable {
  private readonly ctx: GameContext;
  /** Smoothed highlight per interactable. */
  private readonly glow = new WeakMap<Interactable, number>();
  private availableId: string | null = null;

  // the interaction in progress
  private active: Interactable | null = null;
  private timer = 0;
  private fired = false;
  private animationDone = false;
  private handlerDone = false;
  /** Guards against callbacks from an interaction that has already been abandoned. */
  private generation = 0;
  private readonly unsubscribe: () => void;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    // a new chapter invalidates whatever was in progress
    this.unsubscribe = ctx.events.on('chapter:loaded', () => this.cancel());
  }

  /** True while the explorer is in the middle of touching something. */
  get busy(): boolean {
    return this.active !== null;
  }

  dispose(): void {
    this.unsubscribe();
    this.cancel();
  }

  update(dt: number): void {
    const ctx = this.ctx;
    const chapter = ctx.chapter;
    const player = ctx.player;
    if (!chapter || !player) {
      this.announce(null);
      return;
    }

    const items = chapter.interactables;
    const px = player.position.x;
    const pz = player.position.z;
    const state = player.state;
    const ready = player.controlEnabled && state !== 'lying' && state !== 'waking' && state !== 'inspect' && this.active === null;

    let nearest: Interactable | null = null;
    let nearestDistance = Infinity;
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const distance = Math.hypot(item.position.x - px, item.position.z - pz);
      const radius = Math.max(item.radius, 0.01);

      let target = 0;
      if (item === this.active) target = 1;
      else if (item.enabled) target = 1 - smoothstep(radius, radius * INTERACTION_TUNING.highlightRange, distance);

      if (item.setHighlight) {
        const current = this.glow.get(item) ?? 0;
        let next = damp(current, target, INTERACTION_TUNING.highlightFollow, dt);
        if (Math.abs(next - target) < 0.002) next = target;
        if (next !== current) this.glow.set(item, next);
        item.setHighlight(next);
      }

      // (the third test: chapters with floors above each other)
      if (item.enabled && distance <= radius && Math.abs(item.position.y - this.ctx.player.position.y) < 6 && distance < nearestDistance) {
        nearest = item;
        nearestDistance = distance;
      }
    }

    this.announce(ready && nearest ? nearest.id : null);

    if (this.active) {
      this.advance(dt);
    } else if (ready && nearest && ctx.input.interactPressed) {
      this.begin(nearest);
    }
  }

  // --------------------------------------------------------------- private

  private announce(id: string | null): void {
    if (id === this.availableId) return;
    this.availableId = id;
    this.ctx.events.emit('interact:available', { id });
  }

  private begin(item: Interactable): void {
    const player = this.ctx.player;
    const generation = ++this.generation;
    this.active = item;
    this.timer = 0;
    this.fired = false;
    this.animationDone = false;
    this.handlerDone = false;
    this.announce(null);

    if (isFacingCapable(player)) player.face(item.position);
    player.play('inspect').then(
      () => {
        if (generation === this.generation) this.animationDone = true;
      },
      () => {
        if (generation === this.generation) this.animationDone = true;
      },
    );
  }

  private advance(dt: number): void {
    const item = this.active;
    if (!item) return;
    this.timer += dt;

    // the hand arrives (or the animation was cut short): the touch happens exactly once
    if (!this.fired && (this.timer >= INTERACTION_TUNING.touchAt || this.animationDone)) this.fire(item);

    if (this.fired && ((this.animationDone && this.handlerDone) || this.timer > INTERACTION_TUNING.maxBusy)) {
      this.finish();
    }
  }

  private fire(item: Interactable): void {
    const ctx = this.ctx;
    const generation = this.generation;
    this.fired = true;
    if (item.once !== false) item.enabled = false;

    const settle = (): void => {
      if (generation === this.generation) this.handlerDone = true;
    };
    try {
      const result = item.onInteract(ctx);
      if (result && typeof (result as Promise<void>).then === 'function') {
        (result as Promise<void>).then(settle, (error: unknown) => {
          console.error(`[interaction] "${item.id}" failed`, error);
          settle();
        });
      } else {
        this.handlerDone = true;
      }
    } catch (error) {
      console.error(`[interaction] "${item.id}" failed`, error);
      this.handlerDone = true;
    }
    ctx.events.emit('interact:used', { id: item.id });
  }

  private finish(): void {
    const player = this.ctx.player;
    if (isFacingCapable(player)) player.face(null);
    this.active = null;
    this.generation++;
  }

  private cancel(): void {
    if (this.active) this.finish();
    this.announce(null);
  }
}
