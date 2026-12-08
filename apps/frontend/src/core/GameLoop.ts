export type FrameCallback = (deltaMs: number, fps: number) => void;

export class GameLoop {
  private rafId: number | null = null;
  private lastTimestamp = 0;
  private fpsAccumulatorMs = 0;
  private frameCount = 0;
  private currentFps = 0;

  constructor(private readonly onFrame: FrameCallback) {}

  start(): void {
    if (this.rafId !== null) return;
    this.lastTimestamp = performance.now();

    const tick = (now: number) => {
      const deltaMs = now - this.lastTimestamp;
      this.lastTimestamp = now;

      this.fpsAccumulatorMs += deltaMs;
      this.frameCount += 1;
      if (this.fpsAccumulatorMs >= 500) {
        this.currentFps = Math.round((this.frameCount * 1000) / this.fpsAccumulatorMs);
        this.fpsAccumulatorMs = 0;
        this.frameCount = 0;
      }

      this.onFrame(deltaMs, this.currentFps);
      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }
}
