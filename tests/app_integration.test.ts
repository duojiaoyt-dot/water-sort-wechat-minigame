import { describe, expect, it } from 'vitest';
import { WaterSortApp } from '../src/ui/app';
import { MemoryStorage } from '../src/storage/storage_repository';
import type { WechatPlatform } from '../src/platform/platform';

function createContext(): CanvasRenderingContext2D {
  const target: Record<string, unknown> = {
    globalAlpha: 1,
    lineWidth: 1,
    font: '10px sans-serif',
    fillStyle: '#000',
    strokeStyle: '#000',
    textAlign: 'left',
    textBaseline: 'middle',
    shadowColor: '',
    shadowBlur: 0,
    shadowOffsetY: 0,
    imageSmoothingEnabled: true,
    lineCap: 'butt',
    lineJoin: 'miter',
  };
  const gradient = { addColorStop() {} };
  const methods: Record<string, (...args: unknown[]) => unknown> = {
    measureText: (text) => ({ width: String(text).length * 8 }),
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
  };
  return new Proxy(target, {
    get(obj, prop) {
      if (typeof prop === 'string' && methods[prop]) return methods[prop];
      if (prop in obj) return obj[prop as string];
      return () => undefined;
    },
    set(obj, prop, value) {
      obj[prop as string] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
}

class FakePlatform {
  readonly metrics = { width: 375, height: 667, dpr: 2, safeTop: 20, safeBottom: 0 };
  readonly ctx = createContext();
  readonly fontFamily = null;
  readonly keyboardHeight = 0;
  readonly isWechat = true;
  readonly audio = { setEnabled() {}, play() {}, stopAll() {}, dispose() {} };
  private storage = new MemoryStorage();
  private time = 1000;
  private touchHandlers: any = null;
  private showHandler: (() => void) | null = null;
  private hideHandler: (() => void) | null = null;

  now(): number {
    return this.time;
  }

  advance(ms: number): void {
    this.time += ms;
  }

  getStorage(): MemoryStorage {
    return this.storage;
  }

  loadDisplayFont(): string | null {
    return null;
  }

  bindTouch(handlers: any): void {
    this.touchHandlers = handlers;
  }

  onShow(callback: () => void): void {
    this.showHandler = callback;
  }

  onHide(callback: () => void): void {
    this.hideHandler = callback;
  }

  onResize(): void {}

  hideKeyboard(): void {}
  showKeyboard(): void {}
  vibrate(): void {}
  async getClipboardText(): Promise<string | null> {
    return null;
  }
  async setClipboardText(): Promise<boolean> {
    return true;
  }
  supportsCustomBackground(): boolean {
    return false;
  }
  async chooseBackgroundImage(): Promise<string | null> {
    return null;
  }
  removeBackgroundFile(): void {}
  async loadImage(): Promise<HTMLImageElement | null> {
    return null;
  }

  tap(x: number, y: number): void {
    this.advance(10);
    this.touchHandlers?.start(x, y);
    this.advance(40);
    this.touchHandlers?.end(x, y);
  }

  lifecycleShow(): void {
    this.showHandler?.();
  }
  lifecycleHide(): void {
    this.hideHandler?.();
  }
}

describe('app integration through the canvas input path', () => {
  it('starts level 1, selects a tube, pours into the empty tube, and undoes', async () => {
    const platform = new FakePlatform();
    const app = new WaterSortApp(platform as unknown as WechatPlatform);
    const rafQueue: ((time: number) => void)[] = [];
    (globalThis as any).requestAnimationFrame = (callback: (time: number) => void): number => {
      rafQueue.push(callback);
      return rafQueue.length;
    };
    const frame = (count = 1): void => {
      for (let i = 0; i < count; i++) {
        platform.advance(50);
        const callbacks = rafQueue.splice(0, rafQueue.length);
        for (const callback of callbacks) callback(platform.now());
      }
    };

    app.start();
    frame(2);

    // Home primary button.
    platform.tap(187, 314);
    frame(3);
    expect(app.storage.getActiveGame()).not.toBeNull();

    // Level 1: 4 tubes in one row; first non-empty, last empty.
    platform.tap(82, 354);
    frame(2);
    platform.tap(292, 354);
    frame(24); // finish the 0.65s pour animation in capped 50ms steps

    const afterPour = app.storage.getActiveGame();
    expect(afterPour).not.toBeNull();
    expect(afterPour?.moves).toBe(1);
    expect(afterPour?.history).toHaveLength(1);

    // Bottom-left undo button; default setting keeps the move count.
    platform.tap(50, 635);
    frame(3);
    const afterUndo = app.storage.getActiveGame();
    expect(afterUndo?.moves).toBe(1);
    expect(afterUndo?.history).toHaveLength(0);
  });
});
