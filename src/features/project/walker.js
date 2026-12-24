/**
 * walker.js — a character that plays its clips. One clip loops at rest, one-off moves return to it, and walking
 * carries the character over the ground, leaving footprints.
 */
import { Group, LoopOnce, Object3D } from 'three';

const { sin, cos } = Math;

export function createWalker({ gltf, mixer, model, ground, still, onPlay }) {
  const root = new Group();
  root.add(gltf.scene);
  gltf.scene.rotation.y = (model.turned ?? 0) * (Math.PI / 180);
  const at = { x: 0, z: 0, yaw: 0, turn: 0 };
  const clips = Object.fromEntries(gltf.animations.map((c) => [c.name, mixer.clipAction(c)]));
  const rest = model.clips[0].name;
  let name = rest;
  let pace = 0; // 0 standing, 1 walking
  let phase = 0;

  for (const { name: clip, once } of model.clips) {
    if (!once) continue;
    clips[clip].setLoop(LoopOnce);
    clips[clip].clampWhenFinished = true;
  }
  clips[rest].play();
  if (still) clips[rest].timeScale = 0;

  function play(next) {
    if (next === name && next !== rest && clips[next].isRunning()) return;
    const [from, to] = [clips[name], clips[next]];
    if (from !== to) {
      to.reset().play();
      to.crossFadeFrom(from, 0.4, false);
    }
    name = next;
    if (still) clips[rest].timeScale = 0;
  }
  const ended = () => { play(rest); onPlay?.(rest); };
  mixer.addEventListener('finished', ended);

  /* ── Bones for the skeleton view, each with a point at its tip, as in Blender ── */
  const bones = [];
  gltf.scene.traverse((o) => {
    if (!o.isBone || !o.userData.len || model.hide?.test(o.name)) return;
    const tip = new Object3D();
    tip.position.y = o.userData.len;
    bones.push({ from: o, to: tip, bone: o });
  });
  for (const { to, bone } of bones) bone.add(to);

  return {
    root,
    at,
    bones,
    play,
    /** One step. turn is -1 to 1. Returns whether anything moves */
    update(dt, turn) {
      const walking = name === 'Walk';
      const { speed, prints } = model.walk;
      pace += ((walking ? 1 : 0) - pace) * (1 - Math.exp(-9 * dt));
      if (pace < 0.01 && !walking) pace = 0;
      at.turn += ((walking ? turn : 0) - at.turn) * (1 - Math.exp(-6 * dt));
      at.yaw += at.turn * 1.3 * dt;
      at.x += sin(at.yaw) * speed * pace * dt;
      at.z += cos(at.yaw) * speed * pace * dt;
      if (walking) {
        const walk = clips.Walk;
        const now = (walk.time / walk.getClip().duration) % 1;
        prints.forEach(([when, side, ahead], i) => {
          const passed = phase <= now ? when > phase && when <= now : when > phase || when <= now;
          if (!passed || pace < 0.8) return;
          ground.print(at.x + sin(at.yaw) * ahead + cos(at.yaw) * side, at.z + cos(at.yaw) * ahead - sin(at.yaw) * side, at.yaw, i ? -1 : 1);
        });
        phase = now;
      }
      ground.follow(at.x, at.z);
      root.position.set(at.x, 0, at.z);
      root.rotation.y = at.yaw;
      return !still || name !== rest || pace > 0 || clips[rest].getEffectiveWeight() < 1;
    },
    dispose() { mixer.removeEventListener('finished', ended); mixer.stopAllAction(); },
  };
}
