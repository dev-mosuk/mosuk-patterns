import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

type ToolResult = {
  content: { type: 'text'; text: string }[];
  structuredContent?: Record<string, unknown>;
  isError?: boolean;
};

type ToolConfig = {
  title?: string;
  description?: string;
  inputSchema?: Record<string, z.ZodTypeAny>;
};

export function registerMcpTool(
  server: McpServer,
  name: string,
  config: ToolConfig,
  handler: (args: any) => Promise<ToolResult> | ToolResult,
): void {
  (
    server.registerTool as (
      toolName: string,
      toolConfig: ToolConfig,
      toolHandler: (args: any) => Promise<ToolResult> | ToolResult,
    ) => void
  )(name, config, handler);
}
