'use client';

import { Mosuk } from '@/shared/app/components/icons/Mosuk';
import { MenuConstants } from '@/shared/app/constants/menu/constants';
import { isHrefActive } from '@/shared/app/utilities/menu/utility';
import { Button } from '@mosuk/ui/components/Button';
import { ScrollShadow } from '@mosuk/ui/components/ScrollShadow';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import { Check, CodeXml } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { HTMLAttributes } from 'react';

function SidebarLogo({ ...rest }: HTMLAttributes<HTMLAnchorElement>) {
  return (
    <Link
      {...rest}
      href='/'
      title='Главная'
      className={classNames(
        'flex items-center justify-start gap-2.5',
        rest.className,
      )}
    >
      <span className={classNames('flex items-center justify-center gap-2')}>
        <Mosuk className={classNames('size-4.5 min-w-4.5 min-h-4.5')} />

        <Typography
          type='p2'
          className={classNames(
            'text-base',
            'font-semibold',
            'leading-relaxed',
          )}
        >
          {process.env.NEXT_PUBLIC_SERVICE_NAME}
        </Typography>
      </span>
    </Link>
  );
}

function SidebarMenu({ ...rest }: ScrollShadow.Props) {
  // 0. Подготовка данных
  const pathname = usePathname();

  // 1. Рендер
  return (
    <ScrollShadow
      {...rest}
      className={classNames('min-h-0 flex-1', rest.className)}
    >
      <nav className={classNames('flex flex-col gap-5', 'pb-4')}>
        {MenuConstants.map((section, sectionIndex) => (
          <div key={sectionIndex} className={classNames('flex flex-col gap-2')}>
            <Typography
              type='p4'
              variant='tertiary'
              className={classNames('px-3')}
            >
              {section.label}
            </Typography>

            <ul className={classNames('flex flex-col gap-1')}>
              {section.items.map((item, itemIndex) => {
                const isActive = isHrefActive(item.href, pathname);
                const Icon = item.icon;

                return (
                  <li key={itemIndex}>
                    <Button
                      as={Link}
                      href={item.href}
                      target={item.target}
                      title={item.label}
                      size={8}
                      variant={'ghost'}
                      isActive={isActive}
                      className={classNames(
                        'flext items-center justify-start',
                        'w-full',
                        'rounded-lg',
                      )}
                    >
                      {Icon ? <Icon strokeWidth={2} /> : null}

                      {item.label}

                      {isActive ? (
                        <Check
                          strokeWidth={1.5}
                          className={classNames(
                            'size-3 min-w-3 min-h-3',
                            'ml-auto',
                          )}
                        />
                      ) : item.dev ? (
                        <CodeXml
                          strokeWidth={1.5}
                          className={classNames(
                            'size-3 min-w-3 min-h-3',
                            'ml-auto',
                            'opacity-25',
                          )}
                        />
                      ) : null}
                    </Button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
    </ScrollShadow>
  );
}

export function SidebarDesktop({ ...rest }: HTMLAttributes<HTMLElement>) {
  return (
    <aside
      {...rest}
      className={classNames(
        'fixed top-0 left-0 z-100',
        'hidden lg:flex flex-col gap-4',
        'w-64 h-screen',
        'py-4',
        rest?.className,
      )}
    >
      <SidebarLogo className={classNames('px-5')} />
      <SidebarMenu className={classNames('px-2.5')} />
    </aside>
  );
}
