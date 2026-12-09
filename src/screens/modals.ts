import {
  contrastIconColor,
  cssColor,
  DEFAULT_WATER_COLORS,
  hslToRgb,
  normalizeHex,
  parseHexColor,
  rgbToHsl,
  toHex,
  type Hsl,
} from '../core/colors';
import { DIFFICULTIES, getDifficulty } from '../domain/difficulties';
import { createRandomSeed } from '../core/random';
import { drawIcon, type IconName } from '../render/icons';
import { fillRoundRect, roundRectPath, strokeRoundRect } from '../render/shapes';
import { drawText, drawWrappedText, ellipsize, measure, wrapText } from '../render/text';
import { drawWaterSymbol } from '../render/symbols';
import type { AppHost, Modal } from '../ui/app_host';
import {
  drawButton,
  drawDivider,
  drawPanel,
  HitList,
  ScrollArea,
  type ButtonKind,
} from '../ui/components';
import type { UserProfile } from '../storage/storage_repository';
import { LevelSelectScreen } from './level_select';
import { MultiplayerScreen } from './multiplayer';

export interface DialogButtonSpec {
  label: string;
  kind?: ButtonKind;
  onClick?: () => void;
  keepOpen?: boolean;
}

export class DialogModal implements Modal {
  readonly name = 'dialog';
  private readonly title: string;
  private readonly message: string;
  private readonly icon?: IconName;
  private readonly iconColor?: string;
  private readonly buttons: DialogButtonSpec[];
  private readonly extraHeight: number;
  private readonly renderExtra?: (
    ctx: CanvasRenderingContext2D,
    app: AppHost,
    x: number,
    y: number,
    width: number,
  ) => void;
  private hits = new HitList();

  constructor(options: {
    title: string;
    message?: string;
    icon?: IconName;
    iconColor?: string;
    buttons?: DialogButtonSpec[];
    extraHeight?: number;
    renderExtra?: (ctx: CanvasRenderingContext2D, app: AppHost, x: number, y: number, width: number) => void;
  }) {
    this.title = options.title;
    this.message = options.message ?? '';
    this.icon = options.icon;
    this.iconColor = options.iconColor;
    this.buttons = options.buttons ?? [{ label: 'OK', kind: 'primary' }];
    this.extraHeight = options.extraHeight ?? 0;
    this.renderExtra = options.renderExtra;
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const metrics = app.platform.metrics;
    const panelW = Math.min(342, metrics.width - 36);
    const padding = 22;
    const messageWidth = panelW - padding * 2;
    const lines = this.message
      ? wrapText(ctx, this.message, messageWidth, 13, 500, false)
      : [];
    const iconH = this.icon ? 58 : 0;
    const panelH =
      padding +
      iconH +
      (this.icon ? 12 : 0) +
      30 +
      (lines.length > 0 ? lines.length * 19 + 8 : 0) +
      this.extraHeight +
      (this.extraHeight > 0 ? 10 : 0) +
      this.buttons.length * 46 +
      Math.max(0, this.buttons.length - 1) * 10 +
      padding;
    const x = (metrics.width - panelW) / 2;
    const y = Math.max(metrics.safeTop + 12, (metrics.height - panelH) / 2);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });

    let cursor = y + padding;
    if (this.icon) {
      ctx.fillStyle = cssColor(parseHexColor(this.iconColor ?? app.theme.accent) ?? 0x86ef4d, 0.12);
      ctx.beginPath();
      ctx.arc(x + panelW / 2, cursor + 23, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = cssColor(parseHexColor(this.iconColor ?? app.theme.accent) ?? 0x86ef4d, 0.35);
      ctx.lineWidth = 1.2;
      ctx.stroke();
      drawIcon(
        ctx,
        this.icon,
        x + panelW / 2 - 11,
        cursor + 12,
        22,
        this.iconColor ?? app.theme.accent,
      );
      cursor += iconH + 12;
    }

    drawText(ctx, this.title, x + panelW / 2, cursor + 14, {
      size: 21,
      weight: 900,
      color: app.theme.text,
      align: 'center',
      maxWidth: panelW - 30,
      uppercase: true,
    });
    cursor += 30;

    if (lines.length > 0) {
      drawWrappedText(ctx, this.message, x + padding, cursor, messageWidth, {
        size: 13,
        weight: 500,
        color: app.theme.subtext,
        align: 'center',
        lineHeight: 19,
        display: false,
      });
      cursor += lines.length * 19 + 8;
    }

    if (this.renderExtra) {
      this.renderExtra(ctx, app, x + padding, cursor, panelW - padding * 2);
      cursor += this.extraHeight + 10;
    }

    this.hits.reset();
    const buttonW = panelW - padding * 2;
    this.buttons.forEach((button, index) => {
      const by = cursor + index * 56;
      drawButton(
        ctx,
        app.theme,
        { x: x + padding, y: by, w: buttonW, h: 46 },
        button.label,
        { kind: button.kind ?? (index === 0 ? 'primary' : 'secondary') },
      );
      this.hits.add(`dialog-${index}`, x + padding, by, buttonW, 46, () => {
        if (!button.keepOpen) app.closeModal();
        button.onClick?.();
      });
    });
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }
}

export class GameModesModal implements Modal {
  readonly name = 'game-modes';
  private hits = new HitList();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const panelW = Math.min(336, m.width - 36);
    const buttons: { label: string; icon: IconName; action: () => void }[] = [
      {
        label: app.t('selectLevel'),
        icon: 'play',
        action: () => app.navigate(new LevelSelectScreen()),
      },
      {
        label: app.t('randomPuzzle'),
        icon: 'refresh',
        action: () => app.openRandomDifficulty(),
      },
      {
        label: app.t('challengeMode'),
        icon: 'user',
        action: () => app.navigate(new MultiplayerScreen()),
      },
    ];
    const panelH = 72 + buttons.length * 56 + 52;
    const x = (m.width - panelW) / 2;
    const y = Math.max(m.safeTop + 24, (m.height - panelH) / 2);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
    drawText(ctx, app.t('gameModesTitle'), x + panelW / 2, y + 36, {
      size: 22,
      weight: 900,
      color: app.theme.text,
      align: 'center',
      uppercase: true,
    });
    this.hits.reset();
    buttons.forEach((button, index) => {
      const by = y + 64 + index * 56;
      drawButton(ctx, app.theme, { x: x + 20, y: by, w: panelW - 40, h: 46 }, button.label, {
        kind: 'secondary',
        icon: button.icon,
      });
      this.hits.add(`mode-${index}`, x + 20, by, panelW - 40, 46, () => {
        app.closeModal();
        button.action();
      });
    });
    drawButton(ctx, app.theme, { x: x + 20, y: y + panelH - 52, w: panelW - 40, h: 36 }, app.t('cancel'), {
      kind: 'ghost',
      fontSize: 13,
    });
    this.hits.add('mode-cancel', x + 20, y + panelH - 52, panelW - 40, 36, () => app.closeModal());
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }
}

export class RandomDifficultyModal implements Modal {
  readonly name = 'random-difficulty';
  private hits = new HitList();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const panelW = Math.min(340, m.width - 36);
    const rowH = 60;
    const panelH = 92 + DIFFICULTIES.length * (rowH + 8) + 38;
    const x = (m.width - panelW) / 2;
    const y = Math.max(m.safeTop + 16, (m.height - panelH) / 2);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
    drawText(ctx, app.t('randomDifficultyTitle'), x + 20, y + 34, {
      size: 21,
      weight: 900,
      color: app.theme.text,
      maxWidth: panelW - 40,
      uppercase: true,
    });
    drawText(ctx, app.t('randomSubtitle'), x + 20, y + 60, {
      size: 12,
      weight: 500,
      color: app.theme.subtext,
      maxWidth: panelW - 40,
      display: false,
    });

    this.hits.reset();
    DIFFICULTIES.forEach((difficulty, index) => {
      const ry = y + 82 + index * (rowH + 8);
      fillRoundRect(ctx, x + 16, ry, panelW - 32, rowH, 14, app.theme.surfaceRaised);
      strokeRoundRect(ctx, x + 16, ry, panelW - 32, rowH, 14, app.theme.border, 1);
      drawText(ctx, app.t(difficulty.labelKey), x + 32, ry + 22, {
        size: 16,
        weight: 800,
        color: app.theme.text,
        uppercase: true,
      });
      drawText(
        ctx,
        app.t('colorCapacity', { colors: difficulty.colorCount, capacity: difficulty.capacity }),
        x + 32,
        ry + 42,
        { size: 11, weight: 500, color: app.theme.subtext, display: false },
      );
      drawIcon(ctx, 'chevronRight', x + panelW - 42, ry + rowH / 2 - 7, 14, app.theme.accent);
      this.hits.add(`diff-${index}`, x + 16, ry, panelW - 32, rowH, () => {
        app.closeModal();
        app.startRandom(difficulty.id, createRandomSeed());
      });
    });
    drawButton(ctx, app.theme, { x: x + 16, y: y + panelH - 44, w: panelW - 32, h: 32 }, app.t('cancel'), {
      kind: 'ghost',
      fontSize: 13,
    });
    this.hits.add('diff-cancel', x + 16, y + panelH - 44, panelW - 32, 32, () => app.closeModal());
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }
}

export class LanguageModal implements Modal {
  readonly name = 'language';
  private hits = new HitList();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const panelW = Math.min(320, m.width - 40);
    const panelH = 96 + 3 * 52;
    const x = (m.width - panelW) / 2;
    const y = (m.height - panelH) / 2;
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 18 });
    drawText(ctx, app.t('chooseLanguage'), x + panelW / 2, y + 34, {
      size: 20,
      weight: 900,
      align: 'center',
      color: app.theme.text,
      uppercase: true,
    });
    this.hits.reset();
    const options: { code: 'zh' | 'en' | 'de'; label: string }[] = [
      { code: 'zh', label: app.t('localeZh') },
      { code: 'en', label: app.t('localeEn') },
      { code: 'de', label: app.t('localeDe') },
    ];
    const current = app.locale;
    options.forEach((option, index) => {
      const ry = y + 70 + index * 52;
      fillRoundRect(ctx, x + 16, ry, panelW - 32, 44, 12, current === option.code ? app.theme.accentSoft : app.theme.surfaceRaised);
      strokeRoundRect(
        ctx,
        x + 16,
        ry,
        panelW - 32,
        44,
        12,
        current === option.code ? app.theme.accent : app.theme.border,
        current === option.code ? 1.4 : 1,
      );
      drawText(ctx, option.label, x + 32, ry + 22, {
        size: 15,
        weight: 700,
        color: current === option.code ? app.theme.accent : app.theme.text,
        maxWidth: panelW - 80,
      });
      if (current === option.code) {
        drawIcon(ctx, 'check', x + panelW - 44, ry + 14, 16, app.theme.accent);
      }
      this.hits.add(`lang-${option.code}`, x + 16, ry, panelW - 32, 44, () => {
        app.storage.updateSettings({ locale: option.code });
        app.refreshTheme();
        app.closeModal();
        app.showToast(app.t('languageChanged'));
      });
    });
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }
}

const AVATAR_EMOJIS = ['🧪', '🧬', '💧', '🎨', '🔮', '🌟', '🔥', '🏆', '👾', '🚀'];

export class ProfileModal implements Modal {
  readonly name = 'profiles';
  private hits = new HitList();
  private scroll = new ScrollArea();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const profiles = app.storage.getProfiles();
    const activeId = app.storage.getActiveProfile().id;
    const panelW = Math.min(342, m.width - 36);
    const visibleRows = Math.min(4, Math.max(1, profiles.length));
    const listH = visibleRows * 58;
    const panelH = 84 + listH + 116;
    const x = (m.width - panelW) / 2;
    const y = Math.max(m.safeTop + 18, (m.height - panelH) / 2);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
    drawText(ctx, app.t('selectProfileTitle'), x + panelW / 2, y + 34, {
      size: 21,
      weight: 900,
      color: app.theme.text,
      align: 'center',
      uppercase: true,
    });

    const viewportTop = y + 56;
    const viewportBottom = viewportTop + listH;
    this.scroll.configure(viewportTop, viewportBottom);
    this.scroll.setContent(profiles.length * 58);
    this.hits.reset();

    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 12, viewportTop, panelW - 24, listH);
    ctx.clip();
    profiles.forEach((profile, index) => {
      const rowY = viewportTop + index * 58 - this.scroll.offset;
      if (rowY + 52 < viewportTop || rowY > viewportBottom) return;
      const isActive = profile.id === activeId;
      fillRoundRect(
        ctx,
        x + 14,
        rowY,
        panelW - 28,
        52,
        12,
        isActive ? app.theme.accentSoft : app.theme.surfaceRaised,
      );
      strokeRoundRect(
        ctx,
        x + 14,
        rowY,
        panelW - 28,
        52,
        12,
        isActive ? app.theme.accent : app.theme.border,
        isActive ? 1.4 : 1,
      );
      ctx.fillStyle = 'rgba(0,0,0,0.2)';
      ctx.beginPath();
      ctx.arc(x + 40, rowY + 26, 17, 0, Math.PI * 2);
      ctx.fill();
      drawText(ctx, profile.avatarEmoji, x + 40, rowY + 26, { size: 18, align: 'center', display: false });
      drawText(ctx, profile.name, x + 64, rowY + 22, {
        size: 14,
        weight: 700,
        color: app.theme.text,
        maxWidth: panelW - 170,
      });
      drawText(ctx, isActive ? app.t('profileActive') : '', x + 64, rowY + 38, {
        size: 10,
        weight: 500,
        color: isActive ? app.theme.accent : app.theme.subtext,
        maxWidth: panelW - 170,
        display: false,
      });
      const editX = x + panelW - 82;
      const deleteX = x + panelW - 48;
      drawIcon(ctx, 'edit', editX, rowY + 17, 16, app.theme.subtext);
      drawIcon(ctx, 'trash', deleteX, rowY + 17, 16, profiles.length > 1 ? app.theme.danger : app.theme.faint);
      if (isActive) {
        drawIcon(ctx, 'check', x + panelW - 108, rowY + 18, 14, app.theme.accent);
      }
      this.hits.add(`profile-switch-${index}`, x + 14, rowY, panelW - 120, 52, () => {
        if (!isActive) {
          app.storage.switchProfile(profile.id);
          app.refreshTheme();
          app.closeModal();
        }
      });
      this.hits.add(`profile-edit-${index}`, editX - 8, rowY + 10, 32, 32, () => {
        app.closeModal();
        app.showModal(new ProfileEditorModal(profile));
      });
      this.hits.add(`profile-delete-${index}`, deleteX - 8, rowY + 10, 32, 32, () => {
        const deleted = app.storage.deleteProfile(profile.id);
        if (deleted) {
          app.refreshTheme();
          app.showToast(app.t('profileDeleted'));
        } else {
          app.showToast(app.t('cannotDeleteLast'));
        }
      });
    });
    ctx.restore();
    drawDivider(ctx, x + 20, viewportBottom + 6, panelW - 40);

    const createY = viewportBottom + 18;
    drawButton(
      ctx,
      app.theme,
      { x: x + 20, y: createY, w: panelW - 40, h: 44 },
      app.t('createNewProfile'),
      { kind: 'primary', fontSize: 14 },
    );
    this.hits.add('profile-create', x + 20, createY, panelW - 40, 44, () => {
      app.closeModal();
      app.showModal(new ProfileEditorModal(null));
    });
    drawButton(
      ctx,
      app.theme,
      { x: x + 20, y: createY + 54, w: panelW - 40, h: 34 },
      app.t('cancel'),
      { kind: 'ghost', fontSize: 13 },
    );
    this.hits.add('profile-cancel', x + 20, createY + 54, panelW - 40, 34, () => app.closeModal());
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }

  onDragStart(x: number, y: number): void {
    this.scroll.start(y);
    void x;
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

export class ProfileEditorModal implements Modal {
  readonly name = 'profile-editor';
  private readonly existing: UserProfile | null;
  private profileName: string;
  private emoji: string;
  private hits = new HitList();
  private focused = false;

  constructor(existing: UserProfile | null) {
    this.existing = existing;
    this.profileName = existing?.name ?? '';
    this.emoji = existing?.avatarEmoji ?? AVATAR_EMOJIS[0];
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const panelW = Math.min(336, m.width - 36);
    const panelH = 392;
    const x = (m.width - panelW) / 2;
    const y = Math.max(m.safeTop + 12, m.height - m.safeBottom - panelH - 16);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });

    drawText(ctx, app.t('cancel'), x + 20, y + 30, {
      size: 13,
      weight: 700,
      color: app.theme.subtext,
      maxWidth: 80,
    });
    drawText(ctx, this.existing ? app.t('editProfile') : app.t('createProfile'), x + panelW / 2, y + 30, {
      size: 19,
      weight: 900,
      align: 'center',
      color: app.theme.text,
      maxWidth: panelW - 150,
      uppercase: true,
    });
    drawText(ctx, app.t('save'), x + panelW - 20, y + 30, {
      size: 13,
      weight: 800,
      color: app.theme.accent,
      align: 'right',
      maxWidth: 80,
    });

    const inputY = y + 60;
    const inputX = x + 20;
    const inputW = panelW - 40;
    ctx.fillStyle = this.focused ? app.theme.surfaceRaised : app.theme.surface;
    roundRectPath(ctx, inputX, inputY, inputW, 50, 12);
    ctx.fill();
    ctx.strokeStyle = this.focused ? app.theme.accent : app.theme.border;
    ctx.lineWidth = this.focused ? 1.5 : 1;
    ctx.stroke();
    if (this.profileName.length > 0) {
      drawText(ctx, ellipsize(ctx, this.profileName, inputW - 28, 16, 600, false), inputX + 14, inputY + 25, {
        size: 16,
        weight: 600,
        color: app.theme.text,
        display: false,
        maxWidth: inputW - 28,
      });
    } else {
      drawText(ctx, app.t('profileNameHint'), inputX + 14, inputY + 25, {
        size: 14,
        weight: 500,
        color: app.theme.faint,
        maxWidth: inputW - 28,
        display: false,
      });
    }
    if (this.focused && Math.floor(app.platform.now() / 450) % 2 === 0) {
      const textW =
        this.profileName.length > 0
          ? measure(ctx, ellipsize(ctx, this.profileName, inputW - 28, 16, 600, false), 16, 600, false)
          : 0;
      ctx.fillStyle = app.theme.accent;
      ctx.fillRect(inputX + 14 + textW + 1, inputY + 15, 1.5, 20);
    }

    drawText(ctx, app.t('avatarEmoji'), inputX + 2, inputY + 76, {
      size: 11,
      weight: 800,
      color: app.theme.subtext,
      uppercase: true,
    });

    this.hits.reset();
    const gridTop = inputY + 94;
    const cellW = (inputW - 8 * 4) / 5;
    AVATAR_EMOJIS.forEach((emoji, index) => {
      const col = index % 5;
      const row = Math.floor(index / 5);
      const ex = inputX + col * (cellW + 8);
      const ey = gridTop + row * 58;
      const selected = this.emoji === emoji;
      ctx.fillStyle = selected ? app.theme.accentSoft : app.theme.surfaceRaised;
      ctx.beginPath();
      ctx.arc(ex + cellW / 2, ey + 24, 23, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = selected ? app.theme.accent : app.theme.border;
      ctx.lineWidth = selected ? 1.6 : 1;
      ctx.stroke();
      drawText(ctx, emoji, ex + cellW / 2, ey + 24, { size: 21, align: 'center', display: false });
      this.hits.add(`emoji-${index}`, ex, ey, cellW, 48, () => {
        this.emoji = emoji;
      });
    });

    const footerY = y + panelH - 50;
    drawButton(ctx, app.theme, { x: inputX, y: footerY, w: inputW, h: 40 }, this.existing ? app.t('saveChanges') : app.t('create'), {
      kind: 'primary',
      fontSize: 14,
    });
    this.hits.add('profile-save', inputX, footerY, inputW, 40, () => this.save(app));
    this.hits.add('profile-input', inputX, inputY, inputW, 50, () => this.focusInput(app));
    this.hits.add('profile-close', x + 12, y + 12, 68, 36, () => {
      app.platform.hideKeyboard();
      app.closeModal();
    });
    this.hits.add('profile-save-top', x + panelW - 80, y + 12, 68, 36, () => this.save(app));
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }

  private focusInput(app: AppHost): void {
    this.focused = true;
    app.platform.showKeyboard(
      { defaultValue: this.profileName, maxLength: 20 },
      {
        input: (value) => {
          this.profileName = value;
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

  private save(app: AppHost): void {
    const name = this.profileName.trim();
    if (!name) {
      app.showToast(app.t('profileNameHint'));
      return;
    }
    app.platform.hideKeyboard();
    if (this.existing) {
      app.storage.updateProfile(this.existing.id, name, this.emoji);
      app.showToast(app.t('profileUpdated'));
    } else {
      app.storage.createProfile(name, this.emoji);
      app.refreshTheme();
      app.showToast(app.t('profileCreated'));
    }
    app.closeModal();
  }

  onHide(app: AppHost): void {
    app.platform.hideKeyboard();
  }
}

export class AboutModal extends DialogModal {
  constructor(app: AppHost) {
    super({
      title: app.t('aboutTitle'),
      message: `${app.t('aboutBody')}\n\n${app.t('originalProject')}\n${app.t('licenseLabel')}\n${app.t('offlineNotice')}\n${app.t(
        'versionLabel',
        { version: app.version },
      )}`,
      icon: 'info',
      iconColor: app.theme.accent,
      buttons: [{ label: app.t('ok'), kind: 'primary' }],
    });
  }
}

const PRESET_COLORS = [
  '#E53935', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4',
  '#009688', '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800', '#FF5722',
  '#00E676', '#00B0FF', '#FF1744', '#FFEA00', '#D500F9', '#8D6E63', '#78909C', '#FFFFFF',
];

export class ColorEditorModal implements Modal {
  readonly name = 'color-editor';
  private readonly slot: number;
  private color: number;
  private iconColor: string;
  private hsl: Hsl;
  private hexText: string;
  private hits = new HitList();
  private sliderRects: { key: 'h' | 's' | 'l'; x: number; y: number; w: number; h: number; trackX: number; trackW: number }[] = [];
  private activeSlider: 'h' | 's' | 'l' | null = null;

  constructor(slot: number, colorHex: string, iconColor: string) {
    this.slot = slot;
    this.color = parseHexColor(colorHex) ?? 0xffffff;
    this.iconColor = normalizeHex(iconColor) ?? contrastIconColor(this.color);
    this.hsl = rgbToHsl(this.color);
    this.hexText = toHex(this.color).slice(1);
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const panelW = Math.min(330, m.width - 32);
    const panelH = 474;
    const x = (m.width - panelW) / 2;
    const y = Math.max(m.safeTop + 8, (m.height - panelH) / 2);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
    this.hits.reset();
    this.sliderRects = [];

    const previewColor = cssColor(this.color, 1);
    ctx.fillStyle = previewColor;
    ctx.beginPath();
    ctx.arc(x + 42, y + 36, 20, 0, Math.PI * 2);
    ctx.fill();
    drawWaterSymbol(ctx, this.slot, x + 42, y + 36, 20, this.iconColor, 0.9);
    drawText(ctx, app.t('customizeColor'), x + 72, y + 28, {
      size: 19,
      weight: 900,
      color: app.theme.text,
      maxWidth: panelW - 104,
      uppercase: true,
    });
    drawText(ctx, `#${toHex(this.color).slice(1)}`, x + 72, y + 47, {
      size: 11,
      weight: 600,
      color: app.theme.subtext,
      maxWidth: panelW - 104,
      display: false,
    });
    drawIcon(ctx, 'close', x + panelW - 34, y + 24, 16, app.theme.subtext);
    this.hits.add('color-close', x + panelW - 48, y + 10, 36, 36, () => {
      app.platform.hideKeyboard();
      app.closeModal();
    });

    const boxY = y + 68;
    const boxX = x + 20;
    const boxW = panelW - 40;
    ctx.fillStyle = 'rgba(10,10,14,0.75)';
    roundRectPath(ctx, boxX, boxY, boxW, 42, 10);
    ctx.fill();
    ctx.strokeStyle = app.theme.border;
    ctx.lineWidth = 1;
    ctx.stroke();
    drawText(ctx, app.t('hexLabel'), boxX + 12, boxY + 21, {
      size: 12,
      weight: 800,
      color: app.theme.subtext,
      maxWidth: 50,
      display: false,
    });
    drawText(ctx, this.hexText.toUpperCase(), boxX + 54, boxY + 21, {
      size: 15,
      weight: 700,
      color: app.theme.text,
      display: false,
      maxWidth: boxW - 90,
    });
    ctx.fillStyle = previewColor;
    roundRectPath(ctx, boxX + boxW - 32, boxY + 9, 22, 24, 6);
    ctx.fill();
    this.hits.add('color-hex', boxX, boxY, boxW, 42, () => this.openHexKeyboard(app));

    const iconY = boxY + 52;
    drawText(ctx, app.t('iconColor'), boxX + 2, iconY + 14, {
      size: 11,
      weight: 800,
      color: app.theme.subtext,
      maxWidth: 100,
      uppercase: true,
    });
    const segW = 78;
    const whiteX = boxX + boxW - segW * 2 - 6;
    this.drawIconChoice(ctx, app, whiteX, iconY, segW, '#FFFFFF', app.t('white'));
    this.hits.add('icon-white', whiteX, iconY, segW, 30, () => {
      this.iconColor = '#FFFFFF';
    });
    this.drawIconChoice(ctx, app, whiteX + segW + 6, iconY, segW, '#000000', app.t('black'));
    this.hits.add('icon-black', whiteX + segW + 6, iconY, segW, 30, () => {
      this.iconColor = '#000000';
    });

    const slidersY = iconY + 42;
    this.drawSlider(ctx, app, 'h', boxX, slidersY, boxW, 30, this.hsl.h / 360, `${Math.round(this.hsl.h)}°`, app.t('hue'));
    this.drawSlider(
      ctx,
      app,
      's',
      boxX,
      slidersY + 34,
      boxW,
      30,
      this.hsl.s,
      `${Math.round(this.hsl.s * 100)}%`,
      app.t('saturation'),
    );
    this.drawSlider(
      ctx,
      app,
      'l',
      boxX,
      slidersY + 68,
      boxW,
      30,
      this.hsl.l,
      `${Math.round(this.hsl.l * 100)}%`,
      app.t('lightness'),
    );

    drawText(ctx, app.t('presets'), boxX + 2, slidersY + 116, {
      size: 11,
      weight: 800,
      color: app.theme.subtext,
      uppercase: true,
    });
    const swatch = 26;
    const gap = 6;
    const cols = 8;
    const gridTop = slidersY + 128;
    PRESET_COLORS.forEach((hex, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      const sx = boxX + col * (swatch + gap);
      const sy = gridTop + row * (swatch + gap);
      const rgb = parseHexColor(hex) ?? 0;
      ctx.fillStyle = hex;
      ctx.beginPath();
      ctx.arc(sx + swatch / 2, sy + swatch / 2, swatch / 2, 0, Math.PI * 2);
      ctx.fill();
      if ((rgb & 0xffffff) === (this.color & 0xffffff)) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(sx + swatch / 2, sy + swatch / 2, swatch / 2 + 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }
      this.hits.add(`preset-${index}`, sx - 2, sy - 2, swatch + 4, swatch + 4, () => {
        this.setColor(rgb);
      });
    });

    const actionsY = y + panelH - 50;
    drawButton(ctx, app.theme, { x: boxX, y: actionsY, w: 80, h: 38 }, app.t('default'), {
      kind: 'ghost',
      fontSize: 12,
    });
    this.hits.add('color-default', boxX, actionsY, 80, 38, () => {
      const defaultHex = DEFAULT_WATER_COLORS[this.slot] ?? '#FFFFFF';
      const rgb = parseHexColor(defaultHex) ?? 0xffffff;
      this.setColor(rgb);
      this.iconColor = contrastIconColor(rgb);
    });
    drawButton(ctx, app.theme, { x: boxX + 88, y: actionsY, w: (boxW - 176) / 2, h: 38 }, app.t('cancel'), {
      kind: 'secondary',
      fontSize: 12,
    });
    this.hits.add('color-cancel', boxX + 88, actionsY, (boxW - 176) / 2, 38, () => app.closeModal());
    drawButton(
      ctx,
      app.theme,
      { x: boxX + 96 + (boxW - 176) / 2, y: actionsY, w: (boxW - 176) / 2, h: 38 },
      app.t('apply'),
      { kind: 'primary', fontSize: 12 },
    );
    this.hits.add(
      'color-apply',
      boxX + 96 + (boxW - 176) / 2,
      actionsY,
      (boxW - 176) / 2,
      38,
      () => this.apply(app),
    );
  }

  private drawIconChoice(
    ctx: CanvasRenderingContext2D,
    app: AppHost,
    x: number,
    y: number,
    w: number,
    color: string,
    label: string,
  ): void {
    const selected = (parseHexColor(this.iconColor) ?? 0xffffff) === (parseHexColor(color) ?? 0);
    fillRoundRect(ctx, x, y, w, 30, 9, selected ? app.theme.accentSoft : app.theme.surfaceRaised);
    strokeRoundRect(ctx, x, y, w, 30, 9, selected ? app.theme.accent : app.theme.border, selected ? 1.3 : 1);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x + 16, y + 15, 6, 0, Math.PI * 2);
    ctx.fill();
    if (color === '#000000') {
      ctx.strokeStyle = '#555566';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    drawText(ctx, label, x + 28, y + 16, {
      size: 10,
      weight: 700,
      color: app.theme.text,
      maxWidth: w - 34,
      uppercase: true,
    });
  }

  private drawSlider(
    ctx: CanvasRenderingContext2D,
    app: AppHost,
    key: 'h' | 's' | 'l',
    x: number,
    y: number,
    w: number,
    h: number,
    ratio: number,
    valueText: string,
    label: string,
  ): void {
    drawText(ctx, label, x, y + 10, {
      size: 10,
      weight: 700,
      color: app.theme.subtext,
      maxWidth: 66,
      display: false,
    });
    const barX = x + 64;
    const valueW = 42;
    const barW = Math.max(40, w - 64 - valueW);
    const barY = y + 6;
    const barH = 10;
    if (key === 'h') {
      const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      for (let i = 0; i <= 6; i++) {
        gradient.addColorStop(i / 6, cssColor(hslToRgb({ h: (i / 6) * 360, s: 0.8, l: 0.5 }), 1));
      }
      ctx.fillStyle = gradient;
    } else if (key === 's') {
      const mid = cssColor(hslToRgb({ h: this.hsl.h, s: 1, l: 0.5 }), 1);
      const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      gradient.addColorStop(0, '#8A8A99');
      gradient.addColorStop(1, mid);
      ctx.fillStyle = gradient;
    } else {
      const mid = cssColor(hslToRgb({ h: this.hsl.h, s: this.hsl.s, l: 0.5 }), 1);
      const gradient = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      gradient.addColorStop(0, '#000000');
      gradient.addColorStop(0.5, mid);
      gradient.addColorStop(1, '#FFFFFF');
      ctx.fillStyle = gradient;
    }
    roundRectPath(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fill();
    const knobX = barX + Math.max(0, Math.min(1, ratio)) * barW;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(knobX, barY + barH / 2, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
    drawText(ctx, valueText, x + w, y + 10, {
      size: 10,
      weight: 700,
      color: app.theme.text,
      align: 'right',
      maxWidth: 56,
      display: false,
    });
    this.sliderRects.push({ key, x: barX - 6, y: barY - 8, w: barW + 12, h: barH + 16, trackX: barX, trackW: barW });
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }

  onDragStart(x: number, y: number): void {
    const hit = this.sliderRects.find(
      (rect) => x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h,
    );
    if (hit) {
      this.activeSlider = hit.key;
      this.updateSlider(x, y);
    }
  }

  onDragMove(x: number, y: number): void {
    if (this.activeSlider) this.updateSlider(x, y);
  }

  onDragEnd(): void {
    this.activeSlider = null;
  }

  private updateSlider(x: number, _y: number): void {
    const rect = this.sliderRects.find((entry) => entry.key === this.activeSlider);
    if (!rect) return;
    const ratio = Math.max(0, Math.min(1, (x - rect.trackX) / rect.trackW));
    if (this.activeSlider === 'h') this.hsl = { ...this.hsl, h: ratio * 360 };
    else if (this.activeSlider === 's') this.hsl = { ...this.hsl, s: ratio };
    else if (this.activeSlider === 'l') this.hsl = { ...this.hsl, l: ratio };
    this.color = hslToRgb(this.hsl);
    this.hexText = toHex(this.color).slice(1);
  }

  private setColor(rgb: number): void {
    this.color = rgb & 0xffffff;
    this.hsl = rgbToHsl(this.color);
    this.hexText = toHex(this.color).slice(1);
  }

  private openHexKeyboard(app: AppHost): void {
    app.platform.showKeyboard(
      { defaultValue: this.hexText, maxLength: 6 },
      {
        input: (value) => {
          const clean = value.replace(/[^0-9a-fA-F]/g, '').slice(0, 6);
          this.hexText = clean;
          if (clean.length === 6) {
            const rgb = parseHexColor(clean);
            if (rgb !== null) {
              this.color = rgb;
              this.hsl = rgbToHsl(rgb);
            }
          }
        },
        confirm: () => app.platform.hideKeyboard(),
        complete: () => {
          if (this.hexText.length !== 6) {
            this.hexText = toHex(this.color).slice(1);
          }
        },
      },
    );
  }

  private apply(app: AppHost): void {
    if (this.hexText.length !== 6) {
      app.showToast(app.t('invalidHex'));
      return;
    }
    app.platform.hideKeyboard();
    const settings = app.getSettings();
    const colors = settings.waterColors.slice();
    const icons = settings.waterIconColors.slice();
    colors[this.slot] = toHex(this.color);
    icons[this.slot] = normalizeHex(this.iconColor) ?? contrastIconColor(this.color);
    app.storage.updateSettings({ waterColors: colors, waterIconColors: icons });
    app.closeModal();
    app.showToast(app.t('colorApplied'));
  }

  onHide(app: AppHost): void {
    app.platform.hideKeyboard();
  }
}

export class JsonPaletteModal implements Modal {
  readonly name = 'json-palette';
  private text: string;
  private error = '';
  private hits = new HitList();
  private focused = false;

  constructor(colors: string[]) {
    this.text = JSON.stringify(colors);
  }

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const panelW = Math.min(336, m.width - 32);
    const panelH = 420;
    const x = (m.width - panelW) / 2;
    const y = Math.max(m.safeTop + 10, (m.height - panelH) / 2 - 20);
    drawPanel(ctx, app.theme, { x, y, w: panelW, h: panelH }, { elevated: true, radius: 20 });
    drawText(ctx, app.t('jsonTitle'), x + 20, y + 30, {
      size: 19,
      weight: 900,
      color: app.theme.text,
      maxWidth: panelW - 120,
      uppercase: true,
    });
    drawIcon(ctx, 'copy', x + panelW - 72, y + 20, 15, app.theme.accent);
    drawIcon(ctx, 'paste', x + panelW - 38, y + 20, 15, app.theme.subtext);
    drawText(ctx, app.t('jsonDesc'), x + 20, y + 56, {
      size: 11,
      weight: 500,
      color: app.theme.subtext,
      maxWidth: panelW - 40,
      display: false,
    });

    const boxX = x + 20;
    const boxY = y + 84;
    const boxW = panelW - 40;
    const boxH = 156;
    ctx.fillStyle = 'rgba(10,10,14,0.75)';
    roundRectPath(ctx, boxX, boxY, boxW, boxH, 12);
    ctx.fill();
    ctx.strokeStyle = this.error ? app.theme.danger : this.focused ? app.theme.accent : app.theme.border;
    ctx.lineWidth = this.error || this.focused ? 1.4 : 1;
    ctx.stroke();
    ctx.save();
    ctx.beginPath();
    ctx.rect(boxX + 10, boxY + 8, boxW - 20, boxH - 16);
    ctx.clip();
    ctx.font = '10px "SFMono-Regular", Menlo, Consolas, monospace';
    ctx.fillStyle = '#D7D7E2';
    ctx.textBaseline = 'top';
    const charsPerLine = Math.max(12, Math.floor((boxW - 24) / 6));
    const lines: string[] = [];
    for (let i = 0; i < this.text.length; i += charsPerLine) {
      lines.push(this.text.slice(i, i + charsPerLine));
    }
    const visible = lines.slice(0, 12);
    visible.forEach((line, index) => {
      ctx.fillText(line, boxX + 12, boxY + 10 + index * 12);
    });
    ctx.restore();
    if (this.text.length === 0) {
      drawText(ctx, '[...]', boxX + 14, boxY + 18, {
        size: 11,
        color: app.theme.faint,
        display: false,
      });
    }

    if (this.error) {
      drawText(ctx, this.error, x + 20, boxY + boxH + 18, {
        size: 11,
        weight: 600,
        color: app.theme.danger,
        maxWidth: panelW - 40,
        display: false,
      });
    }

    const btnY = y + panelH - 50;
    drawButton(ctx, app.theme, { x: boxX, y: btnY, w: (boxW - 10) / 2, h: 38 }, app.t('cancel'), {
      kind: 'secondary',
      fontSize: 12,
    });
    drawButton(
      ctx,
      app.theme,
      { x: boxX + (boxW + 10) / 2, y: btnY, w: (boxW - 10) / 2, h: 38 },
      app.t('apply'),
      { kind: 'primary', fontSize: 12 },
    );

    this.hits.reset();
    this.hits.add('json-box', boxX, boxY, boxW, boxH, () => this.openKeyboard(app));
    this.hits.add('json-copy', x + panelW - 80, y + 12, 40, 32, async () => {
      const ok = await app.platform.setClipboardText(this.text);
      app.showToast(app.t(ok ? 'copied' : 'clipboardUnavailable'));
    });
    this.hits.add('json-paste', x + panelW - 44, y + 12, 40, 32, async () => {
      const value = await app.platform.getClipboardText();
      if (value === null) {
        app.showToast(app.t('clipboardUnavailable'));
        return;
      }
      this.text = value;
      this.error = '';
    });
    this.hits.add('json-cancel', boxX, btnY, (boxW - 10) / 2, 38, () => {
      app.platform.hideKeyboard();
      app.closeModal();
    });
    this.hits.add('json-apply', boxX + (boxW + 10) / 2, btnY, (boxW - 10) / 2, 38, () => this.apply(app));
  }

  onTap(x: number, y: number): void {
    this.hits.tap(x, y);
  }

  private openKeyboard(app: AppHost): void {
    this.focused = true;
    app.platform.showKeyboard(
      { defaultValue: this.text, maxLength: 2000, multiple: true },
      {
        input: (value) => {
          this.text = value;
          this.error = '';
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

  private apply(app: AppHost): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(this.text);
    } catch {
      this.error = app.t('jsonInvalidSyntax');
      return;
    }
    if (!Array.isArray(parsed)) {
      this.error = app.t('jsonMustBe16');
      return;
    }
    if (parsed.length !== 16) {
      this.error = app.t('jsonMustBe16');
      return;
    }
    const colors: string[] = [];
    for (const item of parsed) {
      if (typeof item !== 'string') {
        this.error = app.t('jsonInvalidItem');
        return;
      }
      const normalized = normalizeHex(item);
      if (!normalized) {
        this.error = app.t('jsonInvalidItem');
        return;
      }
      colors.push(normalized);
    }
    app.platform.hideKeyboard();
    app.storage.updateSettings({
      waterColors: colors,
      waterIconColors: colors.map((hex) => contrastIconColor(parseHexColor(hex) ?? 0xffffff)),
    });
    app.closeModal();
    app.showToast(app.t('jsonApplied'));
  }

  onHide(app: AppHost): void {
    app.platform.hideKeyboard();
  }
}

/** Reusable confirmation dialog. */
export function confirmDialog(
  app: AppHost,
  options: {
    title: string;
    message: string;
    confirmLabel: string;
    danger?: boolean;
    onConfirm: () => void;
  },
): DialogModal {
  return new DialogModal({
    title: options.title,
    message: options.message,
    icon: options.danger ? 'trash' : 'info',
    iconColor: options.danger ? app.theme.danger : app.theme.accent,
    buttons: [
      {
        label: options.confirmLabel,
        kind: options.danger ? 'danger' : 'primary',
        onClick: options.onConfirm,
      },
      { label: app.t('cancel'), kind: 'secondary' },
    ],
  });
}

export function difficultyLabel(app: AppHost, id: string): string {
  return app.t(getDifficulty(id).labelKey);
}

/** Utility used by the game result dialog for star rows. */
export function drawResultStars(
  ctx: CanvasRenderingContext2D,
  app: AppHost,
  x: number,
  y: number,
  width: number,
  stars: number,
): void {
  const size = 34;
  const gap = 10;
  const total = size * 3 + gap * 2;
  let cx = x + (width - total) / 2 + size / 2;
  for (let i = 0; i < 3; i++) {
    const starSize = i === 1 ? size + 6 : size;
    drawIcon(ctx, 'star', cx - starSize / 2, y + (i === 1 ? -2 : 2), starSize, i < stars ? app.theme.accent : '#33333A');
    cx += size + gap;
  }
}


