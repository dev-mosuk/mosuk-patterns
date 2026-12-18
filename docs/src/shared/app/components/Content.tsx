'use client';

import style from '@/shared/app/components/Content.module.css';
import {
  SidebarToc,
  type SidebarTocItem,
} from '@/shared/app/layout/SidebarToc';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';

export type ContentProps = HTMLAttributes<HTMLDivElement> & {
  toc?: readonly SidebarTocItem[];
};

export function Content({ children, toc, ...rest }: ContentProps) {
  // 0. Колонка контента
  const column = (
    <div {...rest} className={classNames(style.content, rest.className)}>
      {children}
    </div>
  );

  // 1. Без TOC - одна колонка
  if (!toc?.length) {
    return column;
  }

  // 2. С TOC - статья + SidebarToc
  return (
    <div
      className={classNames('w-full', 'flex justify-center gap-0', 'mx-auto')}
    >
      {column}
      <SidebarToc items={toc} />
    </div>
  );
}

export declare namespace Content {
  export type Props = ContentProps;
}
