import type { CursorFile } from './bundle.js';
import {
  cursorCreateWritePolicy,
  cursorUpdateWritePolicy,
  type CursorSyncInstall,
  partitionCursorPaths,
} from './cursor-install.js';
import { mcpError, mcpText } from './result.js';
import { registerMcpTool } from './tool.js';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';

export type CursorBundleSource = {
  files: () => CursorFile[];
  retiredPaths?: readonly string[];
};

export function buildCursorSyncInstall(
  mode: 'create' | 'update',
  source: CursorBundleSource,
  paths?: readonly string[],
): CursorSyncInstall {
  const write = source.files();

  if (mode === 'create') {
    return {
      mode: 'create',
      write_policy: cursorCreateWritePolicy,
      write,
      keep: [],
      delete: [],
    };
  }

  const { keep, delete: remove } = partitionCursorPaths(
    write,
    paths ?? [],
    source.retiredPaths ?? [],
  );

  return {
    mode: 'update',
    write_policy: cursorUpdateWritePolicy,
    write,
    keep,
    delete: remove,
  };
}

export function registerCursorSyncTool(
  server: McpServer,
  source: CursorBundleSource,
): void {
  registerMcpTool(
    server,
    'sync_cursor',
    {
      title: 'Sync cursor bundle',
      description:
        'Return .cursor files for this MCP module. create: write all paths. update: pass relative paths under .cursor/; overwrite write, keep unrelated paths, delete retired only.',
      inputSchema: {
        mode: z.enum(['create', 'update']),
        paths: z
          .array(z.string())
          .optional()
          .describe('Required for update: paths relative to package .cursor/'),
      },
    },
    async ({ mode, paths }) => {
      if (mode === 'update' && (!paths || paths.length === 0)) {
        return mcpError({
          error: 'update requires paths listed under .cursor/.',
          next: 'List .cursor files, then retry sync_cursor with mode update.',
        });
      }

      try {
        const payload = buildCursorSyncInstall(mode, source, paths);

        return mcpText(JSON.stringify(payload, null, 2), payload);
      } catch (error) {
        return mcpError({
          error: error instanceof Error ? error.message : String(error),
        });
      }
    },
  );
}
