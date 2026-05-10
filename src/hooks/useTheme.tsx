import { useState, useCallback, useEffect, createContext, useContext, type ReactNode } from 'react';
import { deriveAccentColors } from '../utils/color';

const DEFAULT_ACCENT: [number, number, number] = [107, 63, 160];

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
  const [accent, setAccent] = useState<[number, number, number]>(DEFAULT_ACCENT);

  useEffect(() => {
    fetch('/api/theme')
      .then(res => res.json())
      .then((data: ThemeConfig) => {
        const r = data.accentR, g = data.accentG, b = data.accentB;
        if (r === DEFAULT_ACCENT[0] && g === DEFAULT_ACCENT[1] && b === DEFAULT_ACCENT[2]) return;
        setAccent([r, g, b]);
        applyColors(r, g, b);
      })
      .catch(() => {});
  }, []);

  const setAccentColor = useCallback((r: number, g: number, b: number) => {
    setAccent([r, g, b]);
    applyColors(r, g, b);
    fetch('/api/theme', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accentR: r, accentG: g, accentB: b }),
    }).catch(() => {});
  }, []);

  const resetAccentColor = useCallback(() => {
    setAccent(DEFAULT_ACCENT);
    removeColors();
    fetch('/api/theme', { method: 'DELETE' }).catch(() => {});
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
