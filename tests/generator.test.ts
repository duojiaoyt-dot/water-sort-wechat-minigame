import { describe, expect, it } from 'vitest';
import {
  LevelGenerator,
  getLevelCapacity,
  getLevelColorCount,
  getVacantCount,
} from '../src/domain/level_generator';
import { solveSync } from '../src/domain/level_solver';
import { tubesAreComplete } from '../src/domain/tube';
import { serializeState } from '../src/domain/level_solver';

describe('level shape rules', () => {
  it('derives colour counts, vacant tubes and capacity', () => {
    expect(getLevelColorCount(1)).toBe(3);
    expect(getLevelColorCount(3)).toBe(3);
    expect(getLevelColorCount(4)).toBe(4);
    expect(getLevelColorCount(43)).toBe(16);
    expect(getLevelColorCount(9999)).toBe(16);
    expect(getVacantCount(3)).toBe(1);
    expect(getVacantCount(4)).toBe(1);
    expect(getVacantCount(9)).toBe(2);
    expect(getVacantCount(16)).toBe(3);
    expect(getLevelCapacity(1)).toBe(4);
    expect(getLevelCapacity(5)).toBe(5);
    expect(getLevelCapacity(10)).toBe(6);
  });

  it('creates a normal level with the expected tubes', () => {
    const level = new LevelGenerator().generate(10);
    expect(level.levelNumber).toBe(10);
    expect(level.tubes).toHaveLength(8);
    expect(level.tubes[0].capacity).toBe(6);
    expect(level.tubes.filter((tube) => tube.colors.length === 0)).toHaveLength(2);
    expect(level.optimalMoves).toBeGreaterThan(0);
  });
});

describe('deterministic generation', () => {
  it('returns identical boards for the same normal level', () => {
    const a = new LevelGenerator().generate(7);
    const b = new LevelGenerator().generate(7);
    expect(serializeState(a.tubes)).toBe(serializeState(b.tubes));
    expect(a.optimalMoves).toBe(b.optimalMoves);
  });

  it('returns identical random boards for the same seed', () => {
    const a = new LevelGenerator().generateRandom({ colorCount: 9, capacity: 5, seed: 483920 });
    const b = new LevelGenerator().generateRandom({ colorCount: 9, capacity: 5, seed: 483920 });
    expect(serializeState(a.tubes)).toBe(serializeState(b.tubes));
    expect(a.optimalMoves).toBe(b.optimalMoves);
  });

  it('produces different boards for different seeds', () => {
    const a = new LevelGenerator().generateRandom({ colorCount: 9, capacity: 5, seed: 1 });
    const b = new LevelGenerator().generateRandom({ colorCount: 9, capacity: 5, seed: 2 });
    expect(serializeState(a.tubes)).not.toBe(serializeState(b.tubes));
  });

  it('generates solvable normal levels', () => {
    const generator = new LevelGenerator();
    for (let level = 1; level <= 12; level++) {
      const game = generator.generate(level);
      const solution = solveSync(game.tubes, { maxVisited: 150000, maxDepth: 150 });
      expect(solution, `level ${level}`).not.toBeNull();
      expect(tubesAreComplete(game.tubes)).toBe(false);
    }
  });

  it('generates solvable random boards for a batch of seeds', () => {
    const generator = new LevelGenerator();
    const cases = [
      { colorCount: 3, capacity: 4, seed: 111111 },
      { colorCount: 6, capacity: 4, seed: 222222 },
      { colorCount: 9, capacity: 5, seed: 333333 },
      { colorCount: 12, capacity: 5, seed: 444444 },
      { colorCount: 16, capacity: 6, seed: 555555 },
      { colorCount: 16, capacity: 6, seed: 555556 },
    ];
    for (const entry of cases) {
      const game = generator.generateRandom(entry);
      const solution = solveSync(game.tubes, { maxVisited: 150000, maxDepth: 150 });
      expect(solution, JSON.stringify(entry)).not.toBeNull();
      expect(tubesAreComplete(game.tubes)).toBe(false);
    }
  }, 120000);
});
