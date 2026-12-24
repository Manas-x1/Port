/**
 * modelScene.js — a model standing on the Moon, drawn with three.js. Model.jsx loads this file only when a
 * model is about to be shown.
 *
 * It draws only while something moves: a drag, a camera move, the rover on its wheels or one of the model's clips.
 * moon.js is the ground, roverRig.js the suspension and steering, skeleton.js the view with bones.
 */
import {
  ACESFilmicToneMapping, AnimationMixer, Color, DirectionalLight, LoopOnce, Mesh, MeshBasicMaterial, PCFShadowMap,
  PerspectiveCamera, PMREMGenerator, RepeatWrapping, Scene, SphereGeometry, SRGBColorSpace, TextureLoader, Vector3, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { createMoon } from './moon';
import { createRoverRig, RUNNING_GEAR } from './roverRig';
import { createSkeleton } from './skeleton';

const RAD = Math.PI / 180;
const UP = new Vector3(0, 1, 0);
const KEYS = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right' };
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/** What metal and glass reflect: a black sky, grey ground and a low sun */
function surroundings(renderer, sun) {
  const scene = new Scene();
  const ground = new Mesh(new SphereGeometry(20, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new MeshBasicMaterial({ color: new Color(0.3, 0.29, 0.28), side: 1 }));
  const light = new Mesh(new SphereGeometry(2.2, 16, 12), new MeshBasicMaterial({ color: new Color(26, 25, 23) }));
  light.position.copy(sun).setLength(17);
  scene.add(ground, light);
  const pmrem = new PMREMGenerator(renderer);
  const { texture } = pmrem.fromScene(scene, 0.02);
  pmrem.dispose();
  return texture;
}

export async function createModelScene({ canvas, model, small, still, onProgress }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 1);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = model.exposure ?? 1;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.05, 120);
  const sun = new DirectionalLight(0xfffcf7, 6);
  sun.position.set(...model.sun).setLength(20);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(small ? 1024 : 2048);
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -model.radius, right: model.radius, top: model.radius, bottom: -model.radius, near: 1, far: 40 });
  scene.add(sun, sun.target);
  scene.environment = surroundings(renderer, sun.position);
  scene.environmentIntensity = 0.8;

  /* ── Loading ── */
  const draco = new DRACOLoader();
  const loader = new GLTFLoader().setDRACOLoader(draco);
  const pictures = new TextureLoader();
  const tile = async (src, colour) => {
    const t = await pictures.loadAsync(src);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.anisotropy = small ? 4 : 8;
    if (colour) t.colorSpace = SRGBColorSpace;
    return t;
  };
  const [gltf, map, normalMap, points] = await Promise.all([
    loader.loadAsync(small ? model.small : model.file, (e) => onProgress?.(clamp(e.loaded / (e.total || model.bytes || e.loaded), 0, 1))),
    tile('/models/moon.webp', true),
    tile('/models/moon-relief.webp'),
    model.bones && fetch(model.bones).then((r) => r.json()),
  ]);
  draco.dispose();
  const moon = createMoon({ map, normalMap, rough: !!model.speed, reach: model.radius });
  moon.follow(0, 0);
  scene.add(moon.group, gltf.scene);
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const clear = o.material.transparent;
    o.castShadow = !clear;
    o.receiveShadow = !clear;
    o.frustumCulled = false; // moving parts reach outside the box of the resting pose
    for (const t of [o.material.map, o.material.normalMap, o.material.roughnessMap]) if (t) t.anisotropy = small ? 4 : 8;
  });

  /* ── The model's own clips ── */
  const mixer = new AnimationMixer(gltf.scene);
  const clips = Object.fromEntries(gltf.animations.map((c) => [c.name, mixer.clipAction(c)]));
  const open = clips.Deploy;
  let openTo = null; // the second of the opening clip to stop at
  let afterwards = null;

  /* ── Driving, and the skeleton ── */
  const rover = model.speed ? createRoverRig(gltf.scene, moon) : null;
  const held = new Set(); // up, down, left, right
  let drive = false;
  let crab = false;
  let heading = 0; // where the camera thinks the rover points: it follows a moment later
  const skeleton = createSkeleton({
    model: gltf.scene,
    bones: rover?.bones ?? points.map((p) => ({ from: new Vector3(...p.slice(0, 3)), to: new Vector3(...p.slice(3)) })),
    wheels: rover?.wheels,
    solid: rover && RUNNING_GEAR,
    accent: model.accent,
    size: model.radius * 0.011,
    haze: rover ? 0.022 : 0,
  });
  scene.add(skeleton.group);
  rover?.pose();

  /* ── Camera: an angle, a height, a distance and the point it looks at ── */
  const first = model.views[0];
  const now = { az: first.az, el: first.el, far: first.far, at: new Vector3(...first.at) };
  const goal = { ...now, at: now.at.clone() };
  let ease = 7;
  if (!still) now.az -= 26;

  const eye = new Vector3();
  function place() {
    const { az, el, far, at } = now;
    // A tall frame needs more room to hold the same width
    const reach = far * Math.max(1, (1.45 / camera.aspect) ** 0.45);
    eye.copy(at);
    if (rover) eye.applyAxisAngle(UP, rover.at.yaw).add(rover.root.position);
    const round = az * RAD + heading;
    camera.position.set(eye.x + reach * Math.sin(round) * Math.cos(el * RAD), eye.y + reach * Math.sin(el * RAD), eye.z + reach * Math.cos(round) * Math.cos(el * RAD));
    camera.position.y = Math.max(camera.position.y, moon.height(camera.position.x, camera.position.z) + 0.2);
    camera.lookAt(eye);
    sun.target.position.copy(moon.spot);
    sun.position.set(...model.sun).setLength(20).add(moon.spot);
  }

  /* ── Drawing, only while something moves ── */
  let last = 0;
  let frame = 0;
  let awake = true;
  let dead = false;

  function step(dt) {
    const k = still ? 1 : 1 - Math.exp(-ease * dt);
    let moving = false;
    for (const key of ['az', 'el', 'far']) {
      now[key] += (goal[key] - now[key]) * k;
      if (Math.abs(goal[key] - now[key]) > 0.003) moving = true;
    }
    now.at.lerp(goal.at, k);
    if (now.at.distanceTo(goal.at) > 0.0005) moving = true;

    if (openTo !== null) {
      const next = Math.min(open.time + dt * (afterwards ? 2.4 : 1.25), openTo);
      open.time = next;
      if (next >= openTo) {
        if (openTo >= open.getClip().duration) open.stop();
        openTo = null;
        afterwards?.();
        afterwards = null;
      }
      moving = true;
    }
    if (rover) {
      const push = (a, b) => (drive ? held.has(a) - held.has(b) : 0);
      if (rover.drive(dt, push('up', 'down'), push('left', 'right'), crab, model.speed)) moving = true;
      const off = rover.at.yaw - heading;
      heading += off * (still ? 1 : 1 - Math.exp(-1.6 * dt));
      if (Math.abs(off) > 0.0005) moving = true;
    }
    mixer.update(dt);
    if (skeleton.group.visible) { gltf.scene.updateMatrixWorld(true); skeleton.update(); }
    return moving;
  }

  function draw(time) {
    frame = 0;
    if (dead || !awake) return;
    const moving = step(last ? clamp((time - last) / 1000, 0, 0.05) : 0.016);
    last = moving ? time : 0;
    place();
    renderer.render(scene, camera);
    if (moving) frame = requestAnimationFrame(draw);
  }
  const wake = () => {
    if (frame || dead || !awake) return;
    last = 0;
    frame = requestAnimationFrame(draw);
  };

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.75 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    wake();
  }
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas.parentElement);

  /* ── Drag to turn, pinch (or Ctrl and the wheel) to come closer. A plain wheel still scrolls the page ── */
  const { nearest = 0.55, furthest = 1.25 } = model;
  const zoom = (by) => { goal.far = clamp(goal.far * by, first.far * nearest * 0.6, first.far * furthest); ease = 9; wake(); };
  const turn = (dx, dy) => { goal.az -= dx; goal.el = clamp(goal.el + dy, 1.5, 70); ease = 12; wake(); };
  const fingers = new Map();
  const spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  const stops = new AbortController();
  const on = (type, fn, options) => canvas.addEventListener(type, fn, { signal: stops.signal, ...options });
  on('pointerdown', (e) => { if (e.button === 0) { fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.setPointerCapture(e.pointerId); canvas.dataset.held = ''; } });
  on('pointermove', (e) => {
    const was = fingers.get(e.pointerId);
    if (!was) return;
    const before = fingers.size === 2 ? spread() : 0;
    const [dx, dy] = [e.clientX - was.x, e.clientY - was.y];
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (before) zoom(before / Math.max(spread(), 1));
    // Once around takes a little over the width of the frame. On touch, up and down belong to the page
    else turn((dx / canvas.clientWidth) * 300, e.pointerType === 'mouse' ? (dy / canvas.clientHeight) * 110 : 0);
  });
  const release = (e) => { fingers.delete(e.pointerId); if (!fingers.size) delete canvas.dataset.held; };
  on('pointerup', release);
  on('pointercancel', release);
  on('wheel', (e) => { if (e.ctrlKey) { e.preventDefault(); zoom(Math.exp(e.deltaY * 0.008)); } }, { passive: false });
  on('keydown', (e) => {
    if (drive && KEYS[e.code]) return;
    const move = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key];
    if (move) { e.preventDefault(); turn(...move); }
    else if (e.key === '+' || e.key === '=') zoom(0.88);
    else if (e.key === '-') zoom(1.14);
  });

  const startOpening = () => {
    if (open.isRunning()) return;
    open.reset().setLoop(LoopOnce).play();
    open.clampWhenFinished = true;
    open.timeScale = 0;
  };
  const setDrive = (yes) => {
    drive = yes;
    held.clear();
    wake();
  };
  const hold = (key, yes) => { if (yes) held.add(key); else held.delete(key); wake(); };
  // While driving, the arrow keys and WASD belong to the rover wherever the focus is, except in a text field
  const key = (e) => {
    const name = KEYS[e.code];
    if (!name || !drive || !awake || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('input, textarea, dialog')) return;
    e.preventDefault();
    if (!e.repeat) hold(name, e.type === 'keydown');
  };
  window.addEventListener('keydown', key, { signal: stops.signal });
  window.addEventListener('keyup', key, { signal: stops.signal });
  window.addEventListener('blur', () => held.clear(), { signal: stops.signal });

  resize();
  // Shaders are prepared off the main thread where the browser can, so the first frame does not hold up scrolling
  place();
  await renderer.compileAsync(scene, camera);

  return {
    look(view) {
      // The short way round
      goal.az = view.az + 360 * Math.round((now.az - view.az) / 360);
      Object.assign(goal, { el: view.el, far: view.far });
      goal.at.set(...view.at);
      ease = 4.2;
      wake();
    },
    setOpen(yes) {
      if (yes) { setDrive(false); startOpening(); openTo = model.openAt; } else if (open.isRunning()) openTo = open.getClip().duration;
      if (still && openTo !== null) open.time = openTo;
      afterwards = null;
      wake();
    },
    setDrive(yes) {
      // Everything folds away before the rover sets off
      if (yes && open?.isRunning()) { openTo = open.getClip().duration; afterwards = () => setDrive(true); wake(); } else { afterwards = null; setDrive(yes); }
    },
    hold,
    setCrab(yes) { crab = yes; wake(); },
    setSkeleton(yes) { gltf.scene.updateMatrixWorld(true); if (yes !== skeleton.group.visible) moon.dim(yes); skeleton.show(yes); wake(); },
    setAwake(yes) { awake = yes; held.clear(); if (yes) wake(); },
    dispose() {
      dead = true;
      cancelAnimationFrame(frame);
      stops.abort();
      sizes.disconnect();
      skeleton.dispose();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) { Object.values(o.material).forEach((v) => v?.isTexture && v.dispose()); o.material.dispose(); }
      });
      scene.environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
