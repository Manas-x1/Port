/**
 * Inside the cockpit: a small set far above the desert, seen only while he sits in it. The one light is the
 * screen, so the light is worked out once, into the vertex colours. OWNER: World.
 */
import * as THREE from 'three';
import { createRng } from '../../core/math';

const W = 640;
const H = 400;

export class CockpitSet {
  readonly group = new THREE.Group();
  /** Where the camera looks. */
  readonly focus = new THREE.Vector3();
  private readonly canvas = document.createElement('canvas');
  private readonly texture: THREE.CanvasTexture;
  private readonly screen: THREE.MeshBasicMaterial;
  private readonly glow: THREE.MeshBasicMaterial;
  private readonly lamps: THREE.MeshBasicMaterial;
  private readonly shell: THREE.MeshBasicMaterial;
  private readonly grains: THREE.Points;
  private readonly geometries: THREE.BufferGeometry[] = [];
  private lines: readonly string[] = [];
  private title = '';
  private typed = 0;
  private drawn = -1;
  private on = 0;
  private lit = false;

  constructor(at: THREE.Vector3, outside: THREE.ColorRepresentation) {
    this.canvas.width = W;
    this.canvas.height = H;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.screen = new THREE.MeshBasicMaterial({ map: this.texture, fog: false, toneMapped: false });
    this.glow = new THREE.MeshBasicMaterial({ color: 0x88d8c8, transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
    this.lamps = new THREE.MeshBasicMaterial({ color: 0xff7a4a, fog: false });
    this.shell = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide });

    const rng = createRng(909);
    const screenAt = new THREE.Vector3(0, 0, 0);
    const soup: THREE.BufferGeometry[] = [];
    const base = new THREE.Color();
    /** Lit by the screen in front of it, a little by the storm outside. */
    const add = (geometry: THREE.BufferGeometry, color: number, matrix: THREE.Matrix4): void => {
      const g = geometry.index ? geometry.toNonIndexed() : geometry;
      g.applyMatrix4(matrix);
      const p = g.getAttribute('position') as THREE.BufferAttribute;
      const colors = new Float32Array(p.count * 3);
      const a = new THREE.Vector3();
      const b = new THREE.Vector3();
      const c = new THREE.Vector3();
      const n = new THREE.Vector3();
      const to = new THREE.Vector3();
      for (let i = 0; i < p.count; i += 3) {
        a.fromBufferAttribute(p, i);
        b.fromBufferAttribute(p, i + 1);
        c.fromBufferAttribute(p, i + 2);
        n.copy(b).sub(a).cross(to.copy(c).sub(a)).normalize();
        const centre = a.clone().add(b).add(c).divideScalar(3);
        to.copy(screenAt).add(new THREE.Vector3(0, 0, 0.9)).sub(centre);
        const d = to.length();
        const facing = Math.abs(n.dot(to.normalize()));
        const green = (0.2 + 0.8 * facing) * Math.min(1, 1.5 / (0.5 + d * d));
        const sky = Math.max(0, n.y) * 0.1 + Math.max(0, centre.y) * 0.05;
        base.setHex(color);
        for (let k = 0; k < 3; k++) {
          colors[(i + k) * 3] = base.r * (0.1 + green * 1.15 + sky * 3.4);
          colors[(i + k) * 3 + 1] = base.g * (0.1 + green * 1.6 + sky * 2.5);
          colors[(i + k) * 3 + 2] = base.b * (0.12 + green * 1.5 + sky * 1.8);
        }
      }
      const out = new THREE.BufferGeometry();
      out.setAttribute('position', p);
      out.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      soup.push(out);
    };
    const m = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.Matrix4 => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(x, y, z);
    const box = (w: number, h: number, d: number, color: number, at4: THREE.Matrix4): void => add(new THREE.BoxGeometry(w, h, d, Math.ceil(w * 2), Math.ceil(h * 2), 1), color, at4);

    // the panel round the screen, and the desk below it
    box(2.5, 0.2, 0.3, 0x8d8578, m(0, 0.78, -0.02));
    box(2.5, 0.2, 0.3, 0x8d8578, m(0, -0.78, -0.02));
    box(0.2, 1.4, 0.3, 0x8d8578, m(-1.15, 0, -0.02));
    box(0.2, 1.4, 0.3, 0x8d8578, m(1.15, 0, -0.02));
    box(1.3, 1.5, 0.24, 0x6e675d, m(-1.95, -0.1, 0.14, 0, 0.5));
    box(1.3, 1.5, 0.24, 0x6e675d, m(1.95, -0.1, 0.14, 0, -0.5));
    box(6.4, 0.16, 1.7, 0x7a7266, m(0, -1.05, 0.55, 0.16));
    box(6.4, 1.6, 0.2, 0x5b554c, m(0, -1.95, 1.3, -0.12));
    box(7, 0.2, 5, 0x3d3932, m(0, -2.7, 2.4));
    box(6.6, 2.6, 0.12, 0x4d4840, m(0, -0.35, -0.3));
    for (let i = 0; i < 34; i++) {
      const w = 0.07 + rng() * 0.12;
      box(w, 0.05, 0.08, i % 5 === 0 ? 0xb0502f : 0xb9b0a0, m(-2 + rng() * 4, -0.93 - 0.03, 0.4 + rng() * 0.75, 0.16));
    }
    for (let i = 0; i < 9; i++) add(new THREE.CylinderGeometry(0.075, 0.09, 0.09, 8), 0xa79d8c, m(-2.35 + (i % 3) * 0.3, 0.3 - Math.floor(i / 3) * 0.3, 0.42 - (i % 3) * 0.17, Math.PI / 2, 0.5));
    // window frame, bent ribs, the back of the empty second seat
    box(5.6, 0.18, 0.26, 0x5d574f, m(0, 1.02, -0.5, 0, 0, 0.02));
    for (const s of [-1, 1]) box(0.17, 2.4, 0.24, 0x5d574f, m(s * 1.35, 2, -0.75, 0.24, 0, s * 0.16 + 0.03));
    box(6.4, 0.3, 0.5, 0x4a4640, m(0, 3.05, -0.4, 0, 0, -0.03));
    for (const s of [-1, 1]) box(0.5, 4.6, 3.2, 0x57514a, m(s * 3.1, 0.6, 0.9, 0, 0, s * -0.12));
    box(0.62, 1.05, 0.2, 0x7b3527, m(1.95, -0.85, 1.35, -0.12, -0.55));
    // a cable hanging down
    add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(-1.9, 2.9, 0.1), new THREE.Vector3(-1.6, 0.9, 0.5), new THREE.Vector3(-1.2, 1.7, 0.25)), 16, 0.026, 5), 0x6d675d, new THREE.Matrix4());
    // sand has come in through the broken pane and lies in the corner of the desk
    const drift = new THREE.ConeGeometry(1.25, 0.62, 18, 4);
    const dp = drift.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < dp.count; i++) dp.setY(i, dp.getY(i) + 0.05 * Math.sin(dp.getX(i) * 9) * Math.cos(dp.getZ(i) * 7));
    add(drift, 0xe0b98d, m(1.75, -0.74, 0.35, 0.1, 0.4));

    const total = soup.reduce((n, g) => n + g.getAttribute('position').count, 0);
    const merged = new THREE.BufferGeometry();
    for (const name of ['position', 'color']) {
      const all = new Float32Array(total * 3);
      let o = 0;
      for (const g of soup) {
        const array = g.getAttribute(name).array as Float32Array;
        all.set(array, o);
        o += array.length;
      }
      merged.setAttribute(name, new THREE.BufferAttribute(all, 3));
    }
    const mesh = (g: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
      this.geometries.push(g);
      const out = new THREE.Mesh(g, mat);
      out.position.set(x, y, z);
      this.group.add(out);
      return out;
    };
    mesh(merged, this.shell, 0, 0, 0);
    mesh(new THREE.PlaneGeometry(2.12, 1.36), this.screen, 0, 0, 0.02);
    mesh(new THREE.PlaneGeometry(5, 3.4), this.glow, 0, -0.2, 0.3);
    for (let i = 0; i < 4; i++) mesh(new THREE.SphereGeometry(0.035, 8, 6), this.lamps, 1.62 + i * 0.16, 0.42, 0.36 + i * 0.085);
    // the storm through the glass
    const sky = new THREE.PlaneGeometry(14, 7, 1, 8);
    const tone = new THREE.Color(outside);
    const sp = sky.getAttribute('position') as THREE.BufferAttribute;
    const sc = new Float32Array(sp.count * 3);
    for (let i = 0; i < sp.count; i++) {
      const k = 0.42 + 0.5 * (sp.getY(i) / 7 + 0.5);
      sc.set([tone.r * k, tone.g * k * 0.9, tone.b * k * 0.82], i * 3);
    }
    sky.setAttribute('color', new THREE.BufferAttribute(sc, 3));
    mesh(sky, this.shell, 0, 2.2, -2.4);

    // sand falling from the crack
    const points = new THREE.BufferGeometry();
    points.setAttribute('position', new THREE.BufferAttribute(new Float32Array(70 * 3), 3));
    this.grains = new THREE.Points(points, new THREE.PointsMaterial({ color: 0xf0cf9f, size: 0.022, fog: false, transparent: true, opacity: 0.75 }));
    this.grains.frustumCulled = false;
    this.group.add(this.grains);

    this.group.position.copy(at);
    this.focus.copy(at).add(new THREE.Vector3(0.05, 0.12, 0));
    this.group.visible = false;
    this.draw('');
  }

  /** A page of text, typed out letter by letter. */
  show(title: string, lines: readonly string[]): void {
    this.lit = true;
    this.title = title;
    this.lines = lines;
    this.typed = 0;
    this.drawn = -1;
  }

  /** The screen dies. */
  off(): void {
    this.lit = false;
  }

  private draw(cursor: string): void {
    const g = this.canvas.getContext('2d');
    if (!g) return;
    g.fillStyle = '#04100f';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#7fe8d2';
    g.font = '600 24px ui-monospace, Consolas, monospace';
    if (this.title) {
      g.globalAlpha = 0.65;
      g.fillText(this.title, 44, 66);
      g.fillRect(44, 84, W - 88, 2);
      g.globalAlpha = 1;
    }
    g.font = '600 31px ui-monospace, Consolas, monospace';
    let left = Math.floor(this.typed);
    this.lines.forEach((text, i) => {
      if (left <= 0) return;
      const part = text.slice(0, left);
      left -= text.length;
      g.fillText(part + (left <= 0 ? cursor : ''), 44, 142 + i * 50);
    });
    // scan lines
    g.fillStyle = 'rgba(0,0,0,0.22)';
    for (let y = 0; y < H; y += 5) g.fillRect(0, y, W, 2);
    this.texture.needsUpdate = true;
  }

  update(dt: number, elapsed: number): void {
    if (!this.group.visible) return;
    this.on += ((this.lit ? 1 : 0) - this.on) * Math.min(1, dt * (this.lit ? 6 : 14));
    this.typed += dt * 24;
    const step = Math.floor(this.typed / 1.5) * 2 + (Math.sin(elapsed * 6) > 0 ? 1 : 0);
    if (step !== this.drawn) {
      this.drawn = step;
      this.draw(step % 2 ? '_' : ' ');
    }
    const flicker = 0.9 + 0.07 * Math.sin(elapsed * 47) + (Math.sin(elapsed * 3.7) > 0.985 ? -0.35 : 0);
    this.screen.color.setScalar(this.on * flicker);
    this.glow.opacity = 0.05 * this.on * flicker;
    this.shell.color.setScalar(0.32 + 0.68 * this.on * flicker);
    this.lamps.color.setHex(0xff7a4a).multiplyScalar(Math.sin(elapsed * 3) > 0.1 ? 1 : 0.18);
    const p = this.grains.geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const t = (elapsed * 0.75 + i / p.count) % 1;
      p.setXYZ(i, 1.62 + 0.05 * Math.sin(i * 12.9) + 0.1 * t, 1.6 - 2.1 * t * t, 0.3 + 0.05 * Math.cos(i * 7.7));
    }
    p.needsUpdate = true;
  }

  dispose(): void {
    for (const g of this.geometries) g.dispose();
    this.grains.geometry.dispose();
    (this.grains.material as THREE.Material).dispose();
    for (const m of [this.screen, this.glow, this.lamps, this.shell]) m.dispose();
    this.texture.dispose();
  }
}
