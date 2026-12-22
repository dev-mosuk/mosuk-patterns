'use client';

import { Code } from '@/shared/app/components/Code';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageMcpNextClient() {
  return (
    <Content>
      <PageArticle title='MCP Next.js'>
        <Typography type='p2'>
          Сервер `@mosuk/next.js-mcp` отдаёт топики App Router: pages, shared,
          api-client, design, styling, accessibility, SEO и остальные. Установка
          `.cursor` — инструмент `sync_cursor`.
        </Typography>

        <Typography type='h4'>HTTP</Typography>
        <Code language='text' code='https://patterns.mosuk.ru/mcp/next.js' />

        <Typography type='h4'>stdio</Typography>
        <Code language='bash' code='npx -y @mosuk/next.js-mcp@latest' />

        <Typography type='h4'>Инструменты</Typography>
        <Typography type='p2'>
          `list_topics`, `get_topic`, `sync_cursor`, `describe_catalog`,
          `find_solutions`, `get_solution`, `check_code`. Перед нетривиальной
          задачей — `get_topic(workflow)`. Новый экран — `get_topic(screen)`.
          Каталог не читать папкой: не больше 3 карточек через
          `find_solutions` и `get_solution`.
        </Typography>
      </PageArticle>
    </Content>
  );
}
