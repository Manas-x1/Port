/**
 * Critically damped scalar spring ("smooth damp"). OWNER: Art Direction & Lighting (camera).
 * Reaches the target without overshoot; `smoothTime` ≈ the lag in seconds behind a
 * steadily moving target. Frame-rate independent, allocation free.
 */
export class Spring {
  value = 0;
  velocity = 0;

  constructor(value = 0) {
    this.value = value;
  }

  step(target: number, smoothTime: number, dt: number): number {
    if (dt <= 0) return this.value;
    const omega = 2 / Math.max(1e-4, smoothTime);
    const x = omega * dt;
    const decay = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
    const change = this.value - target;
    const temp = (this.velocity + omega * change) * dt;
    this.velocity = (this.velocity - omega * temp) * decay;
    this.value = target + (change + temp) * decay;
    return this.value;
  }

  reset(value: number): void {
    this.value = value;
    this.velocity = 0;
  }
}
