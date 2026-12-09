let displayFamily = 'BebasNeue';

export function setDisplayFontFamily(family: string | null): void {
  if (family && family.trim().length > 0) displayFamily = family.trim();
}

function fontStack(): string {
  return `"${displayFamily}", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Helvetica Neue", Arial, sans-serif`;
}

export interface TextOptions {
  size?: number;
  weight?: number | string;
  color?: string;
  align?: CanvasTextAlign;
  baseline?: CanvasTextBaseline;
  maxWidth?: number;
  display?: boolean;
  alpha?: number;
  uppercase?: boolean;
}

export function setFont(
  ctx: CanvasRenderingContext2D,
  size: number,
  weight: number | string = 600,
  display = true,
): void {
  ctx.font = `${weight} ${Math.max(1, size)}px ${display ? fontStack() : '"PingFang SC", "Helvetica Neue", Arial, sans-serif'}`;
}

export function measure(
  ctx: CanvasRenderingContext2D,
  text: string,
  size: number,
  weight: number | string = 600,
  display = true,
): number {
  setFont(ctx, size, weight, display);
  return ctx.measureText(text).width;
}

export function ellipsize(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  size: number,
  weight: number | string = 600,
  display = true,
): string {
  if (maxWidth <= 0) return '';
  setFont(ctx, size, weight, display);
  if (ctx.measureText(text).width <= maxWidth) return text;
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidate = `${text.slice(0, mid)}…`;
    if (ctx.measureText(candidate).width <= maxWidth) low = mid;
    else high = mid - 1;
  }
  return `${text.slice(0, low)}…`;
}

export function drawText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  options: TextOptions = {},
): number {
  const size = options.size ?? 14;
  const weight = options.weight ?? 600;
  const display = options.display ?? true;
  const value = options.uppercase ? text.toUpperCase() : text;
  setFont(ctx, size, weight, display);
  ctx.fillStyle = options.color ?? '#FFFFFF';
  ctx.textAlign = options.align ?? 'left';
  ctx.textBaseline = options.baseline ?? 'middle';
  const prevAlpha = ctx.globalAlpha;
  ctx.globalAlpha = prevAlpha * (options.alpha ?? 1);
  const drawValue = options.maxWidth
    ? ellipsize(ctx, value, options.maxWidth, size, weight, display)
    : value;
  ctx.fillText(drawValue, x, y);
  const width = ctx.measureText(drawValue).width;
  ctx.globalAlpha = prevAlpha;
  return width;
}

function tokenize(paragraph: string): string[] {
  return paragraph.match(/[A-Za-z0-9_@#%+.,'’:\-]+|\s+|./g) ?? [];
}

/** Word/CJK-aware line wrapping. Returns lines that fit `maxWidth`. */
export function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  size: number,
  weight: number | string = 500,
  display = true,
): string[] {
  setFont(ctx, size, weight, display);
  const lines: string[] = [];
  const paragraphs = text.split('\n');
  for (const paragraph of paragraphs) {
    if (paragraph.length === 0) {
      lines.push('');
      continue;
    }
    const tokens = tokenize(paragraph);
    let line = '';
    for (const token of tokens) {
      const candidate = line + token;
      if (line.length > 0 && ctx.measureText(candidate.trimEnd()).width > maxWidth) {
        lines.push(line.trimEnd());
        line = token.trimStart();
      } else {
        line = candidate;
      }
    }
    if (line.trimEnd().length > 0) lines.push(line.trimEnd());
  }
  return lines;
}

export function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  options: TextOptions & { lineHeight?: number } = {},
): number {
  const size = options.size ?? 13;
  const weight = options.weight ?? 500;
  const lines = wrapText(ctx, text, maxWidth, size, weight, options.display ?? true);
  const lineHeight = options.lineHeight ?? Math.round(size * 1.38);
  setFont(ctx, size, weight, options.display ?? true);
  ctx.fillStyle = options.color ?? '#8A8A99';
  const align = options.align ?? 'left';
  const drawX = align === 'center' ? x + maxWidth / 2 : align === 'right' ? x + maxWidth : x;
  ctx.textAlign = align;
  ctx.textBaseline = 'top';
  const prevAlpha = ctx.globalAlpha;
  ctx.globalAlpha = prevAlpha * (options.alpha ?? 1);
  let cursor = y;
  for (const line of lines) {
    ctx.fillText(line, drawX, cursor);
    cursor += lineHeight;
  }
  ctx.globalAlpha = prevAlpha;
  return cursor - y;
}

export function drawParagraph(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  size: number,
  color: string,
  weight: number | string = 500,
  lineHeight?: number,
): number {
  return drawWrappedText(ctx, text, x, y, maxWidth, {
    size,
    color,
    weight,
    lineHeight: lineHeight ?? Math.round(size * 1.4),
  });
}
