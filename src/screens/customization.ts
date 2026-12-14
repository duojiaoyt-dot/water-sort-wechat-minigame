import { contrastIconColor, DEFAULT_WATER_COLORS, isLight, parseHexColor } from '../core/colors';
import { getTheme, THEMES } from '../core/themes';
import { drawIcon } from '../render/icons';
import { fillRoundRect, strokeRoundRect } from '../render/shapes';
import { drawText, drawWrappedText } from '../render/text';
import { drawWaterSymbol } from '../render/symbols';
import type { AppHost, Screen } from '../ui/app_host';
import {
  drawButton,
  drawChip,
  drawIconButton,
  drawSectionHeader,
  drawToggle,
  HitList,
  ScrollArea,
} from '../ui/components';
import { ColorEditorModal, JsonPaletteModal } from './modals';

export class CustomizationScreen implements Screen {
  readonly name = 'customization';
  private hits = new HitList();
  private scroll = new ScrollArea();
  private backgroundImage: HTMLImageElement | null = null;
  private backgroundPath: string | null = null;
  private loadingBackground = false;

  onShow(app: AppHost): void {
    void this.loadBackground(app);
  }

  private async loadBackground(app: AppHost): Promise<void> {
    if (this.loadingBackground) return;
    if (!app.platform.supportsCustomBackground()) return;
    const path = app.getSettings().customBackgroundPath;
    if (!path) {
      this.backgroundImage = null;
      this.backgroundPath = null;
      return;
    }
    if (path === this.backgroundPath && this.backgroundImage) return;
    this.loadingBackground = true;
    const image = await app.platform.loadImage(path);
    this.loadingBackground = false;
    this.backgroundImage = image;
    this.backgroundPath = image ? path : null;
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const settings = app.getSettings();
    const headerTop = m.safeTop + 10;
    drawIconButton(ctx, theme, 18, headerTop, 40, 'back', { color: theme.text });
    drawText(ctx, app.t('customizationTitle'), m.width / 2, headerTop + 20, {
      size: 23,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: m.width - 140,
      uppercase: true,
    });

    const top = headerTop + 56;
    const bottom = m.height - m.safeBottom - 12;
    const contentX = 18;
    const contentW = m.width - 36;
    // Album custom background upload is disabled to avoid unmoderated UGC images.
    const supportsBackground = false;
    const contentHeight = 840;
    this.scroll.configure(top, bottom);
    this.scroll.setContent(contentHeight);
    this.hits.reset();
    const visible = (y: number, h: number): boolean => y + h >= top && y <= bottom;
    const addHit = (id: string, x: number, y: number, w: number, h: number, action: () => void): void => {
      if (visible(y, h)) this.hits.add(id, x, y, w, h, action);
    };

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, m.width, bottom - top);
    ctx.clip();
    let y = top - this.scroll.offset + 6;

    // Theme palettes.
    drawSectionHeader(
      ctx,
      theme,
      contentX,
      y,
      contentW,
      app.t('themePalettes'),
      app.t(getTheme(settings.themePack).nameKey),
    );
    y += 24;
    const themeCols = 6;
    const themeGap = 8;
    const swatchCell = (contentW - themeGap * (themeCols - 1)) / themeCols;
    const swatchSize = Math.min(40, swatchCell - 6);
    THEMES.forEach((pack, index) => {
      const col = index % themeCols;
      const row = Math.floor(index / themeCols);
      const cx = contentX + col * (swatchCell + themeGap) + swatchCell / 2;
      const cy = y + row * 54 + swatchSize / 2 + 4;
      const active = settings.themePack === pack.id;
      const packAccent = parseHexColor(pack.accent) ?? 0x86ef4d;
      ctx.fillStyle = pack.bg;
      ctx.beginPath();
      ctx.arc(cx, cy, swatchSize / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = active ? pack.accent : 'rgba(255,255,255,0.14)';
      ctx.lineWidth = active ? 2.4 : 1;
      ctx.stroke();
      ctx.fillStyle = pack.accent;
      ctx.beginPath();
      ctx.arc(cx, cy, swatchSize * 0.25, 0, Math.PI * 2);
      ctx.fill();
      if (active) {
        drawIcon(
          ctx,
          'check',
          cx - 5,
          cy - 5,
          10,
          isLight(packAccent) ? '#000000' : '#FFFFFF',
        );
      }
      addHit(`theme-${index}`, cx - swatchCell / 2, cy - 24, swatchCell, 48, () => {
        app.storage.updateSettings({ themePack: pack.id });
        app.refreshTheme();
      });
    });
    const themeRows = Math.ceil(THEMES.length / themeCols);
    y += themeRows * 54 + 18;

    // Liquid colours.
    drawSectionHeader(ctx, theme, contentX, y, contentW, app.t('liquidColors'));
    const jsonW = 52;
    const resetW = 70;
    fillRoundRect(ctx, contentX + contentW - jsonW - resetW - 8, y - 10, jsonW, 22, 11, theme.surfaceRaised);
    drawText(ctx, app.t('jsonUpper'), contentX + contentW - jsonW - resetW - 8 + jsonW / 2, y + 1, {
      size: 9,
      weight: 800,
      color: theme.accent,
      align: 'center',
      maxWidth: jsonW - 6,
    });
    drawText(ctx, app.t('resetAll'), contentX + contentW, y + 1, {
      size: 9,
      weight: 700,
      color: theme.subtext,
      align: 'right',
      maxWidth: resetW,
      display: false,
    });
    addHit(
      'custom-json',
      contentX + contentW - jsonW - resetW - 8,
      y - 10,
      jsonW,
      22,
      () => app.showModal(new JsonPaletteModal(settings.waterColors)),
    );
    addHit('custom-reset', contentX + contentW - resetW - 4, y - 10, resetW, 22, () => {
      app.storage.updateSettings({
        waterColors: DEFAULT_WATER_COLORS.slice(),
        waterIconColors: DEFAULT_WATER_COLORS.map((hex) =>
          contrastIconColor(parseHexColor(hex) ?? 0xffffff),
        ),
      });
      app.showToast(app.t('colorsReset'));
    });
    y += 26;

    const colorCols = 4;
    const colorGap = 8;
    const colorCellW = (contentW - colorGap * (colorCols - 1)) / colorCols;
    const colorCellH = 76;
    settings.waterColors.forEach((hex, index) => {
      const col = index % colorCols;
      const row = Math.floor(index / colorCols);
      const cx = contentX + col * (colorCellW + colorGap);
      const cy = y + row * (colorCellH + colorGap);
      fillRoundRect(ctx, cx, cy, colorCellW, colorCellH, 12, theme.surface);
      strokeRoundRect(ctx, cx, cy, colorCellW, colorCellH, 12, theme.border, 1);
      const rgb = parseHexColor(hex) ?? 0xffffff;
      ctx.fillStyle = hex;
      ctx.beginPath();
      ctx.arc(cx + colorCellW / 2, cy + 27, 17, 0, Math.PI * 2);
      ctx.fill();
      drawWaterSymbol(
        ctx,
        index,
        cx + colorCellW / 2,
        cy + 27,
        15,
        settings.waterIconColors[index] ?? contrastIconColor(rgb),
        0.92,
      );
      drawText(ctx, hex, cx + colorCellW / 2, cy + 56, {
        size: 9,
        weight: 600,
        color: theme.subtext,
        align: 'center',
        maxWidth: colorCellW - 6,
        display: false,
      });
      addHit(`liquid-${index}`, cx, cy, colorCellW, colorCellH, () => {
        app.showModal(
          new ColorEditorModal(
            index,
            settings.waterColors[index],
            settings.waterIconColors[index] ?? contrastIconColor(rgb),
          ),
        );
      });
    });
    y += 4 * (colorCellH + colorGap) + 10;

    // Visuals.
    drawSectionHeader(ctx, theme, contentX, y, contentW, app.t('visuals'));
    y += 24;
    const frostH = 76;
    fillRoundRect(ctx, contentX, y, contentW, frostH, 14, theme.surface);
    strokeRoundRect(ctx, contentX, y, contentW, frostH, 14, theme.border, 1);
    drawIcon(ctx, 'drop', contentX + 18, y + 24, 20, '#7FE7EE');
    drawText(ctx, app.t('frostTitle'), contentX + 48, y + 25, {
      size: 14,
      weight: 800,
      color: theme.text,
      maxWidth: contentW - 120,
    });
    drawWrappedText(ctx, app.t('frostDesc'), contentX + 48, y + 43, contentW - 128, {
      size: 11,
      weight: 500,
      color: theme.subtext,
      lineHeight: 14,
      display: false,
    });
    drawToggle(ctx, theme, contentX + contentW - 62, y + 24, settings.blurSolvedTubesEnabled, true);
    addHit('custom-frost', contentX, y, contentW, frostH, () => {
      app.storage.updateSettings({ blurSolvedTubesEnabled: !settings.blurSolvedTubesEnabled });
    });
    y += frostH + 10;

    const tubeH = 92;
    fillRoundRect(ctx, contentX, y, contentW, tubeH, 14, theme.surface);
    strokeRoundRect(ctx, contentX, y, contentW, tubeH, 14, theme.border, 1);
    drawIcon(ctx, 'gear', contentX + 18, y + 20, 20, theme.accent);
    drawText(ctx, app.t('tubeThicknessTitle'), contentX + 48, y + 21, {
      size: 14,
      weight: 800,
      color: theme.text,
      maxWidth: contentW - 70,
    });
    drawText(ctx, app.t('tubeThicknessDesc'), contentX + 48, y + 39, {
      size: 11,
      weight: 500,
      color: theme.subtext,
      maxWidth: contentW - 70,
      display: false,
    });
    const sizes: { key: 'slim' | 'medium' | 'wide' | 'adaptive'; label: string }[] = [
      { key: 'slim', label: app.t('tubeSlim') },
      { key: 'medium', label: app.t('tubeMedium') },
      { key: 'wide', label: app.t('tubeWide') },
      { key: 'adaptive', label: app.t('tubeAdaptive') },
    ];
    const segGap = 6;
    const segW = (contentW - 24 - segGap * 3) / 4;
    sizes.forEach((size, index) => {
      const sx = contentX + 12 + index * (segW + segGap);
      const sy = y + 56;
      drawChip(ctx, theme, { x: sx, y: sy, w: segW, h: 26 }, size.label, settings.tubeSize === size.key, 9);
      addHit(`tube-size-${size.key}`, sx, sy, segW, 26, () => {
        app.storage.updateSettings({ tubeSize: size.key });
      });
    });
    y += tubeH + 10;

    if (supportsBackground) {
      const bgH = this.backgroundImage ? 152 : 124;
      fillRoundRect(ctx, contentX, y, contentW, bgH, 14, theme.surface);
      strokeRoundRect(ctx, contentX, y, contentW, bgH, 14, theme.border, 1);
      drawIcon(ctx, 'image', contentX + 18, y + 20, 20, '#EE86B8');
      drawText(ctx, app.t('customBackgroundTitle'), contentX + 48, y + 21, {
        size: 14,
        weight: 800,
        color: theme.text,
        maxWidth: contentW - 70,
      });
      drawText(ctx, app.t('customBackgroundDesc'), contentX + 48, y + 39, {
        size: 11,
        weight: 500,
        color: theme.subtext,
        maxWidth: contentW - 70,
        display: false,
      });
      if (this.backgroundImage) {
        this.drawCover(ctx, this.backgroundImage, contentX + 12, y + 54, contentW - 24, 52);
      }
      const btnY = y + bgH - 48;
      const hasImage = !!settings.customBackgroundPath;
      const removeW = hasImage ? 92 : 0;
      drawButton(
        ctx,
        theme,
        { x: contentX + 12, y: btnY, w: contentW - 24 - removeW - (hasImage ? 8 : 0), h: 36 },
        app.t('chooseImage'),
        { kind: 'secondary', fontSize: 12, icon: 'image' },
      );
      addHit(
        'custom-bg-choose',
        contentX + 12,
        btnY,
        contentW - 24 - removeW - (hasImage ? 8 : 0),
        36,
        () => {
          void this.chooseBackground(app);
        },
      );
      if (hasImage) {
        drawButton(
          ctx,
          theme,
          { x: contentX + contentW - 12 - removeW, y: btnY, w: removeW, h: 36 },
          app.t('removeImage'),
          { kind: 'danger', fontSize: 11 },
        );
        addHit('custom-bg-remove', contentX + contentW - 12 - removeW, btnY, removeW, 36, () => {
          app.platform.removeBackgroundFile(settings.customBackgroundPath);
          app.storage.updateSettings({ customBackgroundPath: null });
          this.backgroundImage = null;
          this.backgroundPath = null;
          app.showToast(app.t('imageRemoved'));
        });
      }
      y += bgH + 10;
    }

    ctx.restore();

    this.hits.add('custom-back', 18, headerTop, 40, 40, () => app.back());
  }

  private async chooseBackground(app: AppHost): Promise<void> {
    const path = await app.platform.chooseBackgroundImage();
    if (!path) return;
    const settings = app.getSettings();
    if (settings.customBackgroundPath) app.platform.removeBackgroundFile(settings.customBackgroundPath);
    app.storage.updateSettings({ customBackgroundPath: path });
    const image = await app.platform.loadImage(path);
    this.backgroundImage = image;
    this.backgroundPath = image ? path : null;
    app.showToast(app.t(image ? 'imageSet' : 'imageUnavailable'));
  }

  private drawCover(
    ctx: CanvasRenderingContext2D,
    image: HTMLImageElement,
    x: number,
    y: number,
    w: number,
    h: number,
  ): void {
    const iw = image.width || w;
    const ih = image.height || h;
    const scale = Math.max(w / iw, h / ih);
    const sw = w / scale;
    const sh = h / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    try {
      ctx.drawImage(image, sx, sy, sw, sh, x, y, w, h);
    } catch {
      // Broken image file: leave the placeholder.
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      ctx.fillRect(x, y, w, h);
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x, y, w, h);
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
