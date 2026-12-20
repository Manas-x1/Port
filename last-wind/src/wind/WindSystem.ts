/**
 * THE LAST WIND — global wind.
 * OWNER: Wind & Cloth.
 *
 * One prevailing wind (direction + strength, blended between chapter profiles),
 * a gust envelope made of travelling gust fronts, cheap spatial swirl and local
 * zones. Everything that moves in the world reads either `uniforms` (shaders)
 * or `sample()` (CPU: cloth, particles, audio).
 */
import * as THREE from 'three';
import { createWindUniforms } from '../core/defaults';
import { angleDelta, clamp, clamp01, createRng, damp, dampAngle, easeInOutSine, lerp, smoothstep } from '../core/math';
import type { GameContext, IWindSystem, WindProfile, WindUniforms, WindZone } from '../core/types';

/** Director-facing tuning. */
export const WIND_TUNING = {
  /** m/s of prevailing wind at profile strength 1. */
  baseSpeed: 7.0,
  /** Extra m/s at gust envelope 1. */
  gustSpeed: 5.0,
  /** m/s at which a gust front sweeps across the land. */
  frontSpeed: 20,
  /** A triggered gust starts this many metres upwind of the player, then rolls over them. */
  frontLead: 7,
  /** m/s of swirl at turbulence 1 in a full wind. */
  swirlSpeed: 2.4,
  /** How quickly the prevailing heading follows a new profile / leans into a gust (1/s). */
  turnRate: 0.7,
  /** Default profile blend in seconds when setProfile() gets no blend argument. */
  defaultBlend: 3,
  /** How far a deliberate gust is allowed to bend the prevailing direction (0..1). */
  gustLean: 0.55,
} as const;

const MAX_GUSTS = 4;
/** Gust slots stay alive this long after their envelope so the front can finish crossing the map. */
const FRONT_TAIL_SECONDS = 9;

const DEFAULT_PROFILE: WindProfile = {
  direction: Math.PI, // toward -Z, the direction of the journey
  strength: 0.3,
  gustiness: 0.3,
  gustInterval: [7, 14],
  turbulence: 0.3,
};

function gustEnvelope(tau: number, duration: number): number {
  if (tau <= 0 || tau >= duration) return 0;
  const attack = Math.min(0.7, duration * 0.25);
  const release = duration * 0.5;
  const up = tau >= attack ? 1 : smoothstep(0, attack, tau);
  const down = tau <= duration - release ? 1 : 1 - smoothstep(duration - release, duration, tau);
  return up * down;
}

export class WindSystem implements IWindSystem {
  readonly uniforms: WindUniforms = createWindUniforms();
  readonly direction = new THREE.Vector3(0, 0, -1);

  private readonly ctx: GameContext;
  private readonly rng = createRng(0x57494e44);

  // profile blending
  private readonly from: WindProfile = { ...DEFAULT_PROFILE, gustInterval: [7, 14] };
  private readonly to: WindProfile = { ...DEFAULT_PROFILE, gustInterval: [7, 14] };
  private readonly current: WindProfile = { ...DEFAULT_PROFILE, gustInterval: [7, 14] };
  private blendTime = 0;
  private blendDuration = 0;

  private heading = DEFAULT_PROFILE.direction;
  private time = 0;
  /** Base strength including the slow "breathing" variation. */
  private liveStrength = DEFAULT_PROFILE.strength;
  private gustValue = 0;
  private nextGust = 6;

  // gust slots (structure of arrays, no per-frame allocation)
  private readonly gActive = new Uint8Array(MAX_GUSTS);
  private readonly gStart = new Float64Array(MAX_GUSTS);
  private readonly gDuration = new Float32Array(MAX_GUSTS);
  private readonly gPower = new Float32Array(MAX_GUSTS);
  private readonly gDirX = new Float32Array(MAX_GUSTS);
  private readonly gDirZ = new Float32Array(MAX_GUSTS);
  private readonly gHeading = new Float32Array(MAX_GUSTS);
  /** Projection of the front's origin on the gust direction. */
  private readonly gRef = new Float32Array(MAX_GUSTS);

  private zones: WindZone[] = [];
  private readonly refPoint = new THREE.Vector3();

  constructor(ctx: GameContext) {
    this.ctx = ctx;
    this.direction.set(Math.sin(this.heading), 0, Math.cos(this.heading));
    this.uniforms.uWindDir.value.set(this.direction.x, this.direction.z);
    this.uniforms.uWindStrength.value = this.current.strength;
  }

  get strength(): number {
    return this.current.strength;
  }

  get gust(): number {
    return this.gustValue;
  }

  // ------------------------------------------------------------- profiles

  setProfile(profile: WindProfile, blendSeconds: number = WIND_TUNING.defaultBlend): void {
    copyProfile(this.from, this.current);
    copyProfile(this.to, profile);
    this.blendTime = 0;
    this.blendDuration = Math.max(0, blendSeconds);
    if (this.blendDuration === 0) {
      copyProfile(this.current, profile);
      this.heading = profile.direction;
      this.liveStrength = profile.strength;
    }
    this.nextGust = Math.min(this.nextGust, lerp(profile.gustInterval[0], profile.gustInterval[1], this.rng()));
  }

  // ---------------------------------------------------------------- gusts

  triggerGust(power: number, duration: number, heading?: number): void {
    this.startGust(clamp01(power), Math.max(0.3, duration), heading ?? this.heading);
  }

  private startGust(power: number, duration: number, heading: number): void {
    let slot = -1;
    let oldest = Infinity;
    for (let i = 0; i < MAX_GUSTS; i++) {
      if (!this.gActive[i]) {
        slot = i;
        break;
      }
      if (this.gStart[i] < oldest) {
        oldest = this.gStart[i];
        slot = i;
      }
    }
    const dx = Math.sin(heading);
    const dz = Math.cos(heading);
    const ref = this.referencePoint();
    this.gActive[slot] = 1;
    this.gStart[slot] = this.time;
    this.gDuration[slot] = duration;
    this.gPower[slot] = power;
    this.gDirX[slot] = dx;
    this.gDirZ[slot] = dz;
    this.gHeading[slot] = heading;
    this.gRef[slot] = ref.x * dx + ref.z * dz - WIND_TUNING.frontLead;
    this.ctx.events.emit('wind:gust', { power, duration, heading });
  }

  /** Where gust fronts are measured from: the explorer once the game is running. */
  private referencePoint(): THREE.Vector3 {
    const player = this.ctx.player as GameContext['player'] | undefined;
    if (player) this.refPoint.copy(player.position);
    return this.refPoint;
  }

  // ---------------------------------------------------------------- zones

  addZone(zone: WindZone): void {
    this.removeZone(zone.id);
    this.zones.push(zone);
  }

  removeZone(id: string): void {
    const index = this.zones.findIndex((z) => z.id === id);
    if (index >= 0) this.zones.splice(index, 1);
  }

  clearZones(): void {
    this.zones.length = 0;
  }

  // --------------------------------------------------------------- update

  update(dt: number, elapsed: number): void {
    this.time = elapsed;
    const cur = this.current;

    // profile blend
    if (this.blendTime < this.blendDuration) {
      this.blendTime = Math.min(this.blendDuration, this.blendTime + dt);
      const k = easeInOutSine(this.blendTime / this.blendDuration);
      cur.strength = lerp(this.from.strength, this.to.strength, k);
      cur.gustiness = lerp(this.from.gustiness, this.to.gustiness, k);
      cur.turbulence = lerp(this.from.turbulence, this.to.turbulence, k);
      cur.direction = this.from.direction + angleDelta(this.from.direction, this.to.direction) * k;
      cur.gustInterval[0] = lerp(this.from.gustInterval[0], this.to.gustInterval[0], k);
      cur.gustInterval[1] = lerp(this.from.gustInterval[1], this.to.gustInterval[1], k);
    }

    // spontaneous gusts — none at all in a dead-still profile
    this.nextGust -= dt;
    if (this.nextGust <= 0) {
      const lo = Math.max(1.5, cur.gustInterval[0]);
      const hi = Math.max(lo, cur.gustInterval[1]);
      this.nextGust = lerp(lo, hi, this.rng());
      const presence = smoothstep(0.02, 0.2, cur.strength);
      const power = cur.gustiness * lerp(0.45, 1, this.rng()) * presence;
      if (power > 0.03) {
        this.startGust(power, lerp(2.2, 4.6, this.rng()), this.heading + (this.rng() - 0.5) * 0.5);
      }
    }

    // gust envelope at the reference point + how much the gusts want to bend the heading
    const ref = this.referencePoint();
    let gust = 0;
    let lean = 0;
    for (let i = 0; i < MAX_GUSTS; i++) {
      if (!this.gActive[i]) continue;
      const age = this.time - this.gStart[i];
      if (age > this.gDuration[i] + FRONT_TAIL_SECONDS || age < 0) {
        this.gActive[i] = 0;
        continue;
      }
      const along = ref.x * this.gDirX[i] + ref.z * this.gDirZ[i] - this.gRef[i];
      const e = this.gPower[i] * gustEnvelope(age - along / WIND_TUNING.frontSpeed, this.gDuration[i]);
      gust += e;
      lean += angleDelta(cur.direction, this.gHeading[i]) * e;
    }
    this.gustValue = clamp01(gust);

    // heading: smooth, leans into a gust that blows from elsewhere
    const targetHeading = cur.direction + clamp(lean, -1.2, 1.2) * WIND_TUNING.gustLean;
    this.heading = dampAngle(this.heading, targetHeading, WIND_TUNING.turnRate + this.gustValue * 1.2, dt);
    this.direction.set(Math.sin(this.heading), 0, Math.cos(this.heading));

    // slow breathing so even a steady wind never feels mechanical
    const breath =
      1 +
      cur.gustiness * 0.22 * (Math.sin(elapsed * 0.31) * 0.6 + Math.sin(elapsed * 0.117 + 1.7) * 0.4) * smoothstep(0, 0.1, cur.strength);
    this.liveStrength = damp(this.liveStrength, cur.strength * breath, 2.5, dt);

    const u = this.uniforms;
    u.uTime.value = elapsed;
    u.uWindDir.value.set(this.direction.x, this.direction.z);
    u.uWindStrength.value = clamp(this.liveStrength + this.gustValue * 0.6, 0, 1.6);
    u.uGust.value = this.gustValue;
  }

  // --------------------------------------------------------------- sample

  sample(position: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 {
    const px = position.x;
    const pz = position.z;
    const t = this.time;
    const cur = this.current;
    const dirX = this.direction.x;
    const dirZ = this.direction.z;

    // travelling bands of stronger / weaker air sweeping downwind
    const along = px * dirX + pz * dirZ;
    const across = pz * dirX - px * dirZ;
    const band = 0.5 + 0.5 * Math.sin(along * 0.045 - t * 0.55 + Math.sin(across * 0.021 + t * 0.11) * 1.8);
    const base = this.liveStrength * (1 - cur.gustiness * 0.3 + cur.gustiness * 0.6 * band) * WIND_TUNING.baseSpeed;

    let vx = dirX * base;
    let vz = dirZ * base;
    let speed = base;

    // gust fronts
    for (let i = 0; i < MAX_GUSTS; i++) {
      if (!this.gActive[i]) continue;
      const gx = this.gDirX[i];
      const gz = this.gDirZ[i];
      const tau = t - this.gStart[i] - (px * gx + pz * gz - this.gRef[i]) / WIND_TUNING.frontSpeed;
      const e = this.gPower[i] * gustEnvelope(tau, this.gDuration[i]) * WIND_TUNING.gustSpeed;
      vx += gx * e;
      vz += gz * e;
      speed += e;
    }

    // swirl: scales with the air that is actually moving, so strength 0 is dead still
    let vy = 0;
    if (speed > 0.001 && cur.turbulence > 0) {
      const amp = cur.turbulence * WIND_TUNING.swirlSpeed * Math.min(1.3, (speed / WIND_TUNING.baseSpeed) * 1.6);
      const a1 = px * 0.093 + t * 0.61;
      const a2 = pz * 0.117 - t * 0.47;
      vx += Math.sin(a2 + 1.7 * Math.sin(a1 * 0.6 + t * 0.2)) * amp;
      vz += Math.sin(a1 + 1.3 * Math.cos(a2 * 0.7 - t * 0.25)) * amp;
      vy = Math.sin(px * 0.071 + pz * 0.083 + t * 0.9) * amp * 0.35;
    }

    // zones
    const zones = this.zones;
    for (let i = 0; i < zones.length; i++) {
      const zone = zones[i];
      const dx = px - zone.center.x;
      const dz = pz - zone.center.z;
      const d2 = dx * dx + dz * dz;
      const r = zone.radius;
      if (d2 >= r * r) continue;
      const d = Math.sqrt(d2);
      const w = 1 - smoothstep(r * 0.5, r, d);
      switch (zone.kind) {
        case 'calm': {
          const k = 1 - clamp01(zone.strength) * w;
          vx *= k;
          vy *= k;
          vz *= k;
          break;
        }
        case 'boost': {
          const k = 1 + (zone.strength - 1) * w;
          vx *= k;
          vy *= k;
          vz *= k;
          break;
        }
        case 'vortex': {
          const k = clamp01(zone.strength) * w;
          const mag = Math.sqrt(vx * vx + vz * vz);
          if (d > 0.001) {
            // tangential flow with a slight inward pull and lift near the eye
            const inv = 1 / d;
            const tx = -dz * inv;
            const tz = dx * inv;
            const pull = 0.25;
            vx = lerp(vx, (tx - dx * inv * pull) * mag, k);
            vz = lerp(vz, (tz - dz * inv * pull) * mag, k);
            vy += mag * 0.18 * k * (1 - d / r);
          }
          break;
        }
        case 'funnel': {
          const k = clamp01(zone.strength) * w;
          const h = zone.direction ?? this.heading;
          const mag = Math.sqrt(vx * vx + vz * vz) * (1 + 0.2 * k);
          vx = lerp(vx, Math.sin(h) * mag, k);
          vz = lerp(vz, Math.cos(h) * mag, k);
          break;
        }
      }
    }

    return out.set(vx, vy, vz);
  }
}

function copyProfile(target: WindProfile, source: WindProfile): void {
  target.direction = source.direction;
  target.strength = source.strength;
  target.gustiness = source.gustiness;
  target.turbulence = source.turbulence;
  target.gustInterval[0] = source.gustInterval[0];
  target.gustInterval[1] = source.gustInterval[1];
}
