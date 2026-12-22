import {
  filesFromTopics,
  McpContentReadUtility,
  registerCatalogTools,
  registerCursorSyncTool,
  registerTopicTools,
  type CursorFile,
} from './lib/index.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { nextJsInstructions } from './instructions.js';
import { nextJsContentDir, nextJsTopics } from './topics.js';

export function readNextJsTopic(id: string): string | null {
  return McpContentReadUtility.index(nextJsContentDir(), id);
}

export function nextJsCursorFiles(): CursorFile[] {
  return filesFromTopics(nextJsTopics, (id) => {
    const body = readNextJsTopic(id);

    if (!body) {
      throw new Error(`Missing MCP topic file: ${id}`);
    }

    return body;
  });
}

export function createNextJsMcpServer(): McpServer {
  const server = new McpServer(
    { name: '@mosuk/next.js-mcp', version: '1.0.0' },
    { instructions: nextJsInstructions },
  );

  registerTopicTools(server, nextJsTopics, nextJsContentDir());
  registerCatalogTools(server);
  registerCursorSyncTool(server, {
    files: () => nextJsCursorFiles(),
  });

  return server;
}
