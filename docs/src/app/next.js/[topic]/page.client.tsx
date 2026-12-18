'use client';

import { Content } from '@/shared/app/components/Content';
import { MarkdownDoc } from '@/shared/app/components/MarkdownDoc';
import { PageArticle } from '@/shared/app/components/PageArticle';
import type { SidebarTocItem } from '@/shared/app/layout/SidebarToc';

export default function PageTopicClient({
  title,
  markdown,
  toc,
}: {
  title: string;
  markdown: string;
  toc: readonly SidebarTocItem[];
}) {
  return (
    <Content toc={toc}>
      <PageArticle title={title}>
        <MarkdownDoc markdown={markdown} />
      </PageArticle>
    </Content>
  );
}
