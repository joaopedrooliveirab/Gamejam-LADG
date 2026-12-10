export interface CountdownTick {
  remainingSeconds: number;
  expired: boolean;
}

export class MonotonicCountdown {
  private remainingMilliseconds = 0;
  private deadline: number | null = null;
  private expired = false;

  get isExpired(): boolean {
    return this.expired;
  }

  reset(durationSeconds: number): void {
    this.remainingMilliseconds = Math.max(0, Math.ceil(durationSeconds)) * 1000;
    this.deadline = null;
    this.expired = false;
  }

  start(now: number): void {
    if (this.deadline === null && !this.expired) {
      this.deadline = now + this.remainingMilliseconds;
    }
  }

  pause(now: number): number {
    if (this.deadline !== null) {
      this.remainingMilliseconds = Math.max(0, this.deadline - now);
      this.deadline = null;
    }
    return Math.max(0, Math.ceil(this.remainingMilliseconds / 1000));
  }

  tick(now: number): CountdownTick {
    if (this.expired) return { remainingSeconds: 0, expired: false };
    if (this.deadline === null) {
      return {
        remainingSeconds: Math.max(0, Math.ceil(this.remainingMilliseconds / 1000)),
        expired: false,
      };
    }

    this.remainingMilliseconds = Math.max(0, this.deadline - now);
    const remainingSeconds = Math.ceil(this.remainingMilliseconds / 1000);
    if (this.remainingMilliseconds === 0) {
      this.deadline = null;
      this.expired = true;
      return { remainingSeconds: 0, expired: true };
    }
    return { remainingSeconds, expired: false };
  }
}
