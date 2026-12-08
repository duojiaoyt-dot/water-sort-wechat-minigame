import type { TubeSize } from '../core/themes';

export interface TubeLayoutOptions {
  width: number;
  height: number;
  tubeCount: number;
  capacity: number;
  colorCount: number;
  tubeSize: TubeSize;
}

export interface TubeRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface TubeLayout {
  tubeW: number;
  tubeH: number;
  spacingX: number;
  spacingY: number;
  rowCounts: number[];
  positions: TubeRect[];
  totalHeight: number;
  startY: number;
}

interface SizePreset {
  aspect: number;
  minAspect: number;
  maxWidth: number;
}

function sizePreset(tubeSize: TubeSize, capacity: number, colorCount: number): SizePreset {
  switch (tubeSize) {
    case 'slim':
      return { aspect: 4.4, minAspect: 3.6, maxWidth: 44 };
    case 'medium':
      return { aspect: 3.4, minAspect: 2.9, maxWidth: 54 };
    case 'wide':
      return { aspect: 2.6, minAspect: 2.2, maxWidth: 68 };
    case 'adaptive':
    default:
      if (capacity >= 6 || colorCount >= 10) return { aspect: 4.4, minAspect: 3.6, maxWidth: 44 };
      if (capacity === 5 || colorCount >= 6) return { aspect: 3.6, minAspect: 3.0, maxWidth: 52 };
      return { aspect: 2.8, minAspect: 2.3, maxWidth: 64 };
  }
}

function candidateRows(tubeCount: number, capacity: number): number[] {
  if (tubeCount <= 4) return [1];
  if (tubeCount <= 8) return capacity >= 6 ? [2, 3] : [2];
  if (tubeCount <= 12) return [2, 3];
  if (tubeCount <= 16) return [3, 4];
  return [4, 5];
}

/**
 * Adaptive, non-overlapping tube grid. Ported from the Flame layout: try a few
 * row counts, score by usable tube area and width utilisation, and centre the
 * resulting grid. All coordinates are relative to the game area.
 */
export function computeTubeLayout(options: TubeLayoutOptions): TubeLayout {
  const width = Math.max(1, options.width);
  const height = Math.max(1, options.height);
  const tubeCount = Math.max(1, options.tubeCount);
  const capacity = Math.max(1, options.capacity);
  const preset = sizePreset(options.tubeSize, capacity, options.colorCount);

  const marginX = 8;
  const marginY = 12;
  const availW = Math.max(1, width - marginX * 2);
  const availH = Math.max(1, height - marginY * 2);

  let best: TubeLayout | null = null;
  let bestScore = -1;

  for (const rows of candidateRows(tubeCount, capacity)) {
    const base = Math.floor(tubeCount / rows);
    const rem = tubeCount % rows;
    if (base === 0) continue;
    const rowCounts = Array.from({ length: rows }, (_, i) => base + (i < rem ? 1 : 0));
    const maxCols = rowCounts[0];
    const minSpacingX = maxCols >= 5 || width < 360 ? 5 : 7;
    const maxSpacingX = maxCols <= 3 ? 22 : 16;
    const spacingY = rows >= 4 || height < 520 ? 6 : 10;

    for (let aspect = preset.aspect; aspect >= preset.minAspect - 0.001; aspect -= 0.05) {
      const maxWFromWidth = (availW - (maxCols - 1) * minSpacingX) / maxCols;
      const maxHFromHeight = (availH - (rows - 1) * spacingY) / rows;
      let w = Math.min(maxWFromWidth, maxHFromHeight / aspect);
      w = Math.max(8, Math.min(preset.maxWidth, w));
      let h = w * aspect;
      if (h > maxHFromHeight) {
        h = maxHFromHeight;
        w = h / aspect;
      }
      if (w < 8 || h < 8) continue;

      const gridW = maxCols * w + (maxCols - 1) * minSpacingX;
      const gridH = rows * h + (rows - 1) * spacingY;
      if (gridW > availW + 0.5 || gridH > availH + 0.5) continue;

      let spacingX = minSpacingX;
      if (maxCols > 1) {
        const remaining = availW - maxCols * w;
        spacingX = Math.max(minSpacingX, Math.min(maxSpacingX, remaining / (maxCols - 1)));
      }
      const rowWidth = maxCols * w + (maxCols - 1) * spacingX;
      const widthUtil = Math.min(1, rowWidth / width);
      const closeness = 1 - ((preset.aspect - aspect) / (preset.aspect - preset.minAspect + 0.001)) * 0.3;
      const score = w * h * (0.35 + widthUtil * 0.65) * closeness;
      if (score > bestScore) {
        bestScore = score;
        const startY = (height - gridH) / 2;
        const positions: TubeRect[] = [];
        let index = 0;
        for (let r = 0; r < rows; r++) {
          const count = rowCounts[r];
          const thisRowWidth = count * w + (count - 1) * spacingX;
          const startX = (width - thisRowWidth) / 2;
          const y = startY + r * (h + spacingY);
          for (let c = 0; c < count; c++) {
            positions.push({ x: startX + c * (w + spacingX), y, w, h });
            index++;
          }
        }
        if (index === tubeCount) {
          best = {
            tubeW: w,
            tubeH: h,
            spacingX,
            spacingY,
            rowCounts,
            positions,
            totalHeight: gridH,
            startY,
          };
        }
      }
    }
  }

  if (best) return best;

  // Tiny-screen fallback: guarantee a fitting, non-overlapping grid.
  const rows = candidateRows(tubeCount, capacity).slice(-1)[0] ?? 1;
  const base = Math.max(1, Math.floor(tubeCount / rows));
  const rem = tubeCount % rows;
  const rowCounts = Array.from({ length: rows }, (_, i) => base + (i < rem ? 1 : 0));
  const maxCols = rowCounts[0];
  const spacingX = 2;
  const spacingY = 2;
  let w = Math.max(4, (availW - (maxCols - 1) * spacingX) / maxCols);
  let h = Math.max(4, (availH - (rows - 1) * spacingY) / rows);
  const aspect = h / w;
  if (aspect < preset.minAspect) {
    h = w * preset.minAspect;
    if (h * rows + (rows - 1) * spacingY > availH) {
      h = (availH - (rows - 1) * spacingY) / rows;
      w = h / preset.minAspect;
    }
  }
  const gridH = rows * h + (rows - 1) * spacingY;
  const startY = Math.max(0, (height - gridH) / 2);
  const positions: TubeRect[] = [];
  let index = 0;
  for (let r = 0; r < rows; r++) {
    const count = rowCounts[r];
    const rowWidth = count * w + (count - 1) * spacingX;
    const startX = (width - rowWidth) / 2;
    for (let c = 0; c < count; c++) {
      if (index >= tubeCount) break;
      positions.push({ x: startX + c * (w + spacingX), y: startY + r * (h + spacingY), w, h });
      index++;
    }
  }
  return { tubeW: w, tubeH: h, spacingX, spacingY, rowCounts, positions, totalHeight: gridH, startY };
}
