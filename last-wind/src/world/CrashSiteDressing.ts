/**
 * Small environmental-storytelling pieces for Chapter 01. OWNER: World.
 *
 * - createSupplyCrate: a half-open hard case that fell from the hull.
 * - createTetherSpar: a bent stanchion with a tie-down cleat.
 * - createTornFabric: the rest of the red drogue chute, still knotted to the
 *   wreck — the cloth's origin. Driven entirely by the shared wind uniforms.
 *
 * All are built from GeoBuilder triangle soup: faceted, vertex-coloured, cheap.
 */
import * as THREE from 'three';
import type { Disposable, Prop, WindUniforms } from '../core/types';
import { TAU, createRng, randRange } from '../core/math';
import { CLOTH_RED, CLOTH_RED_DEEP, PALETTE } from '../core/palette';
import { GeoBuilder, createFacetedMaterial } from './ProceduralAssets';

const C = PALETTE.crashSite;

// ------------------------------------------------------------ prism helper

/** Outline of a chamfered rectangle, ordered +X → +Z → −X → −Z. */
function chamferRing(halfX: number, halfZ: number, chamfer: number, y: number): THREE.Vector3[] {
  const c = Math.min(chamfer, halfX * 0.9, halfZ * 0.9);
  return [
    new THREE.Vector3(halfX, y, -halfZ + c),
    new THREE.Vector3(halfX, y, halfZ - c),
    new THREE.Vector3(halfX - c, y, halfZ),
    new THREE.Vector3(-halfX + c, y, halfZ),
    new THREE.Vector3(-halfX, y, halfZ - c),
    new THREE.Vector3(-halfX, y, -halfZ + c),
    new THREE.Vector3(-halfX + c, y, -halfZ),
    new THREE.Vector3(halfX - c, y, -halfZ),
  ];
}

interface PrismOptions {
  halfX: number;
  halfZ: number;
  y0: number;
  y1: number;
  chamfer: number;
  /** Top ring is scaled by this (tapered cases). Default 1. */
  taper?: number;
  transform?: THREE.Matrix4;
  side: (index: number, out: THREE.Color) => THREE.Color;
  top?: THREE.Color;
  bottom?: THREE.Color;
}

/** Chamfered box. Returns the (transformed) top ring for stacking details. */
function addPrism(builder: GeoBuilder, options: PrismOptions): THREE.Vector3[] {
  const bottom = chamferRing(options.halfX, options.halfZ, options.chamfer, options.y0);
  const taper = options.taper ?? 1;
  const top = chamferRing(options.halfX * taper, options.halfZ * taper, options.chamfer * taper, options.y1);
  if (options.transform) {
    for (const v of bottom) v.applyMatrix4(options.transform);
    for (const v of top) v.applyMatrix4(options.transform);
  }
  const tint = new THREE.Color();
  const n = bottom.length;
  for (let s = 0; s < n; s++) {
    const s1 = (s + 1) % n;
    options.side(s, tint);
    builder.quad(bottom[s], top[s], top[s1], bottom[s1], tint);
  }
  if (options.top) {
    const centre = new THREE.Vector3();
    for (const v of top) centre.add(v);
    centre.multiplyScalar(1 / n);
    for (let s = 0; s < n; s++) builder.tri(top[s], centre, top[(s + 1) % n], options.top);
  }
  if (options.bottom) {
    const centre = new THREE.Vector3();
    for (const v of bottom) centre.add(v);
    centre.multiplyScalar(1 / n);
    for (let s = 0; s < n; s++) builder.tri(bottom[(s + 1) % n], centre, bottom[s], options.bottom);
  }
  return top;
}

// ------------------------------------------------------------ supply crate

/**
 * A half-open supply case, tilted where it fell, a few canisters spilled beside it.
 * Local size ≈ 1.1 × 0.6 × 0.7 m. anchors: 'lid'.
 */
export function createSupplyCrate(seed: number): Prop {
  const rng = createRng(seed);
  const builder = new GeoBuilder();
  const shell = new THREE.Color(C.hullLight);
  const shellShade = new THREE.Color(C.hull);
  const dark = new THREE.Color(C.hullDark);
  const stripe = new THREE.Color(C.rust);
  const inside = new THREE.Color(C.scorch).lerp(new THREE.Color(C.hullDark), 0.5);
  const dust = new THREE.Color(C.sand);

  const halfX = 0.55;
  const halfZ = 0.34;
  const bodyTop = 0.44;
  const wall = 0.05;

  // The whole case leans where it landed.
  const lean = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(-0.1, 0, 0.16));
  lean.setPosition(0, -0.13, 0);

  // Feet / skid rails.
  for (const sx of [-1, 1]) {
    const m = lean.clone().multiply(new THREE.Matrix4().makeTranslation(sx * 0.36, 0, 0));
    addPrism(builder, { halfX: 0.07, halfZ: halfZ * 0.96, y0: -0.04, y1: 0.05, chamfer: 0.02, transform: m, side: (_, o) => o.copy(dark), bottom: dark });
  }

  // Body: lower band dusted with sand, rust stripe, pale shell.
  const bands: [number, number, THREE.Color][] = [
    [0.04, 0.16, shellShade.clone().lerp(dust, 0.45)],
    [0.16, 0.25, stripe],
    [0.25, bodyTop, shell],
  ];
  let rim: THREE.Vector3[] = [];
  for (const [y0, y1, tone] of bands) {
    rim = addPrism(builder, {
      halfX,
      halfZ,
      y0,
      y1,
      chamfer: 0.07,
      transform: lean,
      side: (s, o) => o.copy(tone).multiplyScalar(s % 2 === 0 ? 1 : 0.9),
    });
  }
  // Rim and hollow interior.
  const innerTop = chamferRing(halfX - wall, halfZ - wall, 0.05, bodyTop).map((v) => v.applyMatrix4(lean));
  const innerFloor = chamferRing(halfX - wall, halfZ - wall, 0.05, 0.14).map((v) => v.applyMatrix4(lean));
  const floorCentre = new THREE.Vector3(0, 0.14, 0).applyMatrix4(lean);
  for (let s = 0; s < rim.length; s++) {
    const s1 = (s + 1) % rim.length;
    builder.quad(rim[s], innerTop[s], innerTop[s1], rim[s1], dark);
    builder.quad(innerFloor[s], innerFloor[s1], innerTop[s1], innerTop[s], inside);
    builder.tri(innerFloor[s], floorCentre, innerFloor[s1], inside);
  }

  // Lid: hinged on the −Z edge, thrown open and hanging back.
  const hinge = new THREE.Matrix4()
    .makeTranslation(0, bodyTop, -halfZ)
    .multiply(new THREE.Matrix4().makeRotationX(-1.95))
    .multiply(new THREE.Matrix4().makeTranslation(0, 0, halfZ));
  const lidMatrix = lean.clone().multiply(hinge);
  addPrism(builder, {
    halfX,
    halfZ,
    y0: 0,
    y1: 0.1,
    chamfer: 0.07,
    taper: 0.94,
    transform: lidMatrix,
    side: (s, o) => o.copy(shell).multiplyScalar(s % 2 === 0 ? 0.96 : 0.86),
    top: shellShade,
    bottom: inside,
  });
  // Latch plates on the front face.
  for (const sx of [-0.3, 0.3]) {
    const m = lean.clone().multiply(new THREE.Matrix4().makeTranslation(sx, 0.33, halfZ + 0.012));
    addPrism(builder, { halfX: 0.05, halfZ: 0.018, y0: 0, y1: 0.1, chamfer: 0.01, transform: m, side: (_, o) => o.copy(dark), top: dark });
  }

  // Contents: two canisters still packed, one rolled out onto the sand.
  const canister = (matrix: THREE.Matrix4, tone: THREE.Color): void => {
    const sides = 6;
    const radius = 0.07;
    const length = 0.3;
    const a: THREE.Vector3[] = [];
    const b: THREE.Vector3[] = [];
    for (let s = 0; s < sides; s++) {
      const angle = (s / sides) * TAU;
      a.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius).applyMatrix4(matrix));
      b.push(new THREE.Vector3(Math.cos(angle) * radius, length, Math.sin(angle) * radius).applyMatrix4(matrix));
    }
    const capA = new THREE.Vector3(0, -0.015, 0).applyMatrix4(matrix);
    const capB = new THREE.Vector3(0, length + 0.015, 0).applyMatrix4(matrix);
    const tint = new THREE.Color();
    for (let s = 0; s < sides; s++) {
      const s1 = (s + 1) % sides;
      tint.copy(tone).multiplyScalar(0.82 + 0.18 * ((s * 2) % 3) * 0.5);
      builder.quad(a[s], b[s], b[s1], a[s1], tint);
      builder.tri(b[s], capB, b[s1], dark);
      builder.tri(a[s1], capA, a[s], dark);
    }
  };
  const packed = shellShade.clone().lerp(shell, 0.3);
  canister(lean.clone().multiply(new THREE.Matrix4().makeTranslation(-0.22, 0.16, -0.06)), packed);
  canister(lean.clone().multiply(new THREE.Matrix4().makeTranslation(0.06, 0.16, 0.08)), packed);
  canister(
    new THREE.Matrix4()
      .makeTranslation(0.95 + rng() * 0.2, 0.05, 0.35)
      .multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.PI / 2, 0, randRange(rng, 0.3, 1.1)))),
    packed.clone().lerp(dust, 0.3),
  );

  const geometry = builder.build();
  const material = createFacetedMaterial({ roughness: 0.8, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const object = new THREE.Group();
  object.name = 'supply-crate';
  object.add(mesh);

  return {
    object,
    colliders: [{ id: 'case', kind: 'box', x: 0, z: -0.1, halfX: 0.6, halfZ: 0.5, rotation: 0, top: 0.6 }],
    anchors: { lid: new THREE.Vector3(0, 0.75, -0.55) },
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}

// ------------------------------------------------------------- tether spar

/**
 * A bent hull stanchion sticking out of the sand with a tie-down cleat near
 * its top. anchors: 'tie' (where the fabric is knotted), 'top'.
 */
export function createTetherSpar(seed: number): Prop {
  const rng = createRng(seed);
  const builder = new GeoBuilder();
  const metal = new THREE.Color(C.hull);
  const metalDark = new THREE.Color(C.hullDark);
  const rust = new THREE.Color(C.rust);
  const scorch = new THREE.Color(C.scorch);

  const bend = randRange(rng, 0.25, 0.4);
  const path = [
    new THREE.Vector3(0, -0.5, 0),
    new THREE.Vector3(0.03, 0.7, -0.02),
    new THREE.Vector3(0.1, 1.5, -0.08),
    new THREE.Vector3(0.1 + bend, 2.0, -0.2),
    new THREE.Vector3(0.1 + bend * 2.1, 2.28, -0.32),
  ];
  builder.tube(path, [0.075, 0.065, 0.058, 0.05, 0.04], 5, (t, s, o) =>
    o
      .copy(s % 2 === 0 ? metal : metalDark)
      .lerp(scorch, t < 0.25 ? 0.5 : 0)
      .lerp(rust, t > 0.55 && t < 0.75 ? 0.45 : 0),
  );
  // Cleat: a short cross-bar just below the bend.
  const tie = path[2].clone().add(new THREE.Vector3(0.0, 0.12, 0));
  builder.tube(
    [new THREE.Vector3(tie.x - 0.16, tie.y - 0.02, tie.z + 0.02), tie.clone(), new THREE.Vector3(tie.x + 0.17, tie.y + 0.03, tie.z - 0.02)],
    [0.028, 0.03, 0.022],
    4,
    (_t, _s, o) => o.copy(metalDark),
  );
  // A sheared base plate, half buried.
  addPrism(builder, {
    halfX: 0.26,
    halfZ: 0.2,
    y0: -0.12,
    y1: 0.05,
    chamfer: 0.06,
    transform: new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.12, 0.5, -0.1)),
    side: (s, o) => o.copy(metalDark).multiplyScalar(s % 2 === 0 ? 1.1 : 0.9),
    top: metal.clone().lerp(new THREE.Color(C.sand), 0.3),
  });

  const geometry = builder.build();
  const material = createFacetedMaterial({ roughness: 0.75, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  const object = new THREE.Group();
  object.name = 'tether-spar';
  object.add(mesh);
  return {
    object,
    colliders: [{ id: 'spar', kind: 'circle', x: 0.05, z: -0.04, radius: 0.22, top: 2.28 }],
    anchors: { tie, top: path[path.length - 1].clone() },
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}

// -------------------------------------------------------------- torn fabric

export interface TornFabric extends Disposable {
  /** Position it at the knot (world space). Keep it unrotated and unscaled. */
  readonly mesh: THREE.Mesh;
}

/**
 * A strip of the red drogue chute, knotted at the mesh origin. It hangs limp in
 * still air and streams downwind as the wind rises — entirely in the vertex
 * shader, from the shared wind uniforms (the exact objects, never cloned).
 */
export function createTornFabric(windUniforms: WindUniforms, seed: number, length = 1.3, width = 0.26): TornFabric {
  const rng = createRng(seed);
  const rows = 12;
  const positions: number[] = [];
  const colors: number[] = [];
  const rigid: number[] = [];
  const indices: number[] = [];
  const red = new THREE.Color(CLOTH_RED);
  const deep = new THREE.Color(CLOTH_RED_DEEP);
  const tint = new THREE.Color();

  // Strip: x = across, −y = distance from the knot. The far end is torn at a slant.
  const tearLeft = randRange(rng, 0.78, 0.9);
  const tearRight = randRange(rng, 0.98, 1.08);
  for (let r = 0; r <= rows; r++) {
    const t = r / rows;
    const pinch = 0.25 + 0.75 * Math.min(1, t * 3.5); // gathered at the knot
    for (let c = 0; c < 3; c++) {
      const across = (c - 1) * 0.5 * width * pinch;
      const tear = c === 0 ? tearLeft : c === 2 ? tearRight : (tearLeft + tearRight) * 0.5 + 0.05;
      const s = t * length * lerpTear(t, tear);
      positions.push(across, -s, 0);
      tint.copy(red).lerp(deep, 0.15 + 0.5 * t * t + (c === 1 ? 0.08 : 0));
      colors.push(tint.r, tint.g, tint.b);
      rigid.push(0);
    }
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < 2; c++) {
      const i = r * 3 + c;
      indices.push(i, i + 3, i + 1, i + 1, i + 3, i + 4);
    }
  }
  // The knot: a small rigid wrap around the tie point.
  const knotStart = positions.length / 3;
  const knotSides = 5;
  for (let ring = 0; ring < 2; ring++) {
    for (let s = 0; s < knotSides; s++) {
      const angle = (s / knotSides) * TAU;
      const radius = ring === 0 ? 0.075 : 0.06;
      positions.push(Math.cos(angle) * radius, ring === 0 ? -0.05 : 0.05, Math.sin(angle) * radius);
      tint.copy(deep).lerp(red, s % 2 === 0 ? 0.5 : 0.15);
      colors.push(tint.r, tint.g, tint.b);
      rigid.push(1);
    }
  }
  for (let s = 0; s < knotSides; s++) {
    const a = knotStart + s;
    const b = knotStart + ((s + 1) % knotSides);
    indices.push(a, a + knotSides, b, b, a + knotSides, b + knotSides);
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('aRigid', new THREE.Float32BufferAttribute(rigid, 1));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  // The strip can swing anywhere within its length.
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), length * 1.25);
  geometry.boundingBox = new THREE.Box3(
    new THREE.Vector3(-length * 1.25, -length * 1.25, -length * 1.25),
    new THREE.Vector3(length * 1.25, length * 1.25, length * 1.25),
  );

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    flatShading: true,
    roughness: 0.92,
    metalness: 0,
    side: THREE.DoubleSide,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = windUniforms.uTime;
    shader.uniforms.uWindDir = windUniforms.uWindDir;
    shader.uniforms.uWindStrength = windUniforms.uWindStrength;
    shader.uniforms.uGust = windUniforms.uGust;
    shader.uniforms.uFabricLength = { value: length };
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        /* glsl */ `#include <common>
attribute float aRigid;
uniform float uTime;
uniform vec2 uWindDir;
uniform float uWindStrength;
uniform float uGust;
uniform float uFabricLength;`,
      )
      .replace(
        '#include <begin_vertex>',
        /* glsl */ `vec3 transformed = vec3( position );
if ( aRigid < 0.5 ) {
	float fs = -position.y;
	float fk = fs / uFabricLength;
	vec3 fWind = vec3( uWindDir.x, 0.0, uWindDir.y );
	vec3 fSide = vec3( -uWindDir.y, 0.0, uWindDir.x );
	float fLift = clamp( uWindStrength * 1.5 + uGust * 0.6, 0.0, 1.3 );
	float fAngle = fLift * ( 0.9 + 0.22 * sin( uTime * 1.7 + fs * 2.1 ) ) * ( 1.0 - 0.32 * fk );
	vec3 fAlong = fWind * sin( fAngle ) - vec3( 0.0, 1.0, 0.0 ) * cos( fAngle );
	vec3 fUp = fWind * cos( fAngle ) + vec3( 0.0, 1.0, 0.0 ) * sin( fAngle );
	float fWave = sin( uTime * ( 2.4 + 6.0 * fLift ) - fs * 5.5 );
	float fTwist = sin( uTime * ( 1.3 + 2.5 * fLift ) + fs * 3.1 );
	transformed = fAlong * fs
		+ fSide * position.x * ( 1.0 - 0.25 * fLift * abs( fWave ) )
		+ fUp * ( fWave * 0.07 * fk * ( 0.15 + fLift ) + position.x * fTwist * 0.6 * fk * ( 0.1 + fLift ) )
		+ fSide * fTwist * 0.05 * fk * ( 0.2 + fLift );
}`,
      );
  };
  material.customProgramCacheKey = () => 'lw-torn-fabric';

  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = 'torn-fabric';
  mesh.castShadow = false; // the depth pass would not follow the shader motion
  mesh.receiveShadow = true;
  return {
    mesh,
    dispose(): void {
      geometry.dispose();
      material.dispose();
    },
  };
}

/** Rows before the frayed end follow the tear line progressively so the slant starts near the tip. */
function lerpTear(t: number, tear: number): number {
  const k = Math.max(0, (t - 0.7) / 0.3);
  return 1 + (tear - 1) * k * k;
}
