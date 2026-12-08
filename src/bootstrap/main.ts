import { translate } from '../i18n';
import { createWechatPlatform } from '../platform/platform';
import { WaterSortApp } from '../ui/app';

try {
  const platform = createWechatPlatform();
  const app = new WaterSortApp(platform);
  app.start();
} catch (error) {
  // Last-resort visible failure on device instead of a silent black screen.
  const message = error instanceof Error ? error.message : String(error);
  if (typeof wx !== 'undefined' && typeof wx.createCanvas === 'function') {
    const canvas = wx.createCanvas();
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#121212';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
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
}
