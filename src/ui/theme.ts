import { isLight, mixRgb, parseHexColor, rgbaOf } from '../core/colors';
import { getTheme } from '../core/themes';

export interface UiTheme {
  id: string;
  bg: string;
  accent: string;
  accentText: string;
  accentSoft: string;
  accentGlow: string;
  surface: string;
  surfaceSolid: string;
  surfaceRaised: string;
  card: string;
  border: string;
  borderStrong: string;
  text: string;
  subtext: string;
  faint: string;
  danger: string;
  dangerSoft: string;
  success: string;
  successSoft: string;
  warning: string;
  overlay: string;
  isLightAccent: boolean;
}

export function buildUiTheme(themeId: string): UiTheme {
  const spec = getTheme(themeId);
  const bg = parseHexColor(spec.bg) ?? 0x121212;
  const accent = parseHexColor(spec.accent) ?? 0x86ef4d;
  const surface = mixRgb(bg, 0x25252e, 0.62);
  const surfaceRaised = mixRgb(bg, 0x32323d, 0.64);
  const border = mixRgb(bg, 0x4a4a58, 0.55);
  const lightAccent = isLight(accent);
  return {
    id: spec.id,
    bg: spec.bg,
    accent: spec.accent,
    accentText: lightAccent ? '#08080A' : '#FFFFFF',
    accentSoft: rgbaOf(spec.accent, 0.14),
    accentGlow: rgbaOf(spec.accent, 0.32),
    surface: rgbaOf(`#${surface.toString(16).padStart(6, '0')}`, 0.82),
    surfaceSolid: `#${surface.toString(16).padStart(6, '0')}`,
    surfaceRaised: `#${surfaceRaised.toString(16).padStart(6, '0')}`,
    card: rgbaOf(`#${surface.toString(16).padStart(6, '0')}`, 0.9),
    border: `#${border.toString(16).padStart(6, '0')}`,
    borderStrong: rgbaOf(spec.accent, 0.42),
    text: '#FFFFFF',
    subtext: '#8E8E9D',
    faint: '#5E5E6C',
    danger: '#FF5A6E',
    dangerSoft: 'rgba(255,90,110,0.14)',
    success: '#35D07F',
    successSoft: 'rgba(53,208,127,0.14)',
    warning: '#FFB300',
    overlay: 'rgba(4,4,8,0.66)',
    isLightAccent: lightAccent,
  };
}
