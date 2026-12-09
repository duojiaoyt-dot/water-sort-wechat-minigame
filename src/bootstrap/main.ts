import { translate } from '../i18n';
import { createWechatPlatform, type WechatPlatform } from '../platform/platform';
import { WaterSortApp } from '../ui/app';

let platform: WechatPlatform | null = null;
try {
  platform = createWechatPlatform();
  const app = new WaterSortApp(platform);
  app.start();
} catch (error) {
  // Last-resort visible failure on device instead of a silent black screen.
  const message = error instanceof Error ? error.message : String(error);
  const canvas =
    platform?.canvas ??
    (typeof wx !== 'undefined' && typeof wx.createCanvas === 'function' ? wx.createCanvas() : null);
  const ctx = platform?.ctx ?? canvas?.getContext('2d') ?? null;
  if (canvas && ctx) {
    const w = platform ? platform.metrics.width : canvas.width;
    const h = platform ? platform.metrics.height : canvas.height;
    ctx.fillStyle = '#121212';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '16px sans-serif';
    ctx.fillText(translate('zh', 'appTitle'), 24, 60);
    ctx.fillStyle = '#FF5A6E';
    ctx.font = '12px sans-serif';
    ctx.fillText(translate('zh', 'unsupported'), 24, 84);
    ctx.fillStyle = '#8E8E9D';
    ctx.fillText(message.slice(0, 180), 24, 104);
  }
}
