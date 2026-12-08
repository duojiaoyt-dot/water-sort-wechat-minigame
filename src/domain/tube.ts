/**
 * Pure tube rules. A tube stores colour slot indices (0..15) from bottom to top,
 * so a custom liquid palette can repaint an existing board.
 */
export interface Tube {
  colors: number[];
  capacity: number;
}

export interface PourResult {
  tubes: Tube[];
  fromIndex: number;
  toIndex: number;
  color: number;
  count: number;
}

export function cloneTube(tube: Tube): Tube {
  return { colors: tube.colors.slice(), capacity: tube.capacity };
}

export function cloneTubes(tubes: readonly Tube[]): Tube[] {
  return tubes.map(cloneTube);
}

export function tubeIsFull(tube: Tube): boolean {
  return tube.colors.length >= tube.capacity;
}

export function tubeIsEmpty(tube: Tube): boolean {
  return tube.colors.length === 0;
}

export function tubeTopColor(tube: Tube): number | null {
  return tube.colors.length === 0 ? null : tube.colors[tube.colors.length - 1];
}

export function tubeIsSolved(tube: Tube): boolean {
  if (tube.colors.length !== tube.capacity || tube.colors.length === 0) return false;
  const first = tube.colors[0];
  return tube.colors.every((color) => color === first);
}

export function tubeCanReceive(tube: Tube, color: number): boolean {
  if (tubeIsFull(tube)) return false;
  if (tubeIsEmpty(tube)) return true;
  return tubeTopColor(tube) === color;
}

/** Number of equal-coloured cells at the top of the tube. */
export function topRunLength(tube: Tube): number {
  if (tube.colors.length === 0) return 0;
  const color = tube.colors[tube.colors.length - 1];
  let count = 0;
  for (let i = tube.colors.length - 1; i >= 0; i--) {
    if (tube.colors[i] !== color) break;
    count++;
  }
  return count;
}

export function availableSpace(tube: Tube): number {
  return Math.max(0, tube.capacity - tube.colors.length);
}

/** Validate a pour and return the number of cells that would move. */
export function pourAmount(tubes: readonly Tube[], fromIndex: number, toIndex: number): number {
  if (fromIndex === toIndex) return 0;
  if (fromIndex < 0 || toIndex < 0 || fromIndex >= tubes.length || toIndex >= tubes.length) return 0;
  const from = tubes[fromIndex];
  const to = tubes[toIndex];
  if (tubeIsEmpty(from) || tubeIsFull(to)) return 0;
  const color = tubeTopColor(from) as number;
  if (!tubeCanReceive(to, color)) return 0;
  return Math.min(topRunLength(from), availableSpace(to));
}

export function canPour(tubes: readonly Tube[], fromIndex: number, toIndex: number): boolean {
  return pourAmount(tubes, fromIndex, toIndex) > 0;
}

export function applyPour(tubes: readonly Tube[], fromIndex: number, toIndex: number): PourResult | null {
  const count = pourAmount(tubes, fromIndex, toIndex);
  if (count <= 0) return null;
  const from = tubes[fromIndex];
  const to = tubes[toIndex];
  const color = tubeTopColor(from) as number;
  const next = tubes.slice();
  next[fromIndex] = {
    colors: from.colors.slice(0, from.colors.length - count),
    capacity: from.capacity,
  };
  next[toIndex] = {
    colors: to.colors.concat(new Array<number>(count).fill(color)),
    capacity: to.capacity,
  };
  return { tubes: next, fromIndex, toIndex, color, count };
}

export function tubesAreComplete(tubes: readonly Tube[]): boolean {
  return tubes.every((tube) => tubeIsEmpty(tube) || tubeIsSolved(tube));
}

export function countSolvedTubes(tubes: readonly Tube[]): number {
  return tubes.reduce((sum, tube) => sum + (tubeIsSolved(tube) ? 1 : 0), 0);
}
