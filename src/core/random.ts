/**
 * Deterministic 32-bit PRNG (Mulberry32).
 *
 * Every random decision in level generation goes through this generator so that
 * the same build + same seed produces the same board on every device. This is
 * intentionally NOT byte-compatible with Dart's `Random(seed)`; see MIGRATION.md.
 */
export class Mulberry32 {
  private state: number;

  constructor(seed: number) {
    this.state = Number.isFinite(seed) ? seed >>> 0 : 0;
  }

  /** Uniform float in [0, 1). */
  nextFloat(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Uniform integer in [0, maxExclusive). */
  nextInt(maxExclusive: number): number {
    if (maxExclusive <= 0) return 0;
    return Math.floor(this.nextFloat() * maxExclusive);
  }

  nextBool(): boolean {
    return this.nextFloat() < 0.5;
  }

  /** In-place Fisher–Yates shuffle. */
  shuffle<T>(items: T[]): T[] {
    for (let i = items.length - 1; i > 0; i--) {
      const j = this.nextInt(i + 1);
      const tmp = items[i];
      items[i] = items[j];
      items[j] = tmp;
    }
    return items;
  }
}

/** A fresh, non-deterministic 6-digit seed used for "random puzzle". */
export function createRandomSeed(): number {
  return 100000 + Math.floor(Math.random() * 900000);
}

/** Clamp a user supplied seed into the uint32 range. */
export function normalizeSeed(seed: number): number {
  if (!Number.isFinite(seed)) return 0;
  const n = Math.trunc(seed);
  if (n < 0) return 0;
  return n >>> 0;
}
