/**
 * Small, canvas-only vector glyphs used inside the liquid cells. They are
 * deliberately distinct in silhouette so colour-blind players can identify
 * each colour without relying on hue.
 */
export const WATER_SYMBOL_COUNT = 16;

export function drawWaterSymbol(
  ctx: CanvasRenderingContext2D,
  index: number,
  cx: number,
  cy: number,
  size: number,
  color: string,
  alpha = 1,
): void {
  if (size <= 1) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx - size / 2, cy - size / 2);
  ctx.scale(size, size);
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.07;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (((index % WATER_SYMBOL_COUNT) + WATER_SYMBOL_COUNT) % WATER_SYMBOL_COUNT) {
    case 0:
      heart(ctx);
      break;
    case 1:
      drop(ctx);
      break;
    case 2:
      leaf(ctx);
      break;
    case 3:
      sun(ctx);
      break;
    case 4:
      star(ctx);
      break;
    case 5:
      moon(ctx);
      break;
    case 6:
      sparkle(ctx);
      break;
    case 7:
      snowflake(ctx);
      break;
    case 8:
      palette(ctx);
      break;
    case 9:
      flame(ctx);
      break;
    case 10:
      cloud(ctx);
      break;
    case 11:
      diamond(ctx);
      break;
    case 12:
      cookie(ctx);
      break;
    case 13:
      bolt(ctx);
      break;
    case 14:
      night(ctx);
      break;
    default:
      grass(ctx);
      break;
  }
  ctx.restore();
}

function heart(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.5, 0.84);
  ctx.bezierCurveTo(0.16, 0.62, 0.08, 0.4, 0.2, 0.27);
  ctx.bezierCurveTo(0.31, 0.15, 0.46, 0.2, 0.5, 0.32);
  ctx.bezierCurveTo(0.54, 0.2, 0.69, 0.15, 0.8, 0.27);
  ctx.bezierCurveTo(0.92, 0.4, 0.84, 0.62, 0.5, 0.84);
  ctx.closePath();
  ctx.fill();
}

function drop(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.5, 0.08);
  ctx.bezierCurveTo(0.36, 0.3, 0.2, 0.48, 0.2, 0.63);
  ctx.bezierCurveTo(0.2, 0.8, 0.33, 0.91, 0.5, 0.91);
  ctx.bezierCurveTo(0.67, 0.91, 0.8, 0.8, 0.8, 0.63);
  ctx.bezierCurveTo(0.8, 0.48, 0.64, 0.3, 0.5, 0.08);
  ctx.closePath();
  ctx.fill();
}

function leaf(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.18, 0.82);
  ctx.bezierCurveTo(0.14, 0.42, 0.38, 0.16, 0.84, 0.16);
  ctx.bezierCurveTo(0.86, 0.62, 0.58, 0.86, 0.18, 0.82);
  ctx.closePath();
  ctx.fill();
}

function sun(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.arc(0.5, 0.5, 0.19, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 0.07;
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const inner = 0.29;
    const outer = 0.44;
    ctx.beginPath();
    ctx.moveTo(0.5 + Math.cos(angle) * inner, 0.5 + Math.sin(angle) * inner);
    ctx.lineTo(0.5 + Math.cos(angle) * outer, 0.5 + Math.sin(angle) * outer);
    ctx.stroke();
  }
}

function star(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? 0.43 : 0.19;
    const angle = -Math.PI / 2 + (i * Math.PI) / 5;
    const x = 0.5 + Math.cos(angle) * radius;
    const y = 0.52 + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function moon(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.arc(0.5, 0.5, 0.36, 0.35, Math.PI * 1.78);
  ctx.quadraticCurveTo(0.42, 0.45, 0.5 + Math.cos(0.35) * 0.36, 0.5 + Math.sin(0.35) * 0.36);
  ctx.closePath();
  ctx.fill();
}

function sparkle(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.5, 0.05);
  ctx.quadraticCurveTo(0.56, 0.4, 0.92, 0.5);
  ctx.quadraticCurveTo(0.56, 0.6, 0.5, 0.95);
  ctx.quadraticCurveTo(0.44, 0.6, 0.08, 0.5);
  ctx.quadraticCurveTo(0.44, 0.4, 0.5, 0.05);
  ctx.closePath();
  ctx.fill();
}

function snowflake(ctx: CanvasRenderingContext2D): void {
  ctx.lineWidth = 0.06;
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI) / 3;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(0.5 - dx * 0.4, 0.5 - dy * 0.4);
    ctx.lineTo(0.5 + dx * 0.4, 0.5 + dy * 0.4);
    ctx.stroke();
    for (const sign of [-1, 1]) {
      for (const along of [0.22, 0.31]) {
        const bx = 0.5 + dx * along * sign;
        const by = 0.5 + dy * along * sign;
        const branch = 0.12;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx - dy * branch, by + dx * branch);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + dy * branch, by - dx * branch);
        ctx.stroke();
      }
    }
  }
}

function palette(ctx: CanvasRenderingContext2D): void {
  ctx.lineWidth = 0.07;
  ctx.beginPath();
  ctx.arc(0.5, 0.5, 0.4, -0.2, 1.9);
  ctx.stroke();
  for (const [x, y] of [
    [0.33, 0.36],
    [0.52, 0.28],
    [0.31, 0.6],
  ]) {
    ctx.beginPath();
    ctx.arc(x, y, 0.07, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0.73, 0.66, 0.09, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0.5, 0.5, 0.16, 0.3, 1.35);
  ctx.stroke();
}

function flame(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.5, 0.06);
  ctx.bezierCurveTo(0.6, 0.3, 0.8, 0.42, 0.78, 0.64);
  ctx.bezierCurveTo(0.76, 0.84, 0.64, 0.94, 0.5, 0.94);
  ctx.bezierCurveTo(0.33, 0.94, 0.22, 0.81, 0.23, 0.62);
  ctx.bezierCurveTo(0.24, 0.47, 0.37, 0.39, 0.41, 0.24);
  ctx.bezierCurveTo(0.44, 0.35, 0.48, 0.38, 0.5, 0.41);
  ctx.bezierCurveTo(0.53, 0.3, 0.51, 0.17, 0.5, 0.06);
  ctx.closePath();
  ctx.fill();
}

function cloud(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.arc(0.34, 0.56, 0.2, Math.PI * 0.85, Math.PI * 1.95);
  ctx.arc(0.53, 0.46, 0.25, Math.PI * 1.05, Math.PI * 1.85);
  ctx.arc(0.72, 0.58, 0.18, Math.PI * 1.3, Math.PI * 0.4);
  ctx.quadraticCurveTo(0.7, 0.78, 0.5, 0.78);
  ctx.quadraticCurveTo(0.25, 0.78, 0.16, 0.68);
  ctx.closePath();
  ctx.fill();
}

function diamond(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.5, 0.08);
  ctx.lineTo(0.86, 0.38);
  ctx.lineTo(0.5, 0.92);
  ctx.lineTo(0.14, 0.38);
  ctx.closePath();
  ctx.fill();
}

function cookie(ctx: CanvasRenderingContext2D): void {
  // A bitten cookie silhouette (arc with a concave bite).
  ctx.beginPath();
  ctx.arc(0.5, 0.5, 0.4, -0.55, Math.PI + 0.75);
  ctx.quadraticCurveTo(0.86, 0.36, 0.68, 0.42);
  ctx.quadraticCurveTo(0.82, 0.58, 0.72, 0.72);
  ctx.closePath();
  ctx.fill();
}

function bolt(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(0.58, 0.04);
  ctx.lineTo(0.2, 0.56);
  ctx.lineTo(0.44, 0.56);
  ctx.lineTo(0.36, 0.96);
  ctx.lineTo(0.8, 0.4);
  ctx.lineTo(0.54, 0.4);
  ctx.closePath();
  ctx.fill();
}

function night(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.arc(0.44, 0.55, 0.3, 0.35, Math.PI * 1.85);
  ctx.arc(0.56, 0.48, 0.26, Math.PI * 1.55, Math.PI * 0.35, false);
  ctx.closePath();
  ctx.fill();
  drawFourPointStar(ctx, 0.75, 0.22, 0.12);
}

function drawFourPointStar(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number): void {
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + r * 0.18, cy - r * 0.18, cx + r, cy);
  ctx.quadraticCurveTo(cx + r * 0.18, cy + r * 0.18, cx, cy + r);
  ctx.quadraticCurveTo(cx - r * 0.18, cy + r * 0.18, cx - r, cy);
  ctx.quadraticCurveTo(cx - r * 0.18, cy - r * 0.18, cx, cy - r);
  ctx.closePath();
  ctx.fill();
}

function grass(ctx: CanvasRenderingContext2D): void {
  ctx.lineWidth = 0.075;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0.5, 0.92);
  ctx.quadraticCurveTo(0.52, 0.55, 0.48, 0.18);
  ctx.moveTo(0.5, 0.92);
  ctx.quadraticCurveTo(0.28, 0.6, 0.2, 0.32);
  ctx.moveTo(0.5, 0.92);
  ctx.quadraticCurveTo(0.74, 0.62, 0.82, 0.4);
  ctx.moveTo(0.5, 0.92);
  ctx.quadraticCurveTo(0.4, 0.68, 0.34, 0.56);
  ctx.stroke();
}
