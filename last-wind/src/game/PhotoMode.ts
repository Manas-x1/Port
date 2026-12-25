/**
 * Photo mode: P stops the world and frees the camera. OWNER: Director.
 * Drag to turn, scroll to come closer, WASD / arrows to move, Q and Z for the lens, H hides the hint,
 * Enter saves the picture, P or Escape goes back.
 */
import * as THREE from 'three';
import type { GameContext } from '../core/types';
import { clamp } from '../core/math';

const HINT = 'Drag to turn · Scroll to zoom · WASD and R F to move · Q Z lens · H hide · Enter to save · P to leave';

export class PhotoMode {
  active = false;
  private readonly held = new Set<string>();
  private readonly target = new THREE.Vector3();
  private readonly home = new THREE.Vector3();
  private yaw = 0;
  private pitch = 0.4;
  private distance = 12;
  private fov = 30;
  private dragging = false;
  private readonly hint: HTMLDivElement;
  private wantsPicture = false;

  constructor(
    private readonly ctx: GameContext,
    private readonly container: HTMLElement,
    private readonly toggle: () => void,
  ) {
    this.hint = document.createElement('div');
    this.hint.textContent = HINT;
    this.hint.style.cssText =
      'position:absolute;left:50%;bottom:26px;transform:translateX(-50%);max-width:92vw;text-align:center;color:#f3e9da;text-shadow:0 1px 6px rgba(0,0,0,.6);pointer-events:none;display:none;z-index:5';
    this.hint.className = 'lw-photo-hint';
    container.appendChild(this.hint);
    window.addEventListener('keydown', this.onKey, true);
    window.addEventListener('keyup', this.onKeyUp);
    const dom = ctx.renderer.domElement;
    dom.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
    dom.addEventListener('wheel', this.onWheel, { passive: false });
  }

  open(): void {
    const { camera, player } = this.ctx;
    this.active = true;
    this.home.copy(player.position).setY(player.position.y + 1.1);
    this.target.copy(this.home);
    const away = camera.camera.position.clone().sub(this.target);
    this.distance = clamp(away.length() * 0.6, 3, 60);
    this.yaw = Math.atan2(away.x, away.z);
    this.pitch = Math.asin(clamp(away.y / away.length(), -0.2, 1));
    this.fov = camera.camera.fov;
    this.hint.style.display = 'block';
    this.container.classList.add('is-photo');
  }

  close(): void {
    this.active = false;
    this.held.clear();
    this.dragging = false;
    this.hint.style.display = 'none';
    this.container.classList.remove('is-photo');
  }

  /** Runs after the rig has placed the camera for the frame, and overrules it. */
  update(dt: number): void {
    const cam = this.ctx.camera.camera;
    const h = this.held;
    const step = dt * (2 + this.distance * 0.5);
    const right = (h.has('KeyD') || h.has('ArrowRight') ? 1 : 0) - (h.has('KeyA') || h.has('ArrowLeft') ? 1 : 0);
    const ahead = (h.has('KeyW') || h.has('ArrowUp') ? 1 : 0) - (h.has('KeyS') || h.has('ArrowDown') ? 1 : 0);
    this.target.x += (Math.cos(this.yaw) * right - Math.sin(this.yaw) * ahead) * step;
    this.target.z += (-Math.sin(this.yaw) * right - Math.cos(this.yaw) * ahead) * step;
    this.target.y += ((h.has('KeyR') ? 1 : 0) - (h.has('KeyF') ? 1 : 0)) * step;
    // a picture of him, not a way to look behind the scenery
    this.target.sub(this.home).clampLength(0, 26).add(this.home);
    this.fov = clamp(this.fov + ((h.has('KeyZ') ? 1 : 0) - (h.has('KeyQ') ? 1 : 0)) * dt * 26, 12, 75);
    const c = Math.cos(this.pitch);
    cam.position.set(this.target.x + Math.sin(this.yaw) * c * this.distance, this.target.y + Math.sin(this.pitch) * this.distance, this.target.z + Math.cos(this.yaw) * c * this.distance);
    const floor = this.ctx.terrain.heightAt(cam.position.x, cam.position.z) + 0.3;
    if (cam.position.y < floor) cam.position.y = floor;
    cam.lookAt(this.target);
    if (cam.fov !== this.fov) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld(true);
  }

  /** Right after the frame is drawn, while the picture is still in the canvas. */
  afterRender(): void {
    if (!this.wantsPicture) return;
    this.wantsPicture = false;
    this.ctx.renderer.domElement.toBlob((blob) => {
      if (!blob) return;
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `the-last-wind-${Date.now()}.png`;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 4000);
    }, 'image/png');
  }

  private readonly onKey = (e: KeyboardEvent): void => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'KeyP' && !e.repeat) {
      this.toggle();
      return;
    }
    if (!this.active) return;
    // nothing else hears the keyboard while a picture is being framed
    e.stopImmediatePropagation();
    e.preventDefault();
    if (e.code === 'Escape') this.toggle();
    else if (e.code === 'Enter' && !e.repeat) this.wantsPicture = true;
    else if (e.code === 'KeyH' && !e.repeat) this.hint.style.display = this.hint.style.display === 'none' ? 'block' : 'none';
    else this.held.add(e.code);
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => void this.held.delete(e.code);
  private readonly onDown = (): void => void (this.dragging = this.active);
  private readonly onUp = (): void => void (this.dragging = false);
  private readonly onMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.yaw -= e.movementX * 0.005;
    this.pitch = clamp(this.pitch + e.movementY * 0.004, -0.25, 1.5);
  };
  private readonly onWheel = (e: WheelEvent): void => {
    if (!this.active) return;
    e.preventDefault();
    this.distance = clamp(this.distance * Math.exp(e.deltaY * 0.0011), 1.6, 80);
  };

  dispose(): void {
    window.removeEventListener('keydown', this.onKey, true);
    window.removeEventListener('keyup', this.onKeyUp);
    const dom = this.ctx.renderer.domElement;
    dom.removeEventListener('pointerdown', this.onDown);
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.onUp);
    dom.removeEventListener('wheel', this.onWheel);
    this.hint.remove();
  }
}
