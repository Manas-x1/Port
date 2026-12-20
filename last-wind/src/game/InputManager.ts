/**
 * InputManager — keyboard + gamepad, reduced to the tiny surface the game needs.
 * OWNER: Gameplay.
 *
 * - `move` is camera-agnostic: x = screen-right, y = screen-up, length <= 1.
 * - `interactPressed` / `pausePressed` / `anyPressed` are edge flags. DOM events set
 *   them between frames, gamepad edges are detected in `update()`, and `endFrame()`
 *   clears all of them, so each press is visible for exactly one frame.
 */
import * as THREE from 'three';
import type { IInput } from '../core/types';

const STICK_DEADZONE = 0.18;
const TRIGGER_THRESHOLD = 0.35;
/** Seconds between gamepad probes while no pad is known to be connected. */
const PAD_PROBE_INTERVAL = 1.0;

const PAD_A = 0;
const PAD_B = 1;
const PAD_RT = 7;
const PAD_START = 9;
const PAD_UP = 12;
const PAD_DOWN = 13;
const PAD_LEFT = 14;
const PAD_RIGHT = 15;

/** Keys whose browser default (scrolling, focus moves) must never fire while playing. */
const BLOCKED_DEFAULTS: ReadonlySet<string> = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space']);

/** Typing into a form control: the game must not see these keys at all. */
function isTextEntry(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/** A focused menu control: keep its native keyboard behaviour (Space / arrows activate and move it). */
function isUiControl(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'BUTTON' || tag === 'A' || target.getAttribute('role') === 'button' || target.getAttribute('role') === 'slider';
}

export class InputManager implements IInput {
  readonly move = new THREE.Vector2();
  enabled = true;

  private readonly dom: HTMLElement;
  private readonly held = new Set<string>();

  private sprintHeld = false;
  private anyFlag = false;
  private interactFlag = false;
  private jumpFlag = false;
  private jumpKey = false;
  private jumpPad = false;
  private pauseFlag = false;

  private override: { x: number; y: number; sprint: boolean } | null = null;
  private readonly overrideStore = { x: 0, y: 0, sprint: false };

  // gamepad
  private padKnown = false;
  private padProbeAt = 0;
  private padX = 0;
  private padY = 0;
  private padSprint = false;
  private padInteractWas = false;
  private padPauseWas = false;
  private padAnyWas = false;

  constructor(dom: HTMLElement) {
    this.dom = dom;
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onBlur);
    window.addEventListener('gamepadconnected', this.onPadConnected);
    window.addEventListener('gamepaddisconnected', this.onPadDisconnected);
    document.addEventListener('visibilitychange', this.onVisibility);
    dom.addEventListener('pointerdown', this.onPointerDown);
  }

  // ------------------------------------------------------------ public API

  get sprint(): boolean {
    return this.enabled && this.sprintHeld;
  }

  get anyPressed(): boolean {
    return this.anyFlag;
  }

  get jumpPressed(): boolean {
    return this.enabled && this.jumpFlag;
  }

  get jumpHeld(): boolean {
    return this.enabled && (this.jumpKey || this.jumpPad);
  }

  get interactPressed(): boolean {
    return this.enabled && this.interactFlag;
  }

  get pausePressed(): boolean {
    return this.pauseFlag;
  }

  update(): void {
    this.pollGamepad();

    if (!this.enabled) {
      this.move.set(0, 0);
      this.sprintHeld = false;
      return;
    }

    const o = this.override;
    if (o) {
      this.move.set(o.x, o.y);
      this.sprintHeld = o.sprint;
    } else {
      const held = this.held;
      let x = 0;
      let y = 0;
      if (held.has('KeyD') || held.has('ArrowRight')) x += 1;
      if (held.has('KeyA') || held.has('ArrowLeft')) x -= 1;
      if (held.has('KeyW') || held.has('ArrowUp')) y += 1;
      if (held.has('KeyS') || held.has('ArrowDown')) y -= 1;
      x += this.padX;
      y += this.padY;
      this.move.set(x, y);
      this.sprintHeld = held.has('ShiftLeft') || held.has('ShiftRight') || this.padSprint;
    }

    // Normalise diagonals / clamp analogue sums; never exceed unit length.
    const lengthSq = this.move.lengthSq();
    if (lengthSq > 1) this.move.multiplyScalar(1 / Math.sqrt(lengthSq));
    else if (lengthSq < 1e-6) this.move.set(0, 0);
  }

  endFrame(): void {
    this.anyFlag = false;
    this.interactFlag = false;
    this.jumpFlag = false;
    this.pauseFlag = false;
  }

  setOverride(move: { x: number; y: number; sprint?: boolean } | null): void {
    if (!move) {
      this.override = null;
      return;
    }
    const store = this.overrideStore;
    store.x = Number.isFinite(move.x) ? move.x : 0;
    store.y = Number.isFinite(move.y) ? move.y : 0;
    store.sprint = move.sprint === true;
    this.override = store;
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onBlur);
    window.removeEventListener('gamepadconnected', this.onPadConnected);
    window.removeEventListener('gamepaddisconnected', this.onPadDisconnected);
    document.removeEventListener('visibilitychange', this.onVisibility);
    this.dom.removeEventListener('pointerdown', this.onPointerDown);
    this.clearHeld();
  }

  // -------------------------------------------------------------- keyboard

  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (isTextEntry(event.target)) return;
    const code = event.code;
    if (BLOCKED_DEFAULTS.has(code) && !event.ctrlKey && !event.metaKey && !event.altKey && !isUiControl(event.target)) event.preventDefault();
    // Leave browser / OS chords alone and never let them register as movement.
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    if (!event.repeat) {
      this.anyFlag = true;
      if (code === 'KeyE') this.interactFlag = true;
      if (code === 'Space') {
        this.jumpFlag = true;
        this.jumpKey = true;
      }
      else if (code === 'Escape') this.pauseFlag = true;
    }
    this.held.add(code);
  };

  private readonly onKeyUp = (event: KeyboardEvent): void => {
    if (event.code === 'Space') this.jumpKey = false;
    this.held.delete(event.code);
    // A released modifier can swallow the keyup of keys pressed with it.
    if (event.code === 'MetaLeft' || event.code === 'MetaRight') this.held.clear();
  };

  private readonly onBlur = (): void => {
    this.clearHeld();
  };

  private readonly onVisibility = (): void => {
    if (document.hidden) this.clearHeld();
  };

  private readonly onPointerDown = (event: PointerEvent): void => {
    // A click / tap on the game view counts as "any key" (wake up, skip), never on UI layered above it.
    if (event.target === this.dom || event.target instanceof HTMLCanvasElement) this.anyFlag = true;
  };

  private clearHeld(): void {
    this.jumpKey = false;
    this.held.clear();
    this.sprintHeld = false;
    this.padX = 0;
    this.padY = 0;
    this.padSprint = false;
  }

  // --------------------------------------------------------------- gamepad

  private readonly onPadConnected = (): void => {
    this.padKnown = true;
  };

  private readonly onPadDisconnected = (): void => {
    this.padKnown = false;
    this.padProbeAt = 0;
    this.padX = 0;
    this.padY = 0;
    this.padSprint = false;
  };

  private pollGamepad(): void {
    if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return;
    if (!this.padKnown) {
      // Some browsers only announce a pad after it has been polled once; probe sparingly.
      const now = performance.now() / 1000;
      if (now < this.padProbeAt) return;
      this.padProbeAt = now + PAD_PROBE_INTERVAL;
    }

    let pads: ReturnType<Navigator['getGamepads']>;
    try {
      pads = navigator.getGamepads();
    } catch {
      return; // blocked by permissions policy
    }

    let pad: Gamepad | null = null;
    for (let i = 0; i < pads.length; i++) {
      const candidate = pads[i];
      if (candidate && candidate.connected && (candidate.mapping === 'standard' || !pad)) {
        pad = candidate;
        if (candidate.mapping === 'standard') break;
      }
    }

    if (!pad) {
      this.padKnown = false;
      this.padX = 0;
      this.padY = 0;
      this.padSprint = false;
      this.padInteractWas = false;
      this.padPauseWas = false;
      this.padAnyWas = false;
      return;
    }
    this.padKnown = true;

    const buttons = pad.buttons;
    const axes = pad.axes;
    const down = (index: number, threshold = 0.5): boolean => {
      const button = buttons[index];
      return !!button && (button.pressed || button.value > threshold);
    };

    // Left stick with a radial dead zone, rescaled so motion starts from zero at its edge.
    let x = axes.length > 0 ? axes[0] : 0;
    let y = axes.length > 1 ? -axes[1] : 0;
    const magnitude = Math.hypot(x, y);
    if (magnitude < STICK_DEADZONE) {
      x = 0;
      y = 0;
    } else {
      const scaled = Math.min(1, (magnitude - STICK_DEADZONE) / (1 - STICK_DEADZONE)) / magnitude;
      x *= scaled;
      y *= scaled;
    }
    if (down(PAD_RIGHT)) x += 1;
    if (down(PAD_LEFT)) x -= 1;
    if (down(PAD_UP)) y += 1;
    if (down(PAD_DOWN)) y -= 1;
    this.padX = x;
    this.padY = y;

    this.padSprint = down(PAD_RT, TRIGGER_THRESHOLD) || down(PAD_B);

    const interact = down(PAD_A);
    if (interact && !this.padInteractWas) this.interactFlag = true;
    this.padInteractWas = interact;
    const jump = down(2);
    if (jump && !this.jumpPad) this.jumpFlag = true;
    this.jumpPad = jump;

    const pause = down(PAD_START);
    if (pause && !this.padPauseWas) this.pauseFlag = true;
    this.padPauseWas = pause;

    let any = false;
    for (let i = 0; i < buttons.length; i++) {
      if (buttons[i].pressed) {
        any = true;
        break;
      }
    }
    if (any && !this.padAnyWas) this.anyFlag = true;
    this.padAnyWas = any;
  }
}
