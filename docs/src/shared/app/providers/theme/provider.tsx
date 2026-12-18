'use client';

import themeService from '@/shared/app/providers/theme/.partials/services/service';
import ThemeContext from '@/shared/app/providers/theme/context/context';
import type { Theme } from '@/shared/app/providers/theme/context/context.interface';
import { ThemeProviderProps } from '@/shared/app/providers/theme/provider.interface';
import { useCallback, useEffect, useState } from 'react';

export default function ThemeProvider({ children }: ThemeProviderProps) {
  // 0. Состояние
  const [theme, setThemeState] = useState<Theme>(() => themeService.read());

  // 1. Применение и гидрация
  useEffect(() => {
    const next = themeService.read();
    setThemeState(next);
    themeService.apply(next);
  }, []);

  useEffect(() => {
    themeService.apply(theme);
    themeService.write(theme);
  }, [theme]);

  // 2. Обработчики
  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
  }, []);

  // 3. Рендер
  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
