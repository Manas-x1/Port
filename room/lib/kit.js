// Modelling helpers shared by the scenes: toon materials, boxes, cloth sheets, clickable groups.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const pts = (a) => a.map((p) => new THREE.Vector2(...p));
export const mix = (a, b, k) => a + (b - a) * k;
export const two = { side: THREE.DoubleSide };

export function makeKit(root) {
  const spots = {}; // id -> { group, focus, lift, dot }
  const ticks = [];

  // Four soft-edged bands of light, like cel paint with a dry brush
  const ramp = new Uint8Array(64);
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let i = 0; i < 64; i++) {
    const x = i / 63;
    ramp[i] = 255 * (0.3 + 0.28 * ss(0.44, 0.52, x) + 0.24 * ss(0.66, 0.74, x) + 0.18 * ss(0.86, 0.94, x));
  }
  const gradientMap = new THREE.DataTexture(ramp, 64, 1, THREE.RedFormat);
  gradientMap.minFilter = gradientMap.magFilter = THREE.LinearFilter;
  gradientMap.needsUpdate = true;

  const mat = (color, map, extra) => new THREE.MeshToonMaterial({ color: map ? '#ffffff' : color, map: map || null, gradientMap, ...extra });
  const add = (parent, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, m);
    o.position.set(x, y, z);
    o.rotation.set(rx, ry, rz);
    o.castShadow = o.receiveShadow = true;
    parent.add(o);
    return o;
  };
  const box = (w, h, d, r = 0.02) => (r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.1, h / 2.1, d / 2.1)) : new THREE.BoxGeometry(w, h, d));
  const cyl = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
  const group = (x = 0, y = 0, z = 0, ry = 0, parent = root) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    parent.add(g);
    return g;
  };
  const hot = (id, g, focus, dot, lift) => {
    g.userData.id = id;
    spots[id] = { group: g, base: g.position.clone(), focus, dot, lift, amt: 0 };
  };
  // Effects that must not be inked, shadowed or clicked
  const ghost = (o) => {
    o.userData.noInk = true;
    o.castShadow = o.receiveShadow = false;
    o.raycast = () => {};
    return o;
  };

  // Parametric sheet: fn(u, v, t) -> [x, y, z]
  const sheet = (nu, nv, fn, m, parent = root) => {
    const g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.attributes.position, uv = g.attributes.uv;
    const fill = (t) => {
      for (let i = 0; i < p.count; i++) p.setXYZ(i, ...fn(uv.getX(i), uv.getY(i), t));
      p.needsUpdate = true;
      g.computeVertexNormals();
    };
    fill(0);
    const o = add(parent, g, m);
    o.userData.fill = fill;
    o.frustumCulled = false;
    return o;
  };

  // A screen that plays films, letterboxed into w x h
  const film = (parent, w, h, x, y, z) => {
    const video = document.createElement('video');
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'auto' });
    const map = new THREE.VideoTexture(video);
    map.colorSpace = THREE.SRGBColorSpace;
    const screen = add(parent, new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map }), x, y, z);
    screen.castShadow = false;
    screen.userData.live = true;
    const fit = (a) => screen.scale.set(Math.min(w, h * a), Math.min(h, w / a), 1);
    fit(16 / 9);
    video.addEventListener('loadedmetadata', () => fit(video.videoWidth / video.videoHeight));
    const play = (src) => {
      if (!video.src.endsWith(src)) video.src = src;
      video.play().catch(() => {});
    };
    return { video, play, screen };
  };

  // Merge everything that never moves on its own, one mesh per material, to keep draw calls low.
  // Clickable groups and anything marked userData.live stay separate.
  const bake = (g = root) => {
    g.updateMatrixWorld(true);
    const inv = g.matrixWorld.clone().invert(), bins = new Map();
    const walk = (o) => {
      for (const c of [...o.children]) {
        if (c.userData.live || c.userData.id) { if (!c.isMesh) bake(c); continue; }
        if (c.isMesh && !c.isInstancedMesh && !c.userData.noInk && !Array.isArray(c.material) && !c.children.length) {
          const key = `${c.material.uuid}${c.castShadow}`;
          if (!bins.has(key)) bins.set(key, []);
          bins.get(key).push(c);
        } else if (!c.isMesh) walk(c);
      }
    };
    walk(g);
    for (const list of bins.values()) {
      if (list.length < 2) continue;
      const parts = list.map((o) => {
        const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
        for (const k in q.attributes) if (!['position', 'normal', 'uv'].includes(k)) q.deleteAttribute(k);
        q.clearGroups();
        return q.applyMatrix4(inv.clone().multiply(o.matrixWorld));
      });
      const one = new THREE.Mesh(mergeGeometries(parts), list[0].material);
      one.castShadow = list[0].castShadow;
      one.receiveShadow = true;
      list.forEach((o) => { o.removeFromParent(); o.geometry.dispose(); });
      parts.forEach((q) => q.dispose());
      g.add(one);
    }
  };

  return { spots, ticks, mat, add, box, cyl, group, hot, ghost, sheet, film, bake };
}
