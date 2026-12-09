import type { KeyValueStorage } from '../storage/storage_repository';

export interface TouchHandlers {
  start(x: number, y: number): void;
  move(x: number, y: number): void;
  end(x: number, y: number): void;
}

export interface KeyboardHandlers {
  input(value: string): void;
  confirm?(value: string): void;
  complete?(): void;
}

export interface KeyboardOptions {
  defaultValue?: string;
  maxLength?: number;
  multiple?: boolean;
}

export interface ScreenMetrics {
  width: number;
  height: number;
  dpr: number;
  safeTop: number;
  safeBottom: number;
}

type SoundName = 'pour' | 'tubeComplete' | 'levelComplete';

interface AudioPool {
  contexts: any[];
  next: number;
}

class AudioManager {
  private pools = new Map<SoundName, AudioPool>();
  private enabled = true;
  private available: boolean;

  constructor() {
    this.available = typeof wx !== 'undefined' && typeof wx.createInnerAudioContext === 'function';
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) this.stopAll();
  }

  play(name: SoundName): void {
    if (!this.enabled || !this.available) return;
    const pool = this.ensurePool(name);
    if (!pool || pool.contexts.length === 0) return;
    const context = pool.contexts[pool.next % pool.contexts.length];
    pool.next = (pool.next + 1) % pool.contexts.length;
    try {
      context.stop();
      context.play();
    } catch {
      // Audio is decorative; never let it break the game loop.
    }
  }

  stopAll(): void {
    for (const pool of this.pools.values()) {
      for (const context of pool.contexts) {
        try {
          context.stop();
        } catch {
          // ignore
        }
      }
    }
  }

  dispose(): void {
    this.stopAll();
    for (const pool of this.pools.values()) {
      for (const context of pool.contexts) {
        try {
          context.destroy();
        } catch {
          // ignore
        }
      }
    }
    this.pools.clear();
  }

  private ensurePool(name: SoundName): AudioPool | null {
    const existing = this.pools.get(name);
    if (existing) return existing;
    const file =
      name === 'pour' ? 'pouring.mp3' : name === 'tubeComplete' ? 'tube_complete.mp3' : 'level_complete.mp3';
    const count = name === 'levelComplete' ? 1 : 2;
    const contexts: any[] = [];
    for (let i = 0; i < count; i++) {
      try {
        const context = wx.createInnerAudioContext();
        context.autoplay = false;
        context.loop = false;
        context.obeyMuteSwitch = true;
        context.volume = name === 'levelComplete' ? 0.9 : 0.7;
        context.src = `assets/audio/${file}`;
        contexts.push(context);
      } catch {
        // ignore
      }
    }
    const pool = { contexts, next: 0 };
    this.pools.set(name, pool);
    return pool;
  }
}

export class WechatPlatform {
  readonly isWechat = typeof wx !== 'undefined';
  readonly canvas: HTMLCanvasElement;
  readonly ctx: CanvasRenderingContext2D;
  readonly audio: AudioManager;
  metrics: ScreenMetrics;
  fontFamily: string | null = null;
  keyboardHeight = 0;

  private keyboardHandlers: KeyboardHandlers | null = null;
  private keyboardListenersBound = false;
  private resizeCallback: (() => void) | null = null;

  constructor() {
    if (!this.isWechat) {
      throw new Error('WechatPlatform requires the WeChat mini-game runtime');
    }
    const canvas = wx.createCanvas() as HTMLCanvasElement;
    const ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    this.canvas = canvas;
    this.ctx = ctx;
    this.audio = new AudioManager();
    this.metrics = this.readMetrics();
    this.applyCanvasSize();
  }

  private readMetrics(): ScreenMetrics {
    let info: any = {};
    try {
      info = typeof wx.getWindowInfo === 'function' ? wx.getWindowInfo() : wx.getSystemInfoSync();
    } catch {
      info = {};
    }
    const width = Math.max(1, Number(info.windowWidth) || 375);
    const height = Math.max(1, Number(info.windowHeight) || 667);
    const dpr = Math.max(1, Number(info.pixelRatio) || 2);
    const safe = info.safeArea;
    let safeTop = safe && Number.isFinite(safe.top) ? Math.max(0, Number(safe.top)) : 0;
    try {
      if (typeof wx.getMenuButtonBoundingClientRect === 'function') {
        const menu = wx.getMenuButtonBoundingClientRect();
        if (menu && Number.isFinite(menu.bottom) && menu.bottom > 0 && menu.bottom < height * 0.3) {
          safeTop = Math.max(safeTop, Math.ceil(Number(menu.bottom)));
        }
      }
    } catch {
      // ignore if unavailable
    }
    const safeBottom =
      safe && Number.isFinite(safe.bottom) ? Math.max(0, height - Number(safe.bottom)) : 0;
    return { width, height, dpr, safeTop, safeBottom };
  }

  private applyCanvasSize(): void {
    const { width, height, dpr } = this.metrics;
    this.canvas.width = Math.floor(width * dpr);
    this.canvas.height = Math.floor(height * dpr);
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
  }

  bindTouch(handlers: TouchHandlers): void {
    const read = (event: any): { x: number; y: number } | null => {
      const touch = event?.touches?.[0] ?? event?.changedTouches?.[0];
      if (!touch) return null;
      return { x: Number(touch.clientX) || 0, y: Number(touch.clientY) || 0 };
    };
    wx.onTouchStart((event: any) => {
      const point = read(event);
      if (point) handlers.start(point.x, point.y);
    });
    wx.onTouchMove((event: any) => {
      const point = read(event);
      if (point) handlers.move(point.x, point.y);
    });
    wx.onTouchEnd((event: any) => {
      const point = read(event);
      if (point) handlers.end(point.x, point.y);
    });
    wx.onTouchCancel((event: any) => {
      const point = read(event);
      if (point) handlers.end(point.x, point.y);
    });
  }

  onShow(callback: () => void): void {
    wx.onShow(() => callback());
  }

  onHide(callback: () => void): void {
    wx.onHide(() => callback());
  }

  onResize(callback: () => void): void {
    this.resizeCallback = callback;
    wx.onWindowResize(() => {
      this.metrics = this.readMetrics();
      this.applyCanvasSize();
      this.resizeCallback?.();
    });
  }

  getStorage(): KeyValueStorage {
    return {
      get: (key: string): string | null => {
        try {
          const value = wx.getStorageSync(key);
          if (value === undefined || value === null || value === '') return null;
          return typeof value === 'string' ? value : JSON.stringify(value);
        } catch {
          return null;
        }
      },
      set: (key: string, value: string): void => {
        try {
          wx.setStorageSync(key, value);
        } catch {
          // quota / platform failure; keep running in memory
        }
      },
      remove: (key: string): void => {
        try {
          wx.removeStorageSync(key);
        } catch {
          // ignore
        }
      },
    };
  }

  loadDisplayFont(): string | null {
    try {
      if (typeof wx.loadFont !== 'function') return null;
      // wx.loadFont only accepts WeChat's WXTF2 format. The repository ships the
      // original TTF for licensing/asset parity; load a converted WXTF2 file if
      // one is provided, otherwise silently use the system font.
      const path = 'assets/fonts/BebasNeue-Regular.wxtf2';
      if (typeof wx.getFileSystemManager !== 'function') return null;
      const fs = wx.getFileSystemManager();
      if (typeof fs.accessSync !== 'function') return null;
      try {
        fs.accessSync(path);
      } catch {
        return null;
      }
      const family = wx.loadFont(path);
      if (typeof family === 'string' && family.length > 0) {
        this.fontFamily = family;
        return family;
      }
    } catch {
      // fall back to the system font
    }
    return null;
  }

  showKeyboard(options: KeyboardOptions, handlers: KeyboardHandlers): void {
    this.bindKeyboardListeners();
    this.keyboardHandlers = handlers;
    try {
      wx.showKeyboard({
        defaultValue: options.defaultValue ?? '',
        maxLength: options.maxLength ?? 160,
        multiple: options.multiple ?? false,
        confirmHold: false,
        confirmType: 'done',
        fail: () => {
          this.keyboardHandlers = null;
        },
      });
    } catch {
      this.keyboardHandlers = null;
    }
  }

  hideKeyboard(): void {
    try {
      if (typeof wx.hideKeyboard === 'function') wx.hideKeyboard({});
    } catch {
      // ignore
    }
    this.keyboardHandlers = null;
    this.keyboardHeight = 0;
  }

  private bindKeyboardListeners(): void {
    if (this.keyboardListenersBound) return;
    this.keyboardListenersBound = true;
    wx.onKeyboardInput((event: any) => {
      this.keyboardHandlers?.input(String(event?.value ?? ''));
    });
    wx.onKeyboardConfirm((event: any) => {
      this.keyboardHandlers?.confirm?.(String(event?.value ?? ''));
    });
    wx.onKeyboardComplete(() => {
      this.keyboardHandlers?.complete?.();
      this.keyboardHandlers = null;
      this.keyboardHeight = 0;
    });
    if (typeof wx.onKeyboardHeightChange === 'function') {
      wx.onKeyboardHeightChange((event: any) => {
        this.keyboardHeight = Math.max(0, Number(event?.height) || 0);
      });
    }
  }

  async getClipboardText(): Promise<string | null> {
    return new Promise((resolve) => {
      try {
        wx.getClipboardData({
          success: (res: any) => resolve(typeof res?.data === 'string' ? res.data : null),
          fail: () => resolve(null),
        });
      } catch {
        resolve(null);
      }
    });
  }

  async setClipboardText(text: string): Promise<boolean> {
    return new Promise((resolve) => {
      try {
        wx.setClipboardData({
          data: text,
          success: () => resolve(true),
          fail: () => resolve(false),
        });
      } catch {
        resolve(false);
      }
    });
  }

  vibrate(kind: 'light' | 'medium' | 'heavy' = 'light'): void {
    try {
      if (typeof wx.vibrateShort === 'function') {
        wx.vibrateShort({ type: kind, fail: () => {} });
      }
    } catch {
      // ignore
    }
  }

  supportsCustomBackground(): boolean {
    try {
      const hasPicker =
        typeof wx.chooseImage === 'function' || typeof wx.chooseMedia === 'function';
      return (
        typeof wx !== 'undefined' &&
        hasPicker &&
        typeof wx.createImage === 'function' &&
        typeof wx.getFileSystemManager === 'function' &&
        !!wx.env?.USER_DATA_PATH
      );
    } catch {
      return false;
    }
  }

  async chooseBackgroundImage(): Promise<string | null> {
    if (!this.supportsCustomBackground()) return null;
    const tempPath = await new Promise<string | null>((resolve) => {
      try {
        if (typeof wx.chooseMedia === 'function') {
          wx.chooseMedia({
            count: 1,
            mediaType: ['image'],
            sourceType: ['album'],
            success: (res: any) => resolve(res?.tempFiles?.[0]?.tempFilePath ?? null),
            fail: () => resolve(null),
          });
          return;
        }
        wx.chooseImage({
          count: 1,
          sizeType: ['compressed'],
          sourceType: ['album'],
          success: (res: any) => resolve(res?.tempFilePaths?.[0] ?? null),
          fail: () => resolve(null),
        });
      } catch {
        resolve(null);
      }
    });
    if (!tempPath) return null;

    const extMatch = /\.([a-zA-Z0-9]{2,5})$/.exec(tempPath);
    const ext = extMatch ? extMatch[1].toLowerCase() : 'png';
    const destination = `${wx.env.USER_DATA_PATH}/watersort_bg_${Date.now()}.${ext}`;
    const fs = wx.getFileSystemManager();
    const saved = await new Promise<boolean>((resolve) => {
      const success = () => resolve(true);
      const fail = () => resolve(false);
      try {
        if (typeof fs.saveFile === 'function') {
          fs.saveFile({ tempFilePath: tempPath, filePath: destination, success, fail });
        } else if (typeof fs.copyFile === 'function') {
          fs.copyFile({ srcPath: tempPath, destPath: destination, success, fail });
        } else {
          resolve(false);
        }
      } catch {
        resolve(false);
      }
    });
    return saved ? destination : null;
  }

  removeBackgroundFile(path: string | null): void {
    if (!path || !this.supportsCustomBackground()) return;
    try {
      wx.getFileSystemManager().unlink({ filePath: path, fail: () => {} });
    } catch {
      // ignore
    }
  }

  async loadImage(path: string): Promise<HTMLImageElement | null> {
    if (!this.isWechat || typeof wx.createImage !== 'function') return null;
    const image = wx.createImage();
    return new Promise((resolve) => {
      let settled = false;
      const done = (value: HTMLImageElement | null): void => {
        if (settled) return;
        settled = true;
        resolve(value);
      };
      image.onload = () => done(image as HTMLImageElement);
      image.onerror = () => done(null);
      try {
        image.src = path;
      } catch {
        done(null);
      }
      setTimeout(() => done(null), 4000);
    });
  }

  now(): number {
    return Date.now();
  }
}

export function createWechatPlatform(): WechatPlatform {
  return new WechatPlatform();
}
