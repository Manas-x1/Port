/**
 * Painterly gradient sky dome.
 * OWNER: Art Direction & Lighting.
 *
 * skyTop → skyHorizon → skyBottom with a soft haze band that melts into the fog
 * colour (so fogged terrain and sky share one horizon), a pale sun disc with a
 * wide halo, and very low-frequency wind-streaked banding so the gradient reads
 * as a brushed wash rather than a flat ramp.
 *
 * The dome is drawn first, ignores depth and fog, and is re-centred on the
 * camera every frame by Atmosphere. Output is linear HDR when rendered into the
 * post chain, tone-mapped + sRGB when rendered straight to the canvas.
 */
import * as THREE from 'three';

const VERTEX = /* glsl */ `
varying vec3 vDir;

void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;

uniform vec3 uTop;
uniform vec3 uHorizon;
uniform vec3 uBottom;
uniform vec3 uFog;
uniform vec3 uSunColor;
uniform vec3 uSunDir;
uniform float uSunDisc;
uniform float uTime;

varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return s;
}

void main() {
  vec3 dir = normalize(vDir);
  float h = dir.y;

  // --- base wash ---------------------------------------------------------
  float up = pow(clamp(h, 0.0, 1.0), 0.58);
  vec3 col = mix(uHorizon, uTop, up);
  float down = 1.0 - smoothstep(-0.16, 0.0, h);
  col = mix(col, uBottom, down);

  // --- painterly banding: long, wind-combed streaks, softly posterised ----
  // (planar projection of the view direction: seamless, and the streaks converge toward the horizon)
  vec2 plane = dir.xz / (max(h, -0.05) + 0.42);
  vec2 sp = vec2(plane.x * 0.5 + plane.y * 0.12 + uTime * 0.004, plane.y * 1.9 - plane.x * 0.3);
  float streak = fbm(sp + fbm(sp * 0.6) * 1.3);
  float banded = mix(streak, floor(streak * 5.0 + 0.5) / 5.0, 0.45);
  float streakMask = smoothstep(-0.04, 0.3, h) * (1.0 - smoothstep(0.55, 1.0, h) * 0.6);
  col *= 1.0 + (banded - 0.5) * 0.085 * streakMask;
  // a breath of the horizon colour carried up into the streaks
  col = mix(col, uHorizon, clamp((banded - 0.55) * 0.35, 0.0, 0.12) * streakMask);

  // --- horizon haze: sky and fogged ground dissolve into one band ----------
  float haze = exp(-abs(h) * 9.0);
  col = mix(col, mix(uHorizon, uFog, 0.6), haze * 0.72);

  // --- sun: pale disc, tight glow, wide halo ------------------------------
  float mu = dot(dir, normalize(uSunDir));
  float ang = acos(clamp(mu, -1.0, 1.0));
  float disc = 1.0 - smoothstep(0.030, 0.043, ang);
  float glow = exp(-ang * 9.5);
  float halo = exp(-ang * 2.3);
  float aboveHorizon = smoothstep(-0.07, 0.03, h);
  vec3 sunCol = mix(uSunColor, vec3(1.0), 0.35);
  col += sunCol * uSunDisc * aboveHorizon * (disc * 2.6 + glow * 0.55);
  col += uSunColor * uSunDisc * halo * 0.2 * mix(0.45, 1.0, aboveHorizon);

  // --- dither (keeps the wash free of 8-bit banding when post is off) -----
  col += (hash21(gl_FragCoord.xy + fract(uTime) * 61.0) - 0.5) / 255.0;

  gl_FragColor = vec4(max(col, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export class Sky {
  readonly mesh: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  /** Live colour objects — write into them directly (linear working space). */
  readonly top = new THREE.Color();
  readonly horizon = new THREE.Color();
  readonly bottom = new THREE.Color();
  readonly fog = new THREE.Color();
  readonly sunColor = new THREE.Color();
  readonly sunDirection = new THREE.Vector3(0, 1, 0);

  private readonly uSunDisc = { value: 0.5 };
  private readonly uTime = { value: 0 };

  /** `radius` must stay inside the camera far plane. */
  constructor(radius = 600) {
    const geometry = new THREE.SphereGeometry(radius, 48, 24);
    const material = new THREE.ShaderMaterial({
      name: 'SkyDome',
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: {
        uTop: { value: this.top },
        uHorizon: { value: this.horizon },
        uBottom: { value: this.bottom },
        uFog: { value: this.fog },
        uSunColor: { value: this.sunColor },
        uSunDir: { value: this.sunDirection },
        uSunDisc: this.uSunDisc,
        uTime: this.uTime,
      },
      side: THREE.BackSide,
      depthWrite: false,
      depthTest: false,
      fog: false,
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = 'SkyDome';
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = -1000;
    this.mesh.matrixAutoUpdate = false;
    this.mesh.castShadow = false;
    this.mesh.receiveShadow = false;
  }

  set sunDisc(value: number) {
    this.uSunDisc.value = value;
  }

  get sunDisc(): number {
    return this.uSunDisc.value;
  }

  /** Re-centre on the camera and advance the slow streak drift. */
  update(cameraPosition: THREE.Vector3, elapsed: number): void {
    this.uTime.value = elapsed;
    this.mesh.position.copy(cameraPosition);
    this.mesh.updateMatrix();
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
    this.mesh.removeFromParent();
  }
}
