/**
 * Blender models. OWNER: World.
 *
 * Drop a file at `src/models/<folder>/<name>.glb` and it replaces the code-built
 * version of that prop: no code to change. Folders are `ch1`…`ch7` and `shared`.
 * Whatever is missing keeps its code-built look, so models can arrive one at a time.
 * Names, sizes and export settings: ASSETS.md.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import type { ChapterId, Prop } from '../core/types';

/** Only files that exist are listed, so a missing model is never requested. */
const FILES = import.meta.glob<string>('../models/**/*.glb', { query: '?url', import: 'default', eager: true });

const FOLDERS: Record<ChapterId, string> = {
  'crash-site': 'ch1',
  'red-canyons': 'ch2',
  'silent-architecture': 'ch3',
  'forgotten-city': 'ch4',
  'white-fields': 'ch5',
  'great-structure': 'ch6',
  'final-escape': 'ch7',
};

const models = new Map<string, THREE.Group>();
const loader = new GLTFLoader();

/** Loads everything a chapter can use. A broken file is reported and its prop stays code-built. */
export async function preloadModels(chapter: ChapterId): Promise<void> {
  await Promise.all(
    Object.entries(FILES).map(async ([path, url]) => {
      const id = path.replace('../models/', '').replace(/\.glb$/, '');
      const folder = id.split('/')[0];
      // the last flight passes over every place there was
      if (models.has(id) || (folder !== 'shared' && folder !== FOLDERS[chapter] && chapter !== 'final-escape')) return;
      try {
        const { scene } = await loader.loadAsync(url);
        scene.traverse((node) => {
          if (node instanceof THREE.Mesh) node.castShadow = node.receiveShadow = true;
        });
        scene.updateMatrixWorld(true);
        models.set(id, scene);
      } catch (error) {
        console.error(`[models] ${id}.glb could not be loaded`, error);
      }
    }),
  );
}

/** A copy of a loaded model, or null if there is no such file. Copies share geometry and materials. */
export function model(id: string): THREE.Group | null {
  return models.get(id)?.clone() ?? null;
}

/** Lights, glows and air are drawn unlit or by their own shaders: they keep working on top of a model. */
const isEffect = (material: THREE.Material | THREE.Material[]): boolean =>
  !Array.isArray(material) && (material instanceof THREE.MeshBasicMaterial || material instanceof THREE.ShaderMaterial);

/**
 * Shows the model in place of a prop's solid meshes. Colliders, story anchors and glows stay as they were;
 * an empty in the .glb named like an anchor (`tip`, `hatch`…) moves that anchor.
 */
export function applyModel(prop: Pick<Prop, 'object'> & Partial<Pick<Prop, 'anchors'>>, id: string): boolean {
  // `barrier3` has its own file or shares `barrier.glb`.
  const copy = model(id) ?? model(id.replace(/\d+$/, ''));
  if (!copy) return false;
  prop.object.traverse((node) => {
    // Layers rather than `visible`: a glow may be the child of the mesh it sits on.
    if (node instanceof THREE.Mesh && !isEffect(node.material)) node.layers.disableAll();
  });
  copy.name = `model:${id}`;
  copy.traverse((node) => {
    const anchor = prop.anchors?.[node.name];
    if (anchor) node.getWorldPosition(anchor);
  });
  prop.object.add(copy);
  return true;
}

export interface ModelPlacement {
  position: THREE.Vector3;
  rotation?: number;
  scale?: number | THREE.Vector3;
}

/** Many copies of one model in one draw per mesh, or null if there is no such file. Distant crowds should not cast `shadows`. */
export function instanceModel(id: string, places: readonly ModelPlacement[], shadows = true): { group: THREE.Group; dispose(): void } | null {
  const source = models.get(id);
  if (!source || places.length === 0) return null;
  const group = new THREE.Group();
  group.name = `models:${id}`;
  const batches: THREE.InstancedMesh[] = [];
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  source.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const batch = new THREE.InstancedMesh(node.geometry, node.material, places.length);
    places.forEach(({ position, rotation = 0, scale = 1 }, i) => {
      matrix.compose(position, turn.setFromAxisAngle(up, rotation), typeof scale === 'number' ? new THREE.Vector3().setScalar(scale) : scale).multiply(node.matrixWorld);
      batch.setMatrixAt(i, matrix);
    });
    batch.castShadow = shadows;
    batch.receiveShadow = true;
    batch.computeBoundingSphere();
    group.add(batch);
    batches.push(batch);
  });
  return { group, dispose: () => batches.forEach((b) => b.dispose()) };
}
