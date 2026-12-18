import PageMcpNestClient from '@/app/overview/mcp-nest/page.client';

export async function generateMetadata() {
  return {
    title: 'MCP Nest.js',
    description: 'Как подключить @mosuk/nest.js-mcp по HTTP и stdio.',
  };
}

export default function PageMcpNest() {
  return <PageMcpNestClient />;
}
