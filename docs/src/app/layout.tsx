// organize-imports-ignore -- layout.css выше providers: иначе слои kit едут.
import '@/app/layout.css';
import ToastsProvider from '@/shared/app/providers/alerts/provider';
import CookieProvider from '@/shared/app/providers/cookie/provider';
import ThemeProvider from '@/shared/app/providers/theme/provider';
import ThemeScript from '@/shared/app/providers/theme/script';
import AppLayout from '@/shared/app/layout/AppLayout';
import classNames from 'classnames';
import { Nunito } from 'next/font/google';

export const metadata = {
  icons: {
    icon: [
      {
        url:
          process.env.NEXT_PUBLIC_SERVICE_URL + '/static/logo/logo-256x256.ico',
        sizes: '256x256',
        type: 'image/x-icon',
      },
      {
        url:
          process.env.NEXT_PUBLIC_SERVICE_URL + '/static/logo/logo-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

const nunito = Nunito({
  subsets: ['latin', 'cyrillic'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang='ru'
      className={classNames(nunito.className)}
      suppressHydrationWarning
    >
      <body>
        <ThemeScript />
        <ToastsProvider>
          <CookieProvider>
            <ThemeProvider>
              <AppLayout>{children}</AppLayout>
            </ThemeProvider>
          </CookieProvider>
        </ToastsProvider>
      </body>
    </html>
  );
}
