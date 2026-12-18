'use client';

import { MenuConstants } from '@/shared/app/constants/menu/constants';
import type { UseMenuNeighborsProps } from '@/shared/app/hooks/menu-neighbors/hook.interface';
import { getMenuNeighbors } from '@/shared/app/utilities/menu/utility';
import { usePathname } from 'next/navigation';

export default function useMenuNeighbors(): UseMenuNeighborsProps {
  // 0. Подготовка данных
  const pathname = usePathname();

  // 1. Соседи по меню
  return getMenuNeighbors(MenuConstants, pathname);
}
