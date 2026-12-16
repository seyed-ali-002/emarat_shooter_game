export type UpdateCallback = (deltaSeconds: number, elapsedSeconds: number) => void;

export class GameLoop {
  private animationFrameId: number | null = null;
  private running = false;
  private lastTimestamp = 0;
  private elapsedSeconds = 0;

  constructor(private readonly onUpdate: UpdateCallback) {}

  start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTimestamp = performance.now();
    this.animationFrameId = requestAnimationFrame(this.tick);
  }

  stop(): void {
    if (!this.running) return;
    this.running = false;
    if (this.animationFrameId !== null) cancelAnimationFrame(this.animationFrameId);
    this.animationFrameId = null;
  }

  get elapsed(): number { return this.elapsedSeconds; }
  get isRunning(): boolean { return this.running; }

  private readonly tick = (timestamp: number): void => {
    if (!this.running) return;
    const delta = Math.min((timestamp - this.lastTimestamp) / 1000, 0.1);
    this.lastTimestamp = timestamp;
    this.elapsedSeconds += delta;
    this.onUpdate(delta, this.elapsedSeconds);
    this.animationFrameId = requestAnimationFrame(this.tick);
  };
}
