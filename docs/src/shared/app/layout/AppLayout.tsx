'use client';

import useHtmlScrollPages from '@/shared/app/hooks/html-scroll-pages/hook';
import { HeaderDesktop } from '@/shared/app/layout/HeaderDesktop';
import { SidebarDesktop } from '@/shared/app/layout/SidebarDesktop';
import classNames from 'classnames';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  // 0. Скролл html при смене страницы
  useHtmlScrollPages();

  // 1. Рендер
  return (
    <>
      <SidebarDesktop />

      <main
        className={classNames(
          'relative',
          'w-full h-full min-h-screen',
          'lg:pl-64',
        )}
      >
        <HeaderDesktop />

        {children}
      </main>
    </>
  );
}
