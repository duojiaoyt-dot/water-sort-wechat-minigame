import { drawIcon } from '../render/icons';
import { fillRoundRect, strokeRoundRect } from '../render/shapes';
import { drawText, drawWrappedText, wrapText } from '../render/text';
import type { AppHost, Screen } from '../ui/app_host';
import { drawButton, drawIconButton, HitList, ScrollArea } from '../ui/components';

export class HowToPlayScreen implements Screen {
  readonly name = 'how-to-play';
  private hits = new HitList();
  private scroll = new ScrollArea();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const headerTop = m.safeTop + 10;
    drawIconButton(ctx, theme, 18, headerTop, 40, 'back', { color: theme.text });
    drawText(ctx, app.t('howToPlayTitle'), m.width / 2, headerTop + 20, {
      size: 23,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: m.width - 140,
      uppercase: true,
    });

    const top = headerTop + 56;
    const bottom = m.height - m.safeBottom - 78;
    const contentX = 20;
    const contentW = m.width - 40;
    const iconKinds: ('drop' | 'check' | 'star' | 'user')[] = ['drop', 'check', 'star', 'user'];
    const cards: { title: string; desc: string }[] = [
      { title: app.t('step1Title'), desc: app.t('step1Desc') },
      { title: app.t('step2Title'), desc: app.t('step2Desc') },
      { title: app.t('step3Title'), desc: app.t('step3Desc') },
      { title: app.t('step4Title'), desc: app.t('step4Desc') },
    ];

    const heights = cards.map((card) => {
      const lines = wrapText(ctx, card.desc, contentW - 100, 12, 500, false);
      return Math.max(104, 72 + lines.length * 18);
    });
    const contentHeight = heights.reduce((sum, height) => sum + height + 12, 0) + 8;
    this.scroll.configure(top, bottom);
    this.scroll.setContent(contentHeight);

    let y = top - this.scroll.offset + 4;
    this.hits.reset();
    this.hits.add('howto-back', 18, headerTop, 40, 40, () => app.back());

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, m.width, bottom - top);
    ctx.clip();

    cards.forEach((card, index) => {
      const cardH = heights[index];
      if (y + cardH > top - 2 && y < bottom + 2) {
        fillRoundRect(ctx, contentX, y, contentW, cardH, 16, theme.surface);
        strokeRoundRect(ctx, contentX, y, contentW, cardH, 16, theme.border, 1);
        ctx.save();
        ctx.shadowColor = theme.accentGlow;
        ctx.shadowBlur = 10;
        fillRoundRect(ctx, contentX + 16, y + 18, 42, 42, 11, theme.surfaceRaised);
        ctx.restore();
        strokeRoundRect(ctx, contentX + 16, y + 18, 42, 42, 11, theme.accentSoft, 1.2);
        drawIcon(ctx, iconKinds[index], contentX + 27, y + 29, 20, theme.accent);
        drawText(ctx, app.t('stepLabel', { step: index + 1 }), contentX + 72, y + 24, {
          size: 10,
          weight: 800,
          color: theme.accent,
          maxWidth: contentW - 90,
          uppercase: true,
        });
        drawText(ctx, card.title, contentX + 72, y + 44, {
          size: 17,
          weight: 800,
          color: theme.text,
          maxWidth: contentW - 90,
          uppercase: true,
        });
        drawWrappedText(ctx, card.desc, contentX + 72, y + 64, contentW - 90, {
          size: 12,
          weight: 500,
          color: theme.subtext,
          lineHeight: 18,
          display: false,
        });
      }
      y += cardH + 12;
    });

    ctx.restore();

    const buttonY = m.height - m.safeBottom - 64;
    drawButton(
      ctx,
      theme,
      { x: contentX, y: buttonY, w: contentW, h: 48 },
      app.t('gotIt'),
      { kind: 'primary', fontSize: 15 },
    );
    this.hits.add('howto-gotit', contentX, buttonY, contentW, 48, () => app.back());
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }

  onDragStart(_x: number, y: number): void {
    this.scroll.start(y);
  }

  onDragMove(_x: number, y: number): void {
    this.scroll.move(y);
  }

  onDragEnd(): void {
    this.scroll.end();
  }
}
