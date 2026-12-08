import { cssColor, isLight, parseHexColor } from '../core/colors';
import { topRunLength, tubeIsEmpty, tubeIsSolved, type Tube } from '../domain/tube';
import { drawWaterSymbol } from './symbols';

export interface TubeRenderOptions {
  tube: Tube;
  x: number;
  y: number;
  w: number;
  h: number;
  waterColors: string[];
  iconColors: string[];
  accent: string;
  selected?: boolean;
  hintSource?: boolean;
  hintTarget?: boolean;
  superHard?: boolean;
  frostSolved?: boolean;
  instant?: boolean;
  time: number;
  /** Positive while filling a target, negative while draining a source. */
  heightDelta?: number;
  deltaColor?: number;
  seed?: number;
  opacity?: number;
}

const HINT_SOURCE = '#FFB300';
const HINT_TARGET = '#4CAF50';

function tubePath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  inset = 0,
): void {
  const ix = x + inset;
  const iy = y + inset;
  const iw = Math.max(1, w - inset * 2);
  const ih = Math.max(1, h - inset * 2);
  const bottomR = iw / 2;
  const topR = Math.min(6, iw / 2);
  ctx.beginPath();
  ctx.moveTo(ix + topR, iy);
  ctx.lineTo(ix + iw - topR, iy);
  ctx.quadraticCurveTo(ix + iw, iy, ix + iw, iy + topR);
  ctx.lineTo(ix + iw, iy + ih - bottomR);
  ctx.arc(ix + iw / 2, iy + ih - bottomR, bottomR, 0, Math.PI);
  ctx.lineTo(ix, iy + topR);
  ctx.quadraticCurveTo(ix, iy, ix + topR, iy);
  ctx.closePath();
}

function colorForCell(
  tube: Tube,
  index: number,
  deltaColor: number | undefined,
): number {
  if (index < tube.colors.length) return tube.colors[index];
  return deltaColor ?? tube.colors[tube.colors.length - 1] ?? 0;
}

function isMaskedCell(tube: Tube, index: number, superHard: boolean): boolean {
  if (!superHard) return false;
  const run = topRunLength(tube);
  const topRunStart = tube.colors.length - run;
  return index < topRunStart;
}

function pseudoRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function renderTube(ctx: CanvasRenderingContext2D, options: TubeRenderOptions): void {
  const {
    tube,
    x,
    y,
    w,
    h,
    waterColors,
    iconColors,
    accent,
    selected = false,
    hintSource = false,
    hintTarget = false,
    superHard = false,
    frostSolved = false,
    instant = false,
    time,
    heightDelta = 0,
    deltaColor,
    seed = 1,
    opacity = 1,
  } = options;

  const bottomInset = 1.8;
  const bottom = h - 4;
  const segmentHeight = Math.max(1, (h - 12) / tube.capacity);
  const units = Math.max(0, Math.min(tube.capacity, tube.colors.length + heightDelta));
  const innerWidth = w - bottomInset * 2;

  ctx.save();
  ctx.globalAlpha *= opacity;

  // Glass body.
  ctx.fillStyle = 'rgba(12,12,17,0.86)';
  tubePath(ctx, x, y, w, h);
  ctx.fill();

  // Inner subtle glass tint.
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  tubePath(ctx, x, y, w, h, bottomInset);
  ctx.fill();

  ctx.save();
  tubePath(ctx, x, y, w, h, bottomInset);
  ctx.clip();

  // Liquid cells, bottom to top. `cellTop`/`cellBottom` are absolute canvas
  // coordinates; the local tube origin is y.
  if (units > 0.001) {
    const lastCell = Math.ceil(units) - 1;
    for (let i = 0; i <= lastCell; i++) {
      const fraction = Math.min(1, units - i);
      if (fraction <= 0.001) continue;
      const cellBottom = y + bottom - i * segmentHeight;
      const cellTop = cellBottom - segmentHeight * fraction;
      const slot = colorForCell(tube, i, deltaColor);
      const masked = isMaskedCell(tube, i, superHard);
      const baseHex = masked ? '#F2F5F8' : waterColors[slot] ?? '#FFFFFF';
      const base = parseHexColor(baseHex) ?? 0xffffff;
      const highlight = cssColor(base, 1);
      const light = cssColor(base, 1);

      ctx.beginPath();
      ctx.moveTo(x + bottomInset, cellBottom);
      ctx.lineTo(x + w - bottomInset, cellBottom);
      ctx.lineTo(x + w - bottomInset, cellTop);
      const isTopCell = i === lastCell;
      if (isTopCell && !instant) {
        const amplitude = selected ? 2.6 : 1.8;
        const steps = Math.max(6, Math.floor(innerWidth / 5));
        for (let s = steps; s >= 0; s--) {
          const t = s / steps;
          const px = x + bottomInset + innerWidth * t;
          const wave =
            Math.sin(t * Math.PI * 2 + time * 4.6) * amplitude +
            Math.cos(t * Math.PI * 4 - time * 2.1) * (amplitude * 0.35);
          ctx.lineTo(px, cellTop + wave);
        }
      } else {
        ctx.quadraticCurveTo(x + w / 2, cellTop + 2.4, x + bottomInset, cellTop);
      }
      ctx.closePath();

      const gradient = ctx.createLinearGradient(x, 0, x + w, 0);
      gradient.addColorStop(0, cssColor(base, 0.72));
      gradient.addColorStop(0.18, highlight);
      gradient.addColorStop(0.62, light);
      gradient.addColorStop(1, cssColor(base, 0.62));
      // Slight vertical shading without another expensive gradient.
      ctx.fillStyle = gradient;
      ctx.fill();

      // Subtle separation line between colours.
      if (!isTopCell) {
        ctx.strokeStyle = 'rgba(0,0,0,0.10)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + bottomInset, cellTop);
        ctx.quadraticCurveTo(x + w / 2, cellTop + 2.4, x + w - bottomInset, cellTop);
        ctx.stroke();
      }

      // Surface sheen.
      if (isTopCell) {
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x + bottomInset + 2, cellTop + 1);
        ctx.lineTo(x + w - bottomInset - 2, cellTop + 1);
        ctx.stroke();
      }
    }

    // Icons for fully visible cells.
    if (!(frostSolved && tubeIsSolved(tube))) {
      const fullCells = Math.floor(units + 0.0001);
      for (let i = 0; i < fullCells; i++) {
        if (isMaskedCell(tube, i, superHard)) continue;
        const slot = colorForCell(tube, i, deltaColor);
        const iconSize = Math.min(w * 0.52, segmentHeight * 0.5);
        if (iconSize < 5) continue;
        const cx = x + w / 2;
        const cy = y + bottom - (i + 0.5) * segmentHeight;
        const iconColor = iconColors[slot] ?? '#FFFFFF';
        const iconIsLight = isLight(parseHexColor(iconColor) ?? 0xffffff);
        ctx.fillStyle = iconIsLight ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.16)';
        ctx.beginPath();
        ctx.arc(cx, cy, iconSize * 0.64, 0, Math.PI * 2);
        ctx.fill();
        drawWaterSymbol(ctx, slot, cx, cy, iconSize, iconColor, 0.92);
      }
    }

    // Bubbles (deterministic).
    if (!instant) {
      const random = pseudoRandom(seed + tube.capacity * 7919 + tube.colors.length * 131);
      const liquidHeight = Math.min(tube.colors.length, units) * segmentHeight;
      const bubbleArea = Math.min(liquidHeight, units * segmentHeight);
      if (bubbleArea > 8) {
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        for (let i = 0; i < 5; i++) {
          const xr = random();
          const yr = random();
          const radius = 0.9 + random() * 1.7;
          const speed = 0.5 + random() * 0.9;
          const bx = x + bottomInset + xr * innerWidth + Math.sin(time * 1.8 + i * 1.7) * 1.2;
          const by = y + bottom - ((yr + time * 0.09 * speed) % 1) * bubbleArea;
          ctx.beginPath();
          ctx.arc(bx, by, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  }

  // Vertical sheen.
  const sheen = ctx.createLinearGradient(x + bottomInset, 0, x + bottomInset + w * 0.42, 0);
  sheen.addColorStop(0, 'rgba(255,255,255,0.20)');
  sheen.addColorStop(0.5, 'rgba(255,255,255,0.045)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(x + bottomInset, y + 4, w * 0.4, h - 10);
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  ctx.fillRect(x + w - bottomInset - 2.5, y + 5, 2.2, h - 12);

  if (frostSolved && tubeIsSolved(tube)) {
    renderFrost(ctx, x, y, w, h, seed);
  }

  ctx.restore();

  // Glow / border.
  const borderColor = selected ? accent : hintSource ? HINT_SOURCE : hintTarget ? HINT_TARGET : '#30303B';
  const pulsing = 0.5 + 0.5 * Math.sin(time * 5);
  ctx.save();
  if (selected || hintSource || hintTarget) {
    ctx.shadowColor = borderColor;
    ctx.shadowBlur = 10 + pulsing * 8;
  }
  ctx.strokeStyle = borderColor;
  ctx.lineWidth = selected || hintSource || hintTarget ? 2.4 : 1.6;
  tubePath(ctx, x, y, w, h);
  ctx.stroke();
  ctx.restore();

  // Inner edge highlight.
  ctx.strokeStyle = 'rgba(255,255,255,0.055)';
  ctx.lineWidth = 1;
  tubePath(ctx, x, y, w, h, 2.4);
  ctx.stroke();

  // Rim.
  const rimColor = selected ? accent : hintSource ? HINT_SOURCE : hintTarget ? HINT_TARGET : '#3C3C49';
  ctx.fillStyle = '#1B1B23';
  roundRect(ctx, x - 2, y - 3, w + 4, 6, 3);
  ctx.fill();
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = selected || hintSource || hintTarget ? 1.5 : 1;
  roundRect(ctx, x - 2, y - 3, w + 4, 6, 3);
  ctx.stroke();

  if (hintSource || hintTarget) {
    const color = hintSource ? HINT_SOURCE : HINT_TARGET;
    const pulse = Math.sin(time * 6) * 2;
    ctx.fillStyle = color;
    ctx.beginPath();
    if (hintSource) {
      ctx.moveTo(x + w / 2, y - 6 + pulse);
      ctx.lineTo(x + w / 2 - 5, y - 14 + pulse);
      ctx.lineTo(x + w / 2 + 5, y - 14 + pulse);
    } else {
      ctx.moveTo(x + w / 2, y - 16 - pulse);
      ctx.lineTo(x + w / 2 - 5, y - 8 - pulse);
      ctx.lineTo(x + w / 2 + 5, y - 8 - pulse);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function renderFrost(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  seed: number,
): void {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();

  const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
  gradient.addColorStop(0, 'rgba(224,247,250,0.30)');
  gradient.addColorStop(0.4, 'rgba(128,222,234,0.10)');
  gradient.addColorStop(1, 'rgba(178,235,242,0.24)');
  ctx.fillStyle = gradient;
  ctx.fillRect(x, y, w, h);

  const random = pseudoRandom(seed + 101);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 1;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    let cx = x + 4 + random() * (w - 8);
    let cy = y + 8 + random() * (h - 16);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const branches = 3 + Math.floor(random() * 3);
    for (let b = 0; b < branches; b++) {
      const angle = random() * Math.PI * 2;
      const len = 6 + random() * 10;
      cx = Math.max(x + 3, Math.min(x + w - 3, cx + Math.cos(angle) * len));
      cy = Math.max(y + 3, Math.min(y + h - 3, cy + Math.sin(angle) * len));
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (let i = 0; i < 5; i++) {
    const sx = x + 4 + random() * (w - 8);
    const sy = y + 4 + random() * (h - 8);
    const radius = 0.8 + random() * 1.4;
    ctx.beginPath();
    ctx.arc(sx, sy, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  const vignette = ctx.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * 0.18, x + w / 2, y + h / 2, Math.max(w, h) * 0.75);
  vignette.addColorStop(0, 'rgba(224,247,250,0)');
  vignette.addColorStop(1, 'rgba(128,222,234,0.42)');
  ctx.fillStyle = vignette;
  ctx.fillRect(x, y, w, h);
  ctx.restore();
}

/**
 * Mouth point for a tube rotated around its centre. Used by the pour animation
 * so the stream starts exactly at the rim.
 */
export function tubeMouthPoint(
  x: number,
  y: number,
  w: number,
  h: number,
  angle: number,
  liftX: number,
  liftY: number,
): { x: number; y: number } {
  const cx = x + w / 2 + liftX;
  const cy = y + h / 2 + liftY;
  const localX = 0;
  const localY = -h / 2;
  return {
    x: cx + localX * Math.cos(angle) - localY * Math.sin(angle),
    y: cy + localX * Math.sin(angle) + localY * Math.cos(angle),
  };
}

export function tubeHasLiquid(tube: Tube): boolean {
  return !tubeIsEmpty(tube);
}
