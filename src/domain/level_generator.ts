import { Mulberry32 } from '../core/random';
import type { GameLevel } from './level';
import { solveSync } from './level_solver';
import { tubesAreComplete, type Tube } from './tube';

const BASE_COLORS = 3;
const MAX_COLORS = 16;
const MAX_ATTEMPTS = 40;
/** Deterministic node budget: never time-based, so generation is reproducible. */
const VERIFY_NODE_BUDGET = 60000;

export class LevelGenerator {
  generate(levelNumber: number): GameLevel {
    const level = Math.max(1, Math.floor(levelNumber));
    const seed = level;
    const random = new Mulberry32(seed);
    const colorCount = getLevelColorCount(level);
    const tubeCount = colorCount + getVacantCount(colorCount);
    const capacity = getLevelCapacity(level);
    const colors = this.pickColors(colorCount, random);

    const tubes = this.generatePuzzle({
      colorCount,
      tubeCount,
      capacity,
      colors,
      random,
      levelNumber: level,
    });

    return { levelNumber: level, tubes, optimalMoves: predefinedOptimalMoves(colorCount, capacity, seed) };
  }

  generateRandom(options: { colorCount: number; seed: number; capacity?: number }): GameLevel {
    const colorCount = Math.max(1, Math.min(MAX_COLORS, Math.floor(options.colorCount)));
    const capacity = Math.max(4, Math.min(6, Math.floor(options.capacity ?? 4)));
    const seed = options.seed >>> 0;
    const random = new Mulberry32(seed);
    const tubeCount = colorCount + getVacantCount(colorCount);
    const colors = this.pickColors(colorCount, random);

    const tubes = this.generatePuzzle({
      colorCount,
      tubeCount,
      capacity,
      colors,
      random,
      levelNumber: -1,
    });

    return { levelNumber: -1, tubes, optimalMoves: predefinedOptimalMoves(colorCount, capacity, seed) };
  }

  private pickColors(count: number, random: Mulberry32): number[] {
    const indices = Array.from({ length: MAX_COLORS }, (_, i) => i);
    random.shuffle(indices);
    return indices.slice(0, count);
  }

  private generatePuzzle(options: {
    colorCount: number;
    tubeCount: number;
    capacity: number;
    colors: number[];
    random: Mulberry32;
    levelNumber: number;
  }): Tube[] {
    const { colorCount, tubeCount, capacity, colors, random, levelNumber } = options;

    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
      const chunks: number[][] = [];
      for (const color of colors) {
        if (levelNumber > 0 && levelNumber <= 3 && capacity === 4) {
          chunks.push([color, color], [color, color]);
        } else if (levelNumber > 0 && levelNumber <= 6 && capacity === 4) {
          if (random.nextBool()) {
            chunks.push([color, color], [color, color]);
          } else {
            chunks.push([color], [color], [color], [color]);
          }
        } else {
          for (let c = 0; c < capacity; c++) chunks.push([color]);
        }
      }

      random.shuffle(chunks);
      const segments = chunks.flat();
      const tubes: Tube[] = [];
      let segmentIndex = 0;
      for (let i = 0; i < colorCount; i++) {
        const tubeColors: number[] = [];
        for (let j = 0; j < capacity; j++) {
          tubeColors.push(segments[segmentIndex++]);
        }
        tubes.push({ colors: tubeColors, capacity });
      }
      for (let i = colorCount; i < tubeCount; i++) {
        tubes.push({ colors: [], capacity });
      }

      if (tubesAreComplete(tubes)) continue;

      const solution = solveSync(tubes, {
        maxVisited: VERIFY_NODE_BUDGET,
        maxDepth: 150,
        // Deterministic: effectively no wall-clock cutoff during generation.
        deadlineMs: 1_000_000_000,
      });
      if (solution !== null && solution.length > 0) return tubes;
    }

    // Guaranteed-solvable fallback. Start from monochrome tubes, then move one
    // cell into an empty tube so the board is solvable but not already complete.
    // Extremely rare; documented in MIGRATION.md.
    const tubes: Tube[] = [];
    for (const color of colors) {
      tubes.push({ colors: new Array<number>(capacity).fill(color), capacity });
    }
    for (let i = colorCount; i < tubeCount; i++) tubes.push({ colors: [], capacity });
    const first = tubes[0];
    const empty = tubes[colorCount];
    if (first && empty && first.colors.length > 0) {
      const moved = first.colors.pop() as number;
      empty.colors.push(moved);
    }
    return tubes;
  }
}

export function getLevelColorCount(level: number): number {
  const safeLevel = Math.max(1, Math.floor(level));
  return Math.max(BASE_COLORS, Math.min(MAX_COLORS, BASE_COLORS + Math.floor((safeLevel - 1) / 3)));
}

export function getVacantCount(colorCount: number): number {
  if (colorCount <= 4) return 1;
  if (colorCount <= 12) return 2;
  return 3;
}

export function getLevelCapacity(level: number): number {
  if (level > 0) {
    if (level % 10 === 0) return 6;
    if (level % 5 === 0) return 5;
  }
  return 4;
}

export function predefinedOptimalMoves(colorCount: number, capacity: number, seed: number): number {
  const random = new Mulberry32(seed);
  const baseMoves = Math.round(colorCount * capacity * 1.2);
  const variance = random.nextInt(5) - 2;
  return Math.max(1, baseMoves + variance);
}
