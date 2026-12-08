export function shouldGameHaveTimer(options: {
  timerEnabled: boolean;
  isRandom: boolean;
  levelNumber: number;
  difficulty: string;
}): boolean {
  if (!options.timerEnabled) return false;
  if (options.isRandom) return options.difficulty !== 'Easy';
  return options.levelNumber >= 4;
}

/** round((30 + colorCount * 15) * 1.5) seconds. */
export function timerDurationForColorCount(colorCount: number): number {
  return Math.round((30 + colorCount * 15) * 1.5);
}

export function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export class Countdown {
  remaining: number | null;
  private accumulator = 0;
  private fired = false;

  constructor(seconds: number | null) {
    this.remaining = seconds === null ? null : Math.max(0, Math.floor(seconds));
  }

  reset(seconds: number | null): void {
    this.remaining = seconds === null ? null : Math.max(0, Math.floor(seconds));
    this.accumulator = 0;
    this.fired = false;
  }

  /** Returns true exactly once, when the countdown reaches zero. */
  tick(deltaSeconds: number): boolean {
    if (this.remaining === null || this.fired) return false;
    if (this.remaining <= 0) {
      this.fired = true;
      return true;
    }
    this.accumulator += Math.max(0, deltaSeconds);
    if (this.accumulator < 1) return false;
    const whole = Math.floor(this.accumulator);
    this.accumulator -= whole;
    this.remaining = Math.max(0, this.remaining - whole);
    if (this.remaining === 0) {
      this.fired = true;
      return true;
    }
    return false;
  }
}
