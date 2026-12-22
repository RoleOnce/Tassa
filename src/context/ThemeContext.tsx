import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';
import { loadThemeMode, saveThemeMode, type ThemeMode } from '../storage/settingsStorage';
import { darkTheme, lightTheme, type Theme } from '../theme';

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  /** false tills det sparade valet har lästs in (så att appen inte blinkar i fel läge). */
  ready: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Avgör om mörkt läge ska användas utifrån valet och telefonens läge. */
export function resolveIsDark(mode: ThemeMode, systemScheme: string | null | undefined): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  return systemScheme === 'dark';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadThemeMode().then((stored) => {
      if (cancelled) return;
      setModeState(stored);
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const setMode = useCallback((next: ThemeMode) => {
    setModeState(next);
    void saveThemeMode(next);
  }, []);

  const isDark = resolveIsDark(mode, systemScheme);
  const value = useMemo<ThemeContextValue>(
    () => ({ theme: isDark ? darkTheme : lightTheme, mode, setMode, ready }),
    [isDark, mode, setMode, ready],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useThemeContext(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme måste användas inom <ThemeProvider>');
  return ctx;
}

/** Färger, typografi och skuggor för aktuellt läge. */
export function useTheme(): Theme {
  return useThemeContext().theme;
}

/** Valt läge (system/ljust/mörkt) och funktion för att byta. */
export function useThemeMode(): Pick<ThemeContextValue, 'mode' | 'setMode' | 'ready'> {
  const { mode, setMode, ready } = useThemeContext();
  return { mode, setMode, ready };
}

/** Skapar stilar som följer aktuellt läge. `make` ska vara en funktion på modulnivå. */
export function useStyles<T>(make: (theme: Theme) => T): T {
  const theme = useTheme();
  return useMemo(() => make(theme), [make, theme]);
}
