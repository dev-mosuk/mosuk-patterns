import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { describe, it } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '../dist');

describe('@mosuk/next.js-mcp dist', () => {
  it('bundles without @/ or private core imports', () => {
    const index = readFileSync(join(dist, 'index.js'), 'utf8');
    assert.ok(!index.includes("from '@/"));
    assert.ok(!index.includes('@mosuk/mcp-core'));
    assert.ok(index.includes('createNextJsMcpServer'));
  });

  it('ships references catalog', () => {
    assert.ok(existsSync(join(dist, 'references/index.ts')));
    assert.ok(existsSync(join(dist, 'references/storefront.screen.cart.md')));
  });

  it('ships cursor quick-install files', () => {
    assert.ok(
      existsSync(join(dist, 'cursor/skills/next-js/SKILL.md')),
    );
    assert.ok(existsSync(join(dist, 'cursor/rules/next-js.mdc')));
  });

  it('loads topics at runtime', async () => {
    const mod = await import(pathToFileURL(join(dist, 'index.js')).href);
    assert.equal(typeof mod.readNextJsTopic, 'function');
    assert.ok(mod.readNextJsTopic('overview'));
    assert.ok(mod.readNextJsTopic('workflow')?.includes('Karpathy'));
    assert.ok(mod.readNextJsTopic('styling')?.includes('дизайн-классы Tailwind'));
    assert.ok(mod.readNextJsTopic('accessibility')?.includes('aria-label'));
    assert.ok(mod.readNextJsTopic('seo')?.includes('llms.txt'));
    assert.ok(mod.readNextJsTopic('screen')?.includes('Паспорт'));
    assert.ok(Array.isArray(mod.nextJsTopics));
    assert.ok(mod.nextJsTopics.length >= 13);
    assert.ok(mod.nextJsTopics.some((topic) => topic.id === 'screen'));
    assert.ok(
      mod.nextJsTopics.some(
        (topic) => topic.id === 'styling' && topic.alwaysApply === true,
      ),
    );
    assert.ok(
      mod.nextJsTopics.some(
        (topic) => topic.id === 'accessibility' && topic.alwaysApply === true,
      ),
    );
    assert.ok(mod.nextJsTopics.some((topic) => topic.id === 'seo'));
  });
});
