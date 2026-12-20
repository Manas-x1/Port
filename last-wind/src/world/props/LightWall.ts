/**
 * The veil of light that fills the Wind Gate once the Listening Stones are awake.
 * Built in the gate's own space: ground at y = 0, the gap along X, the passage along Z
 * (approach side +Z). OWNER: World.
 */
import * as THREE from 'three';

const VERT = /* glsl */ `
varying vec2 vUv;
#include <common>
#include <logdepthbuf_pars_vertex>
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #include <logdepthbuf_vertex>
}`;

const NOISE = /* glsl */ `
float hash(vec2 p) { p = fract(p * vec2(0.1031, 0.1137)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}`;

const WALL = /* glsl */ `
uniform float uTime;
uniform float uAmount;
uniform float uPulse;
uniform float uTouch;
uniform float uGain;
uniform vec3 uColor;
varying vec2 vUv;
${NOISE}
void main() {
  float strands = 0.55 * noise(vec2(vUv.x * 16.0, vUv.y * 2.2 - uTime * 0.55)) + 0.45 * noise(vec2(vUv.x * 38.0 + 9.0, vUv.y * 3.5 - uTime * 0.9));
  // fills from the ground upward as it wakes
  float front = uAmount * 1.25;
  float filled = smoothstep(front, front - 0.2, vUv.y + 0.08 * strands);
  float fade = 1.0 - smoothstep(0.55, 1.0, vUv.y);
  float ripple = uPulse * exp(-12.0 * abs(length((vUv - vec2(0.5, uTouch)) * vec2(1.0, 3.8)) - (1.0 - uPulse) * 0.9));
  // solid: nothing behind it may show (only the top, high above, thins away)
  float a = filled * fade;
  gl_FragColor = vec4(uColor * uGain * (1.25 + 0.75 * strands + 1.6 * ripple), clamp(a + ripple * 0.5 * filled, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const POOL = /* glsl */ `
uniform float uAmount;
uniform vec3 uColor;
varying vec2 vUv;
void main() {
  float a = smoothstep(0.0, 1.0, vUv.y) * (1.0 - smoothstep(0.25, 1.0, abs(vUv.x * 2.0 - 1.0)));
  gl_FragColor = vec4(uColor, a * a * 0.5 * uAmount);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface LightWall {
  readonly object: THREE.Group;
  /** 0 = absent, 1 = filling the gate. */
  setAmount(amount: number): void;
  /** A ripple runs out from where something met the light, `height` metres above the sand. */
  ripple(height?: number): void;
  /** Brightness (1 = normal); lowered for close shots so a figure reads against it. */
  setGain(gain: number): void;
  update(dt: number): void;
  dispose(): void;
}

export function createLightWall(color: THREE.ColorRepresentation, time: { value: number }): LightWall {
  const object = new THREE.Group();
  object.name = 'light-wall';
  const uAmount = { value: 0 };
  const uPulse = { value: 0 };
  const uTouch = { value: 0.16 };
  const uGain = { value: 1 };
  const uColor = { value: new THREE.Color(color) };

  // As wide as the gap: seven metres at the sand, closing to about one at the top.
  const wallGeometry = new THREE.PlaneGeometry(1, 1, 8, 24);
  const p = wallGeometry.getAttribute('position') as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const v = p.getY(i) + 0.5;
    p.setXYZ(i, p.getX(i) * (7.4 - 5.9 * v), -0.5 + v * 27, 0);
  }
  const common = { vertexShader: VERT, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: true } as const;
  const wallMaterial = new THREE.ShaderMaterial({ ...common, fragmentShader: WALL, uniforms: { uTime: time, uAmount, uPulse, uTouch, uGain, uColor } });
  const wall = new THREE.Mesh(wallGeometry, wallMaterial);
  wall.renderOrder = 30;
  wall.frustumCulled = false;

  // Light spilling onto the sand in front.
  const poolGeometry = new THREE.PlaneGeometry(11, 13);
  poolGeometry.rotateX(-Math.PI / 2);
  poolGeometry.translate(0, 0.07, 6.5);
  const poolMaterial = new THREE.ShaderMaterial({ ...common, fragmentShader: POOL, uniforms: { uAmount, uColor }, blending: THREE.AdditiveBlending });
  const pool = new THREE.Mesh(poolGeometry, poolMaterial);
  pool.renderOrder = 4;
  object.add(wall, pool);
  object.visible = false;

  return {
    object,
    setAmount(amount) {
      uAmount.value = THREE.MathUtils.clamp(amount, 0, 1);
      object.visible = amount > 0.001;
    },
    ripple(height = 3.8) {
      uTouch.value = (height + 0.5) / 27;
      uPulse.value = 1;
    },
    setGain(gain) {
      uGain.value = gain;
    },
    update(dt) {
      uPulse.value = Math.max(0, uPulse.value - dt / 1.6);
    },
    dispose() {
      wallGeometry.dispose();
      poolGeometry.dispose();
      wallMaterial.dispose();
      poolMaterial.dispose();
    },
  };
}
