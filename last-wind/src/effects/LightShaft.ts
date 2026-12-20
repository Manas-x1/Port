/**
 * LightShaft — a reusable volumetric-style beam (bright doorways, light through
 * openings, the hard shaft in the Silent Architecture).
 * OWNER: Art Direction & Lighting.
 *
 * It is a single open, additive, depth-write-free cone. Softness comes from the
 * shader, not from geometry: the beam fades where the surface turns edge-on to
 * the camera (so the silhouette is feathered like fog, never a hard polygon
 * edge), fades along its length, and carries slow drifting dust plus a faint
 * sparkle of motes.
 *
 * Usage
 *   const shaft = new LightShaft({ length: 26, startWidth: 3, startHeight: 5, endScale: 2.4 });
 *   shaft.object.position.copy(doorwayCentre);
 *   shaft.pointAlong(directionTheLightTravels);   // or shaft.pointAt(worldPointTheBeamHits)
 *   group.add(shaft.object);
 *   // per frame:  shaft.update(dt, elapsed)
 *
 * The beam starts at the object's origin and travels along its local +Z.
 */
import * as THREE from 'three';

export interface LightShaftOptions {
  /** Beam colour (sRGB). Default warm ivory. */
  color?: THREE.ColorRepresentation;
  /** Overall brightness; values above ~1 feed the bloom. Default 1. */
  intensity?: number;
  /** Length in metres. Default 20. */
  length?: number;
  /** Width / height of the opening the light comes through, in metres. Default 3 × 3. */
  startWidth?: number;
  startHeight?: number;
  /** How much the beam has spread by its far end (1 = parallel). Default 2. */
  endScale?: number;
  /** 0..1 strength of the dust shimmer. Default 0.5. */
  dust?: number;
  /** Edge feathering exponent: 1 = very soft, 4 = tighter core. Default 2. */
  softness?: number;
  /** Fraction of the length over which the beam fades in from the opening (0..0.5). Default 0.04. */
  fadeIn?: number;
  /** Radial segments. Default 28. */
  segments?: number;
}

const VERTEX = /* glsl */ `
varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;
varying float vAlong;

void main() {
  vAlong = uv.y;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorldPosition = world.xyz;
  vec4 mv = viewMatrix * world;
  vViewPosition = mv.xyz;
  vViewNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAGMENT = /* glsl */ `
precision highp float;

uniform vec3 uColor;
uniform float uIntensity;
uniform float uDust;
uniform float uSoftness;
uniform float uFadeIn;
uniform float uTime;
uniform vec3 uAxis; // world-space direction the light travels

#ifdef USE_FOG
  uniform float fogDensity;
#endif

varying vec3 vViewNormal;
varying vec3 vViewPosition;
varying vec3 vWorldPosition;
varying float vAlong;

float hash31(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x + p.y) * p.z);
}

float vnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

void main() {
  // feathered silhouette: transparent where the cone turns edge-on
  vec3 n = normalize(vViewNormal);
  vec3 v = normalize(-vViewPosition);
  float facing = abs(dot(n, v));
  float edge = pow(facing, uSoftness);

  // along the beam: quick fade-in at the opening, long fall-off toward the end
  // (clamped: MSAA extrapolates vAlong past 1 at the rim, and pow() of a negative is NaN, which the bloom spreads to black)
  float along = smoothstep(0.0, max(uFadeIn, 0.0001), vAlong) * pow(max(1.0 - vAlong, 0.0), 1.35);

  // dust: slow billows sliding down the beam, plus a faint sparkle of motes
  vec3 p = vWorldPosition;
  vec3 drift = uAxis * (uTime * 0.35);
  float billow = vnoise(p * 0.42 - drift) * 0.65 + vnoise(p * 1.15 - drift * 1.8 + 7.3) * 0.35;
  float motes = pow(vnoise(p * 6.5 + vec3(0.0, uTime * 0.22, uTime * 0.1)), 9.0) * 3.0;
  float dust = mix(1.0, 0.45 + billow * 1.1 + motes, uDust);

  float alpha = edge * along * dust;

  // the beam is light in air: thicker haze swallows it with distance
  #ifdef USE_FOG
    float fogDepth = length(vViewPosition);
    alpha *= exp(-fogDensity * fogDensity * fogDepth * fogDepth);
  #endif

  gl_FragColor = vec4(uColor * (uIntensity * alpha), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

const _target = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _forward = new THREE.Vector3(0, 0, 1);
const _dir = new THREE.Vector3();

export class LightShaft {
  readonly object: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  /** Live colour (linear working space). */
  readonly color = new THREE.Color();

  private readonly uIntensity = { value: 1 };
  private readonly uDust = { value: 0.5 };
  private readonly uTime = { value: 0 };
  private readonly axis = new THREE.Vector3(0, 0, 1);

  constructor(options: LightShaftOptions = {}) {
    const length = options.length ?? 20;
    const startWidth = options.startWidth ?? 3;
    const startHeight = options.startHeight ?? 3;
    const endScale = options.endScale ?? 2;
    const segments = options.segments ?? 28;

    // Unit-radius open cone along +Y, then: opening at the origin, beam along +Z,
    // squashed into the opening's width / height.
    const geometry = new THREE.CylinderGeometry(endScale, 1, 1, segments, 1, true);
    geometry.translate(0, 0.5, 0);
    geometry.rotateX(Math.PI / 2);
    geometry.scale(startWidth * 0.5, startHeight * 0.5, length); // (normals are re-projected by applyMatrix4)
    geometry.computeBoundingSphere();

    this.color.set(options.color ?? 0xfff1d6);
    this.uIntensity.value = options.intensity ?? 1;
    this.uDust.value = options.dust ?? 0.5;

    const material = new THREE.ShaderMaterial({
      name: 'LightShaft',
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: true,
    });
    // (merge clones values, so the live uniform objects are attached afterwards)
    material.uniforms.uColor = { value: this.color };
    material.uniforms.uIntensity = this.uIntensity;
    material.uniforms.uDust = this.uDust;
    material.uniforms.uSoftness = { value: options.softness ?? 2 };
    material.uniforms.uFadeIn = { value: options.fadeIn ?? 0.04 };
    material.uniforms.uTime = this.uTime;
    material.uniforms.uAxis = { value: this.axis };

    this.object = new THREE.Mesh(geometry, material);
    this.object.name = 'LightShaft';
    this.object.castShadow = false;
    this.object.receiveShadow = false;
    this.object.renderOrder = 20; // after opaque + most transparents: it is light, it goes on top
  }

  get intensity(): number {
    return this.uIntensity.value;
  }

  set intensity(value: number) {
    this.uIntensity.value = value;
    this.object.visible = value > 0.001;
  }

  get dust(): number {
    return this.uDust.value;
  }

  set dust(value: number) {
    this.uDust.value = value;
  }

  /** Aim the beam so the light travels along `direction` (world space, need not be normalised). */
  pointAlong(direction: THREE.Vector3): this {
    _dir.copy(direction).normalize();
    this.object.quaternion.setFromUnitVectors(_forward, _dir);
    return this;
  }

  /** Aim the beam at a world-space point. */
  pointAt(target: THREE.Vector3): this {
    this.object.getWorldPosition(_target);
    _dir.copy(target).sub(_target);
    if (_dir.lengthSq() > 1e-8) this.pointAlong(_dir);
    return this;
  }

  /** Convenience: make the beam parallel to sunlight (pass `atmosphere.current.sunDirection`). */
  alignToSun(directionTowardSun: THREE.Vector3): this {
    _dir.copy(directionTowardSun).multiplyScalar(-1);
    return this.pointAlong(_dir);
  }

  update(_dt: number, elapsed: number): void {
    this.uTime.value = elapsed;
    // keep the dust sliding along the beam whatever the parent transform is
    this.object.getWorldQuaternion(_quat);
    this.axis.set(0, 0, 1).applyQuaternion(_quat);
  }

  dispose(): void {
    this.object.geometry.dispose();
    this.object.material.dispose();
    this.object.removeFromParent();
  }
}
