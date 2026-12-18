import type {
  MenuConstantItem,
  MenuConstantSection,
} from '@/shared/app/constants/menu/constants.interface';

export function flattenMenuItems(
  sections: MenuConstantSection[],
): MenuConstantItem[] {
  return sections.flatMap((section) => section.items);
}

export function findMenuItemByPathname(
  sections: MenuConstantSection[],
  pathname: string,
): MenuConstantItem | undefined {
  // 0. Поиск самого длинного href
  return flattenMenuItems(sections)
    .slice()
    .sort((left, right) => right.href.length - left.href.length)
    .find((item) => isHrefActive(item.href, pathname));
}

export function isHrefActive(href: string, pathname: string) {
  // 0. Точное совпадение или вложенный путь
  if (href === '/') {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export function getMenuNeighbors(
  sections: MenuConstantSection[],
  pathname: string,
): {
  prev?: MenuConstantItem;
  next?: MenuConstantItem;
  current?: MenuConstantItem;
} {
  // 0. Плоский список в порядке меню
  const items = flattenMenuItems(sections);
  const current = findMenuItemByPathname(sections, pathname);

  if (!current) {
    return {};
  }

  // 1. Индекс текущего пункта
  const index = items.findIndex((item) => item.href === current.href);

  if (index === -1) {
    return { current };
  }

  // 2. Соседи
  return {
    current,
    prev: index > 0 ? items[index - 1] : undefined,
    next: index < items.length - 1 ? items[index + 1] : undefined,
  };
}
