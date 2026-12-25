/**
 * What the journey leaves on the cape, and the strips of other people's cloth hidden along the way.
 * OWNER: World. One scrap per chapter (I–VI), flag `chN-scrap`; each found one is sewn on. All six change the ending.
 */
import * as THREE from 'three';
import type { GameContext, Interactable, IStory } from '../core/types';
import { deadCloth } from './props/TempleProps';

/** The dyes match the patches in ClothSimulation's shader, in order. */
export const SCRAP_DYES = [0xa8661f, 0x2c7a78, 0x6a4a96, 0xb9b39a, 0x33589c, 0x6d8a44] as const;
export const SCRAP_FLAGS = ['ch1-scrap', 'ch2-scrap', 'ch3-scrap', 'ch4-scrap', 'ch5-scrap', 'ch6-scrap'] as const;
const COMPLETE = ['ch1-complete', 'ch2-complete', 'ch3-complete', 'ch4-mended', 'ch5-complete', 'ch6-complete'] as const;

const FOUND = [
  'Someone tied this here. I will keep it.',
  'Another strip. Another somebody.',
  'Sewn in, it almost matches.',
  'It remembers more hands than mine.',
  'Five of them now, on my back.',
  'That is all of them. All of us.',
] as const;

export const scrapCount = (story: IStory): number => SCRAP_FLAGS.filter((f) => story.getFlag(f)).length;

/** Called every frame: the look of the cloth follows the story, so saves and restarts need nothing of their own. */
export function applyCapeHistory(ctx: GameContext): void {
  const { story, cloth } = ctx;
  let wear = 0;
  COMPLETE.forEach((id, i) => {
    if (story.hasMilestone(id) || story.getFlag(id)) wear = i + 1;
  });
  cloth.wear = wear;
  let bits = 0;
  // he can only sew once he wears it; until then they are in his pocket
  if (story.getFlag('ch3-worn')) SCRAP_FLAGS.forEach((f, i) => (bits |= story.getFlag(f) ? 1 << i : 0));
  cloth.patches = bits;
}

export interface Scrap {
  readonly object: THREE.Object3D;
  readonly interactable: Interactable;
  update(dt: number, elapsed: number): void;
  dispose(): void;
}

/** A strip of cloth caught on something, `chapter` 1–6. It flies to him when he takes it. */
export function createScrap(ctx: GameContext, chapter: number, position: THREE.Vector3): Scrap {
  const flag = SCRAP_FLAGS[chapter - 1];
  const mesh = deadCloth(90 + chapter, SCRAP_DYES[chapter - 1], true);
  const material = mesh.material as THREE.MeshStandardMaterial;
  material.emissive.set(SCRAP_DYES[chapter - 1]);
  material.emissiveIntensity = 0.12;
  const object = new THREE.Group();
  object.position.copy(position);
  mesh.scale.set(0.62, 0.42, 1);
  object.add(mesh);
  let taken = 0;
  let glow = 0;
  const interactable: Interactable = {
    id: flag,
    position: position.clone().add(new THREE.Vector3(0, -0.5, 0)),
    radius: 2.6,
    enabled: true,
    once: true,
    setHighlight: (amount) => void (glow = amount),
    onInteract: (c) => {
      taken = 0.001;
      c.audio.play('cloth-release', { position, volume: 0.8 });
      c.story.setFlag(flag);
      c.events.emit('story:card', { subtitle: FOUND[scrapCount(c.story) - 1], style: 'line', duration: 4.5 });
    },
  };
  const to = new THREE.Vector3();
  return {
    object,
    interactable,
    update(dt, elapsed) {
      const has = ctx.story.getFlag(flag);
      interactable.enabled = !has;
      if (has && taken === 0) object.visible = false;
      if (taken > 0) {
        taken = Math.min(1, taken + dt / 0.9);
        to.copy(ctx.player.position).setY(ctx.player.position.y + 1.3);
        object.position.copy(position).lerp(to, taken * taken);
        object.scale.setScalar(1 - 0.85 * taken);
        object.visible = taken < 1;
      } else object.visible = !has;
      const wind = ctx.wind.strength + ctx.wind.gust;
      mesh.rotation.set(-0.25 * wind - 0.1 * Math.sin(elapsed * 2.6), 0.2 * Math.sin(elapsed * 1.3), 0.16 * Math.sin(elapsed * 3.1));
      material.emissiveIntensity = 0.12 + 0.05 * Math.sin(elapsed * 2) + 0.4 * glow;
    },
    dispose() {
      mesh.geometry.dispose();
      material.dispose();
    },
  };
}
