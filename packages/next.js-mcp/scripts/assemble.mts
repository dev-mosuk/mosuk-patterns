import { build, type BuildOptions } from 'esbuild';
import {
  chmodSync,
  cpSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const sourcePkg = JSON.parse(
  readFileSync(join(root, 'package.json'), 'utf8'),
) as {
  name: string;
  version: string;
  author: string;
  license: string;
  repository: unknown;
  publishConfig: unknown;
  dependencies: Record<string, string>;
};

export function esbuildOptions(): BuildOptions {
  return {
    entryPoints: {
      index: join(root, 'src/index.ts'),
      'mosuk-next-js-mcp': join(root, 'src/mosuk-next-js-mcp.ts'),
    },
    outdir: dist,
    bundle: true,
    platform: 'node',
    format: 'esm',
    target: 'node20',
    external: ['@modelcontextprotocol/sdk', '@modelcontextprotocol/sdk/*', 'zod'],
  };
}

function cleanDistJs(): void {
  mkdirSync(dist, { recursive: true });

  for (const name of readdirSync(dist)) {
    if (name.endsWith('.js') || name.endsWith('.js.map')) {
      rmSync(join(dist, name), { force: true });
    }
  }
}

function writePackageFiles(): void {
  writeFileSync(
    join(dist, 'package.json'),
    `${JSON.stringify(
      {
        name: sourcePkg.name,
        version: sourcePkg.version,
        author: sourcePkg.author,
        license: sourcePkg.license,
        type: 'module',
        repository: sourcePkg.repository,
        publishConfig: sourcePkg.publishConfig,
        bin: {
          'mosuk-next-js-mcp': './mosuk-next-js-mcp.js',
        },
        exports: {
          '.': {
            import: {
              types: './index.d.ts',
              default: './index.js',
            },
          },
          './package.json': './package.json',
        },
        dependencies: sourcePkg.dependencies,
      },
      null,
      2,
    )}\n`,
  );

  writeFileSync(
    join(dist, 'README.md'),
    `# @mosuk/next.js-mcp

Next.js architecture MCP for mosuk patterns.

\`\`\`bash
npx -y @mosuk/next.js-mcp@latest
\`\`\`

HTTP: https://patterns.mosuk.ru/mcp/next.js  
Docs: https://patterns.mosuk.ru/next.js
`,
  );

  writeFileSync(
    join(dist, 'index.d.ts'),
    `import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

export type TopicSpec = {
  id: string;
  title: string;
  description: string;
  skillPath: string;
  rulePath: string;
  globs?: string;
  alwaysApply?: boolean;
  ruleInvariants?: readonly string[];
};

export type CursorFile = {
  path: string;
  content: string;
};

export declare const nextJsTopics: TopicSpec[];
export declare function nextJsContentDir(): string;
export declare const nextJsInstructions: string;
export declare function readNextJsTopic(id: string): string | null;
export declare function nextJsCursorFiles(): CursorFile[];
export declare function createNextJsMcpServer(): McpServer;
`,
  );
}

export function copyContent(): void {
  cpSync(join(root, 'src/content'), join(dist, 'content'), { recursive: true });
}

export function copyCursor(): void {
  const cursorSrc = join(root, 'cursor');
  const cursorDist = join(dist, 'cursor');
  rmSync(cursorDist, { recursive: true, force: true });
  cpSync(cursorSrc, cursorDist, { recursive: true });
}

export async function assemble(): Promise<void> {
  cleanDistJs();
  await build(esbuildOptions());

  const binPath = join(dist, 'mosuk-next-js-mcp.js');
  const bin = readFileSync(binPath, 'utf8');
  if (!bin.startsWith('#!')) {
    writeFileSync(binPath, `#!/usr/bin/env node\n${bin}`);
  }
  chmodSync(binPath, 0o755);

  copyContent();
  copyCursor();
  writePackageFiles();
}

const isMain =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(process.argv[1]!).href;

if (isMain) {
  await assemble();
  console.log('assembled @mosuk/next.js-mcp dist');
}
