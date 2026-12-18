import {
  filesFromTopics,
  McpContentReadUtility,
  registerCursorSyncTool,
  registerTopicTools,
  type CursorFile,
} from './lib/index.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { nestJsInstructions } from './instructions.js';
import { nestJsContentDir, nestJsTopics } from './topics.js';

export function readNestJsTopic(id: string): string | null {
  return McpContentReadUtility.index(nestJsContentDir(), id);
}

export function nestJsCursorFiles(): CursorFile[] {
  return filesFromTopics(nestJsTopics, (id) => {
    const body = readNestJsTopic(id);

    if (!body) {
      throw new Error(`Missing MCP topic file: ${id}`);
    }

    return body;
  });
}

export function createNestJsMcpServer(): McpServer {
  const server = new McpServer(
    { name: '@mosuk/nest.js-mcp', version: '1.0.0' },
    { instructions: nestJsInstructions },
  );

  registerTopicTools(server, nestJsTopics, nestJsContentDir());
  registerCursorSyncTool(server, {
    files: () => nestJsCursorFiles(),
  });

  return server;
}
