'use client';

import type {
  UseSidebarTocProps,
  UseSidebarTocResult,
} from '@/shared/app/hooks/sidebar-toc/hook.interface';
import { useEffect, useState } from 'react';

export default function useSidebarToc({
  ids,
}: UseSidebarTocProps): UseSidebarTocResult {
  // 0. Состояние
  const [activeId, setActiveId] = useState<string | undefined>(ids[0]);
  const idsKey = ids.join('|');

  // 1. Scroll-spy по якорям секций
  useEffect(() => {
    const currentIds = idsKey ? idsKey.split('|') : [];

    if (!currentIds.length) {
      return;
    }

    const elements = currentIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!elements.length) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              left.boundingClientRect.top - right.boundingClientRect.top,
          );

        const nextId = visible[0]?.target?.id;

        if (!nextId) {
          return;
        }

        setActiveId(nextId);
      },
      {
        rootMargin: '-56px 0px -60% 0px',
        threshold: [0, 1],
      },
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [idsKey]);

  // 2. Результат
  return { activeId };
}
