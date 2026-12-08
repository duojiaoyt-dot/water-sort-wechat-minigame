import { describe, expect, it } from 'vitest';
import type { GameLevel } from '../src/domain/level';
import { GameModel } from '../src/game/game_model';
import type { Tube } from '../src/domain/tube';

function tube(colors: number[], capacity = 4): Tube {
  return { colors, capacity };
}

function level(tubes: Tube[], optimalMoves = 10): GameLevel {
  return { levelNumber: 1, tubes, optimalMoves };
}

describe('game model selection', () => {
  it('selects non-empty tubes, deselects on repeat, and blocks empty taps', () => {
    const model = new GameModel(level([tube([0]), tube([]), tube([1])]));
    expect(model.selectTube(1).type).toBe('none');
    expect(model.selectTube(0).type).toBe('selected');
    expect(model.selected).toBe(0);
    expect(model.selectTube(0).type).toBe('deselected');
    expect(model.selected).toBeNull();
  });

  it('switches selection when the target cannot receive, and clears on an empty target', () => {
    const model = new GameModel(level([tube([0]), tube([1])]));
    model.selectTube(0);
    expect(model.selectTube(1).type).toBe('selected');
    expect(model.selected).toBe(1);
    model.selectTube(0);
    expect(model.selected).toBe(0);
    const empty = new GameModel(level([tube([0]), tube([])]));
    empty.selectTube(0);
    expect(empty.selectTube(1).type).toBe('pour');
  });

  it('locks input while a pour is pending and applies it once', () => {
    const initial = [tube([0, 0]), tube([0]), tube([])];
    const model = new GameModel(level(initial));
    model.selectTube(1);
    const result = model.selectTube(0);
    expect(result.type).toBe('pour');
    expect(model.isPouring).toBe(true);
    expect(model.selectTube(2).type).toBe('none');
    const completion = model.completePour();
    expect(completion).not.toBeNull();
    expect(model.moves).toBe(1);
    expect(model.history).toHaveLength(1);
    expect(model.tubes[0].colors).toEqual([0, 0, 0]);
    expect(model.isPouring).toBe(false);
  });

  it('rejects invalid pour intents', () => {
    const model = new GameModel(level([tube([0]), tube([1]), tube([0, 0, 0, 0])]));
    expect(model.getPourIntent(0, 1)).toBeNull();
    expect(model.getPourIntent(0, 2)).toBeNull();
    expect(model.getPourIntent(0, 0)).toBeNull();
  });
});

describe('undo and restart', () => {
  it('keeps the move counter by default', () => {
    const model = new GameModel(level([tube([0, 0]), tube([0]), tube([])]));
    model.selectTube(1);
    model.selectTube(0);
    model.completePour();
    expect(model.moves).toBe(1);
    expect(model.undo(false)).toBe(true);
    expect(model.moves).toBe(1);
    expect(model.tubes[1].colors).toEqual([0]);
  });

  it('decrements when the setting is enabled', () => {
    const model = new GameModel(level([tube([0, 0]), tube([0]), tube([])]));
    model.selectTube(1);
    model.selectTube(0);
    model.completePour();
    model.selectTube(0);
    model.selectTube(2);
    model.completePour();
    expect(model.moves).toBe(2);
    expect(model.undo(true)).toBe(true);
    expect(model.moves).toBe(1);
  });

  it('cannot undo before a move, while pouring, or after completion', () => {
    const model = new GameModel(level([tube([0, 0, 0, 0]), tube([1]), tube([])]));
    expect(model.canUndo).toBe(false);
    model.selectTube(0);
    model.selectTube(2);
    expect(model.canUndo).toBe(false);
    model.completePour();
    expect(model.undo(false)).toBe(true);

    const completed = new GameModel(level([tube([0, 0, 0, 0]), tube([])]));
    completed.selectTube(0);
    completed.selectTube(1);
    completed.completePour();
    expect(completed.complete).toBe(true);
    expect(completed.canUndo).toBe(false);
    expect(completed.undo(false)).toBe(false);
  });

  it('restarts the exact same board and clears history', () => {
    const model = new GameModel(level([tube([0, 0]), tube([0]), tube([])]));
    model.selectTube(1);
    model.selectTube(0);
    model.completePour();
    model.reset();
    expect(model.moves).toBe(0);
    expect(model.history).toHaveLength(0);
    expect(model.tubes).toEqual([tube([0, 0]), tube([0]), tube([])]);
    expect(model.complete).toBe(false);
  });

  it('serializes and restores moves, tubes and undo history', () => {
    const model = new GameModel(level([tube([0, 0]), tube([0]), tube([])]));
    model.selectTube(1);
    model.selectTube(0);
    model.completePour();
    const snapshot = model.serialize();
    const restored = new GameModel(
      level([tube([0, 0]), tube([0]), tube([])]),
      { tubes: snapshot.tubes, moves: snapshot.moves, history: snapshot.history },
    );
    expect(restored.moves).toBe(1);
    expect(restored.history).toHaveLength(1);
    expect(restored.tubes).toEqual(snapshot.tubes);
    expect(restored.canUndo).toBe(true);
  });
});
