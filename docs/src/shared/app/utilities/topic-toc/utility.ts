import type { SidebarTocItem } from '@/shared/app/layout/SidebarToc';

export function topicTocFromMarkdown(markdown: string): SidebarTocItem[] {
  const items: SidebarTocItem[] = [];

  for (const line of markdown.split('\n')) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());

    if (!match) {
      continue;
    }

    const label = match[2].replace(/[`*_]/g, '').trim();
    const id = label
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s-]/gu, '')
      .trim()
      .replace(/\s+/g, '-');

    if (!id) {
      continue;
    }

    items.push({ id, label });
  }

  return items;
}
