'use client';

import useSidebarToc from '@/shared/app/hooks/sidebar-toc/hook';
import { Button } from '@mosuk/ui/components/Button';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import Link from 'next/link';
import type { HTMLAttributes } from 'react';

export type SidebarTocItem = {
  id: string;
  label: string;
};

export type SidebarTocProps = HTMLAttributes<HTMLElement> & {
  items: readonly SidebarTocItem[];
};

export function SidebarToc({ items, ...rest }: SidebarTocProps) {
  // 0. Подготовка данных
  const ids = items.map((item) => item.id);
  const { activeId } = useSidebarToc({ ids });

  // 1. Рендер
  return (
    <aside
      {...rest}
      className={classNames(
        'sticky top-14 self-start',
        'hidden xl:flex flex-col gap-2',
        'w-full max-w-64 shrink-0',
        'py-4 px-2',
        rest?.className,
      )}
    >
      <Typography type='p4' variant='tertiary' className={classNames('px-3')}>
        На странице
      </Typography>

      <nav>
        <ul className={classNames('flex flex-col gap-1')}>
          {items.map((item, index) => {
            const isActive = activeId === item.id;

            return (
              <li key={index}>
                <Button
                  as={Link}
                  href={`#${item.id}`}
                  title={item.label}
                  size={8}
                  variant='ghost'
                  isActive={isActive}
                  className={classNames(
                    'flex items-center justify-start',
                    'w-full',
                    'rounded-lg',
                  )}
                >
                  {item.label}
                </Button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}

export declare namespace SidebarToc {
  export type Props = SidebarTocProps;
  export type Item = SidebarTocItem;
}
