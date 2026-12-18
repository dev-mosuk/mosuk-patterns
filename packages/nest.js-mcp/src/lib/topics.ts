import type { TopicSpec } from './bundle.js';
import { McpContentReadUtility } from './content.js';
import { mcpError, mcpText } from './result.js';
import { registerMcpTool } from './tool.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export function registerTopicTools(
  server: McpServer,
  topics: readonly TopicSpec[],
  contentDir: string,
): void {
  const ids = topics.map((topic) => topic.id) as [string, ...string[]];

  registerMcpTool(
    server,
    'list_topics',
    {
      title: 'List topics',
      description:
        'List rule topics for this server. Call before get_topic. One topic is one skill.',
    },
    async () => {
      const payload = {
        topics: topics.map((topic) => ({
          id: topic.id,
          title: topic.title,
          description: topic.description,
        })),
      };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );

  registerMcpTool(
    server,
    'get_topic',
    {
      title: 'Get topic',
      description:
        'Return one topic markdown. Do not ask for every topic at once.',
      inputSchema: {
        topic: z.enum(ids).describe('Topic id from list_topics'),
      },
    },
    async ({ topic }) => {
      const body = McpContentReadUtility.index(contentDir, topic);

      if (!body) {
        return mcpError({
          error: `Topic "${topic}" is missing on disk.`,
          topics: ids,
        });
      }

      return mcpText(body, { topic });
    },
  );
}
