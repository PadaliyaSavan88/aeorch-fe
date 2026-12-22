'use client';

import { createContext, useContext, useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { SITE_THEMES, type SiteThemeName, type SiteThemeTokens } from '@/lib/siteTheme';

const STORAGE_KEY = 'aeorch-theme';

interface SiteThemeContextValue {
  themeName: SiteThemeName;
  theme: SiteThemeTokens;
  toggleTheme: () => void;
}

const SiteThemeContext = createContext<SiteThemeContextValue | null>(null);

export function useSiteTheme(): SiteThemeContextValue {
  const ctx = useContext(SiteThemeContext);
  if (!ctx) throw new Error('useSiteTheme must be used within SiteThemeProvider');
  return ctx;
}

export default function SiteThemeProvider({ children }: { children: ReactNode }) {
  // The inline script in app/layout.tsx has already set data-theme before first paint
  // (saved choice, then system preference, then light). Read it back rather than guessing.
  const [themeName, setThemeName] = useState<SiteThemeName>('light');

  useEffect(() => {
    if (document.documentElement.getAttribute('data-theme') === 'dark') setThemeName('dark');
  }, []);

  function toggleTheme() {
    setThemeName(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage can be unavailable (private mode); the toggle still works for this visit.
      }
      return next;
    });
  }

  const theme = SITE_THEMES[themeName];

  const rootStyle: CSSProperties = {
    background: theme.bg,
    color: theme.textPrimary,
    minHeight: '100vh',
    fontFamily: 'var(--font-sans)',
  };

  return (
    <SiteThemeContext.Provider value={{ themeName, theme, toggleTheme }}>
      <div style={rootStyle}>{children}</div>
    </SiteThemeContext.Provider>
  );
}
