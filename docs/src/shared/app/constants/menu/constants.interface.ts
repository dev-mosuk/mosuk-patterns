import type { LucideIcon } from 'lucide-react';

export type MenuConstantItem = {
  label: string;
  href: string;
  target?: '_self' | '_blank';
  icon?: LucideIcon;
  dev?: boolean;
};

export type MenuConstantSection = {
  label: string;
  items: MenuConstantItem[];
};
