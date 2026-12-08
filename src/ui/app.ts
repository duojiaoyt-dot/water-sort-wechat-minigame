import { cssColor } from '../core/colors';
import { buildUiTheme, type UiTheme } from './theme';
import { translate, type Locale } from '../i18n';
import { WechatPlatform } from '../platform/platform';
import { StorageRepository, type Settings } from '../storage/storage_repository';
import { drawBackdrop } from './components';
import type { AppHost, Modal, Screen } from './app_host';
import { HomeScreen } from '../screens/home';
import { RandomDifficultyModal } from '../screens/modals';
import { GameScreen, type GameLaunchOptions } from '../screens/game';
import { setDisplayFontFamily, drawText } from '../render/text';

interface TapRipple {
  x: number;
  y: number;
  start: number;
}

export class WaterSortApp implements AppHost {
  readonly platform: WechatPlatform;
  readonly storage: StorageRepository;
  readonly version = '1.0.0';

  private stack: Screen[] = [];
  private current!: Screen;
  private modal: Modal | null = null;
  private modalStartedAt = 0;
  private ripples: TapRipple[] = [];
  private toastText = '';
  private toastUntil = 0;
  private lastTime = 0;
  private started = false;

  private touchStartX = 0;
  private touchStartY = 0;
  private touchStartTime = 0;
  private dragging = false;
  private touchActive = false;

  private _theme: UiTheme;

  constructor(platform: WechatPlatform) {
    this.platform = platform;
    this.storage = new StorageRepository(platform.getStorage());
    const loadedFont = platform.loadDisplayFont();
    setDisplayFontFamily(loadedFont);
    this._theme = buildUiTheme(this.storage.getSettings().themePack);
  }

  get theme(): UiTheme {
    return this._theme;
  }

  get locale(): Locale {
    return this.storage.getSettings().locale;
  }

  get fontFamily(): string | null {
    return this.platform.fontFamily;
  }

  get isModalOpen(): boolean {
    return this.modal !== null;
  }

  t(key: string, params?: Record<string, string | number>): string {
    return translate(this.locale, key, params);
  }

  getSettings(): Settings {
    return this.storage.getSettings();
  }

  refreshTheme(): void {
    this._theme = buildUiTheme(this.storage.getSettings().themePack);
  }

  start(): void {
    if (this.started) return;
    this.started = true;
    this.current = new HomeScreen();
    this.current.onShow?.(this);
    this.platform.bindTouch({
      start: (x, y) => this.onTouchStart(x, y),
      move: (x, y) => this.onTouchMove(x, y),
      end: (x, y) => this.onTouchEnd(x, y),
    });
    this.platform.onHide(() => this.handleHide());
    this.platform.onShow(() => this.handleShow());
    this.platform.onResize(() => this.refreshTheme());
    this.lastTime = this.platform.now();
    this.loop();
  }

  private loop = (): void => {
    const now = this.platform.now();
    const dt = Math.min(0.05, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.update(dt);
    this.render();
    const raf =
      typeof requestAnimationFrame === 'function'
        ? requestAnimationFrame
        : (callback: (time: number) => void) => setTimeout(() => callback(Date.now()), 16);
    raf(() => this.loop());
  };

  private update(dt: number): void {
    if (this.storage.getSettings().themePack !== this._theme.id) {
      this._theme = buildUiTheme(this.storage.getSettings().themePack);
    }
    this.current.update?.(dt, this);
    this.modal?.update?.(dt, this);
    const now = this.platform.now();
    this.ripples = this.ripples.filter((ripple) => now - ripple.start < 360);
  }

  private render(): void {
    const { width, height } = this.platform.metrics;
    const ctx = this.platform.ctx;
    ctx.save();
    this.drawBaseBackground(ctx, width, height);
    this.current.render(ctx, this);

    for (const ripple of this.ripples) {
      const progress = Math.min(1, (this.platform.now() - ripple.start) / 360);
      ctx.strokeStyle = cssColor(0xffffff, 0.22 * (1 - progress));
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(ripple.x, ripple.y, 6 + progress * 22, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (this.modal) {
      if (!this.modal.fullscreen) {
        drawBackdrop(ctx, width, height);
      }
      const fade = Math.min(1, (this.platform.now() - this.modalStartedAt) / 160);
      ctx.save();
      ctx.globalAlpha = fade;
      this.modal.render(ctx, this);
      ctx.restore();
    }

    this.drawToast(ctx, width);
    ctx.restore();
  }

  private drawBaseBackground(ctx: CanvasRenderingContext2D, width: number, height: number): void {
    const theme = this._theme;
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, width, height);
    const glow = ctx.createRadialGradient(width * 0.5, height * 0.05, 0, width * 0.5, height * 0.05, height * 0.6);
    glow.addColorStop(0, cssColor(this.hexToRgb(theme.accent), 0.09));
    glow.addColorStop(0.55, cssColor(this.hexToRgb(theme.accent), 0.025));
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
  }

  private hexToRgb(hex: string): number {
    return parseInt(hex.replace('#', ''), 16) || 0xffffff;
  }

  private drawToast(ctx: CanvasRenderingContext2D, width: number): void {
    if (!this.toastText) return;
    const now = this.platform.now();
    if (now >= this.toastUntil) {
      this.toastText = '';
      return;
    }
    const remaining = this.toastUntil - now;
    const alpha = Math.min(1, remaining / 320);
    const { safeTop } = this.platform.metrics;
    const maxWidth = width - 40;
    const fontSize = 13;
    const textWidth = Math.min(maxWidth - 28, this.measureToast(ctx, this.toastText, fontSize));
    const panelW = textWidth + 28;
    const panelH = 38;
    const x = (width - panelW) / 2;
    const y = safeTop + 14;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 12;
    ctx.fillStyle = 'rgba(24,24,31,0.96)';
    this.roundRect(ctx, x, y, panelW, panelH, 19);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 1;
    this.roundRect(ctx, x, y, panelW, panelH, 19);
    ctx.stroke();
    drawText(ctx, this.toastText, width / 2, y + panelH / 2 + 1, {
      size: fontSize,
      weight: 600,
      color: '#FFFFFF',
      align: 'center',
      maxWidth: panelW - 24,
      display: false,
    });
    ctx.restore();
  }

  private measureToast(ctx: CanvasRenderingContext2D, text: string, size: number): number {
    ctx.save();
    ctx.font = `600 ${size}px "PingFang SC", "Helvetica Neue", Arial, sans-serif`;
    const width = ctx.measureText(text).width;
    ctx.restore();
    return width;
  }

  private roundRect(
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

  private onTouchStart(x: number, y: number): void {
    this.touchActive = true;
    this.touchStartX = x;
    this.touchStartY = y;
    this.touchStartTime = this.platform.now();
    this.dragging = false;
    if (this.modal) this.modal.onDragStart?.(x, y, this);
    else this.current.onDragStart?.(x, y, this);
  }

  private onTouchMove(x: number, y: number): void {
    if (!this.touchActive) return;
    if (!this.dragging) {
      const dx = x - this.touchStartX;
      const dy = y - this.touchStartY;
      if (dx * dx + dy * dy > 64) this.dragging = true;
    }
    if (this.dragging) {
      if (this.modal) this.modal.onDragMove?.(x, y, this);
      else this.current.onDragMove?.(x, y, this);
    }
  }

  private onTouchEnd(x: number, y: number): void {
    if (!this.touchActive) return;
    this.touchActive = false;
    if (this.modal) this.modal.onDragEnd?.(x, y, this);
    else this.current.onDragEnd?.(x, y, this);

    const elapsed = this.platform.now() - this.touchStartTime;
    if (!this.dragging && elapsed < 700) {
      this.ripples.push({ x, y, start: this.platform.now() });
      if (this.modal) this.modal.onTap(x, y, this);
      else this.current.onTap(x, y, this);
    }
    this.dragging = false;
  }

  private handleHide(): void {
    this.modal?.onHide?.(this);
    this.current.onHide?.(this);
    this.platform.audio.stopAll();
    this.platform.hideKeyboard();
  }

  private handleShow(): void {
    this.current.onShow?.(this);
    this.modal?.onShow?.(this);
    this.lastTime = this.platform.now();
  }

  navigate(screen: Screen): void {
    if (this.current) {
      this.current.onHide?.(this);
      this.stack.push(this.current);
    }
    this.current = screen;
    this.modal = null;
    this.current.onShow?.(this);
  }

  replace(screen: Screen): void {
    this.current.onHide?.(this);
    this.current = screen;
    this.modal = null;
    this.current.onShow?.(this);
  }

  back(): void {
    this.current.onHide?.(this);
    const previous = this.stack.pop();
    this.current = previous ?? new HomeScreen();
    this.modal = null;
    this.current.onShow?.(this);
  }

  goHome(): void {
    this.current.onHide?.(this);
    this.stack = [];
    this.current = new HomeScreen();
    this.modal = null;
    this.current.onShow?.(this);
  }

  showModal(modal: Modal): void {
    this.modal?.onHide?.(this);
    this.platform.hideKeyboard();
    this.modal = modal;
    this.modalStartedAt = this.platform.now();
    this.modal.onShow?.(this);
  }

  closeModal(): void {
    this.modal?.onHide?.(this);
    this.modal = null;
    this.platform.hideKeyboard();
  }

  showToast(text: string, durationSeconds = 2): void {
    this.toastText = text;
    this.toastUntil = this.platform.now() + Math.max(0.8, durationSeconds) * 1000;
  }

  startLevel(levelNumber: number, forceNew = false): void {
    this.navigate(
      new GameScreen({
        mode: 'level',
        levelNumber: Math.max(1, Math.floor(levelNumber)),
        forceNew,
      }),
    );
  }

  startRandom(difficulty: string, seed?: number): void {
    this.navigate(new GameScreen({ mode: 'random', difficulty, seed }));
  }

  startSavedGame(): void {
    const saved = this.storage.getActiveGame();
    if (!saved) {
      this.startLevel(this.storage.getProgress().currentLevel);
      return;
    }
    const options: GameLaunchOptions =
      saved.mode === 'level'
        ? { mode: 'level', levelNumber: saved.levelNumber }
        : { mode: 'random', difficulty: saved.difficulty ?? 'Easy', seed: saved.seed };
    this.navigate(new GameScreen(options));
  }

  openRandomDifficulty(): void {
    this.showModal(new RandomDifficultyModal());
  }
}
