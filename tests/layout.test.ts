import { describe, expect, it } from 'vitest';
import { computeTubeLayout } from '../src/game/layout';
import type { TubeSize } from '../src/core/themes';

function overlaps(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
): boolean {
  return a.x < b.x + b.w - 0.01 && b.x < a.x + a.w - 0.01 && a.y < b.y + b.h - 0.01 && b.y < a.y + a.h - 0.01;
}

describe('adaptive tube layout', () => {
  const sizes: TubeSize[] = ['slim', 'medium', 'wide', 'adaptive'];
  it('fits every supported board without overlapping tubes', () => {
    for (const width of [320, 375, 430]) {
      for (const height of [420, 560, 700]) {
        for (const capacity of [4, 5, 6]) {
          for (let colorCount = 3; colorCount <= 16; colorCount++) {
            const vacant = colorCount <= 4 ? 1 : colorCount <= 12 ? 2 : 3;
            const tubeCount = colorCount + vacant;
            for (const tubeSize of sizes) {
              const layout = computeTubeLayout({ width, height, tubeCount, capacity, colorCount, tubeSize });
              expect(layout.positions, `${width}x${height} ${colorCount}/${capacity}/${tubeSize}`).toHaveLength(tubeCount);
              for (const pos of layout.positions) {
                expect(pos.x).toBeGreaterThanOrEqual(-0.5);
                expect(pos.y).toBeGreaterThanOrEqual(-0.5);
                expect(pos.x + pos.w).toBeLessThanOrEqual(width + 0.5);
                expect(pos.y + pos.h).toBeLessThanOrEqual(height + 0.5);
                expect(pos.w).toBeGreaterThan(3);
                expect(pos.h).toBeGreaterThan(3);
              }
              for (let i = 0; i < layout.positions.length; i++) {
                for (let j = i + 1; j < layout.positions.length; j++) {
                  expect(
                    overlaps(layout.positions[i], layout.positions[j]),
                    `${width}x${height} ${colorCount}/${capacity}/${tubeSize} tubes ${i},${j}`,
                  ).toBe(false);
                }
              }
            }
          }
        }
      }
    }
  });

  it('uses more rows for larger boards', () => {
    const small = computeTubeLayout({
      width: 375,
      height: 560,
      tubeCount: 4,
      capacity: 4,
      colorCount: 3,
      tubeSize: 'adaptive',
    });
    const large = computeTubeLayout({
      width: 375,
      height: 560,
      tubeCount: 19,
      capacity: 6,
      colorCount: 16,
      tubeSize: 'adaptive',
    });
    expect(small.rowCounts.length).toBeLessThan(large.rowCounts.length);
    expect(large.positions).toHaveLength(19);
  });
});
