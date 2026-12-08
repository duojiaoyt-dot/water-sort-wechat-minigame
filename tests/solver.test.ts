import { describe, expect, it } from 'vitest';
import { createSolverTask, serializeState, solveSync } from '../src/domain/level_solver';
import { applyPour, tubesAreComplete, type Tube } from '../src/domain/tube';

function t(colors: number[], capacity = 4): Tube {
  return { colors, capacity };
}

describe('solver', () => {
  it('serializes states independently of tube order', () => {
    const a = [t([0, 1]), t([]), t([2, 2])];
    const b = [t([2, 2]), t([0, 1]), t([])];
    expect(serializeState(a)).toBe(serializeState(b));
    expect(serializeState(a)).not.toBe(serializeState([t([0, 1]), t([]), t([2, 3])]));
  });

  it('returns a real solution that can be replayed to completion', () => {
    const start = [t([0, 1, 0, 1]), t([1, 0, 1, 0]), t([]), t([])];
    const moves = solveSync(start, { maxVisited: 150000, maxDepth: 150 });
    expect(moves).not.toBeNull();
    let tubes = start;
    for (const move of moves ?? []) {
      const result = applyPour(tubes, move.fromIndex, move.toIndex);
      expect(result, JSON.stringify(move)).not.toBeNull();
      tubes = result!.tubes;
    }
    expect(tubesAreComplete(tubes)).toBe(true);
  });

  it('returns null for an unsolvable board', () => {
    const start = [t([0, 1], 2), t([1, 0], 2)];
    expect(solveSync(start, { maxVisited: 2000, maxDepth: 50 })).toBeNull();
  });

  it('can be cancelled before any work is done', () => {
    const start = [t([0, 1, 0, 1]), t([1, 0, 1, 0]), t([]), t([])];
    const task = createSolverTask(start);
    task.cancel();
    const outcome = task.step(10);
    expect(outcome?.reason).toBe('cancelled');
    expect(outcome?.moves).toBeNull();
  });

  it('honours the node budget', () => {
    const start = [
      t([0, 1, 2, 3]), t([3, 2, 1, 0]), t([1, 0, 3, 2]), t([2, 3, 0, 1]),
      t([]), t([]),
    ];
    const outcome = createSolverTask(start, { maxVisited: 2, deadlineMs: 1000 }).step(1000);
    expect(outcome).not.toBeNull();
    expect(outcome?.moves).toBeNull();
    expect(outcome?.reason).toBe('limit');
    expect(outcome?.nodes).toBeGreaterThanOrEqual(2);
  });
});
