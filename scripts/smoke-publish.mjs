/**
 * Post-build smoke: dist package.json metadata, bundled entry files, runtime import.
 * CI runs `npm run build` before `npm test`; local runs should build first.
 */
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_URL_FRAGMENT = 'github.com/dev-mosuk/mosuk-mcp';

function assertDistPackage(distRelative, binFile, readerName) {
  const distRoot = join(repoRoot, distRelative);
  const pkgPath = join(distRoot, 'package.json');
  const indexPath = join(distRoot, 'index.js');
  const binPath = join(distRoot, binFile);

  if (!existsSync(pkgPath)) {
    throw new Error(`Missing ${pkgPath} — run \`npm run build\` first`);
  }

  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
  if (typeof pkg.name !== 'string' || !pkg.name) {
    throw new Error(`${pkgPath}: missing name`);
  }
  if (typeof pkg.version !== 'string' || !pkg.version) {
    throw new Error(`${pkgPath}: missing version`);
  }
  if (!pkg.bin || typeof pkg.bin !== 'object') {
    throw new Error(`${pkgPath}: missing bin`);
  }

  const repoUrl =
    typeof pkg.repository === 'string'
      ? pkg.repository
      : (pkg.repository?.url ?? '');
  if (!String(repoUrl).includes(REPO_URL_FRAGMENT)) {
    throw new Error(
      `${pkgPath}: repository.url must contain ${REPO_URL_FRAGMENT}, got ${JSON.stringify(repoUrl)}`,
    );
  }

  for (const filePath of [indexPath, binPath]) {
    if (!existsSync(filePath)) {
      throw new Error(`Missing ${filePath}`);
    }

    const source = readFileSync(filePath, 'utf8');
    if (source.includes("from '@/") || source.includes('from "@/')) {
      throw new Error(
        `${filePath}: still contains @/ imports — assemble/watch must emit a bundle`,
      );
    }
    if (source.includes('@mosuk/mcp-core')) {
      throw new Error(
        `${filePath}: still references private @mosuk/mcp-core — expected esbuild bundle`,
      );
    }
  }

  return { distRoot, pkg, readerName };
}

const packages = [
  assertDistPackage(
    'packages/next.js-mcp/dist',
    'mosuk-next-js-mcp.js',
    'readNextJsTopic',
  ),
  assertDistPackage(
    'packages/nest.js-mcp/dist',
    'mosuk-nest-js-mcp.js',
    'readNestJsTopic',
  ),
];

for (const item of packages) {
  const mod = await import(pathToFileURL(join(item.distRoot, 'index.js')).href);
  const read = mod[item.readerName];
  if (typeof read !== 'function') {
    throw new Error(`${item.pkg.name}: missing export ${item.readerName}`);
  }

  const overview = read('overview');
  const workflow = read('workflow');
  if (!overview || !overview.includes('MCP')) {
    throw new Error(`${item.pkg.name}: overview topic failed to load`);
  }
  if (!workflow || !workflow.includes('Karpathy')) {
    throw new Error(`${item.pkg.name}: workflow topic missing Karpathy preface`);
  }

  const cursorSkill =
    item.pkg.name === '@mosuk/next.js-mcp'
      ? join(item.distRoot, 'cursor/skills/next-js/SKILL.md')
      : join(item.distRoot, 'cursor/skills/nest-js/SKILL.md');
  const cursorRule =
    item.pkg.name === '@mosuk/next.js-mcp'
      ? join(item.distRoot, 'cursor/rules/next-js.mdc')
      : join(item.distRoot, 'cursor/rules/nest-js.mdc');

  if (!existsSync(cursorSkill) || !existsSync(cursorRule)) {
    throw new Error(`${item.pkg.name}: missing dist/cursor quick-install files`);
  }

  console.log(`ok: ${item.pkg.name}@${item.pkg.version} (bundled + topics + cursor)`);
}

console.log('smoke-publish: passed');
