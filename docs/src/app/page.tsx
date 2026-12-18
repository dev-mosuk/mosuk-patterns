import PageHomeClient from '@/app/page.client';

export async function generateMetadata() {
  const title = 'Паттерны mosuk';
  const description =
    'Документация и MCP для архитектуры Next.js и Nest.js: паттерны, соглашения, sync_cursor.';

  return {
    title,
    description,
    openGraph: {
      siteName: process.env.NEXT_PUBLIC_SERVICE_NAME,
      type: 'website',
      locale: 'ru_RU',
      title,
      description,
    },
  };
}

export default function PageHome() {
  return <PageHomeClient />;
}
