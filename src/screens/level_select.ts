import { drawIcon } from '../render/icons';
import { fillRoundRect, strokeRoundRect } from '../render/shapes';
import { drawText } from '../render/text';
import type { AppHost, Screen } from '../ui/app_host';
import { drawIconButton, drawStars, HitList, ScrollArea } from '../ui/components';

export class LevelSelectScreen implements Screen {
  readonly name = 'level-select';
  private hits = new HitList();
  private scroll = new ScrollArea();
  private pendingScroll = true;

  onShow(): void {
    this.pendingScroll = true;
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const progress = app.storage.getProgress();
    const stars = app.storage.getAllStars();
    const currentLevel = progress.currentLevel;
    const highest = progress.highestLevelCompleted;
    const totalLevels = currentLevel + 10;

    const headerTop = m.safeTop + 10;
    drawIconButton(ctx, theme, 18, headerTop, 40, 'back', { color: theme.text });
    drawText(ctx, app.t('levelsTitle'), m.width / 2, headerTop + 20, {
      size: 24,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: m.width - 140,
      uppercase: true,
    });
    drawText(
      ctx,
      app.t('levelPill', { level: currentLevel }),
      m.width - 18,
      headerTop + 20,
      {
        size: 11,
        weight: 700,
        color: theme.accent,
        align: 'right',
        maxWidth: 90,
      },
    );

    const padding = 18;
    const gap = 11;
    const cardSize = Math.max(48, (m.width - padding * 2 - gap * 3) / 4);
    const step = cardSize + gap;
    const gridTop = headerTop + 56;
    const bottom = m.height - m.safeBottom - 12;
    const rows = Math.ceil(totalLevels / 4);
    const contentHeight = rows * step - gap + 10;
    this.scroll.configure(gridTop, bottom);
    this.scroll.setContent(contentHeight);
    if (this.pendingScroll) {
      const currentRow = Math.floor((currentLevel - 1) / 4);
      this.scroll.offset = Math.max(0, Math.min(this.scroll.maxOffset, currentRow * step - 6));
      this.pendingScroll = false;
    }

    const firstRow = Math.max(0, Math.floor(this.scroll.offset / step) - 1);
    const lastRow = Math.min(rows - 1, Math.ceil((this.scroll.offset + (bottom - gridTop)) / step) + 1);
    this.hits.reset();
    this.hits.add('level-back', 18, headerTop, 40, 40, () => app.back());

    for (let row = firstRow; row <= lastRow; row++) {
      for (let col = 0; col < 4; col++) {
        const level = row * 4 + col + 1;
        if (level > totalLevels) break;
        const x = padding + col * step;
        const y = gridTop + row * step - this.scroll.offset;
        if (y + cardSize < gridTop - 2 || y > bottom + 2) continue;
        const isCompleted = level <= highest;
        const isCurrent = level === currentLevel;
        const isLocked = level > currentLevel;
        const cardX = x;
        const cardY = y;
        const cardW = cardSize;
        const cardH = cardSize;

        if (isCurrent) {
          ctx.save();
          ctx.shadowColor = theme.accentGlow;
          ctx.shadowBlur = 12;
          fillRoundRect(ctx, cardX, cardY, cardW, cardH, 12, theme.surfaceSolid);
          ctx.restore();
        } else {
          fillRoundRect(
            ctx,
            cardX,
            cardY,
            cardW,
            cardH,
            12,
            isLocked ? 'rgba(20,20,26,0.7)' : theme.surface,
          );
        }
        strokeRoundRect(
          ctx,
          cardX,
          cardY,
          cardW,
          cardH,
          12,
          isCurrent ? theme.accent : isCompleted ? 'rgba(134,239,77,0.28)' : theme.border,
          isCurrent ? 1.8 : 1,
        );

        if (isLocked) {
          drawIcon(ctx, 'lock', cardX + cardW / 2 - 9, cardY + cardH / 2 - 9, 18, theme.faint);
        } else {
          const numberSize = isCurrent ? 25 : 20;
          drawText(ctx, String(level), cardX + cardW / 2, cardY + cardH / 2 - (isCompleted ? 8 : 0), {
            size: numberSize,
            weight: 800,
            color: isCurrent ? theme.accent : isCompleted ? theme.text : theme.subtext,
            align: 'center',
            maxWidth: cardW - 8,
          });
          if (isCompleted) {
            const starCount = stars[String(level)] ?? 3;
            drawStars(
              ctx,
              cardX + cardW / 2,
              cardY + cardH - 18,
              3,
              9,
              1,
              'rgba(255,255,255,0.35)',
              'rgba(255,255,255,0.12)',
            );
            drawStars(
              ctx,
              cardX + cardW / 2,
              cardY + cardH - 18,
              starCount,
              9,
              1,
              theme.accent,
              'rgba(255,255,255,0.12)',
            );
          }
        }

        if (!isLocked) {
          this.hits.add(`level-${level}`, cardX, cardY, cardW, cardH, () => app.startLevel(level));
        }
      }
    }

  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }

  onDragStart(x: number, y: number): void {
    void x;
    this.scroll.start(y);
  }

  onDragMove(_x: number, y: number): void {
    this.scroll.move(y);
  }

  onDragEnd(): void {
    this.scroll.end();
  }
}
