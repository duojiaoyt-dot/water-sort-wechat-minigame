export type Rgb = number;

/** 16 liquid colours, matching the Flutter project's default palette. */
export const DEFAULT_WATER_COLORS: readonly string[] = [
  '#E53935',
  '#1E88E5',
  '#43A047',
  '#FDD835',
  '#FF8F00',
  '#8E24AA',
  '#EC407A',
  '#00ACC1',
  '#B39DDB',
  '#FF7043',
  '#5C6BC0',
  '#009688',
  '#8D6E63',
  '#B71C1C',
  '#AD1457',
  '#9E9D24',
];

export const WATER_COLOR_COUNT = DEFAULT_WATER_COLORS.length;

function clampByte(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}

/** Parse #RGB, #RRGGBB or #AARRGGBB into a 24-bit RGB value. */
export function parseHexColor(value: string): Rgb | null {
  if (typeof value !== 'string') return null;
  const clean = value.trim().replace(/^#/, '');
  if (!/^[0-9a-fA-F]+$/.test(clean)) return null;
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return (r << 16) | (g << 8) | b;
  }
  if (clean.length === 6 || clean.length === 8) {
    const offset = clean.length === 8 ? 2 : 0;
    return parseInt(clean.slice(offset), 16);
  }
  return null;
}

export function toHex(rgb: Rgb): string {
  const value = Math.max(0, Math.min(0xffffff, Math.round(rgb)));
  return `#${value.toString(16).padStart(6, '0').toUpperCase()}`;
}

export function normalizeHex(value: string): string | null {
  const rgb = parseHexColor(value);
  return rgb === null ? null : toHex(rgb);
}

export function cssColor(rgb: Rgb, alpha = 1): string {
  const value = Math.max(0, Math.min(0xffffff, Math.round(rgb)));
  const r = (value >> 16) & 0xff;
  const g = (value >> 8) & 0xff;
  const b = value & 0xff;
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${r},${g},${b},${a})`;
}

export function mixRgb(a: Rgb, b: Rgb, t: number): Rgb {
  const f = Math.max(0, Math.min(1, t));
  const ar = (a >> 16) & 0xff;
  const ag = (a >> 8) & 0xff;
  const ab = a & 0xff;
  const br = (b >> 16) & 0xff;
  const bg = (b >> 8) & 0xff;
  const bb = b & 0xff;
  return (
    (clampByte(ar + (br - ar) * f) << 16) |
    (clampByte(ag + (bg - ag) * f) << 8) |
    clampByte(ab + (bb - ab) * f)
  );
}

export function luminance(rgb: Rgb): number {
  const r = ((rgb >> 16) & 0xff) / 255;
  const g = ((rgb >> 8) & 0xff) / 255;
  const b = (rgb & 0xff) / 255;
  const lin = (c: number): number => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function isLight(rgb: Rgb): boolean {
  return luminance(rgb) > 0.45;
}

export function contrastIconColor(rgb: Rgb): string {
  return isLight(rgb) ? '#000000' : '#FFFFFF';
}

export interface Hsl {
  h: number; // 0..360
  s: number; // 0..1
  l: number; // 0..1
}

export function rgbToHsl(rgb: Rgb): Hsl {
  const r = ((rgb >> 16) & 0xff) / 255;
  const g = ((rgb >> 8) & 0xff) / 255;
  const b = (rgb & 0xff) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h: number;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: h * 60, s, l };
}

export function hslToRgb(hsl: Hsl): Rgb {
  const h = ((hsl.h % 360) + 360) % 360 / 360;
  const s = Math.max(0, Math.min(1, hsl.s));
  const l = Math.max(0, Math.min(1, hsl.l));
  if (s === 0) {
    const gray = clampByte(l * 255);
    return (gray << 16) | (gray << 8) | gray;
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  const hue = (t: number): number => {
    let tt = t;
    if (tt < 0) tt += 1;
    if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return (clampByte(hue(h + 1 / 3) * 255) << 16) | (clampByte(hue(h) * 255) << 8) | clampByte(hue(h - 1 / 3) * 255);
}

export function rgbaOf(hex: string, alpha = 1): string {
  const rgb = parseHexColor(hex) ?? 0xffffff;
  return cssColor(rgb, alpha);
}
