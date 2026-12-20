/**
 * Atmosphere — sky, fog, sun, ambient and tone mapping, cross-faded per chapter / story moment.
 * OWNER: Art Direction & Lighting.
 *
 * Owns: scene.fog (FogExp2), the sky dome, the shadow-casting directional sun
 * (+ target), a hemisphere light (the coloured shadow fill), and the renderer's
 * tone mapping / exposure / shadow-map type.
 *
 * Tone mapping: Khronos PBR Neutral. It is a 1:1 pass-through for everything
 * below ~0.76 and only rolls off the highlights, with a mild desaturation at
 * the very top. The muted palette in core/palette.ts therefore lands on screen
 * as authored (ACES and AgX both shift hue / drain saturation across the whole
 * range, which turns the beige-and-rust world muddy), while bright sand and the
 * sun still shoulder off softly instead of clipping.
 *
 * Shadows: PCFShadowMap. In three r187 PCFSoftShadowMap is removed (it warns
 * and falls back) and PCF itself became a 5-tap Vogel disc over hardware
 * 2×2 comparison (≈20 filtered taps) with the kernel size taken from
 * `light.shadow.radius`, so plain PCF *is* the soft option. VSM is avoided: it
 * makes every receiver a caster and bleeds light under tall monoliths.
 *
 * `current` holds LIVE values: colour fields are THREE.Color instances (in the
 * linear working space) and `sunDirection` a Vector3 — all stable references
 * that change in place while blends run. Read them, never write to them.
 */
import * as THREE from 'three';
import { QUALITY } from '../core/defaults';
import { clamp, clamp01, easeInOutSine } from '../core/math';
import type { AtmosphereProfile, GameContext, IAtmosphere, ICameraRig, IPlayer, Settings } from '../core/types';
import { ATMOSPHERE_PRESETS } from './AtmospherePresets';
import { Sky } from './Sky';

const COLOR_KEYS = [
  'skyTop',
  'skyHorizon',
  'skyBottom',
  'fogColor',
  'sunColor',
  'hemiSky',
  'hemiGround',
  'tint',
  'dustColor',
] as const;

const NUMBER_KEYS = [
  'fogDensity',
  'sunIntensity',
  'hemiIntensity',
  'exposure',
  'sunDisc',
  'saturation',
  'contrast',
  'vignette',
  'bloom',
  'dustAmount',
] as const;

type ColorKey = (typeof COLOR_KEYS)[number];
type NumberKey = (typeof NUMBER_KEYS)[number];

/** AtmosphereProfile with concrete, mutable value objects. */
type LiveProfile = { [K in ColorKey]: THREE.Color } & { [K in NumberKey]: number } & { sunDirection: THREE.Vector3 };

class ColorTrack {
  readonly from = new THREE.Color();
  readonly to = new THREE.Color();
  elapsed = 0;
  duration = 0;
  active = false;
}

class NumberTrack {
  from = 0;
  to = 0;
  elapsed = 0;
  duration = 0;
  active = false;
}

class DirectionTrack {
  readonly from = new THREE.Vector3(0, 1, 0);
  readonly to = new THREE.Vector3(0, 1, 0);
  elapsed = 0;
  duration = 0;
  active = false;
}

/** World-space width / height of the sun's shadow frustum (metres). */
const SHADOW_SPAN = 110;
/** Distance from the frustum centre back to the light, and the depth range it covers. */
const SHADOW_LIGHT_DISTANCE = 220;
const SHADOW_FAR = 440;
/** The frustum is nudged toward the sun: what casts into view stands on the sun side. */
const SHADOW_SUN_BIAS = 16;
/** Target penumbra half-width in metres, whatever the map size. */
const SHADOW_SOFTNESS = 0.085;
/** The light never drops below this elevation (keeps the frustum out of the ground). */
const MIN_LIGHT_ELEVATION = 0.07;

const SKY_RADIUS = 600;

const _perp = new THREE.Vector3();
const _viewDir = new THREE.Vector3();
const _centre = new THREE.Vector3();
const _lightDir = new THREE.Vector3();
const _axisX = new THREE.Vector3();
const _axisY = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);

/** Spherical interpolation between two unit vectors. `out` must not alias `a` or `b`. */
function slerpUnit(a: THREE.Vector3, b: THREE.Vector3, t: number, out: THREE.Vector3): THREE.Vector3 {
  const d = clamp(a.dot(b), -1, 1);
  if (d > 0.9995) return out.lerpVectors(a, b, t).normalize();
  if (d < -0.9995) {
    // opposite directions: swing through an arbitrary perpendicular (prefer over the top)
    _perp.set(0, 1, 0);
    if (Math.abs(a.y) > 0.9) _perp.set(1, 0, 0);
    _perp.addScaledVector(a, -_perp.dot(a)).normalize();
    const angle = Math.PI * t;
    return out.copy(a).multiplyScalar(Math.cos(angle)).addScaledVector(_perp, Math.sin(angle));
  }
  const theta = Math.acos(d);
  const s = Math.sin(theta);
  const wa = Math.sin((1 - t) * theta) / s;
  const wb = Math.sin(t * theta) / s;
  return out.set(a.x * wa + b.x * wb, a.y * wa + b.y * wb, a.z * wa + b.z * wb).normalize();
}

export class Atmosphere implements IAtmosphere {
  readonly sun: THREE.DirectionalLight;
  readonly hemi: THREE.HemisphereLight;
  readonly sky: Sky;
  readonly fog: THREE.FogExp2;

  private readonly ctx: GameContext;
  private readonly live: LiveProfile;
  private readonly colorTracks: Record<ColorKey, ColorTrack>;
  private readonly numberTracks: Record<NumberKey, NumberTrack>;
  private readonly directionTrack = new DirectionTrack();
  private dirty = true;
  private shadowTexel = SHADOW_SPAN / 2048;
  private clock = 0;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    const renderer = ctx.renderer;

    // ---- renderer look ----------------------------------------------------
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    // ---- live state ---------------------------------------------------------
    this.live = {
      skyTop: new THREE.Color(),
      skyHorizon: new THREE.Color(),
      skyBottom: new THREE.Color(),
      fogColor: new THREE.Color(),
      sunColor: new THREE.Color(),
      hemiSky: new THREE.Color(),
      hemiGround: new THREE.Color(),
      tint: new THREE.Color(),
      dustColor: new THREE.Color(),
      fogDensity: 0,
      sunIntensity: 0,
      hemiIntensity: 0,
      exposure: 1,
      sunDisc: 0,
      saturation: 1,
      contrast: 1,
      vignette: 0,
      bloom: 0,
      dustAmount: 0,
      sunDirection: new THREE.Vector3(0, 1, 0),
    };
    this.colorTracks = {
      skyTop: new ColorTrack(),
      skyHorizon: new ColorTrack(),
      skyBottom: new ColorTrack(),
      fogColor: new ColorTrack(),
      sunColor: new ColorTrack(),
      hemiSky: new ColorTrack(),
      hemiGround: new ColorTrack(),
      tint: new ColorTrack(),
      dustColor: new ColorTrack(),
    };
    this.numberTracks = {
      fogDensity: new NumberTrack(),
      sunIntensity: new NumberTrack(),
      hemiIntensity: new NumberTrack(),
      exposure: new NumberTrack(),
      sunDisc: new NumberTrack(),
      saturation: new NumberTrack(),
      contrast: new NumberTrack(),
      vignette: new NumberTrack(),
      bloom: new NumberTrack(),
      dustAmount: new NumberTrack(),
    };

    // ---- scene objects ------------------------------------------------------
    this.fog = new THREE.FogExp2(0xffffff, 0.008);
    ctx.scene.fog = this.fog;

    this.sky = new Sky(SKY_RADIUS);
    ctx.scene.add(this.sky.mesh);

    this.hemi = new THREE.HemisphereLight(0xffffff, 0x888888, 1);
    this.hemi.name = 'AtmosphereHemi';
    ctx.scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xffffff, 3);
    this.sun.name = 'AtmosphereSun';
    this.sun.castShadow = true;
    const cam = this.sun.shadow.camera;
    const half = SHADOW_SPAN / 2;
    cam.left = -half;
    cam.right = half;
    cam.top = half;
    cam.bottom = -half;
    cam.near = 1;
    cam.far = SHADOW_FAR;
    cam.updateProjectionMatrix();
    ctx.scene.add(this.sun);
    ctx.scene.add(this.sun.target);

    this.apply(ATMOSPHERE_PRESETS['crash-site'], 0);
    this.commit();
    this.applySettings(ctx.settings);
    this.placeSun(0, 0, 0);
  }

  get current(): Readonly<AtmosphereProfile> {
    return this.live;
  }

  // ---------------------------------------------------------------- blending

  apply(profile: AtmosphereProfile, blendSeconds = 0): void {
    for (let i = 0; i < COLOR_KEYS.length; i++) this.startColor(COLOR_KEYS[i], profile[COLOR_KEYS[i]], blendSeconds);
    for (let i = 0; i < NUMBER_KEYS.length; i++) this.startNumber(NUMBER_KEYS[i], profile[NUMBER_KEYS[i]], blendSeconds);
    this.startDirection(profile.sunDirection, blendSeconds);
  }

  adjust(partial: Partial<AtmosphereProfile>, blendSeconds = 0): void {
    for (let i = 0; i < COLOR_KEYS.length; i++) {
      const value = partial[COLOR_KEYS[i]];
      if (value !== undefined) this.startColor(COLOR_KEYS[i], value, blendSeconds);
    }
    for (let i = 0; i < NUMBER_KEYS.length; i++) {
      const value = partial[NUMBER_KEYS[i]];
      if (value !== undefined) this.startNumber(NUMBER_KEYS[i], value, blendSeconds);
    }
    if (partial.sunDirection !== undefined) this.startDirection(partial.sunDirection, blendSeconds);
  }

  private startColor(key: ColorKey, value: THREE.ColorRepresentation, seconds: number): void {
    const track = this.colorTracks[key];
    track.to.set(value); // hex / css → linear working space
    if (seconds > 0) {
      track.from.copy(this.live[key]);
      track.elapsed = 0;
      track.duration = seconds;
      track.active = true;
    } else {
      track.active = false;
      this.live[key].copy(track.to);
    }
    this.dirty = true;
  }

  private startNumber(key: NumberKey, value: number, seconds: number): void {
    const track = this.numberTracks[key];
    if (!Number.isFinite(value)) return;
    track.to = value;
    if (seconds > 0) {
      track.from = this.live[key];
      track.elapsed = 0;
      track.duration = seconds;
      track.active = true;
    } else {
      track.active = false;
      this.live[key] = value;
    }
    this.dirty = true;
  }

  private startDirection(value: THREE.Vector3, seconds: number): void {
    const track = this.directionTrack;
    if (value.lengthSq() < 1e-8) return;
    track.to.copy(value).normalize();
    if (seconds > 0) {
      track.from.copy(this.live.sunDirection);
      track.elapsed = 0;
      track.duration = seconds;
      track.active = true;
    } else {
      track.active = false;
      this.live.sunDirection.copy(track.to);
    }
    this.dirty = true;
  }

  private advance(dt: number): void {
    for (let i = 0; i < COLOR_KEYS.length; i++) {
      const track = this.colorTracks[COLOR_KEYS[i]];
      if (!track.active) continue;
      track.elapsed += dt;
      const t = clamp01(track.elapsed / track.duration);
      this.live[COLOR_KEYS[i]].lerpColors(track.from, track.to, easeInOutSine(t));
      if (t >= 1) track.active = false;
      this.dirty = true;
    }
    for (let i = 0; i < NUMBER_KEYS.length; i++) {
      const track = this.numberTracks[NUMBER_KEYS[i]];
      if (!track.active) continue;
      track.elapsed += dt;
      const t = clamp01(track.elapsed / track.duration);
      this.live[NUMBER_KEYS[i]] = track.from + (track.to - track.from) * easeInOutSine(t);
      if (t >= 1) track.active = false;
      this.dirty = true;
    }
    const dir = this.directionTrack;
    if (dir.active) {
      dir.elapsed += dt;
      const t = clamp01(dir.elapsed / dir.duration);
      slerpUnit(dir.from, dir.to, easeInOutSine(t), this.live.sunDirection);
      if (t >= 1) dir.active = false;
      this.dirty = true;
    }
  }

  /** Push the live profile into the scene objects (only when something changed). */
  private commit(): void {
    const p = this.live;
    this.fog.color.copy(p.fogColor);
    this.fog.density = Math.max(0, p.fogDensity);

    this.sky.top.copy(p.skyTop);
    this.sky.horizon.copy(p.skyHorizon);
    this.sky.bottom.copy(p.skyBottom);
    this.sky.fog.copy(p.fogColor);
    this.sky.sunColor.copy(p.sunColor);
    this.sky.sunDirection.copy(p.sunDirection);
    this.sky.sunDisc = clamp01(p.sunDisc);

    this.sun.color.copy(p.sunColor);
    this.sun.intensity = Math.max(0, p.sunIntensity);
    this.hemi.color.copy(p.hemiSky);
    this.hemi.groundColor.copy(p.hemiGround);
    this.hemi.intensity = Math.max(0, p.hemiIntensity);

    this.ctx.renderer.toneMappingExposure = Math.max(0.01, p.exposure);
    this.dirty = false;
  }

  // ------------------------------------------------------------------ update

  update(dt: number, _elapsed: number): void {
    this.clock += dt;
    this.advance(dt);
    if (this.dirty) this.commit();

    const rig: ICameraRig | undefined = this.ctx.camera;
    const player: IPlayer | undefined = this.ctx.player;
    const terrain = this.ctx.terrain;

    if (rig) {
      const camera = rig.camera;
      this.sky.update(camera.position, this.clock);

      // Shadow focus = the patch of ground the lens is looking at. In exploration that is the
      // player's surroundings; during a cinematic shot it follows the shot, so the reveal is shadowed too.
      camera.getWorldDirection(_viewDir);
      const groundY = player ? player.position.y : 0;
      let reach = 60;
      if (_viewDir.y < -0.08) reach = (camera.position.y - groundY) / -_viewDir.y;
      reach = clamp(reach, 8, 95);
      _centre.copy(camera.position).addScaledVector(_viewDir, reach);
      _centre.y = terrain ? terrain.heightAt(_centre.x, _centre.z) : groundY;
      this.placeSun(_centre.x, _centre.y, _centre.z);
    } else if (player) {
      this.placeSun(player.position.x, player.position.y, player.position.z);
    }
  }

  /**
   * Centre the shadow frustum on a world point, snapped to whole shadow texels in light space so
   * the rasterised shadow edges stay locked to the world while the focus glides.
   */
  private placeSun(x: number, y: number, z: number): void {
    _lightDir.copy(this.live.sunDirection);
    if (_lightDir.y < MIN_LIGHT_ELEVATION) {
      _lightDir.y = MIN_LIGHT_ELEVATION;
      if (_lightDir.x * _lightDir.x + _lightDir.z * _lightDir.z < 1e-6) _lightDir.x = 1;
    }
    _lightDir.normalize();

    // bias toward the sun (scaled down as the sun climbs — short shadows need no head start)
    x += _lightDir.x * SHADOW_SUN_BIAS;
    z += _lightDir.z * SHADOW_SUN_BIAS;

    // light-space basis, identical to Object3D.lookAt(eye → target, up = +Y) used by the shadow camera
    _axisX.crossVectors(_up, _lightDir);
    if (_axisX.lengthSq() < 1e-8) _axisX.set(1, 0, 0);
    _axisX.normalize();
    _axisY.crossVectors(_lightDir, _axisX);

    const texel = this.shadowTexel;
    const lx = Math.round((x * _axisX.x + y * _axisX.y + z * _axisX.z) / texel) * texel;
    const ly = Math.round((x * _axisY.x + y * _axisY.y + z * _axisY.z) / texel) * texel;
    const lz = x * _lightDir.x + y * _lightDir.y + z * _lightDir.z;

    const target = this.sun.target.position;
    target.set(
      _axisX.x * lx + _axisY.x * ly + _lightDir.x * lz,
      _axisX.y * lx + _axisY.y * ly + _lightDir.y * lz,
      _axisX.z * lx + _axisY.z * ly + _lightDir.z * lz,
    );
    this.sun.position.copy(target).addScaledVector(_lightDir, SHADOW_LIGHT_DISTANCE);
  }

  // ---------------------------------------------------------------- settings

  applySettings(settings: Settings): void {
    const renderer = this.ctx.renderer;
    const shadow = this.sun.shadow;

    const wanted = QUALITY[settings.quality].shadowMap;
    const size = Math.min(wanted, renderer.capabilities.maxTextureSize);

    this.sun.castShadow = settings.shadows;

    if (shadow.mapSize.x !== size || shadow.mapSize.y !== size) {
      shadow.mapSize.set(size, size);
      if (shadow.map) {
        shadow.map.dispose();
        shadow.map = null;
      }
    }

    // Same world-space softness at every map size; biases follow the filter footprint so
    // grazing evening light on flat sand stays free of acne.
    const texel = SHADOW_SPAN / size;
    const radius = clamp(SHADOW_SOFTNESS / texel, 1, 3);
    this.shadowTexel = texel;
    shadow.radius = radius;
    shadow.normalBias = radius * texel * 1.25;
    shadow.bias = -0.00008;
    shadow.needsUpdate = true;
  }

  dispose(): void {
    const scene = this.ctx.scene;
    if (scene.fog === this.fog) scene.fog = null;
    this.sky.dispose();
    scene.remove(this.sun.target);
    scene.remove(this.sun);
    scene.remove(this.hemi);
    this.sun.shadow.map?.dispose();
    this.sun.dispose();
    this.hemi.dispose();
  }
}
