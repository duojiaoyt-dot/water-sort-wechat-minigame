import type { Tube } from './tube';
import {
  applyPour,
  cloneTubes,
  tubeIsEmpty,
  tubeIsFull,
  tubeIsSolved,
  tubeTopColor,
  topRunLength,
  tubesAreComplete,
} from './tube';

export interface WaterSortMove {
  fromIndex: number;
  toIndex: number;
}

export type SolveStopReason = 'solved' | 'exhausted' | 'limit' | 'timeout' | 'cancelled';

export interface SolverOutcome {
  moves: WaterSortMove[] | null;
  nodes: number;
  reason: SolveStopReason;
}

export interface SolverOptions {
  maxVisited?: number;
  maxDepth?: number;
  deadlineMs?: number;
}

export interface SolverTask {
  /** Run for at most `maxMs` milliseconds. Returns null while still searching. */
  step(maxMs: number): SolverOutcome | null;
  cancel(): void;
  readonly nodes: number;
  readonly cancelled: boolean;
}

interface ScoredMove {
  move: WaterSortMove;
  score: number;
}

/**
 * Order-independent state key: tube order does not matter in water sort.
 * Colour slot indices and capacity are included.
 */
export function serializeState(tubes: readonly Tube[]): string {
  return tubes
    .map((tube) =>
      tubeIsEmpty(tube) ? `E:${tube.capacity}` : `${tube.colors.join(',')}:${tube.capacity}`,
    )
    .sort()
    .join('|');
}

function getValidMoves(tubes: readonly Tube[]): WaterSortMove[] {
  const scored: ScoredMove[] = [];
  let firstEmptyIndex = -1;
  for (let i = 0; i < tubes.length; i++) {
    if (tubeIsEmpty(tubes[i])) {
      firstEmptyIndex = i;
      break;
    }
  }

  for (let i = 0; i < tubes.length; i++) {
    const from = tubes[i];
    if (tubeIsEmpty(from) || tubeIsSolved(from)) continue;
    const color = tubeTopColor(from) as number;
    const countToMove = topRunLength(from);
    const fromIsMono = from.colors.every((c) => c === color);

    for (let j = 0; j < tubes.length; j++) {
      if (i === j) continue;
      const to = tubes[j];
      if (tubeIsFull(to)) continue;

      if (tubeIsEmpty(to)) {
        if (fromIsMono) continue;
        if (j !== firstEmptyIndex) continue;
      } else if (tubeTopColor(to) !== color) {
        continue;
      }

      const space = to.capacity - to.colors.length;
      const pourCount = Math.min(countToMove, space);
      if (pourCount === 0) continue;

      let score = 0;
      const willSolveTarget =
        to.colors.length + pourCount === to.capacity &&
        (tubeIsEmpty(to) || to.colors.every((c) => c === color));
      const willEmptySource = from.colors.length === pourCount;
      const willRevealNewColor = !willEmptySource && countToMove === pourCount;

      if (willSolveTarget) {
        score += 150;
      } else if (willEmptySource) {
        score += 80;
      } else if (willRevealNewColor) {
        score += 50;
      } else if (!tubeIsEmpty(to)) {
        score += pourCount === countToMove ? 35 : 10;
      } else {
        score += from.colors.length - pourCount > 0 ? 25 : 5;
      }

      scored.push({ move: { fromIndex: i, toIndex: j }, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.map((entry) => entry.move);
}

type SearchGenerator = Generator<void, WaterSortMove[] | null, void>;

/**
 * Cancellable, time-sliceable DFS. The search state is kept in a generator so
 * the caller can spend a few milliseconds per frame instead of blocking the
 * render loop. Node budget / depth / deadline mirror the Flutter solver.
 */
export function createSolverTask(
  initialTubes: readonly Tube[],
  options: SolverOptions = {},
): SolverTask {
  const maxVisited = Math.max(1, Math.floor(options.maxVisited ?? 150000));
  const maxDepth = Math.max(1, Math.floor(options.maxDepth ?? 150));
  const deadlineMs = Math.max(1, options.deadlineMs ?? 4000);
  const startTime = Date.now();
  const visited = new Set<string>();
  let nodes = 0;
  let cancelled = false;
  let finished = false;
  let outcome: SolverOutcome | null = null;
  let stopReason: SolveStopReason | null = null;

  const finalize = (moves: WaterSortMove[] | null, reason: SolveStopReason): SolverOutcome => {
    if (outcome) return outcome;
    finished = true;
    outcome = { moves, nodes, reason };
    return outcome;
  };

  function* dfs(current: Tube[], path: WaterSortMove[]): SearchGenerator {
    if (stopReason) return null;
    nodes++;

    if (cancelled) {
      stopReason = 'cancelled';
      return null;
    }
    if (nodes >= maxVisited) {
      stopReason = 'limit';
      return null;
    }
    if (nodes % 32 === 0 && Date.now() - startTime >= deadlineMs) {
      stopReason = 'timeout';
      return null;
    }
    if (nodes % 32 === 0) yield;

    if (tubesAreComplete(current)) return path.slice();
    if (path.length >= maxDepth) return null;

    const key = serializeState(current);
    if (visited.has(key)) return null;
    visited.add(key);

    const moves = getValidMoves(current);
    for (const move of moves) {
      if (stopReason) return null;
      if (path.length > 0) {
        const last = path[path.length - 1];
        if (last.fromIndex === move.toIndex && last.toIndex === move.fromIndex) continue;
      }

      const result = applyPour(current, move.fromIndex, move.toIndex);
      if (!result) continue;
      path.push(move);
      const found = yield* dfs(result.tubes, path);
      path.pop();
      if (found) return found;
      if (stopReason) return null;
    }
    return null;
  }

  const iterator = dfs(cloneTubes(initialTubes), []);

  return {
    get nodes(): number {
      return nodes;
    },
    get cancelled(): boolean {
      return cancelled;
    },
    cancel(): void {
      cancelled = true;
    },
    step(maxMs: number): SolverOutcome | null {
      if (finished) return outcome;
      if (cancelled) return finalize(null, 'cancelled');
      if (Date.now() - startTime >= deadlineMs) return finalize(null, 'timeout');

      const sliceStart = Date.now();
      while (true) {
        if (cancelled) return finalize(null, 'cancelled');
        if (Date.now() - startTime >= deadlineMs) return finalize(null, 'timeout');
        const next = iterator.next();
        if (next.done) {
          if (next.value && next.value.length >= 0) {
            return finalize(next.value, 'solved');
          }
          return finalize(null, stopReason ?? 'exhausted');
        }
        if (Date.now() - sliceStart >= maxMs) return null;
      }
    },
  };
}

/** Synchronous wrapper, used by the generator and tests. */
export function solveSync(
  tubes: readonly Tube[],
  options: SolverOptions = {},
): WaterSortMove[] | null {
  const task = createSolverTask(tubes, options);
  for (;;) {
    const outcome = task.step(1000);
    if (outcome) return outcome.moves;
  }
}
