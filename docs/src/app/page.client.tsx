'use client';

import { Code } from '@/shared/app/components/Code';
import { Content } from '@/shared/app/components/Content';
import { PageArticle } from '@/shared/app/components/PageArticle';
import { Button } from '@mosuk/ui/components/Button';
import { Typography } from '@mosuk/ui/components/Typography';
import classNames from 'classnames';
import Link from 'next/link';

export default function PageHomeClient() {
  return (
    <Content>
      <PageArticle title='Паттерны разработки mosuk'>
        <Typography type='p2'>
          Справочник архитектуры Next.js и Nest.js: папки, слои, HTTP-контракт и
          соглашения агента. Тот же текст читает человек на сайте и агент через
          MCP.
        </Typography>

        <div className={classNames('flex flex-wrap gap-2')}>
          <Button as={Link} href='/next.js/overview' size={8}>
            Next.js
          </Button>
          <Button
            as={Link}
            href='/nest.js/overview'
            size={8}
            variant='secondary'
          >
            Nest.js
          </Button>
        </div>

        <Typography type='h4'>HTTP MCP</Typography>
        <Code
          language='json'
          code={`{
  "mcpServers": {
    "next-js": { "url": "https://patterns.mosuk.ru/mcp/next.js" },
    "nest-js": { "url": "https://patterns.mosuk.ru/mcp/nest.js" }
  }
}`}
        />

        <Typography type='h4'>stdio</Typography>
        <Code
          language='bash'
          code={`npx -y @mosuk/next.js-mcp@latest
npx -y @mosuk/nest.js-mcp@latest`}
        />
      </PageArticle>
    </Content>
  );
}
