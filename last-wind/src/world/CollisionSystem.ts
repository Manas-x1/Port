/**
 * 2D collision on the XZ plane: circles and rotated boxes.
 * OWNER: World.
 *
 * Box rotation follows Object3D.rotation.y: a local point (lx, lz) maps to
 *   world = (x + lx·cos r + lz·sin r,  z − lx·sin r + lz·cos r)
 * so a prop's local colliders can be carried into world space by simply adding
 * the prop's yaw (see `placeProp` in ProceduralAssets.ts).
 *
 * The collider count per chapter is small (well under 150), so queries are a
 * linear scan with a cheap bounding-circle reject; no spatial hash is needed.
 */
import type * as THREE from 'three';
import type { Collider, ICollision } from '../core/types';

interface Entry {
  collider: Collider;
  /** Bounding radius on XZ. */
  bound: number;
  cos: number;
  sin: number;
}

const RESOLVE_ITERATIONS = 4;
const EPS = 1e-5;

export class CollisionSystem implements ICollision {
  private readonly list: Collider[] = [];
  private readonly entries: Entry[] = [];

  get colliders(): readonly Collider[] {
    return this.list;
  }

  add(collider: Collider): void {
    this.remove(collider.id);
    const rotation = collider.rotation ?? 0;
    const bound =
      collider.kind === 'circle'
        ? collider.radius ?? 0
        : Math.hypot(collider.halfX ?? 0, collider.halfZ ?? 0);
    this.list.push(collider);
    this.entries.push({ collider, bound, cos: Math.cos(rotation), sin: Math.sin(rotation) });
  }

  remove(id: string): void {
    for (let i = this.list.length - 1; i >= 0; i--) {
      if (this.list[i].id === id) {
        this.list.splice(i, 1);
        this.entries.splice(i, 1);
      }
    }
  }

  clear(): void {
    this.list.length = 0;
    this.entries.length = 0;
  }

  resolve(position: THREE.Vector3, radius: number): boolean {
    let moved = false;
    for (let iteration = 0; iteration < RESOLVE_ITERATIONS; iteration++) {
      let pushed = false;
      for (let i = 0; i < this.entries.length; i++) {
        const entry = this.entries[i];
        const c = entry.collider;
        if (c.ghost) continue;
        const dx = position.x - c.x;
        const dz = position.z - c.z;
        const reach = entry.bound + radius;
        if (dx * dx + dz * dz >= reach * reach) continue;

        if (c.kind === 'circle') {
          const dist = Math.sqrt(dx * dx + dz * dz);
          const overlap = reach - dist;
          if (overlap <= EPS) continue;
          if (dist > EPS) {
            position.x += (dx / dist) * overlap;
            position.z += (dz / dist) * overlap;
          } else {
            // Dead centre: pick a stable direction.
            position.x += overlap;
          }
          pushed = true;
        } else {
          const hx = c.halfX ?? 0;
          const hz = c.halfZ ?? 0;
          // World → box local.
          const lx = dx * entry.cos - dz * entry.sin;
          const lz = dx * entry.sin + dz * entry.cos;
          const cx = lx < -hx ? -hx : lx > hx ? hx : lx;
          const cz = lz < -hz ? -hz : lz > hz ? hz : lz;
          let px = 0;
          let pz = 0;
          if (cx === lx && cz === lz) {
            // Centre is inside the box: leave through the nearest face.
            const toX = hx - Math.abs(lx);
            const toZ = hz - Math.abs(lz);
            if (toX < toZ) px = (lx >= 0 ? 1 : -1) * (toX + radius);
            else pz = (lz >= 0 ? 1 : -1) * (toZ + radius);
          } else {
            const ox = lx - cx;
            const oz = lz - cz;
            const dist = Math.sqrt(ox * ox + oz * oz);
            const overlap = radius - dist;
            if (overlap <= EPS) continue;
            px = (ox / dist) * overlap;
            pz = (oz / dist) * overlap;
          }
          // Box local → world.
          position.x += px * entry.cos + pz * entry.sin;
          position.z += -px * entry.sin + pz * entry.cos;
          pushed = true;
        }
      }
      if (!pushed) break;
      moved = true;
    }
    return moved;
  }

  blocked(x: number, z: number, radius: number): boolean {
    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      const c = entry.collider;
      if (c.ghost) continue;
      const dx = x - c.x;
      const dz = z - c.z;
      const reach = entry.bound + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 >= reach * reach) continue;
      if (c.kind === 'circle') return true;
      const hx = c.halfX ?? 0;
      const hz = c.halfZ ?? 0;
      const lx = dx * entry.cos - dz * entry.sin;
      const lz = dx * entry.sin + dz * entry.cos;
      const ox = Math.max(Math.abs(lx) - hx, 0);
      const oz = Math.max(Math.abs(lz) - hz, 0);
      if (ox * ox + oz * oz < radius * radius) return true;
    }
    return false;
  }

  /**
   * True when the XZ segment a→b passes through a collider (ghosts included)
   * whose `top` is above the segment's height where it crosses. Colliders
   * without a `top` never occlude.
   */
  occluded(a: THREE.Vector3, b: THREE.Vector3): boolean {
    const sx = b.x - a.x;
    const sz = b.z - a.z;
    const lengthSq = sx * sx + sz * sz;
    if (lengthSq < EPS) return false;
    const mx = (a.x + b.x) * 0.5;
    const mz = (a.z + b.z) * 0.5;
    const halfLength = Math.sqrt(lengthSq) * 0.5;

    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      const c = entry.collider;
      if (c.top === undefined) continue;
      if (c.top <= a.y && c.top <= b.y) continue;

      const reach = entry.bound + halfLength;
      const cmx = c.x - mx;
      const cmz = c.z - mz;
      if (cmx * cmx + cmz * cmz > reach * reach) continue;

      let t0: number;
      let t1: number;
      if (c.kind === 'circle') {
        // |a + s·t − c|² = r²
        const r = c.radius ?? 0;
        const fx = a.x - c.x;
        const fz = a.z - c.z;
        const B = fx * sx + fz * sz;
        const C = fx * fx + fz * fz - r * r;
        const disc = B * B - lengthSq * C;
        if (disc <= 0) continue;
        const root = Math.sqrt(disc);
        t0 = (-B - root) / lengthSq;
        t1 = (-B + root) / lengthSq;
      } else {
        // Slab test in box-local space.
        const hx = c.halfX ?? 0;
        const hz = c.halfZ ?? 0;
        const dx = a.x - c.x;
        const dz = a.z - c.z;
        const ox = dx * entry.cos - dz * entry.sin;
        const oz = dx * entry.sin + dz * entry.cos;
        const lx = sx * entry.cos - sz * entry.sin;
        const lz = sx * entry.sin + sz * entry.cos;
        t0 = -Infinity;
        t1 = Infinity;
        if (Math.abs(lx) < EPS) {
          if (Math.abs(ox) >= hx) continue;
        } else {
          const ta = (-hx - ox) / lx;
          const tb = (hx - ox) / lx;
          t0 = Math.max(t0, Math.min(ta, tb));
          t1 = Math.min(t1, Math.max(ta, tb));
        }
        if (Math.abs(lz) < EPS) {
          if (Math.abs(oz) >= hz) continue;
        } else {
          const ta = (-hz - oz) / lz;
          const tb = (hz - oz) / lz;
          t0 = Math.max(t0, Math.min(ta, tb));
          t1 = Math.min(t1, Math.max(ta, tb));
        }
      }

      if (t0 < 0) t0 = 0;
      if (t1 > 1) t1 = 1;
      if (t1 - t0 <= EPS) continue;
      const tMid = (t0 + t1) * 0.5;
      const yMid = a.y + (b.y - a.y) * tMid;
      if (c.top > yMid) return true;
    }
    return false;
  }
}
