import { drawIcon, type IconName } from '../render/icons';
import { fillRoundRect, roundRectPath, strokeRoundRect } from '../render/shapes';
import { drawText, ellipsize, measure } from '../render/text';
import type { Rect } from './app_host';
import type { UiTheme } from './theme';

export interface HitArea extends Rect {
  id: string;
  action: () => void;
  disabled?: boolean;
}

export class HitList {
  private areas: HitArea[] = [];

  reset(): void {
    this.areas = [];
  }

  add(
    id: string,
    x: number,
    y: number,
    w: number,
    h: number,
    action: () => void,
    disabled = false,
  ): HitArea {
    const area = { id, x, y, w, h, action, disabled };
    this.areas.push(area);
    return area;
  }

  hit(x: number, y: number): HitArea | null {
    for (let i = this.areas.length - 1; i >= 0; i--) {
      const area = this.areas[i];
      if (x >= area.x && x <= area.x + area.w && y >= area.y && y <= area.y + area.h) {
        return area;
      }
    }
    return null;
  }

  tap(x: number, y: number): void {
    const area = this.hit(x, y);
    if (area && !area.disabled) area.action();
  }
}

export class ScrollArea {
  offset = 0;
  maxOffset = 0;
  active = false;
  moved = false;
  private startY = 0;
  private startOffset = 0;
  private top = 0;
  private bottom = 0;

  configure(top: number, bottom: number): void {
    this.top = top;
    this.bottom = bottom;
  }

  setContent(contentHeight: number): void {
    const viewport = Math.max(0, this.bottom - this.top);
    this.maxOffset = Math.max(0, contentHeight - viewport);
    this.offset = Math.max(0, Math.min(this.offset, this.maxOffset));
  }

  start(y: number): boolean {
    if (y < this.top || y > this.bottom) {
      this.active = false;
      return false;
    }
    this.active = true;
    this.moved = false;
    this.startY = y;
    this.startOffset = this.offset;
    return true;
  }

  move(y: number): void {
    if (!this.active) return;
    const next = Math.max(0, Math.min(this.maxOffset, this.startOffset - (y - this.startY)));
    if (Math.abs(next - this.offset) > 0.5) this.moved = true;
    this.offset = next;
  }

  end(): void {
    this.active = false;
  }
}

export function drawBackdrop(ctx: CanvasRenderingContext2D, width: number, height: number): void {
  ctx.fillStyle = 'rgba(4,4,8,0.66)';
  ctx.fillRect(0, 0, width, height);
}

export function drawPanel(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  rect: Rect,
  options: { radius?: number; elevated?: boolean; border?: string; fill?: string } = {},
): void {
  const radius = options.radius ?? 18;
  if (options.elevated) {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = options.fill ?? theme.card;
    roundRectPath(ctx, rect.x, rect.y, rect.w, rect.h, radius);
    ctx.fill();
    ctx.restore();
  } else {
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, options.fill ?? theme.surface);
  }
  strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, options.border ?? theme.border, 1);
}

export type ButtonKind = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonOptions {
  kind?: ButtonKind;
  fontSize?: number;
  icon?: IconName;
  disabled?: boolean;
  radius?: number;
  uppercase?: boolean;
}

export function drawButton(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  rect: Rect,
  label: string,
  options: ButtonOptions = {},
): void {
  const kind = options.kind ?? 'primary';
  const radius = options.radius ?? 14;
  const disabled = options.disabled ?? false;
  ctx.save();
  ctx.globalAlpha = disabled ? 0.38 : 1;

  if (kind === 'primary') {
    ctx.save();
    if (!disabled) {
      ctx.shadowColor = theme.accentGlow;
      ctx.shadowBlur = 14;
      ctx.shadowOffsetY = 4;
    }
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.accent);
    ctx.restore();
    strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, 'rgba(255,255,255,0.18)', 1);
  } else if (kind === 'danger') {
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.dangerSoft);
    strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, 'rgba(255,90,110,0.45)', 1);
  } else if (kind === 'secondary') {
    fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.surfaceRaised);
    strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, radius, theme.border, 1);
  }

  const color =
    kind === 'primary' ? theme.accentText : kind === 'danger' ? theme.danger : kind === 'ghost' ? theme.subtext : theme.text;
  const fontSize = options.fontSize ?? 15;
  const weight = kind === 'primary' ? 800 : 700;
  const iconSize = Math.min(18, rect.h * 0.42);
  let textX = rect.x + rect.w / 2;
  if (options.icon) {
    const textWidth = Math.min(
      rect.w - 32,
      measure(ctx, options.uppercase ? label.toUpperCase() : label, fontSize, weight, true),
    );
    const total = iconSize + 8 + textWidth;
    const start = rect.x + (rect.w - total) / 2;
    drawIcon(ctx, options.icon, start, rect.y + (rect.h - iconSize) / 2, iconSize, color);
    textX = start + iconSize + 8 + textWidth / 2;
  }
  drawText(ctx, label, textX, rect.y + rect.h / 2 + 1, {
    size: fontSize,
    weight,
    color,
    align: 'center',
    maxWidth: rect.w - 24,
    uppercase: options.uppercase ?? false,
  });
  ctx.restore();
}

export function drawIconButton(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  x: number,
  y: number,
  size: number,
  icon: IconName,
  options: { color?: string; bg?: string; border?: string; round?: boolean } = {},
): void {
  const round = options.round ?? true;
  if (round) {
    ctx.fillStyle = options.bg ?? theme.surfaceRaised;
    ctx.beginPath();
    ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = options.border ?? theme.border;
    ctx.lineWidth = 1;
    ctx.stroke();
  } else {
    fillRoundRect(ctx, x, y, size, size, 12, options.bg ?? theme.surfaceRaised);
    strokeRoundRect(ctx, x, y, size, size, 12, options.border ?? theme.border, 1);
  }
  const iconSize = size * 0.44;
  drawIcon(ctx, icon, x + (size - iconSize) / 2, y + (size - iconSize) / 2, iconSize, options.color ?? theme.text);
}

export function drawToggle(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  x: number,
  y: number,
  value: boolean,
  enabled = true,
): void {
  const w = 46;
  const h = 26;
  ctx.save();
  ctx.globalAlpha = enabled ? 1 : 0.35;
  fillRoundRect(ctx, x, y, w, h, h / 2, value ? theme.accentSoft : '#1E1E24');
  strokeRoundRect(ctx, x, y, w, h, h / 2, value ? theme.accent : '#3A3A46', 1.4);
  const knob = h - 8;
  const knobX = value ? x + w - knob - 4 : x + 4;
  ctx.save();
  if (value) {
    ctx.shadowColor = theme.accentGlow;
    ctx.shadowBlur = 6;
  }
  ctx.fillStyle = value ? theme.accent : '#8B8B98';
  ctx.beginPath();
  ctx.arc(knobX + knob / 2, y + h / 2, knob / 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.restore();
}

export function drawChip(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  rect: Rect,
  label: string,
  selected: boolean,
  fontSize = 13,
): void {
  fillRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2, selected ? theme.accent : theme.surfaceRaised);
  strokeRoundRect(ctx, rect.x, rect.y, rect.w, rect.h, rect.h / 2, selected ? theme.accent : theme.border, 1);
  drawText(ctx, label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1, {
    size: fontSize,
    weight: 700,
    color: selected ? theme.accentText : theme.text,
    align: 'center',
    maxWidth: rect.w - 14,
  });
}

export function drawSectionHeader(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  x: number,
  y: number,
  width: number,
  label: string,
  trailing?: string,
): number {
  drawText(ctx, label, x + 2, y, {
    size: 12,
    weight: 800,
    color: theme.subtext,
    maxWidth: width * 0.68,
    uppercase: true,
  });
  if (trailing) {
    drawText(ctx, trailing, x + width - 2, y, {
      size: 12,
      weight: 700,
      color: theme.accent,
      align: 'right',
      maxWidth: width * 0.3,
    });
  }
  return y + 20;
}

export function drawDivider(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  color = 'rgba(255,255,255,0.06)',
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, y + 0.5);
  ctx.lineTo(x + width, y + 0.5);
  ctx.stroke();
}

export function drawPill(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  color = theme.accent,
  fontSize = 12,
): void {
  fillRoundRect(ctx, x, y, w, h, h / 2, 'rgba(255,255,255,0.035)');
  strokeRoundRect(ctx, x, y, w, h, h / 2, color, 1);
  drawText(ctx, label, x + w / 2, y + h / 2 + 1, {
    size: fontSize,
    weight: 700,
    color,
    align: 'center',
    maxWidth: w - 12,
  });
}

export function drawStars(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  count: number,
  size: number,
  gap: number,
  activeColor: string,
  inactiveColor: string,
): void {
  const total = size * 3 + gap * 2;
  let x = cx - total / 2 + size / 2;
  for (let i = 0; i < 3; i++) {
    drawIcon(ctx, 'star', x - size / 2, cy - size / 2, size, i < count ? activeColor : inactiveColor);
    x += size + gap;
  }
}

export function drawScrollbar(
  ctx: CanvasRenderingContext2D,
  x: number,
  top: number,
  height: number,
  offset: number,
  maxOffset: number,
  viewportHeight: number,
  color = 'rgba(255,255,255,0.14)',
): void {
  if (maxOffset <= 0) return;
  const contentHeight = viewportHeight + maxOffset;
  const thumbHeight = Math.max(24, (viewportHeight / contentHeight) * height);
  const travel = height - thumbHeight;
  const thumbY = top + (offset / maxOffset) * travel;
  fillRoundRect(ctx, x, thumbY, 3, thumbHeight, 1.5, color);
}

export function drawLabelValue(
  ctx: CanvasRenderingContext2D,
  theme: UiTheme,
  x: number,
  y: number,
  width: number,
  label: string,
  value: string,
): void {
  drawText(ctx, label, x, y, { size: 12, weight: 700, color: theme.subtext, maxWidth: width * 0.7 });
  drawText(ctx, value, x + width, y, {
    size: 12,
    weight: 800,
    color: theme.accent,
    align: 'right',
    maxWidth: width * 0.5,
  });
  void ellipsize;
}
