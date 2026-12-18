'use client';

import { Article } from '@/shared/app/components/Article';
import useMenuNeighbors from '@/shared/app/hooks/menu-neighbors/hook';
import { Button } from '@mosuk/ui/components/Button';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';

export type PageArticleProps = {
  title: string;
  children?: ReactNode;
};

export function PageArticle({ title, children }: PageArticleProps) {
  // 0. Данные
  const { prev, next } = useMenuNeighbors();

  // 1. Рендер
  return (
    <Article>
      <div className={classNames('flex items-center justify-between gap-4')}>
        <Typography type='h3'>{title}</Typography>

        <nav className={classNames('flex items-center justify-center gap-2')}>
          <Button
            as={Link}
            href={prev?.href ?? '#'}
            size={8}
            format='icon'
            variant='secondary'
            isDisabled={!prev}
          >
            <ArrowLeft />
          </Button>

          <Button
            as={Link}
            href={next?.href ?? '#'}
            size={8}
            format='icon'
            variant='secondary'
            isDisabled={!next}
          >
            <ArrowRight />
          </Button>
        </nav>
      </div>

      {children}
    </Article>
  );
}

export declare namespace PageArticle {
  export type Props = PageArticleProps;
}
