/**
 * A wall of blowing sand around a clear centre: stacked horizontal sheets of
 * drifting noise, so it has depth from the game's raised camera. WORLD.
 */
import * as THREE from 'three';

export interface StormRingOptions {
  x: number;
  z: number;
  ground: number;
  /** Radius of the calm eye in metres. */
  inner: number;
  outer: number;
  color: THREE.ColorRepresentation;
  time: { value: number };
  /** Accumulated seamless shift; the sand pattern moves with it. */
  shift: { value: THREE.Vector2 };
}

const VERT = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = /* glsl */ `
uniform float uTime;
uniform float uAmount;
uniform float uInner;
uniform float uOuter;
uniform float uLayer;
uniform vec2 uCenter;
uniform vec2 uShift;
uniform vec3 uColor;
varying vec3 vWorld;
float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
void main() {
  vec2 drift = vec2(5.5, 2.4) * uTime * (0.8 + 0.12 * uLayer);
  vec2 p = vWorld.xz - uShift - drift + uLayer * 17.3;
  // stretched along the drift so it reads as blown sand, not cloud
  vec2 s = vec2(dot(p, vec2(0.917, 0.4)) * 0.09, dot(p, vec2(-0.4, 0.917)) * 0.3);
  float n = noise(s) * 0.6 + noise(s * 2.3 + 7.0) * 0.4;
  float r = distance(vWorld.xz, uCenter) + (n - 0.5) * 4.0;
  float wall = smoothstep(uInner, uInner + 6.5, r) * (1.0 - smoothstep(uOuter * 0.55, uOuter * 0.97, r));
  float a = wall * (0.16 + 0.42 * smoothstep(0.25, 0.8, n)) * uAmount;
  gl_FragColor = vec4(uColor * (0.86 + 0.24 * n), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class StormRing {
  readonly group = new THREE.Group();
  private readonly geometry: THREE.RingGeometry;
  private readonly materials: THREE.ShaderMaterial[] = [];
  private readonly amount = { value: 1 };
  private readonly center = { value: new THREE.Vector2() };
  private readonly inner = { value: 1 };
  private readonly baseGround: number;

  constructor(o: StormRingOptions) {
    this.group.name = 'storm-ring';
    this.geometry = new THREE.RingGeometry(3, o.outer, 64, 1);
    this.geometry.rotateX(-Math.PI / 2);
    const color = { value: new THREE.Color(o.color) };
    const center = this.center;
    center.value.set(o.x, o.z);
    this.baseGround = o.ground;
    this.inner.value = o.inner;
    for (let i = 0; i < 6; i++) {
      const material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: { uTime: o.time, uAmount: this.amount, uInner: this.inner, uShift: o.shift, uOuter: { value: o.outer }, uLayer: { value: i }, uCenter: center, uColor: color },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(this.geometry, material);
      mesh.position.set(o.x, o.ground + 0.7 + i * 0.85, o.z);
      mesh.renderOrder = 20 + i;
      this.materials.push(material);
      this.group.add(mesh);
    }
  }

  /** Moves the calm eye (the sand itself keeps blowing in world space). */
  setCenter(x: number, ground: number, z: number): void {
    this.center.value.set(x, z);
    for (const mesh of this.group.children) {
      mesh.position.x = x;
      mesh.position.z = z;
    }
    this.group.position.y = ground - this.baseGround;
  }

  /** Radius of the calm eye in metres. */
  setInner(radius: number): void {
    this.inner.value = radius;
  }

  setAmount(value: number): void {
    this.amount.value = value;
    this.group.visible = value > 0.004;
  }

  dispose(): void {
    this.geometry.dispose();
    for (const material of this.materials) material.dispose();
  }
}
