export class GameElapsedClock {
  private accumulatedMilliseconds = 0;
  private runningSince: number | null = null;

  start(now: number): void {
    if (this.runningSince === null) this.runningSince = now;
  }

  advance(now: number): number {
    if (this.runningSince === null) return 0;
    const monotonicNow = Math.max(this.runningSince, now);
    this.accumulatedMilliseconds += monotonicNow - this.runningSince;
    this.runningSince = monotonicNow;
    const wholeSeconds = Math.floor(this.accumulatedMilliseconds / 1000);
    this.accumulatedMilliseconds %= 1000;
    return wholeSeconds;
  }

  pause(now: number): number {
    const wholeSeconds = this.advance(now);
    this.runningSince = null;
    return wholeSeconds;
  }

  reset(): void {
    this.accumulatedMilliseconds = 0;
    this.runningSince = null;
  }
}
