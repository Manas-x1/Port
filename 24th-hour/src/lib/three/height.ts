import { fbm2, lerp, ramp } from '@/lib/animation/math';

/** Height of the land at a point. Sea level is y = 0; open water lies to +z. */
export function heightAt(x: number, z: number) {
  let h = fbm2(x * 0.011 + 3.1, z * 0.011 + 1.7, 5) * 46 - 17;
  h += (fbm2(x * 0.06, z * 0.06, 3) - 0.45) * 4;
  h = lerp(h, -9, ramp(z, 38, 95));
  // a broad plain where the story's subjects stand
  const basin = Math.exp(-(x * x + (z + 50) * (z + 50)) / 1500);
  h = lerp(h, 1.4 + Math.max(0, h) * 0.06, basin * 0.92);
  return h;
}

/** keeps a camera above the terrain and the sea */
export const landFloor = (x: number, z: number) => Math.max(heightAt(x, z), 0) + 1.6;
