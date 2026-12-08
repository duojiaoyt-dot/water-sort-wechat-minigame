import { describe, expect, it } from 'vitest';
import { HintSolver } from '../src/game/hint_solver';
import { applyPour, tubesAreComplete, type Tube } from '../src/domain/tube';

function t(colors: number[], capacity = 4): Tube {
  return { colors, capacity };
}

function solveWithHintSolver(solver: HintSolver, tubes: Tube[]): { generation: number; moves: number } | null {
  solver.begin(tubes, { maxVisited: 150000, maxDepth: 150, deadlineMs: 4000 });
  for (let i = 0; i < 5000; i++) {
    const update = solver.update(8);
    if (update) {
      return { generation: update.generation, moves: update.outcome.moves?.length ?? -1 };
    }
  }
  return null;
}

describe('hint solver cancellation', () => {
  it('solves a solvable board asynchronously', () => {
    const solver = new HintSolver();
    const result = solveWithHintSolver(solver, [t([0, 1, 0, 1]), t([1, 0, 1, 0]), t([]), t([])]);
    expect(result).not.toBeNull();
    expect(result!.generation).toBe(solver.currentGeneration);
    expect(result!.moves).toBeGreaterThan(0);
  });

  it('never applies a cancelled result to a newer board', () => {
    const solver = new HintSolver();
    const oldGeneration = solver.begin([t([0, 1, 0, 1]), t([1, 0, 1, 0]), t([]), t([])], {
      maxVisited: 150000,
      deadlineMs: 4000,
    });
    solver.update(1);
    solver.cancel();
    const fresh = solveWithHintSolver(solver, [
      t([2, 3, 2, 3]),
      t([3, 2, 3, 2]),
      t([]),
      t([]),
    ]);
    expect(fresh).not.toBeNull();
    expect(fresh!.generation).not.toBe(oldGeneration);
    expect(fresh!.generation).toBe(solver.currentGeneration);
  });

  it('can replay its solution to completion', () => {
    const solver = new HintSolver();
    const tubes = [t([0, 1, 0, 1]), t([1, 0, 1, 0]), t([]), t([])];
    const generation = solver.begin(tubes, { maxVisited: 150000, maxDepth: 150, deadlineMs: 4000 });
    let moves: { fromIndex: number; toIndex: number }[] | null = null;
    for (let i = 0; i < 5000; i++) {
      const update = solver.update(8);
      if (update && update.generation === generation) {
        moves = update.outcome.moves;
        break;
      }
    }
    expect(moves).not.toBeNull();
    let current = tubes;
    for (const move of moves ?? []) {
      const result = applyPour(current, move.fromIndex, move.toIndex);
      expect(result).not.toBeNull();
      current = result!.tubes;
    }
    expect(tubesAreComplete(current)).toBe(true);
  });
});
