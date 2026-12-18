'use client';

import { Code } from '@/shared/app/components/Code';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Typography } from '@mosuk/ui/components/Typography';

export default function PageMcpNestClient() {
  return (
    <Content>
      <PageArticle title='MCP Nest.js'>
        <Typography type='p2'>
          Сервер `@mosuk/nest.js-mcp` описывает flat Nest API (эталон
          `app/users/`): controllers, providers, services, DTOs. Установка
          `.cursor` — `sync_cursor`.
        </Typography>

        <Typography type='h4'>HTTP</Typography>
        <Code language='text' code='https://patterns.mosuk.ru/mcp/nest.js' />

        <Typography type='h4'>stdio</Typography>
        <Code language='bash' code='npx -y @mosuk/nest.js-mcp@latest' />

        <Typography type='h4'>Инструменты</Typography>
        <Typography type='p2'>
          `list_topics`, `get_topic`, `sync_cursor`. HTTP-методы публичного API:
          `read` / `create` / `update` / `delete`, не `index`.
        </Typography>
      </PageArticle>
    </Content>
  );
}
