/**
 * PLUME FIELD — the wind made visible. OWNER: World (Chapter 5, The White Fields).
 *
 * A GPU-instanced field of pale plume-grass (pampas-like: thin stem, soft curved
 * ivory tuft), white flowers and drifting seed-fluff.
 *
 * Layers
 *   near     a 4 × 4 ring of 36 m chunks that follows the explorer. Chunks are re-filled on the
 *            CPU (deterministically, from hashed world cells) only when the explorer crosses a
 *            chunk boundary, at most two per frame; plumes shrink into the ground at the rim of
 *            the ring, so nothing ever pops. This is where the density is.
 *   far      a sparse, static layer of taller plumes over the whole field (a few big chunks),
 *            so the field still reads to the horizon in low shots.
 *   flowers  static authored clusters.     planted  static authored individual plumes.
 *   fluff    one Points system of seed-fluff in a wrapped box around the explorer.
 *
 * Everything bends in ONE vertex shader, from world-space instance roots:
 *   - the shared wind uniforms (`ctx.wind.uniforms`, referenced, never cloned): long travelling
 *     bands that mirror `WindSystem.sample`, a shorter ripple, per-blade flutter;
 *   - gust fronts, mirrored from the `wind:gust` event so every gust is a visible wave that
 *     rolls downwind across the whole field as a band of bending and brightening;
 *   - pushers (explorer, the explorer's wake, the cloth when it flies low): blades bend away;
 *   - rings (slow circles spreading from a point), and the two analytic "flatten" masks the
 *     chapter drives: a turning spiral and a mown corridor along a polyline.
 * Lighting is computed per vertex (wrap + back-light + sky/ground fill) from the live
 * atmosphere profile, so it follows every story-driven change of light; fog, tone mapping and
 * output colour space use three's own chunks.
 *
 * The meshes ignore `modelMatrix`: instance roots are world positions. Keep `group` at identity.
 *
 * Usage
 *   const plumes = new PlumeField(ctx, { terrain, bounds, density, seed, focus: spawn });
 *   group.add(plumes.group);   plumes.update(dt, elapsed);   plumes.dispose();
 */
import * as THREE from 'three';
import { QUALITY } from '../core/defaults';
import { TAU, clamp, clamp01, createRng, damp, lerp } from '../core/math';
import { PALETTE } from '../core/palette';
import type { Disposable, GameContext, ITerrain, Updatable } from '../core/types';

// ------------------------------------------------------------------ options

export interface PlumeFlowerCluster {
  x: number;
  z: number;
  radius: number;
  /** Flowers at full quality. */
  count: number;
}

export interface PlantedPlume {
  x: number;
  z: number;
  /** Metres. */
  height: number;
}

export interface PlumeFieldOptions {
  terrain: ITerrain;
  /** Plumes never grow outside this rectangle. */
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  /** 0..1 at a world point: dense drifts, thinning edges, 0 on bare paths and clearings. Must be deterministic. */
  density: (x: number, z: number) => number;
  /** Optional height multiplier at a world point (short grass at a threshold, tall on a crest). */
  heightScale?: (x: number, z: number) => number;
  seed: number;
  /** Where the explorer starts, so the first frame already has grass. */
  focus?: { x: number; z: number };
  flowers?: PlumeFlowerCluster[];
  planted?: PlantedPlume[];
  /** Seed-fluff particles at full quality. Default 520; 0 disables them. */
  fluff?: number;
}

export interface PlumeRingOptions {
  /** Peak bend in radians; negative bows the grass inward. Default 0.55. */
  strength?: number;
  /** m/s; negative shrinks the ring toward its centre. Default 6. */
  speed?: number;
  /** Radius the ring starts at. Default 0. */
  from?: number;
  /** Radius at which it has died away. Default 40. */
  to?: number;
  /** Half-width of the bent band in metres. Default 2.2. */
  width?: number;
}

export interface PlumeFieldStats {
  nearInstances: number;
  nearCapacity: number;
  farInstances: number;
  flowerInstances: number;
  plantedInstances: number;
  fluffPoints: number;
  /** Triangles submitted if every mesh were in view. */
  triangles: number;
  /** Upper bound on draw calls (every mesh in view). */
  drawCalls: number;
}

// ------------------------------------------------------------------- tuning

const CHUNK = 36;
const GRID = 4;
/** Near plumes shrink away between these distances from the fade centre (m). */
const FADE_START = 38;
const FADE_END = 50;
/** The ring of chunks / the fade circle sit this far ahead of the explorer, toward where the camera looks (m). */
const GRID_LEAD = 12;
const FADE_LEAD = 10;
/** Near-layer cells per chunk side at full quality (36 m / 42 = 0.86 m → at most 1.36 plumes per m²). */
const NEAR_CELLS = 42;
/** Far-layer cell at full quality (m). */
const FAR_CELL = 2.8;
const FAR_COLUMNS = 2;
const FAR_ROWS = 4;
const REFILLS_PER_FRAME = 2;
const FRONT_SLOTS = 3;
const PUSHER_SLOTS = 3;
const RING_SLOTS = 3;
const THREAD_POINTS = 4;
/** Must match WIND_TUNING.frontSpeed / frontLead in the wind system (how a gust front crosses the land). */
const FRONT_SPEED = 20;
const FRONT_LEAD = 7;
const FLUFF_BOX = new THREE.Vector3(84, 16, 84);

const W = PALETTE.whiteFields;

// ------------------------------------------------------------------ shaders

const PLUME_VERTEX = /* glsl */ `
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform vec4 uFade;
uniform vec3 uShape;
uniform vec4 uPushers[${PUSHER_SLOTS}];
uniform float uPushPower[${PUSHER_SLOTS}];
uniform vec4 uFronts[${FRONT_SLOTS}];
uniform vec2 uFrontShape[${FRONT_SLOTS}];
uniform vec4 uRings[${RING_SLOTS}];
uniform float uRingWidth[${RING_SLOTS}];
uniform vec4 uSpiral;
uniform float uSpiralTurn;
uniform vec2 uThread[${THREAD_POINTS}];
uniform vec3 uThreadShape;
uniform float uMowGlow;
uniform vec3 uSunDir;
uniform vec3 uSunLight;
uniform vec3 uSkyLight;
uniform vec3 uGroundLight;

attribute vec4 aOffset;
attribute vec4 aData;
attribute vec3 aColor;
attribute float aBend;

varying vec3 vColor;
#include <fog_pars_vertex>

void main() {
	vec3 root = aOffset.xyz;
	float rnd = aData.y;

	// the near layer shrinks into the ground at the rim of its ring of chunks
	// (and the big far plumes make way for them there)
	float fromFocus = distance( root.xz, uFade.xy );
	float fade = uFade.z < uFade.w ? 1.0 - smoothstep( uFade.z, uFade.w, fromFocus ) : smoothstep( uFade.w, uFade.z, fromFocus );

	// unit plume -> yawed, scaled, still upright
	float cy = cos( aData.x );
	float sy = sin( aData.x );
	vec3 shaped = vec3( position.x * aData.w, position.y, position.z * aData.w ) * ( aOffset.w * fade );
	vec3 p = vec3( shaped.x * cy + shaped.z * sy, shaped.y, shaped.z * cy - shaped.x * sy );
	vec3 n = vec3( normal.x * cy + normal.z * sy, normal.y, normal.z * cy - normal.x * sy );

	// ---- the wind: long travelling bands (the same field WindSystem.sample uses) + a shorter ripple
	float along = dot( root.xz, uWindDir );
	float across = root.z * uWindDir.x - root.x * uWindDir.y;
	float band = 0.5 + 0.5 * sin( along * 0.045 - uTime * 0.55 + sin( across * 0.021 + uTime * 0.11 ) * 1.8 );
	float ripple = 0.5 + 0.5 * sin( along * 0.21 - uTime * 1.7 + across * 0.045 + rnd * 0.9 );
	float wave = band * 0.72 + ripple * 0.28;
	vec2 lean = uWindDir * uWindStrength * ( 0.26 + 0.66 * wave );
	float shine = wave * uWindStrength * 0.55 + uGust * 0.12;

	// ---- gust fronts: each one a band that rolls downwind at the speed the wind system moves it
	for ( int i = 0; i < ${FRONT_SLOTS}; i ++ ) {
		vec4 front = uFronts[ i ];
		vec2 frontShape = uFrontShape[ i ];
		float tau = uTime - front.w - ( dot( root.xz, front.xy ) - front.z ) / ${FRONT_SPEED.toFixed(1)};
		float attack = min( 0.7, frontShape.y * 0.25 );
		float env = smoothstep( 0.0, attack, tau ) * ( 1.0 - smoothstep( frontShape.y * 0.5, frontShape.y, tau ) );
		float gustHere = frontShape.x * env;
		lean += front.xy * gustHere * 0.9;
		shine += gustHere;
	}

	// ---- flutter: every blade has its own small life
	float flutterA = sin( uTime * ( 2.6 + rnd * 2.2 ) + rnd * 37.0 );
	float flutterB = cos( uTime * ( 3.4 + rnd * 1.7 ) + rnd * 91.0 );
	vec2 crossDir = vec2( - uWindDir.y, uWindDir.x );
	lean += ( uWindDir * flutterA * 0.5 + crossDir * flutterB ) * uShape.y * ( 0.25 + uWindStrength );

	// ---- pushers: bend away from the explorer, their wake, the cloth
	for ( int i = 0; i < ${PUSHER_SLOTS}; i ++ ) {
		vec4 pusher = uPushers[ i ];
		vec2 away = root.xz - pusher.xz;
		float awayLen = length( away );
		float push = ( 1.0 - smoothstep( pusher.w * 0.3, pusher.w, awayLen ) ) * uPushPower[ i ];
		lean = lean * ( 1.0 - 0.6 * push ) + ( away / max( awayLen, 0.05 ) ) * push * 1.05;
	}

	// ---- rings: slow circles spreading through the grass
	for ( int i = 0; i < ${RING_SLOTS}; i ++ ) {
		vec4 ring = uRings[ i ];
		vec2 out2 = root.xz - ring.xy;
		float outLen = length( out2 );
		float ringX = ( outLen - ring.z ) / max( uRingWidth[ i ], 0.01 );
		float ringBend = exp( - ringX * ringX ) * ring.w;
		lean += ( out2 / max( outLen, 0.05 ) ) * ringBend;
		shine += abs( ringBend ) * 0.6;
	}

	// ---- flatten field 1: the spiral (three turns, laid along the arm)
	float laid = 0.0;
	vec2 layDir = uWindDir;
	{
		vec2 fromCentre = root.xz - uSpiral.xy;
		float radius = length( fromCentre );
		float angle = atan( fromCentre.y, fromCentre.x );
		float arm = fract( radius / ( uSpiral.z / 3.0 ) - angle / 6.2831853 + uSpiralTurn );
		float stripe = 1.0 - smoothstep( 0.17, 0.3, abs( arm - 0.5 ) );
		float reach = uSpiral.w * uSpiral.z * 1.2;
		float inside = ( 1.0 - smoothstep( reach - 4.0, reach, radius ) )
			* ( 1.0 - smoothstep( uSpiral.z * 0.88, uSpiral.z, radius ) )
			* smoothstep( 1.5, 4.0, radius );
		float spiralLaid = stripe * inside * step( 0.001, uSpiral.w );
		vec2 radial = fromCentre / max( radius, 0.05 );
		vec2 armDir = normalize( vec2( - radial.y, radial.x ) + radial * 0.22 );
		layDir = mix( layDir, armDir, step( 0.01, spiralLaid ) );
		laid = spiralLaid;
	}

	// ---- flatten field 2: the corridor, mown from its first point to uThreadShape.y metres along it
	{
		float best = 1.0e6;
		float bestAlong = 0.0;
		vec2 bestDir = vec2( 0.0, - 1.0 );
		float walked = 0.0;
		for ( int i = 0; i < ${THREAD_POINTS - 1}; i ++ ) {
			vec2 segA = uThread[ i ];
			vec2 segAB = uThread[ i + 1 ] - segA;
			float segLen = max( length( segAB ), 0.001 );
			float segT = clamp( dot( root.xz - segA, segAB ) / ( segLen * segLen ), 0.0, 1.0 );
			float segDist = distance( root.xz, segA + segAB * segT );
			if ( segDist < best ) {
				best = segDist;
				bestAlong = walked + segT * segLen;
				bestDir = segAB / segLen;
			}
			walked += segLen;
		}
		float lane = 1.0 - smoothstep( uThreadShape.x - uThreadShape.z, uThreadShape.x + uThreadShape.z, best );
		float mown = 1.0 - smoothstep( uThreadShape.y - 5.0, uThreadShape.y, bestAlong );
		float threadLaid = lane * mown * step( 0.01, uThreadShape.y );
		if ( threadLaid > laid ) {
			laid = threadLaid;
			layDir = bestDir;
		}
		// the mowing front itself flashes as it runs
		shine += lane * ( 1.0 - smoothstep( 0.0, 10.0, abs( bestAlong - uThreadShape.y ) ) ) * uMowGlow;
	}

	// ---- bend: every vertex turns about the root, further the higher it sits
	float leanLen = length( lean );
	vec2 leanDir = leanLen > 0.0001 ? lean / leanLen : uWindDir;
	float theta = min( leanLen * uShape.x, 1.25 );
	vec2 mixedDir = mix( leanDir, layDir, laid );
	vec2 bendDir = mixedDir / max( length( mixedDir ), 0.001 );
	theta = mix( theta, 1.42 - 0.07 * flutterA * uWindStrength, laid );
	float bend = aBend;
	float profile = mix( bend * ( 0.35 + 0.65 * bend ), min( 1.0, bend * 3.0 ), laid );
	float turn = theta * profile;
	float ct = cos( turn );
	float st = sin( turn );

	float pForward = dot( p.xz, bendDir );
	vec2 pSide = p.xz - bendDir * pForward;
	vec2 pFlat = pSide + bendDir * ( pForward * ct + p.y * st );
	float pUp = p.y * ct - pForward * st;
	vec3 world = vec3( root.x + pFlat.x, root.y + pUp + laid * 0.07 * fade, root.z + pFlat.y );

	float nForward = dot( n.xz, bendDir );
	vec2 nSide = n.xz - bendDir * nForward;
	vec2 nFlat = nSide + bendDir * ( nForward * ct + n.y * st );
	vec3 worldNormal = normalize( vec3( nFlat.x, n.y * ct - nForward * st, nFlat.y ) );

	// ---- light: sun wrapped round a soft body, a little of it through the plume, open sky fill
	float wrap = clamp( ( dot( worldNormal, uSunDir ) + 0.55 ) / 1.55, 0.0, 1.0 );
	vec3 toCamera = normalize( cameraPosition - world );
	float backLit = pow( clamp( dot( toCamera, - uSunDir ) * 0.5 + 0.5, 0.0, 1.0 ), 3.0 );
	vec3 light = mix( uGroundLight, uSkyLight, 0.5 + 0.5 * worldNormal.y )
		+ uSunLight * ( wrap * 0.8 + backLit * 0.4 * bend );
	// a plume laid toward the sun shows its silk
	float towardSun = clamp( dot( vec3( bendDir.x, 0.0, bendDir.y ), uSunDir ), 0.0, 1.0 ) * st;
	float sheen = 1.0 + ( shine * uShape.z + towardSun * 0.22 + laid * 0.2 ) * bend;
	vec3 tint = mix( vec3( 0.93, 0.97, 1.04 ), vec3( 1.05, 1.0, 0.91 ), aData.z );
	vColor = aColor * tint * light * sheen;

	vec4 mvPosition = viewMatrix * vec4( world, 1.0 );
	gl_Position = projectionMatrix * mvPosition;
	#include <fog_vertex>
}
`;

const PLUME_FRAGMENT = /* glsl */ `
varying vec3 vColor;
#include <fog_pars_fragment>

void main() {
	gl_FragColor = vec4( vColor, 1.0 );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}
`;

const FLUFF_VERTEX = /* glsl */ `
uniform float uTime;
uniform float uGust;
uniform float uWindStrength;
uniform vec3 uDrift;
uniform vec3 uBoxMin;
uniform vec3 uBoxSize;
uniform float uPixel;

attribute float aSeed;

varying float vAlpha;
#include <fog_pars_vertex>

void main() {
	// a wrapped box of motes: world-stable while the box follows the explorer
	vec3 base = position * uBoxSize + uDrift * ( 0.7 + 0.6 * aSeed );
	base.y += uGust * ( 1.5 + 3.0 * aSeed ) + sin( uTime * ( 0.5 + aSeed ) + aSeed * 40.0 ) * 0.6;
	base.x += sin( uTime * 0.7 + aSeed * 23.0 ) * 0.5;
	base.z += cos( uTime * 0.6 + aSeed * 31.0 ) * 0.5;
	vec3 inBox = mod( base - uBoxMin, uBoxSize );
	vec3 world = uBoxMin + inBox;
	vec3 unit = inBox / uBoxSize;
	vec3 edge = smoothstep( vec3( 0.0 ), vec3( 0.12 ), unit ) * ( 1.0 - smoothstep( vec3( 0.88 ), vec3( 1.0 ), unit ) );
	vAlpha = edge.x * edge.y * edge.z * ( 0.3 + 0.7 * clamp( uWindStrength + uGust, 0.0, 1.0 ) );

	vec4 mvPosition = viewMatrix * vec4( world, 1.0 );
	gl_Position = projectionMatrix * mvPosition;
	gl_PointSize = clamp( uPixel * ( 0.07 + 0.1 * aSeed ) / max( - mvPosition.z, 1.0 ), 1.0, 24.0 );
	#include <fog_vertex>
}
`;

const FLUFF_FRAGMENT = /* glsl */ `
uniform vec3 uFluffColor;
uniform float uOpacity;

varying float vAlpha;
#include <fog_pars_fragment>

void main() {
	vec2 fromCentre = gl_PointCoord - vec2( 0.5 );
	float soft = 1.0 - smoothstep( 0.25, 1.0, dot( fromCentre, fromCentre ) * 4.0 );
	float alpha = soft * vAlpha * uOpacity;
	if ( alpha < 0.01 ) discard;
	gl_FragColor = vec4( uFluffColor, alpha );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}
`;

// --------------------------------------------------------------- geometries

class SoupBuilder {
  private readonly positions: number[] = [];
  private readonly normals: number[] = [];
  private readonly colors: number[] = [];
  private readonly bends: number[] = [];
  private readonly indices: number[] = [];

  vertex(x: number, y: number, z: number, nx: number, ny: number, nz: number, color: THREE.Color, bend: number): number {
    const length = Math.hypot(nx, ny, nz) || 1;
    this.positions.push(x, y, z);
    this.normals.push(nx / length, ny / length, nz / length);
    this.colors.push(color.r, color.g, color.b);
    this.bends.push(bend);
    return this.positions.length / 3 - 1;
  }

  tri(a: number, b: number, c: number): void {
    this.indices.push(a, b, c);
  }

  get triangles(): number {
    return this.indices.length / 3;
  }

  /** The shared (non-instanced) attributes of one plant shape. */
  build(): PlantShape {
    return {
      position: new THREE.Float32BufferAttribute(this.positions, 3),
      normal: new THREE.Float32BufferAttribute(this.normals, 3),
      color: new THREE.Float32BufferAttribute(this.colors, 3),
      bend: new THREE.Float32BufferAttribute(this.bends, 1),
      index: new THREE.Uint16BufferAttribute(this.indices, 1),
      triangles: this.triangles,
    };
  }
}

interface PlantShape {
  position: THREE.BufferAttribute;
  normal: THREE.BufferAttribute;
  color: THREE.BufferAttribute;
  bend: THREE.BufferAttribute;
  index: THREE.BufferAttribute;
  triangles: number;
}

interface PlumeColors {
  stemDark: THREE.Color;
  stem: THREE.Color;
  leaf: THREE.Color;
  husk: THREE.Color;
  ivory: THREE.Color;
  ivoryWarm: THREE.Color;
  white: THREE.Color;
  heart: THREE.Color;
}

function plumeColors(): PlumeColors {
  const stem = new THREE.Color(W.stem);
  const ivory = new THREE.Color(W.ivory);
  return {
    stemDark: stem.clone().multiplyScalar(0.62),
    stem,
    leaf: new THREE.Color(W.green).lerp(stem, 0.35),
    husk: stem.clone().lerp(ivory, 0.55),
    ivory: ivory.clone().multiplyScalar(0.9),
    ivoryWarm: ivory.clone().lerp(new THREE.Color(W.sun), 0.3).multiplyScalar(0.84),
    white: ivory.clone().lerp(new THREE.Color(0xffffff), 0.55),
    heart: new THREE.Color(W.sun).multiplyScalar(0.92),
  };
}

/**
 * The near plume, one unit tall, drooping toward +X: a stem, two arching leaves and a soft
 * three-sided tuft (15 triangles). `bend` is the height fraction the shader bends by.
 */
function createPlumeShape(c: PlumeColors): PlantShape {
  const b = new SoupBuilder();

  // stem
  const s0 = b.vertex(-0.016, -0.02, 0, 0, 0.3, 1, c.stemDark, 0);
  const s1 = b.vertex(0.016, -0.02, 0, 0, 0.3, 1, c.stemDark, 0);
  const s2 = b.vertex(0, 0.5, 0, 0, 0.3, 1, c.husk, 0.5);
  b.tri(s0, s1, s2);

  // four leaves arching out of the crown
  for (let i = 0; i < 4; i++) {
    const angle = 2.2 + i * 1.7;
    const dx = Math.cos(angle);
    const dz = Math.sin(angle);
    const l0 = b.vertex(-dz * 0.036, -0.02, dx * 0.036, dx * 0.2, 1, dz * 0.2, c.stemDark, 0);
    const l1 = b.vertex(dz * 0.036, -0.02, -dx * 0.036, dx * 0.2, 1, dz * 0.2, c.stem, 0);
    const l2 = b.vertex(dx * 0.3, 0.42 - i * 0.06, dz * 0.3, dx * 0.4, 1, dz * 0.4, c.leaf, 0.3);
    b.tri(l0, l1, l2);
  }

  // tuft: husk point → belly ring → shoulder ring → drooping tip
  const husk = b.vertex(0, 0.46, 0, -0.2, -1, 0, c.husk, 0.46);
  const belly: number[] = [];
  const shoulder: number[] = [];
  for (let j = 0; j < 3; j++) {
    const angle = (j / 3) * TAU + 0.5;
    const dx = Math.cos(angle);
    const dz = Math.sin(angle);
    belly.push(b.vertex(0.012 + dx * 0.115, 0.6, dz * 0.115, dx, 0.12, dz, j === 1 ? c.ivoryWarm : c.ivory, 0.63));
    shoulder.push(b.vertex(0.055 + dx * 0.085, 0.82, dz * 0.085, dx, 0.3, dz, j === 2 ? c.ivory : c.white, 0.83));
  }
  const tip = b.vertex(0.13, 0.985, 0, 0.5, 0.85, 0, c.white, 1);
  for (let j = 0; j < 3; j++) {
    const k = (j + 1) % 3;
    b.tri(husk, belly[k], belly[j]);
    b.tri(belly[j], belly[k], shoulder[k]);
    b.tri(belly[j], shoulder[k], shoulder[j]);
    b.tri(shoulder[j], shoulder[k], tip);
  }
  return b.build();
}

/** The far plume: one fat three-sided spindle from the ground (6 triangles). */
function createFarPlumeShape(c: PlumeColors): PlantShape {
  const b = new SoupBuilder();
  const base = b.vertex(0, -0.02, 0, 0, -1, 0, c.stemDark, 0);
  const ring: number[] = [];
  for (let j = 0; j < 3; j++) {
    const angle = (j / 3) * TAU + 0.2;
    const dx = Math.cos(angle);
    const dz = Math.sin(angle);
    ring.push(b.vertex(0.02 + dx * 0.1, 0.62, dz * 0.1, dx, 0.2, dz, j === 0 ? c.ivoryWarm : c.ivory, 0.62));
  }
  const tip = b.vertex(0.12, 0.99, 0, 0.5, 0.85, 0, c.white, 1);
  for (let j = 0; j < 3; j++) {
    const k = (j + 1) % 3;
    b.tri(base, ring[k], ring[j]);
    b.tri(ring[j], ring[k], tip);
  }
  return b.build();
}

/** A white star flower on a short stem, one unit tall (7 triangles). */
function createFlowerShape(c: PlumeColors): PlantShape {
  const b = new SoupBuilder();
  const s0 = b.vertex(-0.035, -0.02, 0, 0, 0.3, 1, c.stemDark, 0);
  const s1 = b.vertex(0.035, -0.02, 0, 0, 0.3, 1, c.stem, 0);
  const s2 = b.vertex(0, 0.82, 0, 0, 0.3, 1, c.leaf, 0.8);
  b.tri(s0, s1, s2);
  const heart = b.vertex(0, 0.84, 0, 0, 1, 0, c.heart, 0.84);
  const petals: number[] = [];
  for (let j = 0; j < 6; j++) {
    const angle = (j / 6) * TAU;
    const r = j % 2 === 0 ? 0.46 : 0.24;
    const dx = Math.cos(angle);
    const dz = Math.sin(angle);
    petals.push(b.vertex(dx * r, j % 2 === 0 ? 1 : 0.9, dz * r, dx * 0.5, 1, dz * 0.5, j % 2 === 0 ? c.white : c.ivory, 1));
  }
  for (let j = 0; j < 6; j++) b.tri(heart, petals[(j + 1) % 6], petals[j]);
  return b.build();
}

/** Deterministic hash of an integer cell → [0, 1). */
function cellHash(x: number, z: number, salt: number): number {
  let h = Math.imul(x | 0, 374761393) ^ Math.imul(z | 0, 668265263) ^ Math.imul(salt | 0, 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

const modulo = (value: number, n: number): number => ((value % n) + n) % n;

// -------------------------------------------------------------------- field

interface InstancedLayer {
  mesh: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.ShaderMaterial>;
  offsets: Float32Array;
  data: Float32Array;
  offsetAttribute: THREE.InstancedBufferAttribute;
  dataAttribute: THREE.InstancedBufferAttribute;
  capacity: number;
  count: number;
  triangles: number;
}

interface NearChunk extends InstancedLayer {
  ix: number;
  iz: number;
  filled: boolean;
}

interface Ring {
  active: boolean;
  radius: number;
  from: number;
  to: number;
  speed: number;
  strength: number;
}

export class PlumeField implements Updatable, Disposable {
  readonly group = new THREE.Group();
  /** Total length of the corridor set with `setThread`, in metres. */
  threadLength = 0;

  private readonly ctx: GameContext;
  private readonly terrain: ITerrain;
  private readonly bounds: PlumeFieldOptions['bounds'];
  private readonly density: (x: number, z: number) => number;
  private readonly heightScale: ((x: number, z: number) => number) | null;
  private readonly seed: number;
  private readonly quality: number;
  private readonly nearCells: number;
  private readonly widthBoost: number;

  private readonly shapes: PlantShape[] = [];
  private readonly materials: THREE.ShaderMaterial[] = [];
  private readonly chunks: NearChunk[] = [];
  private readonly statics: InstancedLayer[] = [];
  private farInstances = 0;
  private flowerInstances = 0;
  private plantedInstances = 0;

  private fluff: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> | null = null;
  private fluffPoints = 0;

  // live uniform values
  private readonly fade = new THREE.Vector4(0, 0, FADE_START, FADE_END);
  private readonly farFade = new THREE.Vector4(0, 0, FADE_END, FADE_START - 6);
  private readonly pushers: THREE.Vector4[] = [];
  private readonly pushPower: number[] = [];
  private readonly fronts: THREE.Vector4[] = [];
  private readonly frontShape: THREE.Vector2[] = [];
  private readonly ringValues: THREE.Vector4[] = [];
  private readonly ringWidth: number[] = [];
  private readonly rings: Ring[] = [];
  private readonly spiral = new THREE.Vector4(0, 0, 20, 0);
  private readonly spiralTurn = { value: 0 };
  private readonly thread: THREE.Vector2[] = [];
  private readonly threadShape = new THREE.Vector3(4, 0, 1.5);
  private readonly mowGlow = { value: 0 };
  private readonly sunDir = new THREE.Vector3(0, 1, 0);
  private readonly sunLight = new THREE.Color(1, 1, 1);
  private readonly skyLight = new THREE.Color(0.4, 0.4, 0.4);
  private readonly groundLight = new THREE.Color(0.3, 0.3, 0.3);
  private readonly fluffColor = new THREE.Color(1, 1, 1);
  private readonly fluffDrift = new THREE.Vector3();
  private readonly fluffBoxMin = new THREE.Vector3();
  private readonly fluffPixel = { value: 2000 };

  private nextFront = 0;
  private readonly wake = new THREE.Vector3();
  private wakeReady = false;
  private readonly lastFocus = new THREE.Vector2(Infinity, Infinity);
  private readonly offGust: () => void;
  private readonly scratchColor = new THREE.Color();
  private readonly scratchSize = new THREE.Vector2();

  constructor(ctx: GameContext, options: PlumeFieldOptions) {
    this.ctx = ctx;
    this.terrain = options.terrain;
    this.bounds = options.bounds;
    this.density = options.density;
    this.heightScale = options.heightScale ?? null;
    this.seed = options.seed | 0;
    this.group.name = 'plume-field';
    this.group.matrixAutoUpdate = false;

    const tier = QUALITY[ctx.settings.quality];
    this.quality = tier.vegetation;
    // Fewer, slightly fuller plumes on lower tiers so the field still reads as a field.
    this.nearCells = Math.max(8, Math.round(NEAR_CELLS * Math.sqrt(this.quality)));
    this.widthBoost = Math.pow(1 / this.quality, 0.3);

    for (let i = 0; i < PUSHER_SLOTS; i++) {
      this.pushers.push(new THREE.Vector4(0, -1000, 0, 1));
      this.pushPower.push(0);
    }
    for (let i = 0; i < FRONT_SLOTS; i++) {
      this.fronts.push(new THREE.Vector4(0, -1, 0, -1000));
      this.frontShape.push(new THREE.Vector2(0, 1));
    }
    for (let i = 0; i < RING_SLOTS; i++) {
      this.ringValues.push(new THREE.Vector4(0, 0, 0, 0));
      this.ringWidth.push(2);
      this.rings.push({ active: false, radius: 0, from: 0, to: 0, speed: 0, strength: 0 });
    }
    for (let i = 0; i < THREAD_POINTS; i++) this.thread.push(new THREE.Vector2(0, -1e5 - i));

    const colors = plumeColors();
    const plumeShape = createPlumeShape(colors);
    const farShape = createFarPlumeShape(colors);
    const flowerShape = createFlowerShape(colors);
    this.shapes.push(plumeShape, farShape, flowerShape);

    const noFade = new THREE.Vector4(0, 0, 1e8, 2e8);
    // uShape: x = how far a unit of lean bends the plant, y = flutter, z = how much a wave brightens it
    const nearMaterial = this.createMaterial('PlumeNear', this.fade, new THREE.Vector3(1, 0.075, 0.42));
    const farMaterial = this.createMaterial('PlumeFar', this.farFade, new THREE.Vector3(0.95, 0.05, 0.5));
    const plantedMaterial = this.createMaterial('PlumePlanted', noFade, new THREE.Vector3(1, 0.075, 0.42));
    const flowerMaterial = this.createMaterial('PlumeFlower', noFade, new THREE.Vector3(0.55, 0.1, 0.2));

    // ---- near ring
    const capacity = this.nearCells * this.nearCells;
    for (let i = 0; i < GRID * GRID; i++) {
      const layer = this.createLayer(plumeShape, nearMaterial, capacity, `plumes-near-${i}`);
      this.chunks.push({ ...layer, ix: 0, iz: 0, filled: false });
      this.group.add(layer.mesh);
    }
    const focus = options.focus ?? { x: (this.bounds.minX + this.bounds.maxX) / 2, z: this.bounds.maxZ };
    this.refill(focus.x, focus.z, GRID * GRID);

    // ---- far layer, flowers, planted
    this.buildFar(farShape, farMaterial);
    if (options.flowers && options.flowers.length > 0) this.buildFlowers(flowerShape, flowerMaterial, options.flowers);
    if (options.planted && options.planted.length > 0) this.buildPlanted(plumeShape, plantedMaterial, options.planted);

    // ---- seed-fluff
    const fluffCount = Math.round((options.fluff ?? 520) * tier.particles);
    if (fluffCount > 0) this.buildFluff(fluffCount);

    // Every gust becomes a visible front in the grass.
    this.offGust = ctx.events.on('wind:gust', ({ power, duration, heading }) => this.gust(power, duration, heading));
  }

  // ------------------------------------------------------------- public API

  /** Registers a gust front (called automatically for every `wind:gust`). */
  gust(power: number, duration: number, heading: number): void {
    const player = this.ctx.player as GameContext['player'] | undefined;
    const dx = Math.sin(heading);
    const dz = Math.cos(heading);
    const px = player ? player.position.x : this.lastFocus.x;
    const pz = player ? player.position.z : this.lastFocus.y;
    const slot = this.nextFront;
    this.nextFront = (slot + 1) % FRONT_SLOTS;
    const wind = this.ctx.wind as GameContext['wind'] | undefined;
    this.fronts[slot].set(dx, dz, px * dx + pz * dz - FRONT_LEAD, wind ? wind.uniforms.uTime.value : 0);
    this.frontShape[slot].set(clamp01(power), Math.max(0.3, duration));
  }

  /** A slow circle of bending that spreads from (x, z). At most three live at once; the oldest is replaced. */
  ring(x: number, z: number, options: PlumeRingOptions = {}): void {
    let slot = 0;
    let best = -Infinity;
    for (let i = 0; i < RING_SLOTS; i++) {
      const ring = this.rings[i];
      if (!ring.active) {
        slot = i;
        break;
      }
      const progress = Math.abs(ring.radius - ring.from) / Math.max(0.001, Math.abs(ring.to - ring.from));
      if (progress > best) {
        best = progress;
        slot = i;
      }
    }
    const ring = this.rings[slot];
    ring.active = true;
    ring.from = options.from ?? 0;
    ring.to = options.to ?? 40;
    ring.radius = ring.from;
    ring.speed = Math.abs(options.speed ?? 6) * (ring.to >= ring.from ? 1 : -1);
    ring.strength = options.strength ?? 0.55;
    this.ringWidth[slot] = options.width ?? 2.2;
    this.ringValues[slot].set(x, z, ring.radius, 0);
  }

  /**
   * The spiral flatten mask. `amount` 0 = no spiral … 1 = fully drawn (it grows outward from the
   * centre); `turn` rotates it (revolutions).
   */
  setSpiral(x: number, z: number, radius: number, amount: number, turn: number): void {
    this.spiral.set(x, z, Math.max(1, radius), clamp01(amount));
    this.spiralTurn.value = turn;
  }

  /** The corridor polyline (exactly four points, in the order it is mown), its half-width and edge feather. */
  setThread(points: ReadonlyArray<readonly [number, number]>, halfWidth: number, feather = 1.5): void {
    let length = 0;
    for (let i = 0; i < THREAD_POINTS; i++) {
      const point = points[Math.min(i, points.length - 1)];
      this.thread[i].set(point[0], point[1]);
      if (i > 0) length += this.thread[i].distanceTo(this.thread[i - 1]);
    }
    this.threadLength = length;
    this.threadShape.x = halfWidth;
    this.threadShape.z = feather;
  }

  /** Metres of the corridor that lie flat (0 = none), and how brightly the mowing front flashes (0..1). */
  setMow(distance: number, glow = 0): void {
    this.threadShape.y = Math.max(0, distance);
    this.mowGlow.value = glow;
  }

  get stats(): PlumeFieldStats {
    let nearInstances = 0;
    let nearCapacity = 0;
    let triangles = 0;
    for (const chunk of this.chunks) {
      nearInstances += chunk.count;
      nearCapacity += chunk.capacity;
      triangles += chunk.count * chunk.triangles;
    }
    for (const layer of this.statics) triangles += layer.count * layer.triangles;
    return {
      nearInstances,
      nearCapacity,
      farInstances: this.farInstances,
      flowerInstances: this.flowerInstances,
      plantedInstances: this.plantedInstances,
      fluffPoints: this.fluffPoints,
      triangles,
      drawCalls: this.chunks.length + this.statics.length + (this.fluff ? 1 : 0),
    };
  }

  // ----------------------------------------------------------------- update

  update(dt: number, _elapsed: number): void {
    const ctx = this.ctx;
    const player = ctx.player;
    const pos = player.position;

    // where the camera looks, on the ground: the far side of the view lies that way
    const yaw = ctx.camera.yaw;
    const lookX = -Math.sin(yaw);
    const lookZ = -Math.cos(yaw);

    this.refill(pos.x + lookX * GRID_LEAD, pos.z + lookZ * GRID_LEAD, REFILLS_PER_FRAME);
    this.fade.x = pos.x + lookX * FADE_LEAD;
    this.fade.y = pos.z + lookZ * FADE_LEAD;
    this.farFade.x = this.fade.x;
    this.farFade.y = this.fade.y;

    // ---- pushers
    const vel = player.velocity;
    const speed = Math.hypot(vel.x, vel.z);
    // 0: the explorer, led by their velocity so the grass parts a little ahead of them
    this.pushers[0].set(pos.x + vel.x * 0.32, pos.y, pos.z + vel.z * 0.32, 2.3);
    this.pushPower[0] = 1;
    // 1: the wake — a lagging copy, so the grass behind springs back a moment later
    if (!this.wakeReady || Math.hypot(this.wake.x - pos.x, this.wake.z - pos.z) > 12) {
      this.wake.copy(pos);
      this.wakeReady = true;
    }
    this.wake.x = damp(this.wake.x, pos.x, 1.7, dt);
    this.wake.z = damp(this.wake.z, pos.z, 1.7, dt);
    this.pushers[1].set(this.wake.x, pos.y, this.wake.z, 1.8);
    this.pushPower[1] = 0.6 * clamp01(speed / 3);
    // 2: the cloth, when it flies low
    const cloth = ctx.cloth.position;
    const clothLift = cloth.y - this.terrain.heightAt(cloth.x, cloth.z);
    this.pushers[2].set(cloth.x, cloth.y, cloth.z, 2.8);
    this.pushPower[2] = 0.85 * clamp01(1 - (clothLift - 0.9) / 2.4);

    // ---- rings
    for (let i = 0; i < RING_SLOTS; i++) {
      const ring = this.rings[i];
      const value = this.ringValues[i];
      if (!ring.active) {
        value.w = 0;
        continue;
      }
      ring.radius += ring.speed * dt;
      const span = Math.max(0.001, Math.abs(ring.to - ring.from));
      const progress = Math.abs(ring.radius - ring.from) / span;
      if (progress >= 1) {
        ring.active = false;
        value.w = 0;
        continue;
      }
      value.z = Math.max(0, ring.radius);
      value.w = ring.strength * Math.min(1, progress * 12) * Math.pow(1 - progress, 0.8);
    }

    // ---- light, from the live atmosphere (story beats change it; the field follows)
    const atmosphere = ctx.atmosphere.current;
    const c = this.scratchColor;
    this.sunDir.copy(atmosphere.sunDirection).normalize();
    this.sunLight.copy(c.set(atmosphere.sunColor)).multiplyScalar(atmosphere.sunIntensity / Math.PI);
    this.skyLight.copy(c.set(atmosphere.hemiSky)).multiplyScalar(atmosphere.hemiIntensity / Math.PI);
    this.groundLight.copy(c.set(atmosphere.hemiGround)).multiplyScalar(atmosphere.hemiIntensity / Math.PI);

    // ---- fluff
    const fluff = this.fluff;
    if (fluff) {
      const wind = ctx.wind;
      const travel = (wind.strength * 6 + wind.gust * 5) * dt;
      this.fluffDrift.x += wind.direction.x * travel;
      this.fluffDrift.z += wind.direction.z * travel;
      this.fluffDrift.y += (wind.gust * 0.5 - 0.06) * dt;
      this.fluffBoxMin.set(
        pos.x + lookX * FADE_LEAD - FLUFF_BOX.x / 2,
        pos.y - 2.5,
        pos.z + lookZ * FADE_LEAD - FLUFF_BOX.z / 2,
      );
      // sun + sky on something small, white and translucent
      this.fluffColor
        .copy(this.sunLight)
        .multiplyScalar(0.75)
        .add(c.copy(this.skyLight).multiplyScalar(0.9))
        .multiplyScalar(0.88);
      const camera = ctx.camera.camera;
      const size = ctx.renderer.getDrawingBufferSize(this.scratchSize);
      this.fluffPixel.value = size.y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
    }
  }

  dispose(): void {
    this.offGust();
    for (const chunk of this.chunks) chunk.mesh.geometry.dispose();
    for (const layer of this.statics) layer.mesh.geometry.dispose();
    if (this.fluff) {
      this.fluff.geometry.dispose();
      this.fluff.material.dispose();
      this.fluff = null;
    }
    for (const material of this.materials) material.dispose();
    this.chunks.length = 0;
    this.statics.length = 0;
    this.materials.length = 0;
    this.shapes.length = 0;
    this.group.clear();
  }

  // --------------------------------------------------------------- building

  private createMaterial(name: string, fade: THREE.Vector4, shape: THREE.Vector3): THREE.ShaderMaterial {
    const wind = this.ctx.wind.uniforms;
    const material = new THREE.ShaderMaterial({
      name,
      vertexShader: PLUME_VERTEX,
      fragmentShader: PLUME_FRAGMENT,
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
      side: THREE.DoubleSide,
      fog: true,
    });
    // (merge clones values, so the live uniform objects are attached afterwards)
    const u = material.uniforms;
    u.uTime = wind.uTime;
    u.uWindDir = wind.uWindDir;
    u.uWindStrength = wind.uWindStrength;
    u.uGust = wind.uGust;
    u.uFade = { value: fade };
    u.uShape = { value: shape };
    u.uPushers = { value: this.pushers };
    u.uPushPower = { value: this.pushPower };
    u.uFronts = { value: this.fronts };
    u.uFrontShape = { value: this.frontShape };
    u.uRings = { value: this.ringValues };
    u.uRingWidth = { value: this.ringWidth };
    u.uSpiral = { value: this.spiral };
    u.uSpiralTurn = this.spiralTurn;
    u.uThread = { value: this.thread };
    u.uThreadShape = { value: this.threadShape };
    u.uMowGlow = this.mowGlow;
    u.uSunDir = { value: this.sunDir };
    u.uSunLight = { value: this.sunLight };
    u.uSkyLight = { value: this.skyLight };
    u.uGroundLight = { value: this.groundLight };
    this.materials.push(material);
    return material;
  }

  private createLayer(shape: PlantShape, material: THREE.ShaderMaterial, capacity: number, name: string): InstancedLayer {
    const size = Math.max(1, capacity);
    const geometry = new THREE.InstancedBufferGeometry();
    geometry.setIndex(shape.index);
    geometry.setAttribute('position', shape.position);
    geometry.setAttribute('normal', shape.normal);
    geometry.setAttribute('aColor', shape.color);
    geometry.setAttribute('aBend', shape.bend);
    const offsets = new Float32Array(size * 4);
    const data = new Float32Array(size * 4);
    const offsetAttribute = new THREE.InstancedBufferAttribute(offsets, 4);
    const dataAttribute = new THREE.InstancedBufferAttribute(data, 4);
    geometry.setAttribute('aOffset', offsetAttribute);
    geometry.setAttribute('aData', dataAttribute);
    geometry.instanceCount = 0;
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1);

    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = name;
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    mesh.matrixAutoUpdate = false;
    mesh.visible = false;
    return { mesh, offsets, data, offsetAttribute, dataAttribute, capacity: size, count: 0, triangles: shape.triangles };
  }

  /** Uploads what was written into a layer's arrays and fits its culling sphere. */
  private commit(layer: InstancedLayer, count: number, dynamic: boolean): void {
    layer.count = count;
    const geometry = layer.mesh.geometry;
    geometry.instanceCount = count;
    layer.mesh.visible = count > 0;
    if (dynamic) {
      layer.offsetAttribute.setUsage(THREE.DynamicDrawUsage);
      layer.dataAttribute.setUsage(THREE.DynamicDrawUsage);
    }
    layer.offsetAttribute.needsUpdate = true;
    layer.dataAttribute.needsUpdate = true;

    let minX = Infinity;
    let minY = Infinity;
    let minZ = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;
    const o = layer.offsets;
    for (let i = 0; i < count; i++) {
      const x = o[i * 4];
      const y = o[i * 4 + 1];
      const z = o[i * 4 + 2];
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      if (z < minZ) minZ = z;
      if (z > maxZ) maxZ = z;
    }
    const sphere = geometry.boundingSphere;
    if (sphere && count > 0) {
      sphere.center.set((minX + maxX) / 2, (minY + maxY) / 2 + 1, (minZ + maxZ) / 2);
      // + the tallest plume lying flat in any direction
      sphere.radius = Math.hypot(maxX - minX, maxY - minY, maxZ - minZ) / 2 + 3.5;
    }
  }

  private inBounds(x: number, z: number): boolean {
    const b = this.bounds;
    return x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ;
  }

  /** Brings the ring of chunks around (cx, cz); refills at most `budget` of them. */
  private refill(cx: number, cz: number, budget: number): void {
    // a jump (teleport, restore): nothing stale may be left standing around the explorer
    if (Math.hypot(cx - this.lastFocus.x, cz - this.lastFocus.y) > CHUNK * 1.5) budget = GRID * GRID;
    this.lastFocus.set(cx, cz);
    const baseX = Math.round(cx / CHUNK) - GRID / 2;
    const baseZ = Math.round(cz / CHUNK) - GRID / 2;
    for (let dz = 0; dz < GRID && budget > 0; dz++) {
      for (let dx = 0; dx < GRID && budget > 0; dx++) {
        const ix = baseX + dx;
        const iz = baseZ + dz;
        const chunk = this.chunks[modulo(iz, GRID) * GRID + modulo(ix, GRID)];
        if (chunk.filled && chunk.ix === ix && chunk.iz === iz) continue;
        this.fillChunk(chunk, ix, iz);
        budget--;
      }
    }
  }

  private fillChunk(chunk: NearChunk, ix: number, iz: number): void {
    chunk.ix = ix;
    chunk.iz = iz;
    chunk.filled = true;
    const cells = this.nearCells;
    const step = CHUNK / cells;
    const x0 = ix * CHUNK;
    const z0 = iz * CHUNK;
    const seed = this.seed;
    const o = chunk.offsets;
    const d = chunk.data;
    const heightScale = this.heightScale;
    let count = 0;
    for (let j = 0; j < cells; j++) {
      const gz = iz * cells + j;
      for (let i = 0; i < cells; i++) {
        const gx = ix * cells + i;
        const x = x0 + (i + cellHash(gx, gz, seed)) * step;
        const z = z0 + (j + cellHash(gx, gz, seed + 1)) * step;
        if (!this.inBounds(x, z)) continue;
        const density = this.density(x, z);
        if (density <= 0 || cellHash(gx, gz, seed + 2) >= density) continue;
        const tall = cellHash(gx, gz, seed + 3);
        let height = lerp(1.0, 1.75, tall * tall) * (0.72 + 0.28 * density);
        if (heightScale) height *= heightScale(x, z);
        const k = count * 4;
        o[k] = x;
        o[k + 1] = this.terrain.heightAt(x, z);
        o[k + 2] = z;
        o[k + 3] = height;
        d[k] = cellHash(gx, gz, seed + 4) * TAU;
        d[k + 1] = cellHash(gx, gz, seed + 5);
        d[k + 2] = cellHash(gx, gz, seed + 6);
        d[k + 3] = lerp(0.9, 1.3, cellHash(gx, gz, seed + 7)) * this.widthBoost;
        count++;
      }
    }
    this.commit(chunk, count, true);
  }

  private buildFar(shape: PlantShape, material: THREE.ShaderMaterial): void {
    const b = this.bounds;
    const cell = FAR_CELL / Math.sqrt(this.quality);
    const nx = Math.ceil((b.maxX - b.minX) / cell);
    const nz = Math.ceil((b.maxZ - b.minZ) / cell);
    const seed = this.seed + 101;
    const buckets: number[][] = [];
    for (let i = 0; i < FAR_COLUMNS * FAR_ROWS; i++) buckets.push([]);
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const x = b.minX + (i + cellHash(i, j, seed)) * cell;
        const z = b.minZ + (j + cellHash(i, j, seed + 1)) * cell;
        if (!this.inBounds(x, z)) continue;
        const density = this.density(x, z);
        // the far layer keeps to the drifts
        if (density <= 0.12 || cellHash(i, j, seed + 2) >= density * density * 1.15) continue;
        let height = lerp(1.6, 2.5, cellHash(i, j, seed + 3));
        if (this.heightScale) height *= lerp(1, this.heightScale(x, z), 0.7);
        const column = clamp(Math.floor(((x - b.minX) / (b.maxX - b.minX)) * FAR_COLUMNS), 0, FAR_COLUMNS - 1);
        const row = clamp(Math.floor(((z - b.minZ) / (b.maxZ - b.minZ)) * FAR_ROWS), 0, FAR_ROWS - 1);
        buckets[row * FAR_COLUMNS + column].push(
          x,
          this.terrain.heightAt(x, z),
          z,
          height,
          cellHash(i, j, seed + 4) * TAU,
          cellHash(i, j, seed + 5),
          cellHash(i, j, seed + 6),
          lerp(1.25, 1.8, cellHash(i, j, seed + 7)) * this.widthBoost,
        );
      }
    }
    buckets.forEach((bucket, index) => {
      const count = bucket.length / 8;
      if (count === 0) return;
      this.farInstances += count;
      this.addStatic(shape, material, bucket, `plumes-far-${index}`);
    });
  }

  private buildFlowers(shape: PlantShape, material: THREE.ShaderMaterial, clusters: PlumeFlowerCluster[]): void {
    const rng = createRng(this.seed + 211);
    const bucket: number[] = [];
    for (const cluster of clusters) {
      for (let i = 0; i < cluster.count; i++) {
        // always consume the same random numbers so lower tiers are a subset of the full layout
        const angle = rng() * TAU;
        const reach = Math.pow(rng(), 0.65) * cluster.radius;
        const height = lerp(0.24, 0.5, rng());
        const yaw = rng() * TAU;
        const phase = rng();
        const tint = rng();
        const keep = rng();
        if (i > 0 && keep > this.quality) continue;
        const x = cluster.x + Math.cos(angle) * reach;
        const z = cluster.z + Math.sin(angle) * reach;
        if (!this.inBounds(x, z)) continue;
        bucket.push(x, this.terrain.heightAt(x, z), z, height, yaw, phase, tint, lerp(0.8, 1.25, tint));
      }
    }
    this.flowerInstances = bucket.length / 8;
    if (this.flowerInstances > 0) this.addStatic(shape, material, bucket, 'plume-flowers');
  }

  private buildPlanted(shape: PlantShape, material: THREE.ShaderMaterial, planted: PlantedPlume[]): void {
    const rng = createRng(this.seed + 307);
    const bucket: number[] = [];
    for (const plume of planted) {
      bucket.push(plume.x, this.terrain.heightAt(plume.x, plume.z), plume.z, plume.height, rng() * TAU, rng(), rng(), lerp(1.05, 1.35, rng()));
    }
    this.plantedInstances = bucket.length / 8;
    this.addStatic(shape, material, bucket, 'plumes-planted');
  }

  /** `packed` holds 8 floats per instance: offset (x, y, z, height) then data (yaw, random, tint, width). */
  private addStatic(shape: PlantShape, material: THREE.ShaderMaterial, packed: number[], name: string): void {
    const count = packed.length / 8;
    const layer = this.createLayer(shape, material, count, name);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 4; k++) {
        layer.offsets[i * 4 + k] = packed[i * 8 + k];
        layer.data[i * 4 + k] = packed[i * 8 + 4 + k];
      }
    }
    this.commit(layer, count, false);
    this.statics.push(layer);
    this.group.add(layer.mesh);
  }

  private buildFluff(count: number): void {
    const rng = createRng(this.seed + 401);
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = rng();
      // most of it drifts low, among the plumes
      positions[i * 3 + 1] = Math.pow(rng(), 1.6);
      positions[i * 3 + 2] = rng();
      seeds[i] = rng();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

    const wind = this.ctx.wind.uniforms;
    const material = new THREE.ShaderMaterial({
      name: 'PlumeFluff',
      vertexShader: FLUFF_VERTEX,
      fragmentShader: FLUFF_FRAGMENT,
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {}]),
      transparent: true,
      depthWrite: false,
      fog: true,
    });
    const u = material.uniforms;
    u.uTime = wind.uTime;
    u.uGust = wind.uGust;
    u.uWindStrength = wind.uWindStrength;
    u.uDrift = { value: this.fluffDrift };
    u.uBoxMin = { value: this.fluffBoxMin };
    u.uBoxSize = { value: FLUFF_BOX };
    u.uPixel = this.fluffPixel;
    u.uFluffColor = { value: this.fluffColor };
    u.uOpacity = { value: 0.85 };

    const points = new THREE.Points(geometry, material);
    points.name = 'plume-fluff';
    points.frustumCulled = false;
    points.matrixAutoUpdate = false;
    points.renderOrder = 5;
    this.fluff = points;
    this.fluffPoints = count;
    this.group.add(points);
  }
}
