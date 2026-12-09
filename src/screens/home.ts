import { drawIcon } from '../render/icons';
import { fillRoundRect, strokeRoundRect } from '../render/shapes';
import { drawText, drawWrappedText } from '../render/text';
import type { AppHost, Screen } from '../ui/app_host';
import { drawButton, HitList, ScrollArea } from '../ui/components';
import { GameModesModal, ProfileModal } from './modals';
import { CustomizationScreen } from './customization';
import { HowToPlayScreen } from './how_to_play';
import { SettingsScreen } from './settings';
import { LevelSelectScreen } from './level_select';

export class HomeScreen implements Screen {
  readonly name = 'home';
  private hits = new HitList();
  private scroll = new ScrollArea();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const profile = app.storage.getActiveProfile();
    const progress = app.storage.getProgress();
    const saved = app.storage.getActiveGame();
    const buttonW = Math.min(338, m.width - 44);
    const buttonX = (m.width - buttonW) / 2;
    const top = m.safeTop + 12;
    const bottom = m.height - m.safeBottom - 10;
    const contentTop = top + 54;
    const contentHeight = 548;
    this.scroll.configure(contentTop, bottom);
    this.scroll.setContent(contentHeight);
    const baseY = contentTop - this.scroll.offset;

    // Profile chip.
    ctx.fillStyle = theme.surfaceRaised;
    const chipW = Math.min(190, 90 + profile.name.length * 12);
    fillRoundRect(ctx, 20, top, chipW, 40, 20, theme.surfaceRaised);
    strokeRoundRect(ctx, 20, top, chipW, 40, 20, 'rgba(255,255,255,0.08)', 1);
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.arc(40, top + 20, 14, 0, Math.PI * 2);
    ctx.fill();
    drawText(ctx, profile.avatarEmoji, 40, top + 20, { size: 15, align: 'center', display: false });
    drawText(ctx, profile.name, 58, top + 20, {
      size: 13,
      weight: 700,
      color: theme.text,
      maxWidth: chipW - 78,
      display: false,
    });
    drawIcon(ctx, 'chevronRight', 20 + chipW - 18, top + 14, 11, theme.subtext);

    // Decorative droplet emblem.
    ctx.fillStyle = theme.accentSoft;
    ctx.beginPath();
    ctx.arc(m.width - 40, top + 20, 20, 0, Math.PI * 2);
    ctx.fill();
    drawIcon(ctx, 'drop', m.width - 50, top + 10, 20, theme.accent);

    // Brand block.
    const titleSize = Math.min(56, m.width * 0.145);
    drawText(ctx, app.t('appTitle'), m.width / 2, baseY + 52, {
      size: titleSize,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: m.width - 32,
      uppercase: true,
    });
    const subtitleW = Math.min(buttonW, 300);
    drawWrappedText(
      ctx,
      app.t('homeSubtitle'),
      m.width / 2 - subtitleW / 2,
      baseY + 94,
      subtitleW,
      {
        size: 11,
        weight: 700,
        color: theme.subtext,
        align: 'center',
        lineHeight: 16,
        display: false,
      },
    );

    // Level pill.
    const pillLabel = app.t('levelPill', { level: progress.currentLevel });
    const pillW = Math.min(180, 56 + pillLabel.length * 8);
    const pillY = baseY + 140;
    fillRoundRect(ctx, m.width / 2 - pillW / 2, pillY, pillW, 38, 19, theme.accentSoft);
    strokeRoundRect(ctx, m.width / 2 - pillW / 2, pillY, pillW, 38, 19, 'rgba(255,255,255,0.12)', 1);
    drawText(ctx, pillLabel, m.width / 2, pillY + 20, {
      size: 13,
      weight: 800,
      color: theme.accent,
      align: 'center',
      maxWidth: pillW - 20,
    });

    // Main actions.
    const primaryY = baseY + 202;
    drawButton(
      ctx,
      theme,
      { x: buttonX, y: primaryY, w: buttonW, h: 52 },
      saved ? app.t('continueGame') : progress.currentLevel <= 1 ? app.t('startGame') : app.t('continueGame'),
      { kind: 'primary', fontSize: 17, icon: 'play', radius: 16 },
    );

    const secondary: { label: string; icon: 'star' | 'gear' | 'palette' | 'bulb'; action: () => void }[] = [
      { label: app.t('gameModes'), icon: 'star', action: () => app.showModal(new GameModesModal()) },
      {
        label: app.t('customization'),
        icon: 'palette',
        action: () => app.navigate(new CustomizationScreen()),
      },
      { label: app.t('howToPlay'), icon: 'bulb', action: () => app.navigate(new HowToPlayScreen()) },
      { label: app.t('settings'), icon: 'gear', action: () => app.navigate(new SettingsScreen()) },
    ];
    secondary.forEach((item, index) => {
      const by = primaryY + 64 + index * 58;
      drawButton(ctx, theme, { x: buttonX, y: by, w: buttonW, h: 48 }, item.label, {
        kind: 'secondary',
        icon: item.icon,
        fontSize: 15,
      });
    });

    drawText(ctx, app.t('offlineNotice'), m.width / 2, baseY + 500, {
      size: 10,
      weight: 700,
      color: theme.faint,
      align: 'center',
      maxWidth: m.width - 40,
      display: false,
    });

    this.hits.reset();
    this.hits.add('home-profile', 20, top, chipW, 40, () => app.showModal(new ProfileModal()));
    this.hits.add('home-primary', buttonX, primaryY, buttonW, 52, () => {
      if (saved) app.startSavedGame();
      else app.startLevel(progress.currentLevel);
    });
    secondary.forEach((item, index) => {
      const by = primaryY + 64 + index * 58;
      this.hits.add(`home-secondary-${index}`, buttonX, by, buttonW, 48, item.action);
    });
    // Level pill jumps to the level list.
    this.hits.add(
      'home-levels',
      m.width / 2 - pillW / 2,
      pillY,
      pillW,
      38,
      () => app.navigate(new LevelSelectScreen()),
    );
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

  onHide(app: AppHost): void {
    app.platform.hideKeyboard();
  }
}
