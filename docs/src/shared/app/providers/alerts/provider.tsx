'use client';

import { ToastsProviderProps } from '@/shared/app/providers/alerts/provider.interface';
import { ToastsProvider as ParentToastsProvider } from '@mosuk/ui/providers/Toasts';

export default function ToastsProvider({ children }: ToastsProviderProps) {
  return <ParentToastsProvider>{children}</ParentToastsProvider>;
}
