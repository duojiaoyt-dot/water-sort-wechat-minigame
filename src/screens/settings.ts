import { drawIcon, type IconName } from '../render/icons';
import { fillRoundRect, strokeRoundRect } from '../render/shapes';
import { drawText, ellipsize, wrapText } from '../render/text';
import type { AppHost, Screen } from '../ui/app_host';
import { drawIconButton, drawToggle, HitList, ScrollArea } from '../ui/components';
import { DialogModal, LanguageModal, AboutModal } from './modals';

interface SettingRow {
  key: string;
  icon: IconName;
  iconColor: string;
  title: string;
  description: string;
  toggle?: boolean;
  value?: boolean;
  disabled?: boolean;
  trailingText?: string;
  danger?: boolean;
  action: () => void;
}

export class SettingsScreen implements Screen {
  readonly name = 'settings';
  private hits = new HitList();
  private scroll = new ScrollArea();

  render(ctx: CanvasRenderingContext2D, app: AppHost): void {
    const m = app.platform.metrics;
    const theme = app.theme;
    const settings = app.getSettings();
    const headerTop = m.safeTop + 10;
    drawIconButton(ctx, theme, 18, headerTop, 40, 'back', { color: theme.text });
    drawText(ctx, app.t('settingsTitle'), m.width / 2, headerTop + 20, {
      size: 23,
      weight: 900,
      color: theme.text,
      align: 'center',
      maxWidth: m.width - 140,
      uppercase: true,
    });

    const top = headerTop + 56;
    const bottom = m.height - m.safeBottom - 12;
    const rowH = 82;
    const gap = 8;
    const rows: SettingRow[] = [];

    rows.push({
      key: 'timer',
      icon: 'clock',
      iconColor: theme.accent,
      title: app.t('timerTitle'),
      description: app.t('timerDesc'),
      toggle: true,
      value: settings.timerEnabled,
      action: () => {
        app.storage.updateSettings({ timerEnabled: !settings.timerEnabled });
      },
    });
    rows.push({
      key: 'hint',
      icon: 'bulb',
      iconColor: theme.warning,
      title: app.t('hintHelperTitle'),
      description: app.t('hintHelperDesc'),
      toggle: true,
      value: settings.hintHelperEnabled,
      action: () => {
        const next = !settings.hintHelperEnabled;
        app.storage.updateSettings({ hintHelperEnabled: next, checkButtonEnabled: next ? settings.checkButtonEnabled : false });
      },
    });
    if (settings.hintHelperEnabled) {
      rows.push({
        key: 'check',
        icon: 'check',
        iconColor: theme.success,
        title: app.t('checkButtonTitle'),
        description: app.t('checkButtonDesc'),
        toggle: true,
        value: settings.checkButtonEnabled,
        action: () => {
          app.storage.updateSettings({ checkButtonEnabled: !settings.checkButtonEnabled });
        },
      });
    }
    rows.push({
      key: 'super-hard',
      icon: 'lock',
      iconColor: '#B88CFF',
      title: app.t('superHardTitle'),
      description: app.t('superHardDesc'),
      toggle: true,
      value: settings.superHardModeEnabled,
      action: () => {
        app.storage.updateSettings({ superHardModeEnabled: !settings.superHardModeEnabled });
      },
    });
    rows.push({
      key: 'undo-decrement',
      icon: 'undo',
      iconColor: '#FF7A8A',
      title: app.t('undoDecrementTitle'),
      description: app.t('undoDecrementDesc'),
      toggle: true,
      value: settings.undoDecrementsMoves,
      action: () => {
        app.storage.updateSettings({ undoDecrementsMoves: !settings.undoDecrementsMoves });
      },
    });
    rows.push({
      key: 'sound',
      icon: settings.soundEffectsEnabled ? 'sound' : 'soundOff',
      iconColor: '#52D6A3',
      title: app.t('soundTitle'),
      description: app.t('soundDesc'),
      toggle: true,
      value: settings.soundEffectsEnabled,
      disabled: settings.instantPouringEnabled,
      action: () => {
        const next = !settings.soundEffectsEnabled;
        app.storage.updateSettings({ soundEffectsEnabled: next });
        app.platform.audio.setEnabled(next && !settings.instantPouringEnabled);
      },
    });
    rows.push({
      key: 'instant',
      icon: 'timerOff',
      iconColor: '#FF8C7A',
      title: app.t('instantTitle'),
      description: app.t('instantDesc'),
      toggle: true,
      value: settings.instantPouringEnabled,
      action: () => {
        const next = !settings.instantPouringEnabled;
        app.storage.updateSettings({ instantPouringEnabled: next });
        app.platform.audio.setEnabled(!next && settings.soundEffectsEnabled);
      },
    });
    rows.push({
      key: 'language',
      icon: 'language',
      iconColor: '#5AB8FF',
      title: app.t('languageTitle'),
      description: app.t('languageDesc'),
      trailingText: app.locale.toUpperCase(),
      action: () => app.showModal(new LanguageModal()),
    });
    rows.push({
      key: 'export',
      icon: 'download',
      iconColor: '#5AB8FF',
      title: app.t('exportBackup'),
      description: app.t('exportBackupDesc'),
      action: async () => {
        const json = app.storage.exportBackupJson();
        const ok = await app.platform.setClipboardText(json);
        app.showToast(app.t(ok ? 'backupExported' : 'clipboardUnavailable'));
      },
    });
    rows.push({
      key: 'import',
      icon: 'upload',
      iconColor: theme.success,
      title: app.t('importBackup'),
      description: app.t('importBackupDesc'),
      action: async () => {
        const clipboard = await app.platform.getClipboardText();
        if (clipboard === null) {
          app.showToast(app.t('clipboardUnavailable'));
          return;
        }
        app.showModal(
          new DialogModal({
            title: app.t('backupConfirmTitle'),
            message: app.t('backupConfirmDesc'),
            icon: 'upload',
            iconColor: theme.warning,
            buttons: [
              {
                label: app.t('importBackup'),
                kind: 'primary',
                onClick: () => {
                  const ok = app.storage.importBackupJson(clipboard);
                  app.refreshTheme();
                  app.showToast(app.t(ok ? 'backupImported' : 'backupInvalid'));
                },
              },
              { label: app.t('cancel'), kind: 'secondary' },
            ],
          }),
        );
      },
    });
    rows.push({
      key: 'about',
      icon: 'info',
      iconColor: theme.accent,
      title: app.t('aboutTitle'),
      description: app.t('versionLabel', { version: app.version }),
      action: () => app.showModal(new AboutModal(app)),
    });
    rows.push({
      key: 'reset',
      icon: 'trash',
      iconColor: theme.danger,
      title: app.t('resetAllProgressTitle'),
      description: app.t('resetAllProgressDesc'),
      danger: true,
      action: () => this.confirmReset(app),
    });

    const contentHeight = rows.length * (rowH + gap) + 30;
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
    const rowX = 18;
    const rowW = m.width - 36;
    for (const row of rows) {
      if (visible(y, rowH)) {
        fillRoundRect(ctx, rowX, y, rowW, rowH, 16, row.danger ? 'rgba(255,90,110,0.06)' : theme.surface);
        strokeRoundRect(ctx, rowX, y, rowW, rowH, 16, row.danger ? 'rgba(255,90,110,0.22)' : theme.border, 1);
        ctx.save();
        ctx.globalAlpha = row.disabled ? 0.4 : 1;
        fillRoundRect(ctx, rowX + 14, y + 18, 38, 38, 11, 'rgba(255,255,255,0.05)');
        strokeRoundRect(ctx, rowX + 14, y + 18, 38, 38, 11, 'rgba(255,255,255,0.08)', 1);
        drawIcon(
          ctx,
          row.icon,
          rowX + 23,
          y + 27,
          20,
          row.toggle && row.value && !row.disabled ? row.iconColor : row.danger ? theme.danger : theme.subtext,
        );
        const textX = rowX + 64;
        const trailingSpace = row.toggle ? 74 : row.trailingText ? 76 : 40;
        const textW = rowW - 64 - trailingSpace;
        drawText(ctx, row.title, textX, y + 24, {
          size: 14,
          weight: 800,
          color: row.danger ? theme.danger : theme.text,
          maxWidth: textW,
        });
        const descLines = wrapText(ctx, row.description, textW, 11, 500, false).slice(0, 2);
        descLines.forEach((line, index) => {
          drawText(ctx, ellipsize(ctx, line, textW, 11, 500, false), textX, y + 44 + index * 15, {
            size: 11,
            weight: 500,
            color: theme.subtext,
            maxWidth: textW,
            display: false,
          });
        });
        ctx.restore();

        if (row.toggle) {
          drawToggle(ctx, theme, rowX + rowW - 62, y + 28, row.value ?? false, !row.disabled);
        } else if (row.trailingText) {
          const pillW = 54;
          fillRoundRect(ctx, rowX + rowW - pillW - 14, y + 28, pillW, 26, 13, theme.surfaceRaised);
          strokeRoundRect(ctx, rowX + rowW - pillW - 14, y + 28, pillW, 26, 13, theme.border, 1);
          drawText(ctx, row.trailingText, rowX + rowW - pillW / 2 - 14, y + 41, {
            size: 11,
            weight: 800,
            color: theme.accent,
            align: 'center',
            maxWidth: pillW - 8,
          });
        } else {
          drawIcon(ctx, 'chevronRight', rowX + rowW - 28, y + 35, 13, theme.faint);
        }

        if (!row.disabled) {
          addHit(`setting-${row.key}`, rowX, y, rowW, rowH, row.action);
        }
      }
      y += rowH + gap;
    }

    drawText(ctx, app.t('versionLabel', { version: app.version }), m.width / 2, y + 10, {
      size: 10,
      weight: 600,
      color: theme.faint,
      align: 'center',
      maxWidth: m.width - 40,
      display: false,
    });
    ctx.restore();

    this.hits.add('settings-back', 18, headerTop, 40, 40, () => app.back());
  }

  private confirmReset(app: AppHost): void {
    app.showModal(
      new DialogModal({
        title: app.t('resetAllProgressTitle'),
        message: app.t('resetAllProgressDesc'),
        icon: 'trash',
        iconColor: app.theme.danger,
        buttons: [
          {
            label: app.t('proceed'),
            kind: 'danger',
            onClick: () => {
              app.showModal(
                new DialogModal({
                  title: app.t('resetProgressConfirmTitle'),
                  message: app.t('resetProgressConfirmDesc'),
                  icon: 'trash',
                  iconColor: app.theme.danger,
                  buttons: [
                    {
                      label: app.t('reset'),
                      kind: 'danger',
                      onClick: () => {
                        app.storage.resetProgress();
                        app.showToast(app.t('progressReset'));
                      },
                    },
                    { label: app.t('cancel'), kind: 'secondary' },
                  ],
                }),
              );
            },
          },
          { label: app.t('cancel'), kind: 'secondary' },
        ],
      }),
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
