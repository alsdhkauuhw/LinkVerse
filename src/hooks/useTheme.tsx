import { useState, useCallback, useEffect, createContext, useContext, type ReactNode } from 'react';
import { deriveAccentColors } from '../utils/color';

const THEME_STORAGE_KEY = 'linkverse_theme';

function loadTheme(): ThemeConfig | null {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed.accentR === 'number' && typeof parsed.accentG === 'number' && typeof parsed.accentB === 'number') {
      return parsed as ThemeConfig;
    }
    return null;
  } catch {
    return null;
  }
}

interface ThemeConfig {
  accentR: number;
  accentG: number;
  accentB: number;
}

interface ThemeContextValue {
  accentColor: [number, number, number];
  setAccentColor: (r: number, g: number, b: number) => void;
  resetAccentColor: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyColors(r: number, g: number, b: number) {
  const colors = deriveAccentColors(r, g, b);
  const root = document.documentElement;
  for (const [key, value] of Object.entries(colors)) {
    root.style.setProperty(key, value);
  }
}

function removeColors() {
  const keys = Object.keys(deriveAccentColors(0, 0, 0));
  const root = document.documentElement;
  for (const key of keys) {
    root.style.removeProperty(key);
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [accent, setAccent] = useState<[number, number, number]>(() => {
    const saved = loadTheme();
    return saved ? [saved.accentR, saved.accentG, saved.accentB] : [107, 63, 160];
  });

  useEffect(() => {
    const saved = loadTheme();
    if (saved) {
      applyColors(saved.accentR, saved.accentG, saved.accentB);
    }
  }, []);

  const setAccentColor = useCallback((r: number, g: number, b: number) => {
    setAccent([r, g, b]);
    applyColors(r, g, b);
    localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ accentR: r, accentG: g, accentB: b }));
  }, []);

  const resetAccentColor = useCallback(() => {
    setAccent([107, 63, 160]);
    removeColors();
    localStorage.removeItem(THEME_STORAGE_KEY);
  }, []);

  return (
    <ThemeContext.Provider value={{ accentColor: accent, setAccentColor, resetAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
