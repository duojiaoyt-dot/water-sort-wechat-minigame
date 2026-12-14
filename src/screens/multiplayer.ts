import { createRandomSeed } from '../core/random';
import { DIFFICULTIES } from '../domain/difficulties';
import { decodeRoomCode, encodeRoomCode } from '../domain/room_code';
import { drawIcon } from '../render/icons';
import { fillRoundRect, roundRectPath, strokeRoundRect } from '../render/shapes';
import { drawText, drawWrappedText, ellipsize, measure, wrapText } from '../render/text';
import type { AppHost, Screen } from '../ui/app_host';
import {
  drawButton,
  drawChip,
  drawDivider,
  drawIconButton,
  drawSectionHeader,
  HitList,
  ScrollArea,
} from '../ui/components';

export class MultiplayerScreen implements Screen {
  readonly name = 'multiplayer';
  private hits = new HitList();
  private scroll = new ScrollArea();
  private difficulty = 'Easy';
  private seed = createRandomSeed();
  private codeInput = '';
  private focused = false;

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const headerTop = m.safeTop + 10;
    drawIconButton(ctx, theme, 18, headerTop, 40, 'back', { color: theme.text });
    drawText(ctx, app.t('challengeTitle'), m.width / 2, headerTop + 20, {
      size: 23,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: m.width - 140,
      uppercase: true,
    });

    const top = headerTop + 56;
    const bottom = m.height - m.safeBottom - 12;
    const contentX = 20;
    const contentW = m.width - 40;
    this.scroll.configure(top, bottom);
    this.scroll.setContent(596);
    this.hits.reset();
    const visible = (y: number, h: number): boolean => y + h >= top && y <= bottom;
    const addHit = (id: string, x: number, y: number, w: number, h: number, action: () => void): void => {
      if (visible(y, h)) this.hits.add(id, x, y, w, h, action);
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, m.width, bottom - top);
    ctx.clip();
    let y = top - this.scroll.offset + 4;

    const intro = wrapText(ctx, app.t('challengeIntro'), contentW, 12, 500, false);
    drawWrappedText(ctx, app.t('challengeIntro'), contentX, y, contentW, {
      size: 12,
      weight: 500,
      color: theme.subtext,
      lineHeight: 18,
      display: false,
    });
    y += intro.length * 18 + 14;

    drawSectionHeader(ctx, theme, contentX, y, contentW, app.t('createRoom'));
    y += 24;
    const chipGap = 8;
    const chipW = (contentW - chipGap * 2) / 3;
    const chipH = 36;
    DIFFICULTIES.forEach((difficulty, index) => {
      const col = index % 3;
      const row = Math.floor(index / 3);
      const cx = contentX + col * (chipW + chipGap);
      const cy = y + row * (chipH + chipGap);
      drawChip(
        ctx,
        theme,
        { x: cx, y: cy, w: chipW, h: chipH },
        app.t(difficulty.labelKey),
        this.difficulty === difficulty.id,
        11,
      );
      addHit(`mp-diff-${index}`, cx, cy, chipW, chipH, () => {
        this.difficulty = difficulty.id;
      });
    });
    y += 2 * (chipH + chipGap) + 6;

    const cardH = 82;
    fillRoundRect(ctx, contentX, y, contentW, cardH, 14, theme.surface);
    strokeRoundRect(ctx, contentX, y, contentW, cardH, 14, theme.border, 1);
    drawText(ctx, app.t('roomCode'), contentX + 16, y + 20, {
      size: 10,
      weight: 800,
      color: theme.subtext,
      maxWidth: 120,
      uppercase: true,
    });
    const code = encodeRoomCode(this.difficulty, this.seed);
    drawText(ctx, code, contentX + 16, y + 48, {
      size: 24,
      weight: 800,
      color: theme.text,
      maxWidth: contentW - 120,
    });
    drawIcon(ctx, 'refresh', contentX + contentW - 70, y + 25, 16, theme.text);
    drawIcon(ctx, 'copy', contentX + contentW - 34, y + 25, 16, theme.accent);
    addHit('mp-refresh', contentX + contentW - 84, y + 12, 40, 40, () => {
      this.seed = createRandomSeed();
    });
    addHit('mp-copy', contentX + contentW - 46, y + 12, 40, 40, async () => {
      const ok = await app.platform.setClipboardText(code);
      app.showToast(app.t(ok ? 'roomCodeCopied' : 'clipboardUnavailable'));
    });
    y += cardH + 12;

    drawButton(ctx, theme, { x: contentX, y, w: contentW, h: 46 }, app.t('playThisPuzzle'), {
      kind: 'primary',
      fontSize: 14,
      icon: 'play',
    });
    addHit('mp-play', contentX, y, contentW, 46, () => {
      app.platform.hideKeyboard();
      app.startRandom(this.difficulty, this.seed);
    });
    y += 62;

    drawDivider(ctx, contentX, y, contentW);
    y += 22;
    drawSectionHeader(ctx, theme, contentX, y, contentW, app.t('joinRoom'));
    y += 26;

    const inputH = 50;
    ctx.fillStyle = this.focused ? theme.surfaceRaised : theme.surface;
    roundRectPath(ctx, contentX, y, contentW, inputH, 13);
    ctx.fill();
    ctx.strokeStyle = this.focused ? theme.accent : theme.border;
    ctx.lineWidth = this.focused ? 1.4 : 1;
    ctx.stroke();
    const hint = app.t('enterCodeHint', { code });
    const value = this.codeInput.length > 0 ? this.codeInput : hint;
    drawText(ctx, ellipsize(ctx, value, contentW - 80, 14, 600, false), contentX + 14, y + 25, {
      size: 14,
      weight: 600,
      color: this.codeInput.length > 0 ? theme.text : theme.faint,
      maxWidth: contentW - 80,
      display: false,
    });
    drawIcon(ctx, 'paste', contentX + contentW - 32, y + 17, 16, theme.subtext);
    if (this.focused && Math.floor(app.platform.now() / 450) % 2 === 0) {
      const textW = this.codeInput.length > 0 ? measure(ctx, this.codeInput, 14, 600, false) : 0;
      ctx.fillStyle = theme.accent;
      ctx.fillRect(contentX + 14 + textW + 1, y + 17, 1.4, 18);
    }
    addHit('mp-input', contentX, y, contentW - 44, inputH, () => this.openKeyboard(app));
    addHit('mp-paste', contentX + contentW - 44, y, 40, inputH, async () => {
      const clipboard = await app.platform.getClipboardText();
      if (clipboard === null) {
        app.showToast(app.t('clipboardUnavailable'));
        return;
      }
      this.codeInput = clipboard.replace(/[^0-9-]/g, '').slice(0, 16);
      this.focused = false;
    });
    y += inputH + 10;

    drawButton(ctx, theme, { x: contentX, y, w: contentW, h: 46 }, app.t('joinPuzzle'), {
      kind: 'secondary',
      fontSize: 14,
      icon: 'user',
    });
    addHit('mp-join', contentX, y, contentW, 46, () => {
      const decoded = decodeRoomCode(this.codeInput);
      if (!decoded) {
        app.showToast(app.t('invalidRoomCode'));
        return;
      }
      app.platform.hideKeyboard();
      this.focused = false;
      app.startRandom(decoded.difficulty, decoded.seed);
    });
    y += 62;

    drawText(ctx, app.t('samePuzzleNote'), contentX, y, {
      size: 11,
      weight: 500,
      color: theme.faint,
      maxWidth: contentW,
      display: false,
    });
    drawText(ctx, app.t('roomCodeHint'), contentX, y + 20, {
      size: 10,
      weight: 500,
      color: theme.faint,
      maxWidth: contentW,
      display: false,
    });
    ctx.restore();

    // Fixed header hits are added last so they always win over scrolled content.
    this.hits.add('mp-back', 18, headerTop, 40, 40, () => {
      app.platform.hideKeyboard();
      app.back();
    });
  }

  private openKeyboard(app: AppHost): void {
    this.focused = true;
    app.platform.showKeyboard(
      { defaultValue: this.codeInput, maxLength: 16 },
      {
        input: (value) => {
          this.codeInput = value.replace(/[^0-9-]/g, '').slice(0, 16);
        },
        confirm: () => {
          app.platform.hideKeyboard();
          this.focused = false;
        },
        complete: () => {
          this.focused = false;
        },
      },
    );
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

  onHide(app: AppHost): void {
    app.platform.hideKeyboard();
  }
}
