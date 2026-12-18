'use client';

import { Github } from '@/shared/app/components/icons/Github';
import { Mosuk } from '@/shared/app/components/icons/Mosuk';
import { Npm } from '@/shared/app/components/icons/Npm';
import useTheme from '@/shared/app/hooks/theme/hook';
import { Button } from '@mosuk/ui/components/Button';
import { ButtonGroup } from '@mosuk/ui/components/ButtonGroup';
import { useScreenSize } from '@mosuk/ui/hooks/ScreenSize';
import classNames from 'classnames';
import { Moon, Sun } from 'lucide-react';
import Link from 'next/link';
import { HTMLAttributes, useEffect, useState } from 'react';

export function HeaderDesktop({ ...rest }: HTMLAttributes<HTMLElement>) {
  const { isMobile } = useScreenSize();
  const { theme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState<boolean>(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted || isMobile) {
    return null;
  }

  return (
    <header
      {...rest}
      className={classNames(
        'sticky top-0 z-100',
        'hidden',
        'lg:flex items-center justify-end gap-2.5',
        'h-14',
        'px-4',
        'bg-white dark:bg-zinc-950',
        rest.className,
      )}
    >
      <ButtonGroup size={8} variant={'secondary'} isDetached={true}>
        <Button
          as={Link}
          href='https://www.npmjs.com/package/@mosuk/next.js-mcp'
          target='_blank'
        >
          <Npm className={classNames('text-red-500')} />
          npm
        </Button>

        <ButtonGroup.Separator />

        <Button
          as={Link}
          href='https://github.com/dev-mosuk/mosuk-mcp'
          target='_blank'
        >
          <Github className={classNames('text-zinc-500')} />
          GitHub
        </Button>

        <ButtonGroup.Separator />

        <Button as={Link} href='https://ui.mosuk.ru' target='_blank' size={7}>
          <Mosuk />
          ui.mosuk
        </Button>
      </ButtonGroup>

      <Button
        format='icon'
        size={8}
        variant={'secondary'}
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? <Sun /> : <Moon />}
      </Button>

      <div
        aria-hidden
        className={classNames(
          'pointer-events-none absolute inset-x-0 top-full',
          'h-6',
          'bg-linear-to-b from-white to-transparent',
          'dark:from-zinc-950 dark:to-transparent',
        )}
      />
    </header>
  );
}
