import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { THEMES } from '../themes';
import type { Theme } from '../types';
import { PaletteIcon, CheckIcon } from './icons';

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const { darkThemes, lightThemes } = useMemo(() => {
    return THEMES.reduce<{ darkThemes: Theme[], lightThemes: Theme[] }>((acc, t) => {
      if (t.type === 'light') {
        acc.lightThemes.push(t);
      } else {
        acc.darkThemes.push(t);
      }
      return acc;
    }, { darkThemes: [], lightThemes: [] });
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const ThemeSwatchButton = ({ t }: { t: Theme }) => (
    <button
      key={t.name}
      title={t.name}
      onClick={() => {
        setTheme(t.name);
        setIsOpen(false);
      }}
      className={`relative w-10 h-10 rounded-md cursor-pointer transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card ${
        theme.name === t.name ? 'ring-2 ring-primary' : 'ring-1 ring-transparent hover:ring-primary/50'
      }`}
    >
      <div className="w-full h-full rounded-md overflow-hidden grid grid-cols-2 grid-rows-2">
        <div style={{ backgroundColor: t.colors.primary }}></div>
        <div style={{ backgroundColor: t.colors.textPrimary }}></div>
        <div style={{ backgroundColor: t.colors.card }}></div>
        <div style={{ backgroundColor: t.colors.background }}></div>
      </div>
      {theme.name === t.name && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary/50 rounded-md">
          <CheckIcon className="w-5 h-5 text-white" />
        </div>
      )}
    </button>
  );

  return (
    <div ref={panelRef} className="fixed bottom-6 left-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Change theme"
        className="bg-card text-text-primary rounded-full p-3 shadow-lg hover:bg-card-border/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 ease-in-out"
      >
        <PaletteIcon className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="absolute bottom-full mb-3 w-64 max-h-80 overflow-y-auto bg-card border border-card-border rounded-lg shadow-2xl p-4">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-text-secondary text-sm mb-3 px-1">Dark Themes</h4>
              <div className="grid grid-cols-4 gap-3">
                {darkThemes.map((t) => (
                  <ThemeSwatchButton key={t.name} t={t} />
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-text-secondary text-sm mb-3 px-1">Light Themes</h4>
              <div className="grid grid-cols-4 gap-3">
                {lightThemes.map((t) => (
                  <ThemeSwatchButton key={t.name} t={t} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;