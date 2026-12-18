'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function useHtmlScrollPages() {
  // 0. Подготовка
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  // 1. Монтирование
  const [isMounted, setIsMounted] = useState(false);

  // 2. Эффекты
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // 2.1. Обновление скролла при переходе на другую страницу
  useEffect(() => {
    if (!isMounted) {
      return;
    }

    if (isFirstRender.current) {
      isFirstRender.current = false;

      return;
    }

    if (window.location.hash) {
      return;
    }

    window.scrollTo(0, 0);

    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
    });
  }, [pathname, isMounted]);
}
