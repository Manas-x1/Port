/**
 * skeleton.js — the skeleton view: the model turns to glass and its bones show through, with a ball at each joint.
 * Dampers turn from pale to the page's accent as they are squeezed.
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial, Quaternion,
  ShaderMaterial, SphereGeometry, TorusGeometry, Vector3,
} from 'three';

const PALE = new Color('#f2efe9');

const where = (end, out) => (end.isVector3 ? out.copy(end) : out.setFromMatrixPosition(end.matrixWorld));

/** One bone, a unit long: a long eight-sided gem, as Blender draws it. Each face has its own shade */
function gem() {
  const ring = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const points = [];
  const shades = [];
  const face = (a, b, c, s) => { points.push(...a, ...b, ...c); shades.push(s, s, s, s, s, s, s, s, s); };
  ring.forEach(([x, z], i) => {
    const [x2, z2] = ring[(i + 1) % 4];
    const [a, b] = [[x, 0.14, z], [x2, 0.14, z2]];
    face(a, [0, 1, 0], b, [1, 0.72, 0.5, 0.82][i]);
    face(b, [0, 0, 0], a, [0.8, 0.55, 0.4, 0.65][i]);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(points), 3));
  g.setAttribute('color', new BufferAttribute(new Float32Array(shades), 3));
  return g;
}

/** haze: how much flat panels show. Rounded shapes already show at their edges */
const glass = (haze) => new ShaderMaterial({
  uniforms: { haze: { value: haze } },
  transparent: true,
  depthWrite: false,
  blending: AdditiveBlending,
  vertexShader: `
    varying vec3 n;
    varying vec3 e;
    #include <common>
    #include <skinning_pars_vertex>
    void main() {
      #include <skinbase_vertex>
      #include <beginnormal_vertex>
      #include <skinnormal_vertex>
      #include <begin_vertex>
      #include <skinning_vertex>
      #include <project_vertex>
      n = normalMatrix * objectNormal;
      e = -mvPosition.xyz;
    }`,
  fragmentShader: 'uniform float haze; varying vec3 n; varying vec3 e; void main() { vec3 m = normalize(n); float f = 1. - abs(dot(m, normalize(e))); gl_FragColor = vec4(vec3(.62, .72, .8) * (.016 + haze * (.35 + .65 * abs(m.x)) + (.3 - 7. * haze) * f * f * f), 1.); }',
});

/** Sorts a skinned mesh's triangles in two groups: those carried by solid bones last */
function sortSolid({ geometry, skeleton: rig }, solid) {
  const { index, attributes: { skinIndex, skinWeight } } = geometry;
  const isSolid = rig.bones.map((b) => solid.test(b.name));
  const carrier = (i) => {
    let best = 0;
    for (let k = 1; k < 4; k++) if (skinWeight.getComponent(i, k) > skinWeight.getComponent(i, best)) best = k;
    return skinIndex.getComponent(i, best);
  };
  const clear = [];
  const kept = [];
  for (let i = 0; i < index.count; i += 3) {
    const v = index.getX(i);
    (isSolid[carrier(v)] ? kept : clear).push(v, index.getX(i + 1), index.getX(i + 2));
  }
  index.array.set(clear);
  index.array.set(kept, clear.length);
  index.needsUpdate = true;
  geometry.clearGroups();
  geometry.addGroup(0, clear.length, 0);
  geometry.addGroup(clear.length, kept.length, 1);
}

/** bones: [{ from, to, spring }], each end a part of the model or a fixed point */
export function createSkeleton({ model, bones, wheels = [], solid, accent, size, haze = 0 }) {
  const group = new Group();
  group.visible = false;
  const onTop = { depthTest: false, depthWrite: false, transparent: true, toneMapped: false };
  const gems = new InstancedMesh(gem(), new MeshBasicMaterial({ ...onTop, vertexColors: true }), bones.length);
  const ends = [...new Set(bones.flatMap((b) => [b.from, b.to]))];
  const balls = new InstancedMesh(new SphereGeometry(1, 14, 10), new MeshBasicMaterial({ ...onTop, color: accent }), ends.length);
  const shortest = ends.map((end) => bones.reduce((least, b) => (b.from === end || b.to === end ? Math.min(least, where(b.from, new Vector3()).distanceTo(where(b.to, new Vector3()))) : least), Infinity));
  gems.renderOrder = 5;
  balls.renderOrder = 6;
  gems.frustumCulled = balls.frustumCulled = false;
  group.add(gems, balls);
  const rings = wheels.map((wheel) => {
    const ring = new Mesh(new TorusGeometry(0.66, 0.014, 6, 48).rotateX(Math.PI / 2), new MeshBasicMaterial({ ...onTop, color: PALE, opacity: 0.8 }));
    const spoke = new Mesh(gem().scale(0.022, 0.66, 0.022).rotateZ(Math.PI / 2), ring.material);
    ring.renderOrder = spoke.renderOrder = 4;
    ring.matrixAutoUpdate = false;
    ring.add(spoke);
    group.add(ring);
    return [ring, wheel];
  });

  const swaps = [];
  model.traverse((o) => { if (o.isMesh) swaps.push({ o, was: o.material }); });
  let clear = null;
  const [m, q, a, b, d, s] = [new Matrix4(), new Quaternion(), new Vector3(), new Vector3(), new Vector3(), new Vector3()];
  const up = new Vector3(0, 1, 0);
  const colour = new Color();
  const tint = new Color(accent);

  function update() {
    if (!group.visible) return;
    bones.forEach((bone, i) => {
      where(bone.from, a);
      d.subVectors(where(bone.to, b), a);
      const long = Math.max(d.length(), 1e-4);
      bone.rest ??= long;
      const wide = Math.min(long * 0.11, size * 1.25);
      gems.setMatrixAt(i, m.compose(a, q.setFromUnitVectors(up, d.divideScalar(long)), s.set(wide, long, wide)));
      const squeezed = bone.spring ? Math.min(1, Math.abs(bone.rest - long) / 0.07) : 0;
      gems.setColorAt(i, colour.copy(PALE).lerp(tint, squeezed));
    });
    ends.forEach((end, i) => balls.setMatrixAt(i, m.compose(where(end, a), q.identity(), s.setScalar(Math.min(size * 0.62, Math.max(shortest[i] * 0.16, size * 0.22))))));
    gems.instanceMatrix.needsUpdate = gems.instanceColor.needsUpdate = balls.instanceMatrix.needsUpdate = true;
    for (const [ring, wheel] of rings) { ring.matrix.copy(wheel.matrixWorld); ring.matrixWorldNeedsUpdate = true; }
  }

  return {
    group,
    update,
    show(yes) {
      if (yes && !clear) {
        clear = glass(haze);
        for (const { o } of swaps) if (solid && o.isSkinnedMesh) sortSolid(o, solid);
      }
      group.visible = yes;
      for (const { o, was } of swaps) o.material = !yes ? was : solid && o.isSkinnedMesh ? [clear, was] : clear;
      update();
    },
    dispose() { this.show(false); clear?.dispose(); },
  };
}
