/**
 * moon.js — the ground the models stand on: a gentle dome, so the horizon is close by, with bumps to drive over,
 * loose stones and wheel tracks. It moves along under whatever stands on it, so it never ends.
 *
 * The height is worked out twice, here for the wheels and in GLSL for the picture. Change both together.
 */
import { inPools } from './beach';
import {
  BufferAttribute, BufferGeometry, CanvasTexture, DodecahedronGeometry, DynamicDrawUsage, Group, InstancedMesh, Matrix4,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Quaternion, RepeatWrapping, Vector3,
} from 'three';

const TILE = 3.2; // metres of ground covered by one copy of its picture
const CELL = 0.5;
const DOME = 170;
const { sin, hypot, round } = Math;

// Level where the rover starts, so that everything it folds out meets the ground
const rise = (d) => { const t = Math.min(1, Math.max(0, (d - 4.5) / 8.5)); return t * t * (3 - 2 * t); };
const bumps = (x, z) => rise(hypot(x, z)) * (
  0.12 * sin(1.12 * x + 0.9 * sin(0.31 * z)) * sin(1.02 * z + 0.8 * sin(0.27 * x))
  + 0.05 * sin(1.9 * x + 0.7 * z + 1) * sin(1.6 * z - 0.5 * x)
  + 0.45 * sin(0.11 * x + 0.5) * sin(0.13 * z + 1));

const GLSL = /* glsl */`
uniform vec2 centre;
uniform float rough;
float groundAt(vec2 p) {
  float a = smoothstep(4.5, 13., length(p));
  float h = .12 * sin(1.12 * p.x + .9 * sin(.31 * p.y)) * sin(1.02 * p.y + .8 * sin(.27 * p.x))
    + .05 * sin(1.9 * p.x + .7 * p.y + 1.) * sin(1.6 * p.y - .5 * p.x)
    + .45 * sin(.11 * p.x + .5) * sin(.13 * p.y + 1.);
  vec2 d = p - centre;
  return rough * a * h - dot(d, d) / ${DOME}.;
}`;

/** Bends a flat material over the ground */
function onGround(material, uniforms, lift = 0, colour = '') {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${GLSL}`)
      .replace('#include <color_vertex>', `#include <color_vertex>\n${colour}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vec2 at = position.xz + modelMatrix[3].xz;
        objectNormal = normalize(vec3(groundAt(at - vec2(.2, 0.)) - groundAt(at + vec2(.2, 0.)), .4, groundAt(at - vec2(0., .2)) - groundAt(at + vec2(0., .2))));`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        transformed.y = groundAt(position.xz + modelMatrix[3].xz) + ${lift.toFixed(3)};`);
  };
  return material;
}

/** Give it wheels (rough) and it has bumps and tracks; give it feet (prints: width and length) and it keeps footprints */
export function createMoon({ map, normalMap, roughnessMap = null, rough, reach, prints, stone = 0x7d7c79, count = 170, relief = 1.5, shine = 0.35, pools = false }) {
  const uniforms = { centre: { value: { x: 0, y: 0 } }, rough: { value: rough ? 1 : 0 } };
  const { value: centre } = uniforms.centre;
  const height = (x, z) => (rough ? bumps(x, z) : 0) - ((x - centre.x) ** 2 + (z - centre.y) ** 2) / DOME;
  const group = new Group();

  /* ── Ground ── */
  const size = 90;
  const geometry = new PlaneGeometry(size, size, size / CELL, size / CELL).rotateX(-Math.PI / 2);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / TILE, -position.getZ(i) / TILE);
  // Slow light and dark patches hide that the picture repeats
  const patches = `vec2 q = position.xz + modelMatrix[3].xz;
    vColor.rgb = vec3(.88 + .08 * sin(q.x * .51 + 1.3 * sin(q.y * .33)) + .07 * sin(q.y * .77 + 1.7 * sin(q.x * .21)));`;
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(position.count * 3).fill(1), 3));
  const material = new MeshStandardMaterial({ map, normalMap, roughnessMap, vertexColors: true, roughness: 1, metalness: 0, envMapIntensity: shine });
  material.normalScale.setScalar(relief);
  onGround(material, uniforms, 0, patches);
  if (pools) inPools(material);
  const ground = new Mesh(geometry, material);
  ground.receiveShadow = true;
  ground.frustumCulled = false;
  group.add(ground);

  /* ── Stones: a fixed patch of them, repeated around the model ── */
  const wide = reach * 6;
  const rock = new DodecahedronGeometry(1, 1);
  const p = rock.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    const k = 1 + 0.2 * sin(x * 3.1 + 1) * sin(y * 4.3) + 0.14 * sin(z * 5.2 + x * 2);
    p.setXYZ(i, x * k, y * k * 0.66, z * k);
  }
  rock.computeVertexNormals();
  const stones = new InstancedMesh(rock, new MeshStandardMaterial({ color: stone, roughness: 1, envMapIntensity: 0.35, flatShading: true }), count);
  stones.castShadow = stones.receiveShadow = true;
  stones.frustumCulled = false;
  const chance = (i, k) => { const s = sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
  const places = Array.from({ length: count }, (_, i) => ({
    x: chance(i, 1) * wide,
    z: chance(i, 2) * wide,
    r: (0.012 + 0.075 * chance(i, 3) ** 5) * Math.min(1.5, reach / 3),
    q: new Quaternion().setFromAxisAngle(new Vector3(0, 1, 0), chance(i, 4) * 6.3),
  }));
  group.add(stones);
  const m = new Matrix4();
  const at = new Vector3();
  const by = new Vector3();

  /* ── Tracks: short pieces, the oldest used again ── */
  const PIECES = 170;
  const LONG = 0.35;
  let tracks = null;
  const last = [];
  if (rough) {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ink = c.getContext('2d');
    ink.fillStyle = 'rgb(0 0 0 / .5)';
    ink.fillRect(5, 0, 54, 64);
    ink.fillStyle = 'rgb(0 0 0 / .62)';
    for (const y of [4, 36]) { ink.beginPath(); ink.moveTo(5, y + 10); ink.lineTo(32, y); ink.lineTo(59, y + 10); ink.lineTo(59, y + 22); ink.lineTo(32, y + 12); ink.lineTo(5, y + 22); ink.fill(); }
    const print = new CanvasTexture(c);
    print.wrapT = RepeatWrapping;
    print.anisotropy = 4;
    const g = new BufferGeometry();
    const n = 6 * PIECES;
    const index = [];
    for (let i = 0; i < n; i++) index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
    g.setIndex(index);
    g.setAttribute('position', new BufferAttribute(new Float32Array(n * 12), 3).setUsage(DynamicDrawUsage));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(n * 12), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(n * 8), 2).setUsage(DynamicDrawUsage));
    tracks = new Mesh(g, onGround(new MeshBasicMaterial({ map: print, transparent: true, opacity: 0.45, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), uniforms, 0.014));
    tracks.frustumCulled = false;
    group.add(tracks);
  }

  /* ── Footprints: a ring of them, the oldest used again ── */
  const FEET = 48;
  let feet = null;
  let foot = 0;
  if (prints) {
    const c = document.createElement('canvas');
    [c.width, c.height] = [64, 128];
    const ink = c.getContext('2d');
    ink.filter = 'blur(1.5px)';
    const shape = (x, y, rx, ry) => { ink.beginPath(); ink.ellipse(x, y, rx, ry, 0, 0, 7); ink.fill(); };
    ink.fillStyle = 'rgb(0 0 0 / .62)';
    shape(33, 40, 25, 35);
    shape(31, 98, 20, 25);
    ink.fillRect(16, 50, 32, 42);
    ink.globalCompositeOperation = 'destination-out';
    ink.fillStyle = 'rgb(0 0 0 / .45)';
    for (let y = 14; y < 122; y += 13) ink.fillRect(0, y, 64, 4);
    const g = new BufferGeometry();
    g.setIndex(Array.from({ length: FEET }, (_, i) => [0, 1, 2, 2, 1, 3].map((k) => i * 4 + k)).flat());
    g.setAttribute('position', new BufferAttribute(new Float32Array(FEET * 12), 3).setUsage(DynamicDrawUsage));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(FEET * 12), 3));
    g.setAttribute('uv', new BufferAttribute(new Float32Array(FEET * 8), 2).setUsage(DynamicDrawUsage));
    feet = new Mesh(g, onGround(new MeshBasicMaterial({ map: new CanvasTexture(c), color: 0x000000, transparent: true, opacity: 0.75, depthWrite: false, side: 2, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), uniforms, 0.004));
    feet.frustumCulled = false;
    group.add(feet);
  }

  return {
    group,
    height,
    /** Leaves a footprint pointing along yaw; side is 1 for the left foot, -1 for the right */
    print(x, z, yaw, side) {
      const [w, l] = [prints[0] / 2, prints[1] / 2];
      const [s, c] = [sin(yaw), Math.cos(yaw)];
      const { position: pos, uv: tex } = feet.geometry.attributes;
      [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([a, b], k) => {
        const v = foot * 4 + k;
        pos.setXYZ(v, x + c * a * w + s * b * l, 0, z - s * a * w + c * b * l);
        tex.setXY(v, 0.5 + (a * side) / 2, 0.5 + b / 2);
      });
      pos.needsUpdate = tex.needsUpdate = true;
      foot = (foot + 1) % FEET;
    },
    /** The middle of the ground, snapped to its grid: lights follow this, so shadows do not crawl */
    spot: ground.position,
    follow(x, z) {
      centre.x = x;
      centre.y = z;
      ground.position.set(round(x / CELL) * CELL, 0, round(z / CELL) * CELL);
      map.offset.set((ground.position.x / TILE) % 1, (-ground.position.z / TILE) % 1);
      normalMap.offset.copy(map.offset);
      roughnessMap?.offset.copy(map.offset);
      places.forEach((s, i) => {
        const sx = s.x + wide * round((x - s.x) / wide);
        const sz = s.z + wide * round((z - s.z) / wide);
        stones.setMatrixAt(i, m.compose(at.set(sx, height(sx, sz) + s.r * 0.2, sz), s.q, by.setScalar(s.r)));
      });
      stones.instanceMatrix.needsUpdate = true;
    },
    /** Darker, so that bones and glass stand out */
    dim(yes) { for (const o of [ground, stones]) o.material.color.multiplyScalar(yes ? 0.3 : 1 / 0.3); },
    /** Presses wheel number i into the ground at x, z; (ax, az) points along its axle */
    press(i, x, z, ax, az, width) {
      const w = width / 2;
      const t = (last[i] ??= { x, z, ax, az, piece: 0, run: 0 });
      const long = hypot(x - t.x, z - t.z);
      if (long < 0.02) return;
      const { position: pos, uv: tex } = tracks.geometry.attributes;
      const v = (i * PIECES + t.piece) * 4;
      pos.setXYZ(v, t.x + t.ax * w, 0, t.z + t.az * w);
      pos.setXYZ(v + 1, t.x - t.ax * w, 0, t.z - t.az * w);
      pos.setXYZ(v + 2, x + ax * w, 0, z + az * w);
      pos.setXYZ(v + 3, x - ax * w, 0, z - az * w);
      const [from, to] = [t.run / 0.5, (t.run + long) / 0.5];
      tex.setXY(v, 0, from); tex.setXY(v + 1, 1, from); tex.setXY(v + 2, 0, to); tex.setXY(v + 3, 1, to);
      pos.needsUpdate = tex.needsUpdate = true;
      if (long >= LONG) last[i] = { x, z, ax, az, piece: (t.piece + 1) % PIECES, run: (t.run + long) % 1 };
    },
  };
}
