/**
 * THE LAST WIND — airborne dust: the wind made visible.
 * OWNER: Wind & Cloth.
 *
 * One THREE.Points cloud wrapped around the explorer in a tileable volume. All
 * motion happens in the vertex shader: particles are advected by a CPU-integrated
 * wind offset (so a gust speeds them up smoothly instead of teleporting them) and
 * wobble with the shared wind uniforms. Two populations:
 *  - motes: small soft specks drifting through the whole volume,
 *  - streaks: low ribbons of sand skating over the ground, stretched along the wind;
 *    most of them only appear when the wind picks up, so a gust is something you see
 *    coming across the land — one of the clues for where the cloth went.
 */
import * as THREE from 'three';
import { QUALITY } from '../core/defaults';
import { clamp, clamp01, createRng, damp } from '../core/math';
import type { Disposable, GameContext, Updatable } from '../core/types';

/** Director-facing tuning. */
export const DUST_TUNING = {
  /** Particle budget at quality "high" and dustAmount 1. */
  maxParticles: 3600,
  /** Fraction of the budget that are ground streaks. */
  streakShare: 0.42,
  /** Size of the wrap-around volume (m). Keep x and z at 64 (the offset wrap relies on it). */
  volume: new THREE.Vector3(64, 13, 64),
  /** Overall opacity multiplier. */
  opacity: 0.55,
  /** How much faster streaks travel than the air that carries them looks (visual exaggeration). */
  streakSpeed: 1.35,
} as const;

const VERTEX = /* glsl */ `
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform vec3 uCenter;
uniform vec2 uWorldShift;
uniform vec3 uVolume;
uniform vec3 uOffset;
uniform vec3 uGround;      // slope x, slope z, height at the centre
uniform float uPixelScale; // half the drawing-buffer height
uniform float uFogDensity;
uniform float uStreakSpeed;

attribute vec4 aSeed;      // xyz: position in the volume, w: random
attribute vec2 aKind;      // x: 0 mote / 1 streak, y: size

varying float vAlpha;
varying vec2 vAxis;        // screen-space wind direction for streaks
varying float vStretch;
varying float vKind;

void main() {
	float streak = aKind.x;
	float rnd = aSeed.w;

	// advection: every particle rides the integrated wind, at its own pace
	// (quantised to 1/64 so the CPU can wrap the offset by a multiple of the volume without a pop)
	float pace = mix( 0.75 + 0.5 * rnd, uStreakSpeed * ( 0.8 + 0.5 * rnd ), streak );
	pace = floor( pace * 64.0 + 0.5 ) / 64.0;
	vec3 p = aSeed.xyz * uVolume + uOffset * pace;
	p.xz = mod( p.xz + uWorldShift - uCenter.xz + 0.5 * uVolume.xz, uVolume.xz ) - 0.5 * uVolume.xz;

	// how much air is moving here and now
	float air = uWindStrength;

	// height: motes fill the volume (denser near the ground), streaks hug the sand
	float churn = floor( ( 0.5 + rnd ) * 64.0 ) / 64.0;
	float h01 = fract( aSeed.y + uOffset.y * 0.02 * churn );
	float hTri = abs( h01 * 2.0 - 1.0 );
	float moteHeight = pow( h01, 1.9 ) * uVolume.y - 1.0;
	float streakHeight = 0.06 + hTri * hTri * 0.75 + 0.25 * uGust * rnd;
	float groundY = uGround.z + uGround.x * p.x + uGround.y * p.z;
	float y = groundY + mix( moteHeight, streakHeight, streak );

	// wobble: lazy swirl for motes, tight shiver for streaks — scales with the wind so still air is still
	float t = uTime;
	vec3 wobble = vec3(
		sin( t * ( 0.6 + rnd ) + rnd * 40.0 + p.z * 0.21 ),
		sin( t * ( 0.45 + rnd * 0.7 ) + rnd * 17.0 ) * 0.6,
		cos( t * ( 0.5 + rnd * 0.8 ) + rnd * 29.0 + p.x * 0.19 ) );
	float wobbleAmp = mix( 0.05 + 1.0 * air, 0.02 + 0.16 * air, streak );
	vec3 world = vec3( p.x + uCenter.x, y, p.z + uCenter.z ) + wobble * wobbleAmp * vec3( 1.0, mix( 1.0, 0.25, streak ), 1.0 );

	vec4 mv = viewMatrix * vec4( world, 1.0 );
	gl_Position = projectionMatrix * mv;
	float depth = max( 0.1, - mv.z );

	// streaks stretch along the wind as it rises; motes stay round
	float stretch = mix( 1.0, 2.2 + 7.0 * clamp( air - 0.15, 0.0, 1.4 ) + 5.0 * uGust, streak );
	vStretch = stretch;
	float size = aKind.y * mix( 1.0, stretch, streak );
	gl_PointSize = clamp( size * uPixelScale * projectionMatrix[ 1 ][ 1 ] / depth, 1.0, 96.0 );

	// screen-space direction of the wind at this particle
	vec4 ahead = projectionMatrix * viewMatrix * vec4( world + vec3( uWindDir.x, 0.0, uWindDir.y ), 1.0 );
	vec2 axis = ahead.xy / max( ahead.w, 0.001 ) - gl_Position.xy / max( gl_Position.w, 0.001 );
	axis.x *= projectionMatrix[ 1 ][ 1 ] / projectionMatrix[ 0 ][ 0 ]; // aspect
	vAxis = length( axis ) > 1e-5 ? normalize( axis ) : vec2( 1.0, 0.0 );

	// visibility
	vec2 edge = 1.0 - abs( p.xz ) / ( 0.5 * uVolume.xz );
	float wrapFade = smoothstep( 0.0, 0.14, min( edge.x, edge.y ) );      // hides the wrap-around
	float nearFade = smoothstep( 1.5, 6.0, depth );
	float fog = exp( - uFogDensity * uFogDensity * depth * depth );       // dust dissolves into the haze
	// streaks wake up as the wind rises: each has its own threshold, so gusts visibly add more
	float wake = mix( 1.0, smoothstep( rnd * 0.75, rnd * 0.75 + 0.22, air + uGust * 0.5 ), streak );
	float moteLife = ( 0.35 + 0.65 * smoothstep( 0.0, 0.25, air ) + 0.3 * uGust ) * ( 1.0 - smoothstep( 0.86, 1.0, h01 ) );
	float twinkle = 0.7 + 0.3 * sin( t * ( 1.0 + rnd * 2.0 ) + rnd * 60.0 );
	vAlpha = wrapFade * nearFade * fog * mix( moteLife * twinkle, wake * ( 0.55 + 0.6 * uGust ), streak );
	// a point clamped to one pixel would otherwise sparkle
	vAlpha *= clamp( size * uPixelScale * projectionMatrix[ 1 ][ 1 ] / depth, 0.25, 1.0 );
	vKind = streak;
}
`;

const FRAGMENT = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;

varying float vAlpha;
varying vec2 vAxis;
varying float vStretch;
varying float vKind;

void main() {
	vec2 c = gl_PointCoord * 2.0 - 1.0;
	c.y = - c.y;
	// rotate into the wind's screen direction, then squash across it
	float along = dot( c, vAxis );
	float across = dot( c, vec2( - vAxis.y, vAxis.x ) ) * vStretch;
	float d2 = along * along + across * across;
	float soft = exp( - d2 * 3.2 ) - 0.04;
	// streaks have a brighter head and a fading tail
	float tail = mix( 1.0, 0.55 + 0.45 * smoothstep( - 1.0, 0.6, along ), vKind );
	float alpha = clamp( soft, 0.0, 1.0 ) * tail * vAlpha * uOpacity;
	if ( alpha < 0.004 ) discard;
	gl_FragColor = vec4( uColor, alpha );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}
`;

export class WindParticles implements Updatable, Disposable {
  readonly points: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;

  private readonly ctx: GameContext;
  private readonly capacity: number;
  private readonly offset = new THREE.Vector3();
  private readonly center = new THREE.Vector3();
  private readonly wind = new THREE.Vector3();
  private readonly color = new THREE.Color(0xd8cbb3);
  private readonly size = new THREE.Vector2();
  private readonly ground = new THREE.Vector3();
  private readonly groundTarget = new THREE.Vector3();
  private density = 0;
  private groundTimer = 0;
  private started = false;

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    const capacity = (this.capacity = DUST_TUNING.maxParticles);
    const rng = createRng(0xd057);

    const seeds = new Float32Array(capacity * 4);
    const kinds = new Float32Array(capacity * 2);
    const positions = new Float32Array(capacity * 3); // unused by the shader, required by three
    // Interleave the two populations so any draw-range prefix keeps the same mix.
    for (let i = 0; i < capacity; i++) {
      const streak = rng() < DUST_TUNING.streakShare;
      seeds[i * 4] = rng();
      seeds[i * 4 + 1] = rng();
      seeds[i * 4 + 2] = rng();
      seeds[i * 4 + 3] = rng();
      kinds[i * 2] = streak ? 1 : 0;
      kinds[i * 2 + 1] = streak ? 0.035 + rng() * 0.035 : 0.03 + rng() * rng() * 0.07;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    geometry.setAttribute('aKind', new THREE.BufferAttribute(kinds, 2));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);
    geometry.setDrawRange(0, 0);

    // The wind uniforms are the shared objects owned by the wind system; they are swapped in on
    // the first update (constructors may not reach other systems). Placeholders until then.
    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uWindDir: { value: new THREE.Vector2(0, -1) },
        uWindStrength: { value: 0 },
        uGust: { value: 0 },
        uWorldShift: { value: new THREE.Vector2() },
        uCenter: { value: this.center },
        uVolume: { value: DUST_TUNING.volume.clone() },
        uOffset: { value: this.offset },
        uGround: { value: this.ground },
        uPixelScale: { value: 540 },
        uFogDensity: { value: 0.01 },
        uStreakSpeed: { value: DUST_TUNING.streakSpeed },
        uColor: { value: this.color },
        uOpacity: { value: DUST_TUNING.opacity },
      },
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.NormalBlending,
    });

    this.points = new THREE.Points(geometry, material);
    this.points.name = 'wind-dust';
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    this.points.matrixAutoUpdate = false;
    ctx.scene.add(this.points);
  }

  update(dt: number, _elapsed: number): void {
    const ctx = this.ctx;
    const uniforms = this.points.material.uniforms;
    const wind = ctx.wind;

    if (!this.started) {
      this.started = true;
      // share the wind system's uniform objects (never clone them)
      uniforms.uTime = wind.uniforms.uTime;
      uniforms.uWindDir = wind.uniforms.uWindDir;
      uniforms.uWindStrength = wind.uniforms.uWindStrength;
      uniforms.uGust = wind.uniforms.uGust;
      uniforms.uWorldShift = wind.uniforms.uWorldShift;
      this.points.material.uniformsNeedUpdate = true;
      this.center.copy(ctx.player.position);
      this.groundTimer = 0;
    }

    // follow the explorer
    const pp = ctx.player.position;
    this.center.set(pp.x, 0, pp.z);

    // integrate the local wind so particles accelerate and slow with it, gust fronts included
    wind.sample(pp, this.wind);
    this.offset.x += this.wind.x * dt;
    this.offset.z += this.wind.z * dt;
    this.offset.y += (0.4 + this.wind.length() * 0.25) * dt; // slow vertical churn
    // keep the offset small for float precision; the volume is periodic at any multiple of its size
    const volume = DUST_TUNING.volume;
    const wrapX = volume.x * 64;
    const wrapZ = volume.z * 64;
    if (Math.abs(this.offset.x) > wrapX) this.offset.x -= Math.sign(this.offset.x) * wrapX;
    if (Math.abs(this.offset.z) > wrapZ) this.offset.z -= Math.sign(this.offset.z) * wrapZ;
    if (this.offset.y > 3200) this.offset.y -= 3200; // 3200 * 0.02 = 64 → whole turns for every particle

    // local ground plane (height + slope) so low streaks follow dunes; refreshed a few times a second
    this.groundTimer -= dt;
    if (this.groundTimer <= 0) {
      this.groundTimer = 0.12;
      const terrain = ctx.terrain;
      const span = 7;
      const h = terrain.heightAt(pp.x, pp.z);
      const sx = (terrain.heightAt(pp.x + span, pp.z) - terrain.heightAt(pp.x - span, pp.z)) / (span * 2);
      const sz = (terrain.heightAt(pp.x, pp.z + span) - terrain.heightAt(pp.x, pp.z - span)) / (span * 2);
      this.groundTarget.set(clamp(sx, -0.6, 0.6), clamp(sz, -0.6, 0.6), h);
    }
    const k = 1 - Math.exp(-6 * dt);
    this.ground.x += (this.groundTarget.x - this.ground.x) * k;
    this.ground.y += (this.groundTarget.y - this.ground.y) * k;
    this.ground.z += (this.groundTarget.z - this.ground.z) * (1 - Math.exp(-10 * dt));

    // look: colour and amount from the atmosphere, budget from the quality setting
    const atmosphere = ctx.atmosphere.current;
    this.color.set(atmosphere.dustColor);
    const fog = ctx.scene.fog;
    uniforms.uFogDensity.value = fog instanceof THREE.FogExp2 ? fog.density : atmosphere.fogDensity;
    const budget = clamp01(atmosphere.dustAmount) * QUALITY[ctx.settings.quality].particles;
    this.density = damp(this.density, budget, 1.5, dt);
    this.points.geometry.setDrawRange(0, Math.floor(this.capacity * clamp01(this.density)));
    this.points.visible = this.density > 0.002;

    ctx.renderer.getDrawingBufferSize(this.size);
    uniforms.uPixelScale.value = this.size.y * 0.5;
  }

  dispose(): void {
    this.ctx.scene.remove(this.points);
    this.points.geometry.dispose();
    this.points.material.dispose();
  }
}
