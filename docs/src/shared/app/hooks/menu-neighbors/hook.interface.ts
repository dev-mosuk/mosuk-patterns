import type { MenuConstantItem } from '@/shared/app/constants/menu/constants.interface';

export type UseMenuNeighborsProps = {
  prev?: MenuConstantItem;
  next?: MenuConstantItem;
  current?: MenuConstantItem;
};
