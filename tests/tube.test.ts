import { describe, expect, it } from 'vitest';
import {
  applyPour,
  canPour,
  cloneTubes,
  pourAmount,
  topRunLength,
  tubeCanReceive,
  tubeIsEmpty,
  tubeIsSolved,
  tubesAreComplete,
  type Tube,
} from '../src/domain/tube';
import { calculateStars } from '../src/domain/level';

function t(colors: number[], capacity = 4): Tube {
  return { colors, capacity };
}

describe('tube rules', () => {
  it('understands empty, full and solved states', () => {
    expect(tubeIsEmpty(t([]))).toBe(true);
    expect(tubeIsSolved(t([]))).toBe(false);
    expect(tubeIsSolved(t([1, 1, 1, 1]))).toBe(true);
    expect(tubeIsSolved(t([1, 1, 1]))).toBe(false);
    expect(tubeIsSolved(t([1, 1, 2, 1]))).toBe(false);
    expect(tubesAreComplete([t([1, 1, 1, 1]), t([])])).toBe(true);
    expect(tubesAreComplete([t([1, 1, 1, 1]), t([2])])).toBe(false);
  });

  it('only accepts matching colours or an empty tube', () => {
    expect(tubeCanReceive(t([]), 3)).toBe(true);
    expect(tubeCanReceive(t([2, 3]), 3)).toBe(true);
    expect(tubeCanReceive(t([2, 3]), 2)).toBe(false);
    expect(tubeCanReceive(t([2, 2, 2, 2]), 2)).toBe(false);
  });

  it('counts the contiguous top run', () => {
    expect(topRunLength(t([1, 2, 2, 2]))).toBe(3);
    expect(topRunLength(t([2, 2, 1, 2]))).toBe(1);
    expect(topRunLength(t([]))).toBe(0);
  });

  it('moves min(top run, free space) and enforces capacity', () => {
    const tubes = [t([0, 1, 1, 1]), t([1, 1]), t([])];
    expect(pourAmount(tubes, 0, 1)).toBe(2);
    expect(pourAmount(tubes, 0, 2)).toBe(3);
    expect(pourAmount(tubes, 1, 0)).toBe(0);
    expect(pourAmount(tubes, 2, 0)).toBe(0);
    expect(canPour(tubes, 0, 1)).toBe(true);

    const result = applyPour(tubes, 0, 1);
    expect(result).not.toBeNull();
    expect(result?.count).toBe(2);
    expect(result?.tubes[0].colors).toEqual([0, 1]);
    expect(result?.tubes[1].colors).toEqual([1, 1, 1, 1]);
    expect(result?.tubes[1]).not.toBe(tubes[1]);
    expect(tubes[0].colors).toEqual([0, 1, 1, 1]); // input untouched
  });

  it('rejects illegal pours but allows a monochrome tube to pour into an empty one', () => {
    expect(applyPour([t([0]), t([1])], 0, 1)).toBeNull();
    expect(applyPour([t([]), t([])], 0, 1)).toBeNull();
    expect(applyPour([t([0]), t([0, 0, 0, 0])], 0, 1)).toBeNull();
    const mono = applyPour([t([0, 0, 0, 0]), t([])], 0, 1);
    expect(mono?.count).toBe(4);
  });

  it('clones tubes deeply', () => {
    const source = [t([0, 1])];
    const copy = cloneTubes(source);
    copy[0].colors.push(2);
    expect(source[0].colors).toEqual([0, 1]);
  });

  it('scores stars at exact thresholds', () => {
    expect(calculateStars(10, 1)).toBe(3);
    expect(calculateStars(10, 10)).toBe(3);
    expect(calculateStars(10, 11)).toBe(2);
    expect(calculateStars(10, 13)).toBe(2);
    expect(calculateStars(10, 14)).toBe(1);
  });
});
