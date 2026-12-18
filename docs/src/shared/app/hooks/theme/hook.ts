'use client';

import { UseThemeProps } from '@/shared/app/hooks/theme/hook.interface';
import ThemeContext from '@/shared/app/providers/theme/context/context';
import { useContext } from 'react';

export default function useTheme(): UseThemeProps {
  // 0. Контекст
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used within <ThemeProvider>');
  }

  // 1. Возврат
  return context;
}
