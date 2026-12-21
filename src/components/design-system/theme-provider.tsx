'use client';

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';

export type Theme = 'Night' | 'Day';

const storageKey = 'leader-academy-theme';
const ThemeContext = createContext<{theme: Theme; setTheme: (theme: Theme) => void} | null>(null);

function isTheme(value: string | null): value is Theme {
  return value === 'Night' || value === 'Day';
}

export function ThemeProvider({children}: {children: ReactNode}) {
  const [theme, setTheme] = useState<Theme>('Night');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let savedTheme: string | null = null;

    try {
      savedTheme = window.localStorage.getItem(storageKey);
    } catch {
      // The documented Night default remains active when storage is unavailable.
    }

    const initialTheme = isTheme(savedTheme) ? savedTheme : 'Night';
    document.documentElement.dataset.theme = initialTheme;
    setTheme(initialTheme);
    setReady(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    if (ready) {
      try {
        window.localStorage.setItem(storageKey, theme);
      } catch {
        // Theme selection still applies for the current page when storage is unavailable.
      }
    }
  }, [ready, theme]);

  return <ThemeContext.Provider value={{theme, setTheme}}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider.');
  }

  return context;
}
