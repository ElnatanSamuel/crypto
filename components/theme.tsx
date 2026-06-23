import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'dark' | 'light';

interface ThemeColors {
  bg: string;
  card: string;
  border: string;
  text: string;
  textSecondary: string;
  muted: string;
  accent: string;
  green: string;
  red: string;
  blue: string;
  purple: string;
  orange: string;
  pink: string;
  iconPrimary: string;
  iconSecondary: string;
  iconMuted: string;
}

interface ThemeContextValue {
  mode: ThemeMode;
  colors: ThemeColors;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

const STORAGE_KEY = '@crypto_agent_theme';

const darkColors: ThemeColors = {
  bg: '#0b0e11',
  card: '#1e2329',
  border: '#2b3139',
  text: '#eaecef',
  textSecondary: '#848e9c',
  muted: '#5e6673',
  accent: '#f0b90b',
  green: '#0ecb81',
  red: '#f6465d',
  blue: '#1e90ff',
  purple: '#a855f7',
  orange: '#f97316',
  pink: '#f472b6',
  iconPrimary: '#eaecef',
  iconSecondary: '#848e9c',
  iconMuted: '#5e6673',
};

const lightColors: ThemeColors = {
  bg: '#f5f5f5',
  card: '#ffffff',
  border: '#eaecef',
  text: '#1e2329',
  textSecondary: '#474d57',
  muted: '#848e9c',
  accent: '#f0b90b',
  green: '#0ecb81',
  red: '#f6465d',
  blue: '#1e90ff',
  purple: '#a855f7',
  orange: '#f97316',
  pink: '#f472b6',
  iconPrimary: '#1e2329',
  iconSecondary: '#474d57',
  iconMuted: '#848e9c',
};

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'dark',
  colors: darkColors,
  toggleTheme: () => {},
  setMode: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>('dark');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      AsyncStorage.getItem(STORAGE_KEY).then((stored: string | null) => {
        if (stored === 'dark' || stored === 'light') {
          setModeState(stored);
        }
        setLoaded(true);
      }).catch(() => setLoaded(true));
    } catch {
      setLoaded(true);
    }
  }, []);

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
    try {
      AsyncStorage.setItem(STORAGE_KEY, newMode);
    } catch {}
  };

  const toggleTheme = () => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  };

  const colors = mode === 'dark' ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ mode, colors, toggleTheme, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}

export { darkColors, lightColors };
export type { ThemeColors, ThemeMode };
