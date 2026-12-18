'use client';

import { Code } from '@/shared/app/components/Code';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import type { Components } from 'react-markdown';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

const components: Components = {
  h1: ({ children }) => (
    <Typography type='h3' id={slugify(String(children))}>
      {children}
    </Typography>
  ),
  h2: ({ children }) => (
    <Typography
      type='h4'
      id={slugify(String(children))}
      className={classNames('mt-8')}
    >
      {children}
    </Typography>
  ),
  h3: ({ children }) => (
    <Typography
      type='h5'
      id={slugify(String(children))}
      className={classNames('mt-6')}
    >
      {children}
    </Typography>
  ),
  // eslint-disable-next-line id-length -- react-markdown HTML tag key
  p: ({ children: paragraph }) => (
    <Typography type='p2' className={classNames('text-pretty')}>
      {paragraph}
    </Typography>
  ),
  li: ({ children }) => (
    <li>
      <Typography type='p2'>{children}</Typography>
    </li>
  ),
  ul: ({ children }) => (
    <ul className={classNames('flex flex-col gap-2', 'pl-5', 'list-disc')}>
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className={classNames('flex flex-col gap-2', 'pl-5', 'list-decimal')}>
      {children}
    </ol>
  ),
  a: ({ href, children }) => (
    <a
      href={href}
      className={classNames('text-primary-600 underline underline-offset-2')}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noreferrer' : undefined}
    >
      {children}
    </a>
  ),
  code: ({ className, children }) => {
    const language = /language-(\w+)/.exec(className ?? '')?.[1];
    const text = String(children).replace(/\n$/, '');

    if (!language) {
      return (
        <code
          className={classNames(
            'px-1 py-0.5',
            'rounded-md',
            'bg-gray-100 dark:bg-zinc-900',
            'text-sm',
          )}
        >
          {text}
        </code>
      );
    }

    return <Code language={language} code={text} />;
  },
  table: ({ children }) => (
    <div className={classNames('overflow-x-auto')}>
      <table className={classNames('w-full text-left text-sm')}>
        {children}
      </table>
    </div>
  ),
  th: ({ children }) => (
    <th
      className={classNames('border-b border-zinc-200 px-3 py-2 font-semibold')}
    >
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className={classNames('border-b border-zinc-100 px-3 py-2')}>
      {children}
    </td>
  ),
};

export function MarkdownDoc({ markdown }: { markdown: string }) {
  return (
    <div className={classNames('flex flex-col gap-4')}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
