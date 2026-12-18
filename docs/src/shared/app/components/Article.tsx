import style from '@/shared/app/components/Article.module.css';
import classNames from 'classnames';
import type { HTMLAttributes } from 'react';

export function Article({ children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <article {...rest} className={classNames(style.article, rest.className)}>
      {children}
    </article>
  );
}
