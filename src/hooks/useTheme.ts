import { useEffect, useState } from 'react';
import type { Theme } from '../types/run';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('runforge-theme') as Theme) || 'dark',
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('runforge-theme', theme);
  }, [theme]);

  return {
    theme,
    toggleTheme: () =>
      setTheme((value) => (value === 'dark' ? 'light' : 'dark')),
  };
}
