import type { Theme } from '@/shared/app/providers/theme/context/context.interface';

const THEME_KEY = 'theme';
const DEFAULT_THEME: Theme = 'light';

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'dark';
}

const themeService = {
  read(): Theme {
    if (typeof window === 'undefined') {
      return DEFAULT_THEME;
    }

    try {
      const value = window.localStorage.getItem(THEME_KEY);

      return isTheme(value) ? value : DEFAULT_THEME;
    } catch {
      return DEFAULT_THEME;
    }
  },

  write(theme: Theme): void {
    if (typeof window === 'undefined') {
      return;
    }

    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore quota / private mode
    }
  },

  apply(theme: Theme): void {
    if (typeof document === 'undefined') {
      return;
    }

    document.documentElement.setAttribute('data-theme', theme);
  },
};

export default themeService;
