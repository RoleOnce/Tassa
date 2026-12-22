/** Färgpalett. `inverse` är textfärgen ovanpå en yta som är färgad med `text` (t.ex. primärknappar). */
import { EVENT_META, EVENT_META_DARK, type EventMeta } from '../constants/eventMeta';
import type { EventType } from '../types';

export interface Palette {
  background: string;
  surface: string;
  text: string;
  textMuted: string;
  border: string;
  danger: string;
  overlay: string;
  inverse: string;
}

export const lightColors: Palette = {
  background: '#F6F4F1',
  surface: '#FFFFFF',
  text: '#1D1B19',
  textMuted: '#8B867F',
  border: '#ECE8E2',
  danger: '#D9534F',
  overlay: 'rgba(29, 27, 25, 0.4)',
  inverse: '#FFFFFF',
};

export const darkColors: Palette = {
  background: '#111010',
  surface: '#1E1C1B',
  text: '#F3F0EC',
  textMuted: '#A29C94',
  border: '#34312E',
  danger: '#F0706B',
  overlay: 'rgba(0, 0, 0, 0.6)',
  inverse: '#1D1B19',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  pill: 999,
} as const;

function makeTypography(colors: Palette) {
  return {
    title: { fontSize: 30, fontWeight: '700', letterSpacing: -0.5, color: colors.text },
    heading: { fontSize: 18, fontWeight: '600', color: colors.text },
    body: { fontSize: 16, fontWeight: '400', color: colors.text },
    bodyStrong: { fontSize: 16, fontWeight: '600', color: colors.text },
    caption: { fontSize: 13, fontWeight: '500', color: colors.textMuted },
  } as const;
}

function makeShadow(isDark: boolean) {
  return {
    card: {
      shadowColor: '#000',
      shadowOpacity: isDark ? 0.35 : 0.06,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
  } as const;
}

/** Allt som beror på ljust/mörkt läge. Hämtas med `useTheme()`. */
export interface Theme {
  isDark: boolean;
  /** Etikett, ikon och färg per händelsetyp, med färger anpassade till läget. */
  eventMeta: Record<EventType, EventMeta>;
  colors: Palette;
  typography: ReturnType<typeof makeTypography>;
  shadow: ReturnType<typeof makeShadow>;
  /** Bakgrundston för en färgad ikon/chip: den ljusa tonen i ljust läge, en genomskinlig variant av färgen i mörkt. */
  tint: (meta: { color: string; tint: string }) => string;
}

export function buildTheme(isDark: boolean): Theme {
  const colors = isDark ? darkColors : lightColors;
  return {
    isDark,
    eventMeta: isDark ? EVENT_META_DARK : EVENT_META,
    colors,
    typography: makeTypography(colors),
    shadow: makeShadow(isDark),
    tint: (meta) => (isDark ? `${meta.color}33` : meta.tint),
  };
}

export const lightTheme = buildTheme(false);
export const darkTheme = buildTheme(true);

/** Färger som hundarna tilldelas i ordning (växlare, ringar). Alla klarar vit text. */
export const dogAccents = ['#3FA37A', '#6671D9', '#E8922F', '#C8504B', '#A8744A', '#2B8FA8'] as const;

export function accentColor(index: number | undefined): string {
  const i = index ?? 0;
  return dogAccents[((i % dogAccents.length) + dogAccents.length) % dogAccents.length];
}
