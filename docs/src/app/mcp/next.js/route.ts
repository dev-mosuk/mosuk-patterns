import { handleMcpRequest, mcpOptionsResponse } from '@/shared/mcp/handle';
import { createNextJsMcpServer } from '@mosuk/next.js-mcp';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<Response> {
  return handleMcpRequest(req, createNextJsMcpServer);
}

export async function POST(req: Request): Promise<Response> {
  return handleMcpRequest(req, createNextJsMcpServer);
}

export async function DELETE(req: Request): Promise<Response> {
  return handleMcpRequest(req, createNextJsMcpServer);
}

export async function OPTIONS(): Promise<Response> {
  return mcpOptionsResponse();
}
