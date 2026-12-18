import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist');

describe('@mosuk/nest.js-mcp dist', () => {
  it('bundles without @/ or private core imports', () => {
    const index = readFileSync(join(dist, 'index.js'), 'utf8');
    assert.ok(!index.includes("from '@/"));
    assert.ok(!index.includes('@mosuk/mcp-core'));
    assert.ok(index.includes('createNestJsMcpServer'));
  });

  it('ships cursor quick-install files', () => {
    assert.ok(
      existsSync(join(dist, 'cursor/skills/nest-js/SKILL.md')),
    );
    assert.ok(existsSync(join(dist, 'cursor/rules/nest-js.mdc')));
  });

  it('loads topics at runtime', async () => {
    const mod = await import(pathToFileURL(join(dist, 'index.js')).href);
    assert.equal(typeof mod.readNestJsTopic, 'function');
    assert.ok(mod.readNestJsTopic('overview'));
    assert.ok(mod.readNestJsTopic('workflow')?.includes('Karpathy'));
    assert.ok(Array.isArray(mod.nestJsTopics));
    assert.ok(mod.nestJsTopics.length >= 10);
  });
});
