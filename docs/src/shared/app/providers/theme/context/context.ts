import { ThemeContextProps } from '@/shared/app/providers/theme/context/context.interface';
import { createContext } from 'react';

const ThemeContext = createContext<ThemeContextProps | null>(null);

export default ThemeContext;
