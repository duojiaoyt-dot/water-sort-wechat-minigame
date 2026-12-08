export interface ThemeSpec {
  id: string;
  nameKey: string;
  bg: string;
  accent: string;
}

/** 17 palettes from the Flutter project's `ThemePack`. */
export const THEMES: readonly ThemeSpec[] = [
  { id: 'midnight', nameKey: 'themeMidnight', bg: '#121212', accent: '#86EF4D' },
  { id: 'cyberpunk', nameKey: 'themeCyberpunk', bg: '#0F0B1E', accent: '#FF007F' },
  { id: 'forest', nameKey: 'themeForest', bg: '#0D140F', accent: '#50C878' },
  { id: 'space', nameKey: 'themeSpace', bg: '#090A15', accent: '#BD93F9' },
  { id: 'retro', nameKey: 'themeRetro', bg: '#17130E', accent: '#FFB86C' },
  { id: 'sunset', nameKey: 'themeSunset', bg: '#1E0E25', accent: '#F9844A' },
  { id: 'neon', nameKey: 'themeNeon', bg: '#050505', accent: '#39FF14' },
  { id: 'ocean', nameKey: 'themeOcean', bg: '#0A192F', accent: '#00D2FF' },
  { id: 'volcano', nameKey: 'themeVolcano', bg: '#1A0A0A', accent: '#FF4500' },
  { id: 'aurora', nameKey: 'themeAurora', bg: '#0B1B1E', accent: '#00FFCC' },
  { id: 'lavender', nameKey: 'themeLavender', bg: '#15101F', accent: '#E0B0FF' },
  { id: 'desert', nameKey: 'themeDesert', bg: '#221A0F', accent: '#E6C229' },
  { id: 'glitch', nameKey: 'themeGlitch', bg: '#0D0208', accent: '#00FF00' },
  { id: 'sakura', nameKey: 'themeSakura', bg: '#261820', accent: '#FFB7C5' },
  { id: 'monochrome', nameKey: 'themeMonochrome', bg: '#1A1A1A', accent: '#E0E0E0' },
  { id: 'aquamarine', nameKey: 'themeAquamarine', bg: '#081C15', accent: '#7FFFD4' },
  { id: 'solar', nameKey: 'themeSolar', bg: '#200F00', accent: '#FFCC00' },
];

export const DEFAULT_THEME_ID = 'midnight';

export function getTheme(id: string): ThemeSpec {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0];
}

export const TUBE_SIZES = ['slim', 'medium', 'wide', 'adaptive'] as const;
export type TubeSize = (typeof TUBE_SIZES)[number];

export function isTubeSize(value: unknown): value is TubeSize {
  return typeof value === 'string' && (TUBE_SIZES as readonly string[]).includes(value);
}
