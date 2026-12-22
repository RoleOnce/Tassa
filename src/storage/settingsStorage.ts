import AsyncStorage from '@react-native-async-storage/async-storage';

/** Hur appens utseende väljs: alltid ljust, alltid mörkt, eller enligt telefonens inställning. */
export type ThemeMode = 'system' | 'light' | 'dark';

const THEME_MODE_KEY = '@hundspar/v1/themeMode';

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'system' || value === 'light' || value === 'dark';
}

/** Ger 'system' om inget är sparat eller om läsningen misslyckas (inget viktigt går förlorat). */
export async function loadThemeMode(): Promise<ThemeMode> {
  try {
    const raw = await AsyncStorage.getItem(THEME_MODE_KEY);
    return isThemeMode(raw) ? raw : 'system';
  } catch {
    return 'system';
  }
}

export async function saveThemeMode(mode: ThemeMode): Promise<void> {
  try {
    await AsyncStorage.setItem(THEME_MODE_KEY, mode);
  } catch (error) {
    console.warn('Kunde inte spara utseendeinställningen', error);
  }
}
