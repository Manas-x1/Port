/**
 * THE LAST WIND — the red cloth: fabric simulation + mesh.
 * OWNER: Wind & Cloth.
 *
 * A torn streamer of fabric (≈0.9 m × 2.4 m) made of Verlet particles with
 * structural / shear / bend constraints. Wind acts per triangle (force along the
 * normal, proportional to the relative air speed), so the fabric billows, twists
 * and snaps instead of sliding around like a sprite.
 *
 * The behaviour layer never moves the fabric directly. It owns:
 *  - a soft "carrier" that attracts the leading edge (the rest follows physically),
 *  - pins (hard = snagged corner, soft = draped over a perch),
 *  - `params` (gravity, wind scale, flutter energy, internal tension, curl …),
 *  - `apparentWind`, an extra air velocity (the air it flies through).
 *
 * No allocations after construction.
 */
import * as THREE from 'three';
import { lerp, clamp, clamp01, createNoise2D, createRng, damp, fbm } from '../core/math';
import { CLOTH_RED, CLOTH_RED_DEEP, CLOTH_RED_LIGHT } from '../core/palette';
import type { Collider, ITerrain, IWindSystem } from '../core/types';

/** Math.hypot allocates on every call in V8 — this does not. */
const hyp = (x: number, z: number): number => Math.sqrt(x * x + z * z);

export const CLOTH_COLS = 9;
export const CLOTH_ROWS = 22;
export const CLOTH_WIDTH = 0.9;
export const CLOTH_LENGTH = 2.4;

/** Director-facing look tuning (the motion tuning lives in ClothStateMachine.STATE_CHARACTER). */
export const CLOTH_LOOK = {
  /** Emissive floor (fraction of CLOTH_RED) — keeps the fabric red in deep shadow. */
  emissiveFloor: 0.26,
  /** How much sunlight shines through the fabric when it is back-lit. */
  translucency: 0.55,
  /** 1 = normal fog, 0 = ignores fog. The cloth cuts through haze a little so it stays readable at distance. */
  fogKeep: 0.55,
  /** 0..1 depth of the frayed, alpha-tested bite along torn edges. */
  fray: 1.0,
  roughness: 0.9,
} as const;

const FIXED_STEP = 1 / 120;
const MAX_SUBSTEPS = 5;
const ITERATIONS = 3;
const MAX_STEP_DISPLACEMENT = 0.3; // metres per sub-step (36 m/s) — a hard safety net
const GROUND_SKIN = 0.03;
const COLLIDER_SKIN = 0.045;
const MAX_NEAR_COLLIDERS = 8;
const PIN_SLOTS = 3;
const WIND_STATIONS = 4;
const GROUND_GRID = 7; // points per side
const GROUND_CELL = 1.0; // metres

export interface ClothSimParams {
  /** Downward acceleration (m/s²). Lower than 9.8 reads as light, wind-borne fabric. */
  gravity: number;
  /** Extra upward acceleration (m/s²) — thermals / buoyancy. */
  loft: number;
  /** Multiplier on the sampled world wind. */
  windScale: number;
  /** Isotropic drag toward the local air velocity (1/s). */
  drag: number;
  /** Normal-force coefficient (1/s): how hard the fabric is driven by the air through it. */
  aero: number;
  /** 0..1 procedural flutter energy (travelling ripples + twist). */
  flutter: number;
  /** 0..1 bend resistance — internal tension. Low folds and crumples, high holds itself open. */
  stiffness: number;
  /** -1..1 force that curls the long edges toward each other (folding / unfolding). */
  curl: number;
}

export interface ClothCarrier {
  /** World position the middle of the leading edge is drawn to. */
  readonly position: THREE.Vector3;
  /** Unit direction along the leading edge. */
  readonly right: THREE.Vector3;
  /** 0..1 how wide the leading edge is held (0 = bunched to a point). */
  spread: number;
  /** Attraction rate (1/s). 0 = the fabric is free. */
  strength: number;
}

export interface ClothWorld {
  readonly wind: IWindSystem;
  readonly terrain: ITerrain;
  readonly colliders: readonly Collider[];
}

/** Grid index helper. Column 0..COLS-1 across the width, row 0 = leading edge. */
export const clothIndex = (col: number, row: number): number => row * CLOTH_COLS + col;

/** The torn outline: which cells of the grid still hold fabric. */
function cellExists(c: number, r: number): boolean {
  if (c < 0 || r < 0 || c >= CLOTH_COLS - 1 || r >= CLOTH_ROWS - 1) return false;
  if (r === 0 && c === 7) return false; // a corner ripped away from the leading edge
  if ((r === 6 || r === 7) && c === 0) return false; // notch in the left edge
  if (r === 9 && c === 3) return false; // a hole burned through the body
  if (r === 10 && (c === 3 || c === 4)) return false;
  if ((r === 11 || r === 12) && c === 7) return false; // bite out of the right edge
  if (r >= 14 && c === 4) return false; // the long tear that splits the tail in two
  if (r >= 14 && c > 4) {
    // right tatter: shorter, tapering
    if (r >= 19) return false;
    if (r === 18) return c === 5;
    if (r >= 16) return c <= 6;
    return true;
  }
  if (r >= 14) {
    // left tatter: runs to the end, tapering
    if (r >= 20) return c === 1;
    if (r >= 18) return c >= 1 && c <= 2;
    if (r >= 16) return c <= 2;
    return true;
  }
  return true;
}

/** Rows 0..CAPE_HOLD lie over the wearer's shoulders and pack; the rest of the cape hangs free. */
const CAPE_HOLD = 6;

export class ClothSimulation {
  readonly mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;
  readonly params: ClothSimParams = {
    gravity: 6,
    loft: 0,
    windScale: 1,
    drag: 1,
    aero: 8,
    flutter: 0.3,
    stiffness: 0.4,
    curl: 0,
  };
  readonly carrier: ClothCarrier = {
    position: new THREE.Vector3(),
    right: new THREE.Vector3(1, 0, 0),
    spread: 1,
    strength: 0,
  };
  /** Extra air velocity added on top of the sampled wind (set by the behaviour layer). */
  readonly apparentWind = new THREE.Vector3();
  /** Centroid of the fabric in world space. */
  readonly centroid = new THREE.Vector3();
  /** Velocity of the centroid (m/s). */
  readonly centroidVelocity = new THREE.Vector3();
  /** 0..1 flutter energy measured from the particles (for audio). */
  energy = 0;
  /** Lowest particle height from the last step. */
  minY = 0;

  /** Wrapped round a seated figure: where they sit and how firmly the fabric is drawn in (0 = not wrapped). */
  readonly wrap = { x: 0, y: 0, z: 0, heading: 0, amount: 0, /** 0 sitting, 1 standing. */ stand: 0, /** 0..1 spread on the air. */ billow: 0, /** 0..1 how fast the wearer moves. */ flow: 0 };

  /** Moves the whole fabric with its wearer, so only the difference is left to the simulation. */
  carry(dx: number, dy: number, dz: number): void {
    // a cape's hem keeps up a little less than its shoulders: that lag is what streams behind a runner
    const lag = this.wrap.stand;
    for (let r = 0; r < CLOTH_ROWS; r++) {
      const k = 1 - 0.07 * lag * Math.max(0, r - CAPE_HOLD) / (CLOTH_ROWS - 1 - CAPE_HOLD);
      for (let c = 0; c < CLOTH_COLS; c++) {
        const i = clothIndex(c, r) * 3;
        this.pos[i] += dx * k;
        this.prev[i] += dx * k;
        this.pos[i + 1] += dy;
        this.prev[i + 1] += dy;
        this.pos[i + 2] += dz * k;
        this.prev[i + 2] += dz * k;
      }
    }
  }

  readonly count = CLOTH_COLS * CLOTH_ROWS;
  private readonly pos = new Float32Array(this.count * 3);
  private readonly prev = new Float32Array(this.count * 3);
  private readonly acc = new Float32Array(this.count * 3);
  private readonly nrm = new Float32Array(this.count * 3);
  private readonly active = new Uint8Array(this.count);
  private activeCount = 0;
  private readonly phase = new Float32Array(this.count);

  private triangles: Uint16Array<ArrayBuffer> = new Uint16Array(0);
  private cA: Uint16Array = new Uint16Array(0);
  private cB: Uint16Array = new Uint16Array(0);
  private cRest: Float32Array = new Float32Array(0);
  private cType: Uint8Array = new Uint8Array(0);

  private readonly pinIndex = new Int16Array(PIN_SLOTS).fill(-1);
  private readonly pinTarget = new Float32Array(PIN_SLOTS * 3);
  private readonly pinStrength = new Float32Array(PIN_SLOTS);
  private readonly pinHard = new Uint8Array(PIN_SLOTS);

  private readonly rowWind = new Float32Array(CLOTH_ROWS * 3);
  private readonly rowAirSpeed = new Float32Array(CLOTH_ROWS);
  private readonly stationRow = new Int16Array(WIND_STATIONS);
  private readonly stationIndex = new Int16Array(WIND_STATIONS);
  private readonly stationWind = new Float32Array(WIND_STATIONS * 3);

  private readonly ground = new Float32Array(GROUND_GRID * GROUND_GRID);
  private groundOriginX = 0;
  private groundOriginZ = 0;
  private groundValid = false;
  private groundMax = 0;
  private groundActive = false;

  private nearCount = 0;
  private readonly nearBox = new Uint8Array(MAX_NEAR_COLLIDERS);
  private readonly nearX = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearZ = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearR = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearHX = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearHZ = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearCos = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearSin = new Float32Array(MAX_NEAR_COLLIDERS);
  private readonly nearTop = new Float32Array(MAX_NEAR_COLLIDERS);

  private accumulator = 0;
  private simTime = 0;
  private readonly positionAttr: THREE.BufferAttribute;
  private readonly normalAttr: THREE.BufferAttribute;
  private readonly scratch = new THREE.Vector3();
  private readonly scratch2 = new THREE.Vector3();

  private readonly shaderUniforms = {
    uClothFray: { value: CLOTH_LOOK.fray as number },
    uClothTorn: { value: 0 },
    uClothPatch: { value: new Float32Array(6) },
    uClothWear: { value: 0 },
    uClothFogKeep: { value: CLOTH_LOOK.fogKeep as number },
    uClothTranslucency: { value: CLOTH_LOOK.translucency as number },
    uClothSunView: { value: new THREE.Vector3(0, 1, 0) },
    uClothSunColor: { value: new THREE.Color(1, 0.95, 0.85) },
  };

  constructor(seed = 0x0c107) {
    this.buildTopology(seed);

    const geometry = new THREE.BufferGeometry();
    this.positionAttr = new THREE.BufferAttribute(new Float32Array(this.count * 3), 3);
    this.positionAttr.setUsage(THREE.DynamicDrawUsage);
    this.normalAttr = new THREE.BufferAttribute(new Float32Array(this.count * 3), 3);
    this.normalAttr.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position', this.positionAttr);
    geometry.setAttribute('normal', this.normalAttr);
    this.buildStaticAttributes(geometry, seed);
    geometry.setIndex(new THREE.BufferAttribute(this.triangles, 1));
    // Positions are written relative to the centroid, so a fixed generous sphere is always valid.
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 4.5);

    const material = this.buildMaterial();
    this.mesh = new THREE.Mesh(geometry, material);
    this.mesh.name = 'red-cloth';
    this.mesh.castShadow = true;
    // The fabric does not receive shadows: self-shadowing a thin sheet only produces acne, and
    // the red mark must stay vivid when it crosses the shadow of a monolith.
    this.mesh.receiveShadow = false;
    this.mesh.matrixAutoUpdate = false;

    this.reset(new THREE.Vector3(0, 2, 0), 0);
  }

  // ------------------------------------------------------------- topology

  private buildTopology(seed: number): void {
    const cellCols = CLOTH_COLS - 1;
    const cellRows = CLOTH_ROWS - 1;
    const tris: number[] = [];
    const rng = createRng(seed);

    for (let r = 0; r < cellRows; r++) {
      for (let c = 0; c < cellCols; c++) {
        if (!cellExists(c, r)) continue;
        const i00 = clothIndex(c, r);
        const i10 = clothIndex(c + 1, r);
        const i01 = clothIndex(c, r + 1);
        const i11 = clothIndex(c + 1, r + 1);
        this.active[i00] = this.active[i10] = this.active[i01] = this.active[i11] = 1;
        // alternate the diagonal so the sheet has no preferred fold direction
        if ((c + r) % 2 === 0) tris.push(i00, i01, i11, i00, i11, i10);
        else tris.push(i00, i01, i10, i10, i01, i11);
      }
    }
    this.triangles = new Uint16Array(tris);

    this.activeCount = 0;
    for (let i = 0; i < this.count; i++) {
      if (this.active[i]) this.activeCount++;
      this.phase[i] = rng() * Math.PI * 2;
    }

    const dx = CLOTH_WIDTH / (CLOTH_COLS - 1);
    const dy = CLOTH_LENGTH / (CLOTH_ROWS - 1);
    const diag = hyp(dx, dy);
    const a: number[] = [];
    const b: number[] = [];
    const rest: number[] = [];
    const type: number[] = [];
    const add = (i: number, j: number, length: number, kind: number): void => {
      a.push(i);
      b.push(j);
      rest.push(length);
      type.push(kind);
    };

    for (let r = 0; r < CLOTH_ROWS; r++) {
      for (let c = 0; c < CLOTH_COLS; c++) {
        // structural — an edge exists if either cell beside it exists
        if (c < cellCols && (cellExists(c, r) || cellExists(c, r - 1))) add(clothIndex(c, r), clothIndex(c + 1, r), dx, 0);
        if (r < cellRows && (cellExists(c, r) || cellExists(c - 1, r))) add(clothIndex(c, r), clothIndex(c, r + 1), dy, 0);
        // shear — both diagonals of every existing cell
        if (cellExists(c, r)) {
          add(clothIndex(c, r), clothIndex(c + 1, r + 1), diag, 1);
          add(clothIndex(c + 1, r), clothIndex(c, r + 1), diag, 1);
        }
        // bend — skip one particle, only where the fabric is continuous
        if (c + 2 < CLOTH_COLS) {
          const first = cellExists(c, r) || cellExists(c, r - 1);
          const second = cellExists(c + 1, r) || cellExists(c + 1, r - 1);
          if (first && second) add(clothIndex(c, r), clothIndex(c + 2, r), dx * 2, 2);
        }
        if (r + 2 < CLOTH_ROWS) {
          const first = cellExists(c, r) || cellExists(c - 1, r);
          const second = cellExists(c, r + 1) || cellExists(c - 1, r + 1);
          if (first && second) add(clothIndex(c, r), clothIndex(c, r + 2), dy * 2, 2);
        }
      }
    }
    this.cA = new Uint16Array(a);
    this.cB = new Uint16Array(b);
    this.cRest = new Float32Array(rest);
    this.cType = new Uint8Array(type);

    // wind sampling stations down the length of the fabric
    for (let s = 0; s < WIND_STATIONS; s++) {
      const row = Math.round((s / (WIND_STATIONS - 1)) * (CLOTH_ROWS - 1));
      let best = -1;
      let bestDist = Infinity;
      for (let c = 0; c < CLOTH_COLS; c++) {
        const i = clothIndex(c, row);
        const d = Math.abs(c - (CLOTH_COLS - 1) / 2);
        if (this.active[i] && d < bestDist) {
          best = i;
          bestDist = d;
        }
      }
      this.stationRow[s] = row;
      this.stationIndex[s] = best >= 0 ? best : clothIndex(4, 0);
    }
  }

  private buildStaticAttributes(geometry: THREE.BufferGeometry, seed: number): void {
    const colors = new Float32Array(this.count * 3);
    const uvs = new Float32Array(this.count * 2);
    const edge = new Float32Array(this.count);
    const noise = createNoise2D(seed ^ 0x5bd1e995);
    const base = new THREE.Color(CLOTH_RED);
    const deep = new THREE.Color(CLOTH_RED_DEEP);
    const light = new THREE.Color(CLOTH_RED_LIGHT);
    const col = new THREE.Color();

    // ring 0 = a vertex on the torn boundary, ring 1 = one step inside, ring 2 = interior
    const ring = new Uint8Array(this.count).fill(2);
    for (let r = 0; r < CLOTH_ROWS; r++) {
      for (let c = 0; c < CLOTH_COLS; c++) {
        const i = clothIndex(c, r);
        if (!this.active[i]) continue;
        const full = cellExists(c, r) && cellExists(c - 1, r) && cellExists(c, r - 1) && cellExists(c - 1, r - 1);
        if (!full) ring[i] = 0;
      }
    }
    for (let r = 0; r < CLOTH_ROWS; r++) {
      for (let c = 0; c < CLOTH_COLS; c++) {
        const i = clothIndex(c, r);
        if (!this.active[i] || ring[i] === 0) continue;
        let nearEdge = false;
        for (let dr = -1; dr <= 1 && !nearEdge; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const cc = c + dc;
            const rr = r + dr;
            if (cc < 0 || rr < 0 || cc >= CLOTH_COLS || rr >= CLOTH_ROWS) continue;
            if (ring[clothIndex(cc, rr)] === 0) {
              nearEdge = true;
              break;
            }
          }
        }
        if (nearEdge) ring[i] = 1;
      }
    }

    for (let r = 0; r < CLOTH_ROWS; r++) {
      for (let c = 0; c < CLOTH_COLS; c++) {
        const i = clothIndex(c, r);
        const u = c / (CLOTH_COLS - 1);
        const v = r / (CLOTH_ROWS - 1);
        uvs[i * 2] = u;
        uvs[i * 2 + 1] = v;
        edge[i] = ring[i] === 0 ? 0 : ring[i] === 1 ? 0.72 : 1;

        // weathering: sun-bleached patches, darker grime toward the torn ends and edges
        const bleach = clamp01(0.5 + 0.9 * fbm(noise, u * 2.2 + 3.1, v * 4.4, 3)) * 0.55;
        const grime = clamp01(0.35 * (1 - edge[i]) + 0.55 * Math.pow(v, 2.4) + 0.5 * fbm(noise, u * 5 + 11, v * 9 + 7, 2) - 0.12);
        col.copy(base).lerp(light, bleach * 0.6).lerp(deep, grime * 0.7);
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
      }
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aClothUv', new THREE.BufferAttribute(uvs, 2));
    geometry.setAttribute('aClothEdge', new THREE.BufferAttribute(edge, 1));
  }

  private buildMaterial(): THREE.MeshStandardMaterial {
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: CLOTH_LOOK.roughness,
      metalness: 0,
      side: THREE.DoubleSide,
      emissive: CLOTH_RED,
      emissiveIntensity: CLOTH_LOOK.emissiveFloor,
    });
    material.shadowSide = THREE.DoubleSide;
    const uniforms = this.shaderUniforms;

    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
attribute vec2 aClothUv;
attribute float aClothEdge;
varying vec2 vClothUv;
varying float vClothEdge;`,
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
vClothUv = aClothUv;
vClothEdge = aClothEdge;`,
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
varying vec2 vClothUv;
varying float vClothEdge;
uniform float uClothFray;
uniform float uClothTorn;
uniform float uClothPatch[6];
uniform float uClothWear;
// someone else's cloth sewn on: at (metres from the collar), half size, turn
void clothSew( inout vec3 color, vec2 at, vec2 centre, vec2 size, float turn, vec3 dye, float bite, float amount ) {
	if ( amount < 0.5 ) return;
	vec2 q = at - centre;
	q = vec2( q.x * cos( turn ) + q.y * sin( turn ), q.y * cos( turn ) - q.x * sin( turn ) );
	float edge = max( abs( q.x ) - size.x, abs( q.y ) - size.y ) + 0.03 * ( bite - 0.5 );
	if ( edge > 0.03 ) return;
	color = mix( color, dye * ( 0.75 + 0.5 * bite ), step( edge, 0.0 ) );
	float along = abs( q.x ) - size.x > abs( q.y ) - size.y ? q.y : q.x;
	float stitch = step( 0.45, fract( along * 17.0 ) ) * ( 1.0 - smoothstep( 0.006, 0.013, abs( edge + 0.006 ) ) );
	color = mix( color, vec3( 0.78, 0.68, 0.5 ), stitch );
}
uniform float uClothFogKeep;
uniform float uClothTranslucency;
uniform vec3 uClothSunView;
uniform vec3 uClothSunColor;
float clothHash( vec2 p ) {
	p = fract( p * vec2( 123.34, 456.21 ) );
	p += dot( p, p + 45.32 );
	return fract( p.x * p.y );
}
float clothNoise( vec2 p ) {
	vec2 i = floor( p );
	vec2 f = fract( p );
	f = f * f * ( 3.0 - 2.0 * f );
	return mix( mix( clothHash( i ), clothHash( i + vec2( 1.0, 0.0 ) ), f.x ),
		mix( clothHash( i + vec2( 0.0, 1.0 ) ), clothHash( i + vec2( 1.0, 1.0 ) ), f.x ), f.y );
}`,
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
{
	// frayed, torn outline: bite into the outermost ring of the sheet
	float clothBite = clothNoise( vClothUv * vec2( 34.0, 90.0 ) ) * 0.65 + clothNoise( vClothUv * vec2( 91.0, 243.0 ) ) * 0.35;
	if ( vClothEdge < uClothFray * ( clothBite - 0.5 ) * 1.1 ) discard;
	// ripped across: a slanting, ragged line about half way down
	float clothRip = vClothUv.y - ( 0.56 + 0.16 * ( vClothUv.x - 0.5 ) + 0.16 * ( clothBite - 0.5 ) );
	if ( uClothTorn > 0.99 && clothRip > 0.0 ) discard;
	// while it is giving way: a gaping slit that runs in from one side
	if ( uClothTorn > 0.001 && abs( clothRip ) < 0.05 * smoothstep( 0.0, 0.25, uClothTorn - vClothUv.x ) ) discard;
	// weave (fades out with distance so it never shimmers) and blotchy fade
	float clothThreads = sin( vClothUv.x * 940.0 ) * sin( vClothUv.y * 2500.0 );
	float clothWeaveFade = 1.0 - smoothstep( 0.2, 0.9, fwidth( vClothUv.x * 940.0 ) );
	diffuseColor.rgb *= 1.0 + 0.09 * clothThreads * clothWeaveFade;
	diffuseColor.rgb *= 0.9 + 0.2 * clothNoise( vClothUv * vec2( 7.0, 19.0 ) );
	// worn thin near the torn edges
	diffuseColor.rgb *= mix( 0.86, 1.0, smoothstep( 0.0, 0.7, vClothEdge ) );
	// ---- what the journey left on it
	vec2 clothAt = vClothUv * vec2( 0.9, 2.4 );
	// I: burnt holes from the wreck
	if ( uClothWear > 0.5 ) {
		float burn = min( length( clothAt - vec2( 0.2, 1.72 ) ), length( clothAt - vec2( 0.31, 1.86 ) ) * 1.5 ) + 0.05 * ( clothBite - 0.5 );
		if ( burn < 0.028 ) discard;
		diffuseColor.rgb *= mix( 0.12, 1.0, smoothstep( 0.028, 0.085, burn ) );
	}
	// II: canyon dust, dyed into the hem
	if ( uClothWear > 1.5 ) diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.62, 0.25, 0.07 ), 0.75 * smoothstep( 0.72, 1.0, vClothUv.y + 0.14 * ( clothBite - 0.5 ) ) );
	clothSew( diffuseColor.rgb, clothAt, vec2( 0.64, 0.86 ), vec2( 0.13, 0.17 ), 0.22, vec3( 0.55, 0.30, 0.07 ), clothBite, uClothPatch[ 0 ] );
	clothSew( diffuseColor.rgb, clothAt, vec2( 0.27, 1.08 ), vec2( 0.12, 0.15 ), -0.3, vec3( 0.03, 0.22, 0.22 ), clothBite, uClothPatch[ 1 ] );
	clothSew( diffuseColor.rgb, clothAt, vec2( 0.57, 1.72 ), vec2( 0.14, 0.13 ), 0.5, vec3( 0.20, 0.09, 0.36 ), clothBite, uClothPatch[ 2 ] );
	clothSew( diffuseColor.rgb, clothAt, vec2( 0.25, 0.7 ), vec2( 0.1, 0.13 ), 0.12, vec3( 0.55, 0.52, 0.42 ), clothBite, uClothPatch[ 3 ] );
	clothSew( diffuseColor.rgb, clothAt, vec2( 0.38, 2.02 ), vec2( 0.16, 0.12 ), -0.16, vec3( 0.05, 0.14, 0.38 ), clothBite, uClothPatch[ 4 ] );
	clothSew( diffuseColor.rgb, clothAt, vec2( 0.68, 1.3 ), vec2( 0.09, 0.14 ), 0.7, vec3( 0.16, 0.27, 0.09 ), clothBite, uClothPatch[ 5 ] );
	// IV: the rip, sewn shut with whatever thread there was
	if ( uClothWear > 3.5 ) {
		float seam = abs( clothRip ) * 2.4;
		diffuseColor.rgb *= mix( 0.35, 1.0, smoothstep( 0.0, 0.03, seam ) );
		float slant = step( 0.5, fract( vClothUv.x * 15.0 + clothRip * 9.0 ) );
		diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.8, 0.7, 0.52 ), slant * ( 1.0 - smoothstep( 0.07, 0.085, seam ) ) );
	}
	// V: seed fluff caught in the weave
	if ( uClothWear > 4.5 ) diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.9, 0.86, 0.76 ), smoothstep( 0.86, 0.93, clothNoise( vClothUv * vec2( 41.0, 110.0 ) + 7.0 ) ) );
	// VI: oil from the great machine
	if ( uClothWear > 5.5 ) diffuseColor.rgb *= 1.0 - 0.6 * smoothstep( 0.62, 0.8, clothNoise( vClothUv * vec2( 5.0, 3.0 ) + 21.0 ) );
}`,
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
{
	// thin fabric: the sun shines through the side that faces away from it
	float clothBack = max( dot( - normal, uClothSunView ), 0.0 );
	totalEmissiveRadiance += diffuseColor.rgb * uClothSunColor * ( clothBack * uClothTranslucency );
}`,
        )
        .replace(
          '#include <fog_fragment>',
          `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor * uClothFogKeep );
#endif`,
        );
    };
    material.customProgramCacheKey = () => 'last-wind-cloth-v3';
    return material;
  }

  /** Feed the sun for the translucency term. `directionView` is the direction TOWARD the sun in view space. */
  setSun(directionView: THREE.Vector3, color: THREE.Color, intensity: number): void {
    this.shaderUniforms.uClothSunView.value.copy(directionView);
    const k = clamp(intensity, 0, 4) * 0.32;
    this.shaderUniforms.uClothSunColor.value.setRGB(color.r * k, color.g * k, color.b * k);
  }

  // ---------------------------------------------------------------- state

  /**
   * Hard reset (load / restore only): lays the fabric out from `head`, trailing along `heading + PI`
   * with a slight droop, at rest. Clears pins and the carrier.
   */
  reset(head: THREE.Vector3, heading: number): void {
    const fx = Math.sin(heading);
    const fz = Math.cos(heading);
    const rx = fz;
    const rz = -fx;
    const pos = this.pos;
    for (let r = 0; r < CLOTH_ROWS; r++) {
      const v = r / (CLOTH_ROWS - 1);
      for (let c = 0; c < CLOTH_COLS; c++) {
        const u = c / (CLOTH_COLS - 1) - 0.5;
        const i = clothIndex(c, r) * 3;
        const ripple = Math.sin(v * 9 + u * 3) * 0.03;
        pos[i] = head.x + rx * u * CLOTH_WIDTH - fx * v * CLOTH_LENGTH * 0.92;
        pos[i + 1] = head.y - v * CLOTH_LENGTH * 0.32 + ripple;
        pos[i + 2] = head.z + rz * u * CLOTH_WIDTH - fz * v * CLOTH_LENGTH * 0.92;
      }
    }
    this.prev.set(pos);
    this.acc.fill(0);
    this.pinIndex.fill(-1);
    this.carrier.position.copy(head);
    this.carrier.right.set(rx, 0, rz);
    this.carrier.strength = 0;
    this.apparentWind.set(0, 0, 0);
    this.accumulator = 0;
    this.groundValid = false;
    this.energy = 0;
    this.centroidVelocity.set(0, 0, 0);
    this.finish(0, true);
  }

  /** Runs the simulation forward without rendering concerns (after a reset, so the fabric starts settled). */
  prewarm(seconds: number, world: ClothWorld): void {
    const steps = Math.ceil(seconds / (FIXED_STEP * 2));
    for (let i = 0; i < steps; i++) this.step(FIXED_STEP * 2, world);
    this.energy = 0;
  }

  /** Attach particle `index` to a world point. Hard pins hold exactly; soft pins pull at `strength` (1/s). */
  pin(slot: number, index: number, target: THREE.Vector3, hard: boolean, strength = 12): void {
    if (slot < 0 || slot >= PIN_SLOTS || !this.active[index]) return;
    this.pinIndex[slot] = index;
    this.pinTarget[slot * 3] = target.x;
    this.pinTarget[slot * 3 + 1] = target.y;
    this.pinTarget[slot * 3 + 2] = target.z;
    this.pinHard[slot] = hard ? 1 : 0;
    this.pinStrength[slot] = strength;
  }

  unpin(slot: number): void {
    if (slot >= 0 && slot < PIN_SLOTS) this.pinIndex[slot] = -1;
  }

  unpinAll(): void {
    this.pinIndex.fill(-1);
  }

  isPinned(slot: number): boolean {
    return this.pinIndex[slot] >= 0;
  }

  /** World position of a particle. */
  particle(index: number, out: THREE.Vector3): THREE.Vector3 {
    const i = index * 3;
    return out.set(this.pos[i], this.pos[i + 1], this.pos[i + 2]);
  }

  /** Middle of the leading edge. */
  head(out: THREE.Vector3): THREE.Vector3 {
    let x = 0;
    let y = 0;
    let z = 0;
    let n = 0;
    for (let c = 0; c < CLOTH_COLS; c++) {
      const idx = clothIndex(c, 0);
      if (!this.active[idx]) continue;
      x += this.pos[idx * 3];
      y += this.pos[idx * 3 + 1];
      z += this.pos[idx * 3 + 2];
      n++;
    }
    return out.set(x / n, y / n, z / n);
  }

  /** See ICloth.size. */
  size = 1;
  /** A caught hem (see ICloth.snag). */
  snag: THREE.Vector3 | null = null;

  set torn(value: number) {
    this.shaderUniforms.uClothTorn.value = value;
  }

  setHistory(patches: number, wear: number): void {
    const on = this.shaderUniforms.uClothPatch.value;
    for (let i = 0; i < on.length; i++) on[i] = (patches >> i) & 1;
    this.shaderUniforms.uClothWear.value = wear;
  }

  /** True if every particle is finite (QA hook). */
  isHealthy(): boolean {
    for (let i = 0; i < this.pos.length; i++) if (!Number.isFinite(this.pos[i])) return false;
    return true;
  }

  // ----------------------------------------------------------------- step

  step(dt: number, world: ClothWorld): void {
    this.accumulator += dt;
    let steps = Math.floor(this.accumulator / FIXED_STEP);
    if (steps > MAX_SUBSTEPS) {
      steps = MAX_SUBSTEPS;
      this.accumulator = 0;
    } else {
      this.accumulator -= steps * FIXED_STEP;
    }
    if (steps === 0) return;

    this.sampleWind(world.wind);
    this.gatherColliders(world);
    this.prepareGround(world.terrain);

    const cx = this.centroid.x;
    const cy = this.centroid.y;
    const cz = this.centroid.z;
    for (let s = 0; s < steps; s++) {
      this.simTime += FIXED_STEP;
      this.accumulateForces();
      this.integrate();
      // the carrier pulls first, so the constraints get the last word and the edge is not left stretched
      this.applyCarrier();
      this.applyWrap();
      this.applyCape();
      for (let k = 0; k < ITERATIONS; k++) {
        this.solveConstraints();
        this.applyPins();
      }
      this.collide();
      this.applyPins();
    }
    this.finish(steps * FIXED_STEP, false);
    const inv = 1 / (steps * FIXED_STEP);
    this.centroidVelocity.set((this.centroid.x - cx) * inv, (this.centroid.y - cy) * inv, (this.centroid.z - cz) * inv);
  }

  private sampleWind(wind: IWindSystem): void {
    const scale = this.params.windScale;
    const sw = this.stationWind;
    const p = this.scratch;
    const w = this.scratch2;
    for (let s = 0; s < WIND_STATIONS; s++) {
      const i = this.stationIndex[s] * 3;
      p.set(this.pos[i], this.pos[i + 1], this.pos[i + 2]);
      wind.sample(p, w);
      sw[s * 3] = w.x * scale + this.apparentWind.x;
      sw[s * 3 + 1] = w.y * scale + this.apparentWind.y;
      sw[s * 3 + 2] = w.z * scale + this.apparentWind.z;
    }
    const cvx = this.centroidVelocity.x;
    const cvy = this.centroidVelocity.y;
    const cvz = this.centroidVelocity.z;
    const t = this.simTime;
    const last = WIND_STATIONS - 1;
    for (let r = 0; r < CLOTH_ROWS; r++) {
      const f = (r / (CLOTH_ROWS - 1)) * last;
      const s0 = Math.min(last - 1, Math.floor(f));
      const k = f - s0;
      const a = s0 * 3;
      const b = a + 3;
      let wx = sw[a] + (sw[b] - sw[a]) * k;
      let wy = sw[a + 1] + (sw[b + 1] - sw[a + 1]) * k;
      let wz = sw[a + 2] + (sw[b + 2] - sw[a + 2]) * k;
      // small-scale eddies shed down the length of the fabric: they make the body snake and
      // billow in world space instead of only rippling along its own normals
      const air0 = Math.sqrt((wx - cvx) * (wx - cvx) + (wz - cvz) * (wz - cvz));
      if (air0 > 0.05) {
        const v = r / (CLOTH_ROWS - 1);
        const eddy = air0 * 0.5 * this.params.flutter * (0.35 + 0.65 * v);
        const px = -(wz - cvz) / air0;
        const pz = (wx - cvx) / air0;
        const lateral = Math.sin(v * 4.4 - t * 2.7 + 0.6 * Math.sin(t * 0.7)) * eddy;
        wx += px * lateral;
        wz += pz * lateral;
        wy += Math.sin(v * 3.6 - t * 3.3 + 1.9) * eddy;
      }
      this.rowWind[r * 3] = wx;
      this.rowWind[r * 3 + 1] = wy;
      this.rowWind[r * 3 + 2] = wz;
      const rx = wx - cvx;
      const ry = wy - cvy;
      const rz = wz - cvz;
      this.rowAirSpeed[r] = Math.min(16, Math.sqrt(rx * rx + ry * ry + rz * rz));
    }
  }

  private accumulateForces(): void {
    const { gravity, loft, drag, aero, flutter, curl } = this.params;
    const pos = this.pos;
    const prev = this.prev;
    const acc = this.acc;
    const nrm = this.nrm;
    const rowWind = this.rowWind;
    const invH = 1 / FIXED_STEP;
    const t = this.simTime;
    const ay = loft - gravity;

    for (let r = 0; r < CLOTH_ROWS; r++) {
      const wx = rowWind[r * 3];
      const wy = rowWind[r * 3 + 1];
      const wz = rowWind[r * 3 + 2];
      const air = this.rowAirSpeed[r];
      const v = r / (CLOTH_ROWS - 1);
      // travelling ripples: faster and harder in stronger air, growing toward the free end
      const omega = 5 + 1.6 * air;
      // (driven by the air actually moving past the fabric, so still air leaves it hanging limp)
      const force = flutter * (3 + 11 * air) * (0.3 + 0.7 * v);
      const along = v * CLOTH_LENGTH;
      for (let c = 0; c < CLOTH_COLS; c++) {
        const idx = r * CLOTH_COLS + c;
        if (!this.active[idx]) continue;
        const i = idx * 3;
        const u = c / (CLOTH_COLS - 1);
        const vx = (pos[i] - prev[i]) * invH;
        const vy = (pos[i + 1] - prev[i + 1]) * invH;
        const vz = (pos[i + 2] - prev[i + 2]) * invH;
        let ax = drag * (wx - vx);
        let ayy = ay + drag * (wy - vy);
        let az = drag * (wz - vz);

        const side = u * 2 - 1;
        const ph = this.phase[idx] * 0.35;
        // a long lazy undulation that reads from far away, a finer ripple on top, and a twist
        // (the two long edges moving in opposition)
        const ripple =
          Math.sin(along * 4.2 - omega * t + ph + 1.4 * Math.sin(u * 3.1 + t * 1.3)) +
          0.4 * Math.sin(along * 9.5 - omega * 1.73 * t + ph * 2.0 + u * 2.0) +
          side * 0.9 * Math.sin(along * 2.6 - omega * 0.61 * t + 2.1);
        // curl: long edges fold toward each other, the spine goes the other way
        const fold = curl * 26 * (side * side - 0.35);
        const push = ripple * force + fold;
        ax += nrm[i] * push;
        ayy += nrm[i + 1] * push;
        az += nrm[i + 2] * push;

        acc[i] = ax;
        acc[i + 1] = ayy;
        acc[i + 2] = az;
      }
    }

    // aerodynamic normal force per triangle
    const tris = this.triangles;
    const size = this.size;
    const cellArea = (CLOTH_WIDTH / (CLOTH_COLS - 1)) * (CLOTH_LENGTH / (CLOTH_ROWS - 1)) * size * size;
    const g = aero / (6 * cellArea);
    const third = invH / 3;
    for (let k = 0; k < tris.length; k += 3) {
      const ia = tris[k];
      const a = ia * 3;
      const b = tris[k + 1] * 3;
      const c = tris[k + 2] * 3;
      const e1x = pos[b] - pos[a];
      const e1y = pos[b + 1] - pos[a + 1];
      const e1z = pos[b + 2] - pos[a + 2];
      const e2x = pos[c] - pos[a];
      const e2y = pos[c + 1] - pos[a + 1];
      const e2z = pos[c + 2] - pos[a + 2];
      const nx = e1y * e2z - e1z * e2y;
      const ny = e1z * e2x - e1x * e2z;
      const nz = e1x * e2y - e1y * e2x;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz);
      if (len < 1e-9) continue;
      const row = (ia / CLOTH_COLS) | 0;
      const rx = rowWind[row * 3] - (pos[a] - prev[a] + pos[b] - prev[b] + pos[c] - prev[c]) * third;
      const ry = rowWind[row * 3 + 1] - (pos[a + 1] - prev[a + 1] + pos[b + 1] - prev[b + 1] + pos[c + 1] - prev[c + 1]) * third;
      const rz = rowWind[row * 3 + 2] - (pos[a + 2] - prev[a + 2] + pos[b + 2] - prev[b + 2] + pos[c + 2] - prev[c + 2]) * third;
      const f = ((rx * nx + ry * ny + rz * nz) * g) / len;
      const fx = nx * f;
      const fy = ny * f;
      const fz = nz * f;
      acc[a] += fx;
      acc[a + 1] += fy;
      acc[a + 2] += fz;
      acc[b] += fx;
      acc[b + 1] += fy;
      acc[b + 2] += fz;
      acc[c] += fx;
      acc[c + 1] += fy;
      acc[c + 2] += fz;
    }
  }

  private integrate(): void {
    const pos = this.pos;
    const prev = this.prev;
    const acc = this.acc;
    const h2 = FIXED_STEP * FIXED_STEP;
    const maxD = MAX_STEP_DISPLACEMENT;
    for (let idx = 0; idx < this.count; idx++) {
      if (!this.active[idx]) continue;
      const i = idx * 3;
      let dx = (pos[i] - prev[i]) * 0.998 + acc[i] * h2;
      let dy = (pos[i + 1] - prev[i + 1]) * 0.998 + acc[i + 1] * h2;
      let dz = (pos[i + 2] - prev[i + 2]) * 0.998 + acc[i + 2] * h2;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > maxD * maxD) {
        const k = maxD / Math.sqrt(d2);
        dx *= k;
        dy *= k;
        dz *= k;
      }
      prev[i] = pos[i];
      prev[i + 1] = pos[i + 1];
      prev[i + 2] = pos[i + 2];
      pos[i] += dx;
      pos[i + 1] += dy;
      pos[i + 2] += dz;
    }
  }

  private solveConstraints(): void {
    const pos = this.pos;
    const cA = this.cA;
    const cB = this.cB;
    const rest = this.cRest;
    const size = this.size;
    const type = this.cType;
    const bend = 0.04 + 0.5 * clamp01(this.params.stiffness);
    for (let k = 0; k < cA.length; k++) {
      const a = cA[k] * 3;
      const b = cB[k] * 3;
      const dx = pos[b] - pos[a];
      const dy = pos[b + 1] - pos[a + 1];
      const dz = pos[b + 2] - pos[a + 2];
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (len < 1e-7) continue;
      const kind = type[k];
      let stiff = 1;
      if (kind === 1) stiff = 0.7;
      else if (kind === 2) {
        // bend constraints only resist folding, never stretching
        if (len >= rest[k] * size) continue;
        stiff = bend;
      }
      const diff = ((len - rest[k] * size) / len) * 0.5 * stiff;
      const ox = dx * diff;
      const oy = dy * diff;
      const oz = dz * diff;
      pos[a] += ox;
      pos[a + 1] += oy;
      pos[a + 2] += oz;
      pos[b] -= ox;
      pos[b + 1] -= oy;
      pos[b + 2] -= oz;
    }
  }

  private applyPins(): void {
    const pos = this.pos;
    const prev = this.prev;
    for (let s = 0; s < PIN_SLOTS; s++) {
      const idx = this.pinIndex[s];
      if (idx < 0) continue;
      const i = idx * 3;
      const tx = this.pinTarget[s * 3];
      const ty = this.pinTarget[s * 3 + 1];
      const tz = this.pinTarget[s * 3 + 2];
      if (this.pinHard[s]) {
        pos[i] = prev[i] = tx;
        pos[i + 1] = prev[i + 1] = ty;
        pos[i + 2] = prev[i + 2] = tz;
      } else {
        const k = (1 - Math.exp(-this.pinStrength[s] * FIXED_STEP)) / (ITERATIONS + 1);
        pos[i] += (tx - pos[i]) * k;
        pos[i + 1] += (ty - pos[i + 1]) * k;
        pos[i + 2] += (tz - pos[i + 2]) * k;
      }
    }
  }

  /**
   * Draws the fabric into a shawl: its length runs round the back from knee to knee, its width hangs from
   * the shoulders to the ground in a slight spiral. It only leans on him: light at the back, and the torn
   * ends are all but free, so the wind keeps moving it.
   */
  private applyWrap(): void {
    const w = this.wrap;
    const amount = w.amount * (1 - w.stand);
    if (amount <= 0.001) return;
    const pos = this.pos;
    const sinH = Math.sin(w.heading);
    const cosH = Math.cos(w.heading);
    for (let r = 0; r < CLOTH_ROWS; r++) {
      const v = r / (CLOTH_ROWS - 1);
      const angle = (v - 0.48) * 4.7; // 0 = straight behind
      const side = Math.sin(angle);
      const back = Math.cos(angle);
      const ends = Math.min(1, Math.abs(v - 0.48) * 2);
      const alpha = 1 - Math.exp(-lerp(6.5, 2.4, ends) * amount * FIXED_STEP);
      for (let c = 0; c < CLOTH_COLS; c++) {
        const idx = clothIndex(c, r);
        if (!this.active[idx]) continue;
        const down = c / (CLOTH_COLS - 1);
        const flare = 0.9 + 0.26 * down + 0.1 * ends + 0.05 * Math.sin(angle * 4 + down * 2) + 0.045 * Math.sin(this.simTime * 1.7 + v * 9);
        const lx = side * 0.47 * flare;
        const lz = -0.07 - back * (back > 0 ? 0.54 : 0.56) * flare;
        const ly = lerp(0.98, 0.06, down) + (0.45 - v) * 0.3;
        const i = idx * 3;
        pos[i] += (w.x + lx * cosH + lz * sinH - pos[i]) * alpha;
        pos[i + 1] += (w.y + ly - pos[i + 1]) * alpha;
        pos[i + 2] += (w.z - lx * sinH + lz * cosH - pos[i + 2]) * alpha;
      }
    }
  }

/**
   * Worn as a cape: the first rows lie over the shoulders and the pack, everything below hangs and streams by
   * itself. A light hand keeps it behind the wearer, sets how far it trails and opens it out on a glide.
   */
  private applyCape(): void {
    const w = this.wrap;
    const amount = w.amount * w.stand;
    if (amount <= 0.001) return;
    const pos = this.pos;
    const sinH = Math.sin(w.heading);
    const cosH = Math.cos(w.heading);
    const t = this.simTime;
    const hold = 1 - Math.exp(-34 * amount * FIXED_STEP);
    for (let r = 0; r < CLOTH_ROWS; r++) {
      const over = Math.min(1, r / CAPE_HOLD);
      const down = Math.max(0, r - CAPE_HOLD) / (CLOTH_ROWS - 1 - CAPE_HOLD);
      const guide = r <= CAPE_HOLD ? hold : 1 - Math.exp(-lerp(5, 2.6, down) * amount * FIXED_STEP);
      for (let c = 0; c < CLOTH_COLS; c++) {
        const idx = clothIndex(c, r);
        if (!this.active[idx]) continue;
        const u = (c / (CLOTH_COLS - 1)) * 2 - 1;
        const edge = Math.abs(u);
        let lx: number;
        let ly: number;
        let lz: number;
        if (r <= CAPE_HOLD) {
          // from the collarbones, up over the shoulders, back across the top of the pack
          lx = u * (0.4 + 0.03 * over);
          ly = 1.36 + 0.13 * Math.sin(Math.PI * Math.min(1, over * 1.15)) - 0.09 * edge * edge;
          lz = 0.2 - 0.74 * over - 0.05 * edge;
        } else {
          const trail = 0.95 * w.flow * Math.pow(down, 0.85) + 0.16 * down;
          const fold = 0.06 * Math.sin(u * 7 + down * 2.2) * down;
          const sway = (0.1 + 0.12 * w.flow) * down * Math.sin(t * 1.15 + down * 2.4);
          lx = u * (0.43 + 0.12 * down + 0.42 * w.billow * down) + sway + 0.1 * down;
          ly = 1.34 - 1.42 * down * (1 - 0.3 * w.flow) + w.billow * down * (0.86 + 0.1 * Math.sin(t * 7 + u * 3));
          lz = -0.56 - trail - 0.75 * w.billow * down + fold + 0.05 * w.flow * Math.sin(t * 8 - down * 7 + u);
        }
        const i = idx * 3;
        if (this.snag && r > CAPE_HOLD) {
          // stretched from his shoulders to the hook, gathered to a point there and shivering with the strain
          const s = this.snag;
          const pull = Math.pow(down, 0.9);
          const gather = 1 - 0.86 * down;
          const bx = w.x + (u * 0.43 * gather) * cosH - 0.5 * sinH;
          const bz = w.z - (u * 0.43 * gather) * sinH - 0.5 * cosH;
          const tight = 1 - Math.exp(-40 * FIXED_STEP);
          const shiver = 0.025 * Math.sin(t * 31 + r) * Math.sin(Math.PI * down);
          pos[i] += (lerp(bx, s.x + u * 0.05 * cosH, pull) + shiver - pos[i]) * tight;
          pos[i + 1] += (lerp(w.y + 1.36, s.y, pull) - pos[i + 1]) * tight;
          pos[i + 2] += (lerp(bz, s.z - u * 0.05 * sinH, pull) - pos[i + 2]) * tight;
          continue;
        }
        pos[i] += (w.x + lx * cosH + lz * sinH - pos[i]) * guide;
        pos[i + 1] += (w.y + ly - pos[i + 1]) * guide;
        pos[i + 2] += (w.z - lx * sinH + lz * cosH - pos[i + 2]) * guide;
        if (r <= CAPE_HOLD || amount < 0.5) continue;
        // never through the pack or the legs
        const dx = pos[i] - w.x;
        const dz = pos[i + 2] - w.z;
        const back = dx * sinH + dz * cosH;
        const side = dx * cosH - dz * sinH;
        const limit = pos[i + 1] - w.y > 0.85 ? -0.5 : -0.24;
        if (back > limit && Math.abs(side) < 0.34) {
          pos[i] += (limit - back) * sinH;
          pos[i + 2] += (limit - back) * cosH;
        }
      }
    }
  }

  private applyCarrier(): void {
    const carrier = this.carrier;
    if (carrier.strength <= 0.01) return;
    const pos = this.pos;
    const alpha = 1 - Math.exp(-carrier.strength * FIXED_STEP);
    const width = CLOTH_WIDTH * this.size * clamp01(carrier.spread);
    for (let c = 0; c < CLOTH_COLS; c++) {
      const idx = clothIndex(c, 0);
      if (!this.active[idx]) continue;
      const i = idx * 3;
      const u = c / (CLOTH_COLS - 1) - 0.5;
      // the middle of the edge is held, the corners are left freer so the edge can bow and twist
      const k = alpha * (0.4 + 0.6 * (1 - Math.abs(u) * 2));
      const tx = carrier.position.x + carrier.right.x * u * width;
      const ty = carrier.position.y + carrier.right.y * u * width;
      const tz = carrier.position.z + carrier.right.z * u * width;
      pos[i] += (tx - pos[i]) * k;
      pos[i + 1] += (ty - pos[i + 1]) * k;
      pos[i + 2] += (tz - pos[i + 2]) * k;
    }
  }

  // ------------------------------------------------------------ collision

  private gatherColliders(world: ClothWorld): void {
    this.nearCount = 0;
    const colliders = world.colliders;
    const cx = this.centroid.x;
    const cz = this.centroid.z;
    for (let n = 0; n < colliders.length && this.nearCount < MAX_NEAR_COLLIDERS; n++) {
      const col = colliders[n];
      const isBox = col.kind === 'box';
      const hx = col.halfX ?? 0.5;
      const hz = col.halfZ ?? 0.5;
      const radius = isBox ? hyp(hx, hz) : (col.radius ?? 0.5);
      const reach = radius + 3.2;
      const dx = col.x - cx;
      const dz = col.z - cz;
      if (dx * dx + dz * dz > reach * reach) continue;
      const top = col.top ?? world.terrain.heightAt(col.x, col.z) + 3;
      if (this.minY > top + 0.5) continue;
      const rot = col.rotation ?? 0;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);

      // The fabric never collides with the thing a corner is snagged on (the pin would fight it).
      let holdsPin = false;
      for (let s = 0; s < PIN_SLOTS && !holdsPin; s++) {
        if (this.pinIndex[s] < 0 || !this.pinHard[s]) continue;
        const px = this.pinTarget[s * 3] - col.x;
        const pz = this.pinTarget[s * 3 + 2] - col.z;
        if (this.pinTarget[s * 3 + 1] > top + COLLIDER_SKIN) continue;
        if (isBox) {
          const lx = px * cos - pz * sin;
          const lz = px * sin + pz * cos;
          holdsPin = Math.abs(lx) < hx + 0.15 && Math.abs(lz) < hz + 0.15;
        } else {
          holdsPin = px * px + pz * pz < (radius + 0.15) * (radius + 0.15);
        }
      }
      if (holdsPin) continue;

      const k = this.nearCount++;
      this.nearBox[k] = isBox ? 1 : 0;
      this.nearX[k] = col.x;
      this.nearZ[k] = col.z;
      this.nearR[k] = radius;
      this.nearHX[k] = hx;
      this.nearHZ[k] = hz;
      this.nearCos[k] = cos;
      this.nearSin[k] = sin;
      this.nearTop[k] = top;
    }
  }

  private prepareGround(terrain: ITerrain): void {
    const cx = this.centroid.x;
    const cz = this.centroid.z;
    const half = ((GROUND_GRID - 1) * GROUND_CELL) / 2;
    if (this.groundValid) {
      // cheap early-out while the fabric is well clear of the ground
      const dx = cx - (this.groundOriginX + half);
      const dz = cz - (this.groundOriginZ + half);
      if (Math.abs(dx) <= GROUND_CELL && Math.abs(dz) <= GROUND_CELL) {
        this.groundActive = this.minY < this.groundMax + 0.6;
        return;
      }
    }
    const here = terrain.heightAt(cx, cz);
    if (this.minY > here + 3.2) {
      this.groundActive = false;
      this.groundValid = false;
      return;
    }
    const ox = Math.round(cx / GROUND_CELL) * GROUND_CELL - half;
    const oz = Math.round(cz / GROUND_CELL) * GROUND_CELL - half;
    let max = -Infinity;
    for (let j = 0; j < GROUND_GRID; j++) {
      for (let i = 0; i < GROUND_GRID; i++) {
        const h = terrain.heightAt(ox + i * GROUND_CELL, oz + j * GROUND_CELL);
        this.ground[j * GROUND_GRID + i] = h;
        if (h > max) max = h;
      }
    }
    this.groundOriginX = ox;
    this.groundOriginZ = oz;
    this.groundMax = max;
    this.groundValid = true;
    this.groundActive = this.minY < max + 0.6;
  }

  private groundAt(x: number, z: number): number {
    const max = GROUND_GRID - 1.001;
    const gx = clamp((x - this.groundOriginX) / GROUND_CELL, 0, max);
    const gz = clamp((z - this.groundOriginZ) / GROUND_CELL, 0, max);
    const ix = gx | 0;
    const iz = gz | 0;
    const fx = gx - ix;
    const fz = gz - iz;
    const g = this.ground;
    const row = iz * GROUND_GRID + ix;
    const h0 = g[row] + (g[row + 1] - g[row]) * fx;
    const h1 = g[row + GROUND_GRID] + (g[row + GROUND_GRID + 1] - g[row + GROUND_GRID]) * fx;
    return h0 + (h1 - h0) * fz;
  }

  private collide(): void {
    const pos = this.pos;
    const prev = this.prev;
    const near = this.nearCount;
    const ground = this.groundActive && this.groundValid;
    if (!ground && near === 0) return;
    const friction = 0.55;

    for (let idx = 0; idx < this.count; idx++) {
      if (!this.active[idx]) continue;
      const i = idx * 3;

      for (let k = 0; k < near; k++) {
        const top = this.nearTop[k] + COLLIDER_SKIN;
        const y = pos[i + 1];
        if (y >= top) continue;
        const dx = pos[i] - this.nearX[k];
        const dz = pos[i + 2] - this.nearZ[k];
        const penTop = top - y;
        if (this.nearBox[k]) {
          const cos = this.nearCos[k];
          const sin = this.nearSin[k];
          const lx = dx * cos - dz * sin;
          const lz = dx * sin + dz * cos;
          const penX = this.nearHX[k] + COLLIDER_SKIN - Math.abs(lx);
          const penZ = this.nearHZ[k] + COLLIDER_SKIN - Math.abs(lz);
          if (penX <= 0 || penZ <= 0) continue;
          if (penTop <= penX && penTop <= penZ) {
            pos[i + 1] = top;
            prev[i + 1] = top;
            prev[i] += (pos[i] - prev[i]) * friction;
            prev[i + 2] += (pos[i + 2] - prev[i + 2]) * friction;
          } else {
            let nlx = lx;
            let nlz = lz;
            if (penX < penZ) nlx = (lx < 0 ? -1 : 1) * (this.nearHX[k] + COLLIDER_SKIN);
            else nlz = (lz < 0 ? -1 : 1) * (this.nearHZ[k] + COLLIDER_SKIN);
            pos[i] = this.nearX[k] + nlx * cos + nlz * sin;
            pos[i + 2] = this.nearZ[k] - nlx * sin + nlz * cos;
          }
        } else {
          const r = this.nearR[k] + COLLIDER_SKIN;
          const d2 = dx * dx + dz * dz;
          if (d2 >= r * r) continue;
          const d = Math.sqrt(d2);
          const penSide = r - d;
          if (penTop <= penSide || d < 1e-5) {
            pos[i + 1] = top;
            prev[i + 1] = top;
            prev[i] += (pos[i] - prev[i]) * friction;
            prev[i + 2] += (pos[i + 2] - prev[i + 2]) * friction;
          } else {
            const s = r / d;
            pos[i] = this.nearX[k] + dx * s;
            pos[i + 2] = this.nearZ[k] + dz * s;
          }
        }
      }

      if (ground) {
        const gy = this.groundAt(pos[i], pos[i + 2]) + GROUND_SKIN;
        if (pos[i + 1] < gy) {
          pos[i + 1] = gy;
          prev[i + 1] = gy;
          prev[i] += (pos[i] - prev[i]) * friction;
          prev[i + 2] += (pos[i + 2] - prev[i + 2]) * friction;
        }
      }
    }
  }

  // --------------------------------------------------------------- output

  /** Centroid, smooth normals, energy and the render buffers. */
  private finish(dt: number, initial: boolean): void {
    const pos = this.pos;
    const prev = this.prev;
    const nrm = this.nrm;

    let cx = 0;
    let cy = 0;
    let cz = 0;
    let minY = Infinity;
    for (let idx = 0; idx < this.count; idx++) {
      if (!this.active[idx]) continue;
      const i = idx * 3;
      cx += pos[i];
      cy += pos[i + 1];
      cz += pos[i + 2];
      if (pos[i + 1] < minY) minY = pos[i + 1];
    }
    const inv = 1 / this.activeCount;
    cx *= inv;
    cy *= inv;
    cz *= inv;
    this.centroid.set(cx, cy, cz);
    this.minY = minY;

    // smooth vertex normals (area weighted) so folds catch the light
    nrm.fill(0);
    const tris = this.triangles;
    for (let k = 0; k < tris.length; k += 3) {
      const a = tris[k] * 3;
      const b = tris[k + 1] * 3;
      const c = tris[k + 2] * 3;
      const e1x = pos[b] - pos[a];
      const e1y = pos[b + 1] - pos[a + 1];
      const e1z = pos[b + 2] - pos[a + 2];
      const e2x = pos[c] - pos[a];
      const e2y = pos[c + 1] - pos[a + 1];
      const e2z = pos[c + 2] - pos[a + 2];
      const nx = e1y * e2z - e1z * e2y;
      const ny = e1z * e2x - e1x * e2z;
      const nz = e1x * e2y - e1y * e2x;
      nrm[a] += nx;
      nrm[a + 1] += ny;
      nrm[a + 2] += nz;
      nrm[b] += nx;
      nrm[b + 1] += ny;
      nrm[b + 2] += nz;
      nrm[c] += nx;
      nrm[c + 1] += ny;
      nrm[c + 2] += nz;
    }

    const outPos = this.positionAttr.array as Float32Array;
    const outNrm = this.normalAttr.array as Float32Array;
    let speedSum = 0;
    // mean displacement per sub-step, so a rigid translation does not count as flutter
    let mx = 0;
    let my = 0;
    let mz = 0;
    for (let idx = 0; idx < this.count; idx++) {
      if (!this.active[idx]) continue;
      const i = idx * 3;
      mx += pos[i] - prev[i];
      my += pos[i + 1] - prev[i + 1];
      mz += pos[i + 2] - prev[i + 2];
    }
    mx *= inv;
    my *= inv;
    mz *= inv;

    for (let idx = 0; idx < this.count; idx++) {
      const i = idx * 3;
      if (!this.active[idx]) {
        // parked on the centroid; never referenced by the index buffer
        pos[i] = prev[i] = cx;
        pos[i + 1] = prev[i + 1] = cy;
        pos[i + 2] = prev[i + 2] = cz;
        outPos[i] = outPos[i + 1] = outPos[i + 2] = 0;
        continue;
      }
      const len = Math.sqrt(nrm[i] * nrm[i] + nrm[i + 1] * nrm[i + 1] + nrm[i + 2] * nrm[i + 2]);
      if (len > 1e-9) {
        const k = 1 / len;
        nrm[i] *= k;
        nrm[i + 1] *= k;
        nrm[i + 2] *= k;
      } else {
        nrm[i] = 0;
        nrm[i + 1] = 1;
        nrm[i + 2] = 0;
      }
      outPos[i] = pos[i] - cx;
      outPos[i + 1] = pos[i + 1] - cy;
      outPos[i + 2] = pos[i + 2] - cz;
      outNrm[i] = nrm[i];
      outNrm[i + 1] = nrm[i + 1];
      outNrm[i + 2] = nrm[i + 2];
      const dx = pos[i] - prev[i] - mx;
      const dy = pos[i + 1] - prev[i + 1] - my;
      const dz = pos[i + 2] - prev[i + 2] - mz;
      speedSum += Math.sqrt(dx * dx + dy * dy + dz * dz);
    }
    this.positionAttr.needsUpdate = true;
    this.normalAttr.needsUpdate = true;

    if (!initial && dt > 0) {
      const flutterSpeed = (speedSum * inv) / FIXED_STEP; // m/s relative to the fabric's own travel
      this.energy = damp(this.energy, clamp01(flutterSpeed / 2.6), 7, dt);
    }
  }

  dispose(): void {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}
