import type { Locale } from '../i18n';
import type { WechatPlatform } from '../platform/platform';
import type { Settings, StorageRepository } from '../storage/storage_repository';
import type { UiTheme } from './theme';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface AppHost {
  readonly platform: WechatPlatform;
  readonly storage: StorageRepository;
  readonly theme: UiTheme;
  readonly locale: Locale;
  readonly version: string;
  readonly fontFamily: string | null;
  readonly isModalOpen: boolean;

  t(key: string, params?: Record<string, string | number>): string;
  navigate(screen: Screen): void;
  replace(screen: Screen): void;
  back(): void;
  goHome(): void;
  showModal(modal: Modal): void;
  closeModal(): void;
  showToast(text: string, durationSeconds?: number): void;
  startLevel(levelNumber: number, forceNew?: boolean): void;
  startRandom(difficulty: string, seed?: number): void;
  startSavedGame(): void;
  openRandomDifficulty(): void;
  getSettings(): Settings;
  refreshTheme(): void;
}

export interface Screen {
  readonly name: string;
  render(ctx: CanvasRenderingContext2D, app: AppHost): void;
  update?(dt: number, app: AppHost): void;
  onTap(x: number, y: number, app: AppHost): void;
  onDragStart?(x: number, y: number, app: AppHost): void;
  onDragMove?(x: number, y: number, app: AppHost): void;
  onDragEnd?(x: number, y: number, app: AppHost): void;
  onShow?(app: AppHost): void;
  onHide?(app: AppHost): void;
  onBack?(app: AppHost): boolean;
}

export interface Modal {
  readonly name: string;
  readonly fullscreen?: boolean;
  render(ctx: CanvasRenderingContext2D, app: AppHost): void;
  update?(dt: number, app: AppHost): void;
  onTap(x: number, y: number, app: AppHost): void;
  onDragStart?(x: number, y: number, app: AppHost): void;
  onDragMove?(x: number, y: number, app: AppHost): void;
  onDragEnd?(x: number, y: number, app: AppHost): void;
  onShow?(app: AppHost): void;
  onHide?(app: AppHost): void;
  onBack?(app: AppHost): boolean;
}
