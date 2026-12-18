import { handleMcpRequest, mcpOptionsResponse } from '@/shared/mcp/handle';
import { createNestJsMcpServer } from '@mosuk/nest.js-mcp';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(req: Request): Promise<Response> {
  return handleMcpRequest(req, createNestJsMcpServer);
}

export async function POST(req: Request): Promise<Response> {
  return handleMcpRequest(req, createNestJsMcpServer);
}

export async function DELETE(req: Request): Promise<Response> {
  return handleMcpRequest(req, createNestJsMcpServer);
}

export async function OPTIONS(): Promise<Response> {
  return mcpOptionsResponse();
}
