import PageMcpNextClient from '@/app/overview/mcp-next/page.client';

export async function generateMetadata() {
  return {
    title: 'MCP Next.js',
    description: 'Как подключить @mosuk/next.js-mcp по HTTP и stdio.',
  };
}

export default function PageMcpNext() {
  return <PageMcpNextClient />;
}
