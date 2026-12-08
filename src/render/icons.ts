export type IconName =
  | 'back'
  | 'chevronRight'
  | 'close'
  | 'check'
  | 'plus'
  | 'refresh'
  | 'undo'
  | 'star'
  | 'lock'
  | 'bulb'
  | 'clock'
  | 'trash'
  | 'edit'
  | 'copy'
  | 'paste'
  | 'home'
  | 'gear'
  | 'palette'
  | 'image'
  | 'info'
  | 'download'
  | 'upload'
  | 'heart'
  | 'play'
  | 'drop'
  | 'sound'
  | 'soundOff'
  | 'user'
  | 'timerOff'
  | 'language';

export function drawIcon(
  ctx: CanvasRenderingContext2D,
  name: IconName,
  x: number,
  y: number,
  size: number,
  color: string,
  lineWidth?: number,
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  const pixelWidth = lineWidth ?? Math.max(1.4, size * 0.085);
  ctx.lineWidth = Math.max(0.045, pixelWidth / size);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  switch (name) {
    case 'back':
      polyline(ctx, [
        [0.63, 0.16],
        [0.3, 0.5],
        [0.63, 0.84],
      ]);
      break;
    case 'chevronRight':
      polyline(ctx, [
        [0.38, 0.16],
        [0.7, 0.5],
        [0.38, 0.84],
      ]);
      break;
    case 'close':
      line(ctx, 0.22, 0.22, 0.78, 0.78);
      line(ctx, 0.78, 0.22, 0.22, 0.78);
      break;
    case 'check':
      polyline(ctx, [
        [0.18, 0.53],
        [0.41, 0.76],
        [0.82, 0.25],
      ]);
      break;
    case 'plus':
      line(ctx, 0.5, 0.18, 0.5, 0.82);
      line(ctx, 0.18, 0.5, 0.82, 0.5);
      break;
    case 'refresh':
      ctx.beginPath();
      ctx.arc(0.5, 0.52, 0.28, -2.4, 0.8);
      ctx.stroke();
      filledTriangle(ctx, [
        [0.72, 0.16],
        [0.84, 0.42],
        [0.6, 0.36],
      ]);
      break;
    case 'undo':
      ctx.beginPath();
      ctx.arc(0.52, 0.55, 0.28, 0.1, Math.PI * 1.25);
      ctx.stroke();
      filledTriangle(ctx, [
        [0.16, 0.38],
        [0.42, 0.28],
        [0.36, 0.56],
      ]);
      break;
    case 'star':
      star(ctx, 0.5, 0.52, 0.44, 0.19);
      break;
    case 'lock':
      ctx.beginPath();
      ctx.arc(0.5, 0.4, 0.18, Math.PI, 0);
      ctx.stroke();
      roundedRect(ctx, 0.24, 0.42, 0.52, 0.4, 0.08);
      ctx.stroke();
      break;
    case 'bulb':
      ctx.beginPath();
      ctx.arc(0.5, 0.42, 0.22, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, 0.38, 0.7, 0.62, 0.7);
      line(ctx, 0.41, 0.8, 0.59, 0.8);
      line(ctx, 0.5, 0.12, 0.5, 0.04);
      break;
    case 'clock':
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.36, 0, Math.PI * 2);
      ctx.stroke();
      polyline(ctx, [
        [0.5, 0.28],
        [0.5, 0.52],
        [0.66, 0.62],
      ]);
      break;
    case 'trash':
      line(ctx, 0.22, 0.28, 0.78, 0.28);
      line(ctx, 0.4, 0.18, 0.6, 0.18);
      polyline(ctx, [
        [0.3, 0.32],
        [0.35, 0.86],
        [0.65, 0.86],
        [0.7, 0.32],
      ]);
      line(ctx, 0.44, 0.44, 0.46, 0.74);
      line(ctx, 0.56, 0.44, 0.54, 0.74);
      break;
    case 'edit':
      polyline(ctx, [
        [0.22, 0.76],
        [0.3, 0.52],
        [0.68, 0.14],
        [0.86, 0.32],
        [0.48, 0.7],
        [0.22, 0.76],
      ]);
      break;
    case 'copy':
      roundedRect(ctx, 0.16, 0.16, 0.44, 0.56, 0.06);
      ctx.stroke();
      roundedRect(ctx, 0.4, 0.3, 0.44, 0.54, 0.06);
      ctx.stroke();
      break;
    case 'paste':
      roundedRect(ctx, 0.22, 0.2, 0.56, 0.66, 0.07);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.5, 0.2, 0.11, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'home':
      polyline(ctx, [
        [0.16, 0.5],
        [0.5, 0.16],
        [0.84, 0.5],
      ]);
      polyline(ctx, [
        [0.26, 0.46],
        [0.26, 0.84],
        [0.74, 0.84],
        [0.74, 0.46],
      ]);
      break;
    case 'gear':
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.31, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const angle = (i * Math.PI) / 4;
        line(
          ctx,
          0.5 + Math.cos(angle) * 0.32,
          0.5 + Math.sin(angle) * 0.32,
          0.5 + Math.cos(angle) * 0.44,
          0.5 + Math.sin(angle) * 0.44,
        );
      }
      break;
    case 'palette':
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.36, -0.2, 1.95);
      ctx.stroke();
      for (const [px, py] of [
        [0.34, 0.36],
        [0.52, 0.29],
        [0.32, 0.59],
      ]) {
        ctx.beginPath();
        ctx.arc(px, py, 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0.72, 0.66, 0.08, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'image':
      roundedRect(ctx, 0.16, 0.2, 0.68, 0.6, 0.07);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.36, 0.4, 0.07, 0, Math.PI * 2);
      ctx.fill();
      polyline(ctx, [
        [0.2, 0.72],
        [0.4, 0.5],
        [0.55, 0.64],
        [0.66, 0.54],
        [0.82, 0.72],
      ]);
      break;
    case 'info':
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.37, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, 0.5, 0.44, 0.5, 0.7);
      ctx.beginPath();
      ctx.arc(0.5, 0.3, 0.045, 0, Math.PI * 2);
      ctx.fill();
      break;
    case 'download':
      line(ctx, 0.5, 0.14, 0.5, 0.64);
      polyline(ctx, [
        [0.3, 0.46],
        [0.5, 0.66],
        [0.7, 0.46],
      ]);
      polyline(ctx, [
        [0.18, 0.74],
        [0.18, 0.86],
        [0.82, 0.86],
        [0.82, 0.74],
      ]);
      break;
    case 'upload':
      line(ctx, 0.5, 0.66, 0.5, 0.14);
      polyline(ctx, [
        [0.3, 0.32],
        [0.5, 0.12],
        [0.7, 0.32],
      ]);
      polyline(ctx, [
        [0.18, 0.74],
        [0.18, 0.86],
        [0.82, 0.86],
        [0.82, 0.74],
      ]);
      break;
    case 'heart':
      ctx.beginPath();
      ctx.moveTo(0.5, 0.84);
      ctx.bezierCurveTo(0.16, 0.62, 0.08, 0.4, 0.2, 0.27);
      ctx.bezierCurveTo(0.31, 0.15, 0.46, 0.2, 0.5, 0.32);
      ctx.bezierCurveTo(0.54, 0.2, 0.69, 0.15, 0.8, 0.27);
      ctx.bezierCurveTo(0.92, 0.4, 0.84, 0.62, 0.5, 0.84);
      ctx.closePath();
      ctx.fill();
      break;
    case 'play':
      filledTriangle(ctx, [
        [0.32, 0.18],
        [0.82, 0.5],
        [0.32, 0.82],
      ]);
      break;
    case 'drop':
      ctx.beginPath();
      ctx.moveTo(0.5, 0.08);
      ctx.bezierCurveTo(0.36, 0.3, 0.2, 0.48, 0.2, 0.63);
      ctx.bezierCurveTo(0.2, 0.8, 0.33, 0.91, 0.5, 0.91);
      ctx.bezierCurveTo(0.67, 0.91, 0.8, 0.8, 0.8, 0.63);
      ctx.bezierCurveTo(0.8, 0.48, 0.64, 0.3, 0.5, 0.08);
      ctx.closePath();
      ctx.fill();
      break;
    case 'sound':
      filledPolygon(ctx, [
        [0.12, 0.4],
        [0.28, 0.4],
        [0.46, 0.22],
        [0.46, 0.78],
        [0.28, 0.6],
        [0.12, 0.6],
      ]);
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.2, -0.9, 0.9);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.33, -0.9, 0.9);
      ctx.stroke();
      break;
    case 'soundOff':
      filledPolygon(ctx, [
        [0.1, 0.4],
        [0.26, 0.4],
        [0.44, 0.22],
        [0.44, 0.78],
        [0.26, 0.6],
        [0.1, 0.6],
      ]);
      line(ctx, 0.58, 0.36, 0.86, 0.64);
      line(ctx, 0.86, 0.36, 0.58, 0.64);
      break;
    case 'user':
      ctx.beginPath();
      ctx.arc(0.5, 0.34, 0.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.5, 0.88, 0.32, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
      break;
    case 'timerOff':
      ctx.beginPath();
      ctx.arc(0.5, 0.54, 0.32, 0, Math.PI * 2);
      ctx.stroke();
      line(ctx, 0.5, 0.38, 0.5, 0.56);
      line(ctx, 0.5, 0.56, 0.62, 0.64);
      line(ctx, 0.2, 0.14, 0.8, 0.9);
      break;
    case 'language':
      ctx.beginPath();
      ctx.arc(0.5, 0.5, 0.36, 0, Math.PI * 2);
      ctx.stroke();
      ctx.save();
      ctx.translate(0.5, 0.5);
      ctx.scale(0.16, 0.36);
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, Math.PI * 2);
      ctx.restore();
      ctx.stroke();
      line(ctx, 0.16, 0.5, 0.84, 0.5);
      break;
  }
  ctx.restore();
}

function line(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
): void {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

function polyline(ctx: CanvasRenderingContext2D, points: number[][]): void {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function roundedRect(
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

function polygon(ctx: CanvasRenderingContext2D, points: number[][]): void {
  ctx.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
}

function filledPolygon(ctx: CanvasRenderingContext2D, points: number[][]): void {
  polygon(ctx, points);
  ctx.fill();
}

function filledTriangle(ctx: CanvasRenderingContext2D, points: number[][]): void {
  polygon(ctx, points);
  ctx.fill();
}

function star(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outer: number,
  inner: number,
): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}
