import type { Tube } from './tube';
import { tubesAreComplete } from './tube';

export interface GameLevel {
  /** -1 for random puzzles. */
  levelNumber: number;
  tubes: Tube[];
  optimalMoves: number;
}

export function levelColorCount(tubes: readonly Tube[]): number {
  const colors = new Set<number>();
  for (const tube of tubes) {
    for (const color of tube.colors) colors.add(color);
  }
  return colors.size;
}

export function levelIsComplete(level: GameLevel): boolean {
  return tubesAreComplete(level.tubes);
}

export function cloneLevel(level: GameLevel): GameLevel {
  return {
    levelNumber: level.levelNumber,
    tubes: level.tubes.map((tube) => ({ colors: tube.colors.slice(), capacity: tube.capacity })),
    optimalMoves: level.optimalMoves,
  };
}

/** 3 stars at optimal, 2 within 130%, otherwise 1. Never zero for a win. */
export function calculateStars(optimalMoves: number, moves: number): number {
  if (moves <= optimalMoves) return 3;
  if (moves <= Math.round(optimalMoves * 1.3)) return 2;
  return 1;
}
