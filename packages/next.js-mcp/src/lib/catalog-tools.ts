import {
  REFERENCE_CONTEXTS,
  SCREEN_TYPES,
} from '../references/index.js';
import { checkCode } from './check-code.js';
import {
  assertSolutionReadLimit,
  describeCatalog,
  findSolutions,
  getSolution,
} from './references.js';
import { mcpError, mcpText } from './result.js';
import { registerMcpTool } from './tool.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

const screenReads = new Map<string, number>();

export function resetSolutionReads(): void {
  screenReads.clear();
}

export function registerCatalogTools(server: McpServer): void {
  registerMcpTool(
    server,
    'describe_catalog',
    {
      title: 'Describe catalog',
      description:
        'Map of verified families: id and problem. No composition. One call. Does not replace find_solutions.',
      inputSchema: {
        type: z.enum(SCREEN_TYPES).optional().describe('Screen type filter'),
      },
    },
    async ({ type }) => {
      const payload = { families: describeCatalog(type) };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );

  registerMcpTool(
    server,
    'find_solutions',
    {
      title: 'Find solutions',
      description:
        'Up to 5 verified hits: id, problem, when. No antipattern, no draft. Filter by type except other, and by context or shared. One retry with a broader word if the first call returns 0.',
      inputSchema: {
        query: z.string().describe('Task text'),
        type: z.enum(SCREEN_TYPES).optional(),
        context: z.enum(REFERENCE_CONTEXTS).optional(),
      },
    },
    async ({ query, type, context }) => {
      const hits = findSolutions(query, type, context);
      const payload = { hits };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );

  registerMcpTool(
    server,
    'get_solution',
    {
      title: 'Get solution',
      description:
        'One verified card. At most 3 calls per screen. Pass the same screen key for one screen task.',
      inputSchema: {
        id: z.string().describe('Card id from find_solutions'),
        screen: z
          .string()
          .optional()
          .describe('Screen task key. Same key shares the 3-card limit.'),
      },
    },
    async ({ id, screen }) => {
      const key = screen?.trim() || 'default';
      const already = screenReads.get(key) ?? 0;
      const limitError = assertSolutionReadLimit(already);

      if (limitError) {
        return mcpError({ error: limitError, id, screen: key });
      }

      const result = getSolution(id);

      if ('error' in result) {
        return mcpError({ error: result.error, id });
      }

      screenReads.set(key, already + 1);

      return mcpText(result.markdown, {
        id: result.record.id,
        reads: already + 1,
        limit: 3,
      });
    },
  );

  registerMcpTool(
    server,
    'check_code',
    {
      title: 'Check code',
      description:
        'Measurable UI defects: native controls, handmade 10-classes, JSON/UUID/ISO/internal enums, unlabeled kit fields, Button without handler. error must be fixed. warn must be fixed or explained in the passport.',
      inputSchema: {
        code: z.string().describe('Screen source to scan'),
      },
    },
    async ({ code }) => {
      const findings = checkCode(code);
      const payload = { findings };

      return mcpText(JSON.stringify(payload, null, 2), payload);
    },
  );
}
