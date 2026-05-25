
import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { THEMES } from '../themes';
import type { Theme } from '../types';

interface ThemeContextType {
  theme: Theme;
  setTheme: (themeName: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const hexToRgb = (hex: string): string => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)} ${parseInt(result[2], 16)} ${parseInt(result[3], 16)}`
    : '0 0 0';
};


export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(THEMES[0]);

  useEffect(() => {
    const savedThemeName = localStorage.getItem('portfolio-theme');
    const initialTheme = THEMES.find(t => t.name === savedThemeName) || THEMES[0];
    setThemeState(initialTheme);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const { colors } = theme;

    root.style.setProperty('--color-primary', hexToRgb(colors.primary));
    root.style.setProperty('--color-background', hexToRgb(colors.background));
    root.style.setProperty('--color-card', hexToRgb(colors.card));
    root.style.setProperty('--color-card-border', hexToRgb(colors.cardBorder));
    root.style.setProperty('--color-text-primary', hexToRgb(colors.textPrimary));
    root.style.setProperty('--color-text-secondary', hexToRgb(colors.textSecondary));
    root.style.setProperty('--color-text-accent', hexToRgb(colors.textAccent));
    
    localStorage.setItem('portfolio-theme', theme.name);
  }, [theme]);

  const setTheme = (themeName: string) => {
    const newTheme = THEMES.find(t => t.name === themeName);
    if (newTheme) {
      setThemeState(newTheme);
    }
  };

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
