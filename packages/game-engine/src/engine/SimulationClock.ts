import { SIMULATION_FIXED_DT_MS, SIMULATION_TICK_RATE } from '@battle-simulator/game-config';

/**
 * Fixed-timestep accumulator clock. Converts variable frame deltas into
 * fixed simulation ticks without relying on browser or Node timers.
 */
export class SimulationClock {
  readonly tickRate: number;
  readonly fixedDeltaMs: number;
  private accumulatorMs = 0;
  private currentTick = 0;
  private speedMultiplier = 1;

  constructor(tickRate = SIMULATION_TICK_RATE) {
    this.tickRate = tickRate;
    this.fixedDeltaMs = 1000 / tickRate;
  }

  get tick(): number {
    return this.currentTick;
  }

  get speed(): number {
    return this.speedMultiplier;
  }

  setSpeed(multiplier: number): void {
    if (multiplier <= 0 || multiplier > 4) {
      throw new Error(`Invalid simulation speed multiplier: ${multiplier}`);
    }
    this.speedMultiplier = multiplier;
  }

  advance(elapsedMs: number, maxTicksPerStep = 5): number {
    const clampedElapsed = Math.max(0, Math.min(elapsedMs, SIMULATION_FIXED_DT_MS * maxTicksPerStep));
    this.accumulatorMs += clampedElapsed * this.speedMultiplier;

    let ticksToRun = 0;
    while (this.accumulatorMs >= this.fixedDeltaMs && ticksToRun < maxTicksPerStep) {
      this.accumulatorMs -= this.fixedDeltaMs;
      this.currentTick += 1;
      ticksToRun += 1;
    }
    return ticksToRun;
  }

  get interpolationAlpha(): number {
    return this.accumulatorMs / this.fixedDeltaMs;
  }

  reset(): void {
    this.accumulatorMs = 0;
    this.currentTick = 0;
  }
}
