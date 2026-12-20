// Renderer, camera moves, picking, and the ink-and-paint post pass.
import * as THREE from 'three';

const paintShader = {
  glslVersion: THREE.GLSL3,
  depthTest: false,
  depthWrite: false,
  vertexShader: 'out vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,0.,1.); }',
  fragmentShader: `
    precision highp float;
    in vec2 v; out vec4 o;
    uniform sampler2D tColor, tNormal, tDepth; uniform vec2 px; uniform float near, far, H, line; uniform mat4 invP, P; uniform vec3 bg;
    float raw(vec2 u){ return texture(tDepth,u).r; }
    // Bilinear by hand (depth textures only sample nearest). Snapping to texels would fake creases on surfaces seen edge-on.
    float rawS(vec2 u){ vec2 p=u/px-.5; ivec2 i=ivec2(floor(p)), m=textureSize(tDepth,0)-1; vec2 f=p-vec2(i);
      #define T(x,y) texelFetch(tDepth,clamp(i+ivec2(x,y),ivec2(0),m),0).r
      return mix(mix(T(0,0),T(1,0),f.x),mix(T(0,1),T(1,1),f.x),f.y); }
    float lin(float d){ return near*far/(far-d*(far-near)); }
    vec3 nrm(vec2 u){ return texture(tNormal,u).xyz*2.-1.; }
    vec3 pos(vec2 u, float d){ vec4 p=invP*vec4(vec3(u,d)*2.-1.,1.); return p.xyz/p.w; }
    float h12(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
    float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y); }
    void main(){
      vec4 c=texture(tColor,v); vec2 frag=v/px;
      // ink lines, drawn with a slightly unsteady hand
      vec2 wob=(vec2(noise(frag*.045),noise(frag*.045+40.))-.5)*1.5;
      float press=.65+.6*noise(frag*.02+9.);
      vec2 u=v+wob*px*line, s=px*line*press;
      float d=rawS(u), l=rawS(u-vec2(s.x,0)), r=rawS(u+vec2(s.x,0)), b=rawS(u-vec2(0,s.y)), t=rawS(u+vec2(0,s.y));
      float dm=min(d,min(min(l,r),min(b,t))), z=lin(dm);
      // raw depth is linear across any flat plane, so its second derivative only fires on real creases
      float ed=(abs(l+r-2.*d)+abs(b+t-2.*d))*z*z*(far-near)/(near*far);
      float eD=smoothstep(H*.0035,H*.009,ed);
      vec3 n=nrm(u); float en=0.;
      if(d<1.) en=length(nrm(u-vec2(s.x,0))-n)+length(nrm(u+vec2(s.x,0))-n)+length(nrm(u-vec2(0,s.y))-n)+length(nrm(u+vec2(0,s.y))-n);
      float ink=max(eD, smoothstep(.55,1.5,en)*.75);
      // contact shade
      float occ=0., d0=raw(v);
      if(d0<1.){
        vec3 p=pos(v,d0), N=normalize(nrm(v)); float R=clamp(H*.05,.07,.42), a0=h12(floor(frag))*6.283;
        for(int i=0;i<14;i++){
          float f=(float(i)+.5)/14., a=a0+float(i)*2.4; vec2 q=v+vec2(cos(a),sin(a))*f*R*vec2(P[0][0],P[1][1])*.5/(-p.z); q=(floor(q/px)+.5)*px;
          float qd=raw(q); if(qd>=1.) continue;
          vec3 w=pos(q,qd)-p; float L=length(w); occ+=max(0.,dot(N,w)/(L+1e-4)-.12)*smoothstep(R*1.6,R*.3,L);
        }
        occ=min(1.,occ/14.*2.1);
      }
      vec3 col=c.rgb*mix(vec3(1.),vec3(.34,.33,.62),occ);
      // bloom from the mip chain
      vec3 gl=vec3(0.); for(int i=3;i<7;i++) gl+=max(textureLod(tColor,v,float(i)).rgb-.82,0.);
      col+=gl*.16;
      col=mix(col, col*vec3(.13,.1,.2)+vec3(.006,.004,.016), ink*.86);
      // shoulder, then saturation
      col=mix(col, .7+.3*(1.-exp(-(col-.7)/.3)), step(.7,col));
      float g=dot(col,vec3(.3,.59,.11)); col=max(vec3(0.),mix(vec3(g),col,1.16));
      float edge=ink*step(dm,.9999), a=max(c.a,edge);
      vec3 back=bg*(1.-.2*dot(v-.5,v-.5));
      col=mix(back, c.a>.001?col/max(c.a,.25):vec3(.02,.015,.05), a);
      col=mix(col*12.92,1.055*pow(max(col,1e-5),vec3(1./2.4))-.055,step(.0031308,col));
      // pigment grain
      col+=(noise(mat2(.83,.56,-.56,.83)*frag*.31)-.5)*.022+(h12(frag)-.5)*.014;
      o=vec4(col,1.);
    }`,
};

// build(fonts) makes the scene: { root, spots, home, update, play, video, pull?, mirror? }
//   pull:   { id, cloth }  something that can be dragged about
//   solids: [{ inv, min, max, low }]  boxes the camera must not enter, each in its own axes (inv: world -> box);
//     it may look over a low one but stays in front of the others
//   a spot's focus may have `full`: the view fills the window (no description panel) and stays perfectly still,
//     so something can be laid over it; drawing then pauses
//   mirror: { hide, map, res }  wet ground: the scene is drawn upside down into `map` first
export function createEngine(canvas, build, { fonts, reduced, onPick, onHover, onFrame, onMessy }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the paint pass encodes sRGB itself
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(20, 1, 1, 60);
  const room = build(fonts), HOME = room.home, { pull, mirror } = room, flags = {};
  scene.add(room.root);
  const hidden = [];
  scene.traverse((o) => { if (o.userData.noInk) hidden.push(o); });

  const color = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  const reflection = mirror && color.clone();
  if (mirror) {
    reflection.samples = 0;
    mirror.map.value = reflection.texture;
  }
  const normal = new THREE.WebGLRenderTarget(4, 4);
  normal.depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
  const normalMat = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide });
  const U = {
    tColor: { value: color.texture }, tNormal: { value: normal.texture }, tDepth: { value: normal.depthTexture },
    px: { value: new THREE.Vector2() }, near: { value: 1 }, far: { value: 60 }, H: { value: 9 }, line: { value: 1 },
    invP: { value: new THREE.Matrix4() }, P: { value: new THREE.Matrix4() }, bg: { value: new THREE.Color() },
  };
  const paint = new THREE.ShaderMaterial({ ...paintShader, uniforms: U });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), paint);
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);

  let settled = 0; // frames spent in a view where nothing moves
  let W = 1, Hp = 1, dpr = 1, raf = 0, dead = false, last = 0, time = 0;
  let focus = null, hover = null, night = 0, nightTo = 0, messy = false;
  const cur = { target: new THREE.Vector3(), dir: new THREE.Vector3(), H: 14, fov: 20, ox: 0, oy: 0, lift: 0, calm: 0 };
  let from = null, to = null, k = 1, dur = 1.5;
  const mouse = new THREE.Vector2(), soft = new THREE.Vector2(), orbit = new THREE.Vector2(), orbitTo = new THREE.Vector2();
  const day = new THREE.Color('#050507'), dark = new THREE.Color('#020205');

  // Keeping the camera out of things. Boxes are grown by the room the camera needs around it.
  const solids = room.solids || [], GAP = 0.38, up = new THREE.Vector3(0, 1, 0), p1 = new THREE.Vector3(), d1 = new THREE.Vector3();
  const inside = (p) => solids.some(({ inv, min, max }) => {
    p1.copy(p).applyMatrix4(inv);
    return ['x', 'y', 'z'].every((q) => p1[q] > min[q] - GAP && p1[q] < max[q] + GAP);
  });
  // How far from a point the camera can stand along a direction, up to `want`; boxes that hold the point itself don't count
  const clearance = (p, d, want) => {
    let free = want;
    const low = [];
    for (const { inv, min, max, low: isLow } of solids) {
      p1.copy(p).applyMatrix4(inv);
      d1.copy(d).transformDirection(inv);
      let a = -Infinity, b = Infinity;
      for (const q of ['x', 'y', 'z']) {
        const s = (min[q] - GAP - p1[q]) / d1[q], e = (max[q] + GAP - p1[q]) / d1[q];
        a = Math.max(a, Math.min(s, e));
        b = Math.min(b, Math.max(s, e));
      }
      if (a > 0 && a < b) {
        if (isLow) low.push([a, b]);
        else free = Math.min(free, a);
      }
    }
    for (const [a, b] of low) if (free > a && free < b) free = a;
    return free;
  };
  const range = (c) => c.H / 2 / Math.tan((c.fov * Math.PI) / 360);
  // Pose part-way through a flight
  const between = (out, e) => {
    out.target.lerpVectors(from.target, to.target, e);
    out.dir.lerpVectors(from.dir, to.dir, e).normalize();
    out.H = Math.exp(Math.log(from.H) + (Math.log(to.H) - Math.log(from.H)) * e);
    for (const q of ['fov', 'ox', 'oy', 'calm']) out[q] = from[q] + ((to[q] || 0) - from[q]) * e;
    out.lift = mixLift(e);
  };
  // Flights rise over obstacles: lift is the height added mid-way, the smallest that clears everything
  let hop = 0;
  const mixLift = (e) => from.lift * (1 - e) + hop * Math.sqrt(Math.max(0, 4 * e * (1 - e)));
  const probe = { target: new THREE.Vector3(), dir: new THREE.Vector3() }, p2 = new THREE.Vector3();
  const route = () => {
    hop = 0;
    if (!solids.length) return;
    let fewest = Infinity, pick = 0;
    for (let h = 0; h <= 6; h += 0.4) {
      hop = h;
      let hits = 0;
      for (let i = 1; i < 60; i++) {
        between(probe, i / 60);
        p2.copy(probe.target).addScaledVector(probe.dir, range(probe));
        p2.y += probe.lift;
        if (inside(p2)) hits++;
      }
      if (hits < fewest) { fewest = hits; pick = h; }
      if (!hits) break;
    }
    hop = pick;
  };

  // Where the camera wants to be, leaving room for the description panel
  const goal = () => {
    const f = focus ? { ...room.spots[focus].focus, fov: 32 } : HOME, wide = W > 820;
    if (f.full) return { target: f.target.clone(), dir: f.dir.clone().normalize(), H: Math.max(f.h, (f.w * Hp) / W), fov: f.fov, ox: 0, oy: 0, calm: 1 };
    const pw = focus && wide ? Math.min(460, W * 0.42) : 0, ph = focus && !wide ? Hp * 0.54 : 0;
    const h = Math.max((f.h * Hp) / (Hp - ph), (f.w * Hp) / (W - pw)) * (focus ? 1.12 : 1);
    const dir = f.dir.clone().normalize();
    let { fov } = f, H = h;
    if (focus && solids.length) {
      // Stand in front of whatever is in the way: first by stepping round it, then by moving closer with a wider lens
      const want = h / 2 / Math.tan((fov * Math.PI) / 360);
      let best = -1;
      for (const a of [0, 0.12, -0.12, 0.25, -0.25, 0.4, -0.4]) {
        const d = f.dir.clone().normalize().applyAxisAngle(up, a), free = clearance(f.target, d, want);
        if (free > best * 1.15) { best = free; dir.copy(d); }
      }
      if (best < want) {
        fov = Math.min(82, (Math.atan(h / 2 / best) * 360) / Math.PI);
        H = 2 * best * Math.tan((fov * Math.PI) / 360); // past the widest lens, crop rather than back up
      }
    }
    return { target: f.target.clone(), dir, H, fov, ox: focus ? pw / 2 : wide ? -W * 0.07 : 0, oy: focus ? ph / 2 : wide ? 0 : -Hp * 0.06 };
  };
  const snap = (g) => {
    cur.target.copy(g.target);
    cur.dir.copy(g.dir);
    Object.assign(cur, { H: g.H, fov: g.fov, ox: g.ox, oy: g.oy, lift: 0, calm: g.calm || 0 });
  };
  const fly = (d) => {
    from = { ...cur, target: cur.target.clone(), dir: cur.dir.clone() };
    to = goal();
    route();
    k = 0;
    dur = reduced ? 0.001 : d;
    orbitTo.set(0, 0);
  };

  function resize() {
    W = canvas.clientWidth || 1;
    Hp = canvas.clientHeight || 1;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, Hp, false);
    const w = Math.floor(W * dpr), h = Math.floor(Hp * dpr);
    color.setSize(w, h);
    normal.setSize(w, h);
    if (mirror) {
      reflection.setSize(w >> 1, h >> 1);
      mirror.res.value.set(w, h);
    }
    U.px.value.set(1 / w, 1 / h);
    U.line.value = Math.max(0.8, dpr * 0.85);
    settled = 0;
    if (k < 1) { to = goal(); route(); }
    else snap(goal());
  }

  const side = new THREE.Vector3(), dir = new THREE.Vector3(), p3 = new THREE.Vector3();
  function placeCamera(dt) {
    if (k < 1) {
      k = Math.min(1, k + dt / dur);
      const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
      between(cur, e);
    }
    soft.lerp(mouse, Math.min(1, dt * 4));
    orbit.lerp(orbitTo, Math.min(1, dt * 7));
    const sway = reduced ? 0 : 0.05 * (1 - cur.calm);
    dir.copy(cur.dir).applyAxisAngle(up, -soft.x * sway + orbit.x * (1 - cur.calm));
    side.crossVectors(up, dir).normalize();
    dir.applyAxisAngle(side, -soft.y * sway * 0.6 + orbit.y * (1 - cur.calm));
    const dist = range(cur);
    cam.position.copy(cur.target).addScaledVector(dir, dist);
    cam.position.y += cur.lift;
    cam.lookAt(cur.target);
    cam.fov = cur.fov;
    cam.aspect = W / Hp;
    cam.near = Math.max(0.12, dist - 13);
    cam.far = dist + 14;
    cam.setViewOffset(W, Hp, cur.ox, cur.oy, W, Hp);
    cam.updateMatrixWorld();
    U.near.value = cam.near;
    U.far.value = cam.far;
    U.H.value = cur.H;
    U.P.value.copy(cam.projectionMatrix);
    U.invP.value.copy(cam.projectionMatrixInverse);
  }

  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  const hitAt = new THREE.Vector3(), plane = new THREE.Plane();
  const aim = (x, y) => {
    ndc.set((x / W) * 2 - 1, 1 - (y / Hp) * 2);
    ray.setFromCamera(ndc, cam);
  };
  const pick = (x, y) => {
    aim(x, y);
    const first = ray.intersectObject(room.root, true)[0];
    if (first) hitAt.copy(first.point);
    let o = first?.object;
    while (o && !o.userData.id) o = o.parent;
    return o?.userData.id || null;
  };
  const setHover = (id) => {
    if (id === hover) return;
    hover = id;
    canvas.style.cursor = pull && id === pull.id && !focus ? 'grab' : id ? 'pointer' : focus ? 'zoom-out' : 'grab';
    onHover(id);
  };

  let down = null, moved = null;
  const at = (e) => {
    const b = canvas.getBoundingClientRect();
    return [e.clientX - b.left, e.clientY - b.top];
  };
  const on = {
    pointermove(e) {
      const [x, y] = at(e);
      if (e.pointerType === 'mouse') mouse.set((x / W) * 2 - 1, (y / Hp) * 2 - 1);
      if (down) {
        const dx = x - down.x, dy = y - down.y;
        if (Math.hypot(dx, dy) > 6) down.drag = true;
        if (down.grab) {
          aim(x, y);
          if (down.drag && ray.ray.intersectPlane(plane, p3)) pull.cloth.drag(p3);
        } else if (down.drag && !focus) {
          orbitTo.set(THREE.MathUtils.clamp(down.ox - dx * 0.004, -0.6, 0.6), THREE.MathUtils.clamp(down.oy - dy * 0.003, -0.4, 0.35));
          canvas.style.cursor = 'grabbing';
        }
      } else if (e.pointerType === 'mouse') moved = [x, y];
    },
    pointerdown(e) {
      const [x, y] = at(e);
      down = { x, y, ox: orbitTo.x, oy: orbitTo.y, drag: false, grab: false };
      if (pull && !focus && pick(x, y) === pull.id && pull.cloth.grab(hitAt)) {
        // pull the sheet in the plane facing the camera
        down.grab = true;
        plane.setFromNormalAndCoplanarPoint(cam.getWorldDirection(dir).negate(), hitAt);
        canvas.setPointerCapture(e.pointerId);
        canvas.style.cursor = 'grabbing';
      }
    },
    pointerup(e) {
      const was = down;
      down = null;
      if (!was) return;
      if (was.grab) {
        pull.cloth.release();
        canvas.style.cursor = 'grab';
        if (!was.drag) pull.cloth.poke(hitAt);
      } else if (was.drag) canvas.style.cursor = 'grab';
      else {
        const id = pick(...at(e));
        onPick(pull && id === pull.id ? null : id);
      }
    },
    pointerleave() {
      if (down?.grab) return;
      down = moved = null;
      mouse.set(0, 0);
      setHover(null);
    },
    pointercancel() { down = null; pull?.cloth.release(); },
  };
  for (const e in on) canvas.addEventListener(e, on[e]);

  const dots = {};
  let tick = 0;
  function frame(now) {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const real = (now - last) / 1000 || 0.016, dt = Math.min(0.05, real);
    last = now;
    if (!reduced) time += dt;
    night += (nightTo - night) * Math.min(1, dt * 3.2);
    placeCamera(Math.min(0.25, real)); // keep flights on schedule even when frames drop
    if (moved) {
      setHover(pick(...moved));
      moved = null;
    }
    room.update(time, dt, { ...flags, hover, focus, flying: k < 1, night, still: reduced, pxScale: (Hp * dpr) / 2 / Math.tan((cam.fov * Math.PI) / 360) });
    settled = cur.calm === 1 && k >= 1 ? settled + 1 : 0;
    if (settled > 20) return;
    if (pull && pull.cloth.messy !== messy) onMessy((messy = pull.cloth.messy));
    U.bg.value.copy(day).lerp(dark, night);

    // 0. the world upside down, for the wet ground to look up
    if (mirror) {
      mirror.hide.forEach((o) => { o.visible = false; });
      room.root.scale.y = -1;
      renderer.setRenderTarget(reflection);
      renderer.clear();
      renderer.render(scene, cam);
      room.root.scale.y = 1;
      mirror.hide.forEach((o) => { o.visible = true; });
    }
    // 1. normals + depth for the ink, 2. lit colour, 3. paint
    hidden.forEach((o) => { o.visible = false; });
    scene.overrideMaterial = normalMat;
    renderer.setRenderTarget(normal);
    renderer.clear();
    renderer.render(scene, cam);
    scene.overrideMaterial = null;
    hidden.forEach((o) => { o.visible = true; });
    renderer.shadowMap.needsUpdate = ++tick % 2 === 1;
    renderer.setRenderTarget(color);
    renderer.clear();
    renderer.render(scene, cam);
    renderer.setRenderTarget(null);
    renderer.render(quadScene, cam);

    for (const id in room.spots) {
      p3.copy(room.spots[id].dot).project(cam);
      dots[id] = [((p3.x + 1) / 2) * W, ((1 - p3.y) / 2) * Hp];
    }
    onFrame(dots, cam, W, Hp, settled > 0);
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();
  if (!reduced) {
    cur.H *= 1.5;
    fly(2.2);
  }
  raf = requestAnimationFrame(frame);

  return {
    focus(id) {
      if (id === focus) return;
      focus = id;
      fly(id ? 1.5 : 1.3);
    },
    hover: setHover,
    // Scene switches (night, rain, curtains...); all but night go straight to the scene's update()
    set(k, v) {
      if (k !== 'night') { flags[k] = v; return; }
      nightTo = v ? 1 : 0;
      if (reduced) night = nightTo;
    },
    tidy() { if (pull.cloth.messy) pull.cloth.make(); else pull.cloth.poke(room.spots[pull.id].dot); },
    play: room.play,
    dispose() {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      for (const e in on) canvas.removeEventListener(e, on[e]);
      room.video.pause();
      room.video.removeAttribute('src');
      scene.traverse((o) => {
        o.geometry?.dispose();
        [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); });
      });
      [color, normal, reflection, paint, renderer].forEach((x) => x?.dispose());
    },
  };
}
