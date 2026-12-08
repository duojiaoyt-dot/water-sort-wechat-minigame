import type { GameLevel } from '../domain/level';
import {
  applyPour,
  cloneTubes,
  tubeIsEmpty,
  tubeIsSolved,
  tubesAreComplete,
  type Tube,
} from '../domain/tube';

export interface GameSnapshot {
  tubes: Tube[];
  moves: number;
}

export interface PourIntent {
  fromIndex: number;
  toIndex: number;
  color: number;
  count: number;
}

export type TubeSelectionResult =
  | { type: 'selected'; index: number }
  | { type: 'deselected' }
  | { type: 'pour'; pour: PourIntent }
  | { type: 'none' };

export interface PourCompletion {
  intent: PourIntent;
  newlySolved: number[];
  complete: boolean;
}

export interface GameModelRestore {
  tubes: Tube[];
  moves: number;
  history: GameSnapshot[];
}

/**
 * Board-level state machine independent of rendering. The screen owns animation
 * and timing, but all rule transitions live here and are unit tested.
 */
export class GameModel {
  readonly level: GameLevel;
  readonly initialTubes: Tube[];
  readonly optimalMoves: number;

  tubes: Tube[];
  moves: number;
  history: GameSnapshot[];
  selected: number | null = null;
  pendingPour: PourIntent | null = null;
  complete = false;
  timedOut = false;

  constructor(level: GameLevel, restore?: GameModelRestore) {
    this.level = level;
    this.initialTubes = cloneTubes(level.tubes);
    this.optimalMoves = level.optimalMoves;
    this.tubes = restore ? cloneTubes(restore.tubes) : cloneTubes(level.tubes);
    this.moves = restore ? Math.max(0, Math.floor(restore.moves)) : 0;
    this.history = restore
      ? restore.history.map((snapshot) => ({
          tubes: cloneTubes(snapshot.tubes),
          moves: Math.max(0, Math.floor(snapshot.moves)),
        }))
      : [];
    this.complete = tubesAreComplete(this.tubes);
    this.selected = null;
    this.pendingPour = null;
    this.timedOut = false;
  }

  get colorCount(): number {
    const colors = new Set<number>();
    for (const tube of this.tubes) for (const color of tube.colors) colors.add(color);
    return colors.size;
  }

  get canUndo(): boolean {
    return this.history.length > 0 && !this.complete && !this.timedOut && this.pendingPour === null;
  }

  get isPouring(): boolean {
    return this.pendingPour !== null;
  }

  getPourIntent(fromIndex: number, toIndex: number): PourIntent | null {
    if (fromIndex === toIndex) return null;
    if (fromIndex < 0 || toIndex < 0 || fromIndex >= this.tubes.length || toIndex >= this.tubes.length) {
      return null;
    }
    const from = this.tubes[fromIndex];
    const to = this.tubes[toIndex];
    if (tubeIsEmpty(from)) return null;
    const color = from.colors[from.colors.length - 1];
    let count = 0;
    for (let i = from.colors.length - 1; i >= 0; i--) {
      if (from.colors[i] !== color) break;
      count++;
    }
    const space = Math.max(0, to.capacity - to.colors.length);
    const moved = Math.min(count, space);
    if (moved <= 0) return null;
    if (!tubeIsEmpty(to) && to.colors[to.colors.length - 1] !== color) return null;
    return { fromIndex, toIndex, color, count: moved };
  }

  selectTube(index: number): TubeSelectionResult {
    if (this.complete || this.timedOut || this.pendingPour !== null) return { type: 'none' };
    if (index < 0 || index >= this.tubes.length) return { type: 'none' };

    if (this.selected === null) {
      if (tubeIsEmpty(this.tubes[index])) return { type: 'none' };
      this.selected = index;
      return { type: 'selected', index };
    }

    if (this.selected === index) {
      this.selected = null;
      return { type: 'deselected' };
    }

    const intent = this.getPourIntent(this.selected, index);
    if (intent) {
      this.selected = null;
      this.pendingPour = intent;
      return { type: 'pour', pour: intent };
    }

    if (!tubeIsEmpty(this.tubes[index])) {
      this.selected = index;
      return { type: 'selected', index };
    }

    this.selected = null;
    return { type: 'deselected' };
  }

  /** Apply the pending pour. Call after the pour animation (or immediately). */
  completePour(): PourCompletion | null {
    if (!this.pendingPour) return null;
    const intent = this.pendingPour;
    const beforeSolved = this.tubes.map((tube) => tubeIsSolved(tube));
    const result = applyPour(this.tubes, intent.fromIndex, intent.toIndex);
    if (!result) {
      this.pendingPour = null;
      return null;
    }

    this.history.push({ tubes: cloneTubes(this.tubes), moves: this.moves });
    this.tubes = result.tubes;
    this.moves += 1;
    this.pendingPour = null;
    this.selected = null;
    this.complete = tubesAreComplete(this.tubes);

    const newlySolved: number[] = [];
    for (let i = 0; i < this.tubes.length; i++) {
      if (!beforeSolved[i] && tubeIsSolved(this.tubes[i])) newlySolved.push(i);
    }

    return { intent, newlySolved, complete: this.complete };
  }

  /** Undo the last move. Moves only decrease when the setting is enabled. */
  undo(decrementMoves: boolean): boolean {
    if (!this.canUndo) return false;
    const snapshot = this.history.pop();
    if (!snapshot) return false;
    this.tubes = cloneTubes(snapshot.tubes);
    this.moves = decrementMoves ? Math.max(0, this.moves - 1) : this.moves;
    this.complete = false;
    this.selected = null;
    this.pendingPour = null;
    return true;
  }

  reset(): void {
    this.tubes = cloneTubes(this.initialTubes);
    this.moves = 0;
    this.history = [];
    this.selected = null;
    this.pendingPour = null;
    this.complete = false;
    this.timedOut = false;
  }

  markTimedOut(): void {
    this.timedOut = true;
    this.selected = null;
    this.pendingPour = null;
  }

  serialize(): { tubes: Tube[]; moves: number; history: GameSnapshot[] } {
    return {
      tubes: cloneTubes(this.tubes),
      moves: this.moves,
      history: this.history.map((snapshot) => ({
        tubes: cloneTubes(snapshot.tubes),
        moves: snapshot.moves,
      })),
    };
  }
}
