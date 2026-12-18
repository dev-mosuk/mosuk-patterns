import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { filesFromTopics, thinTopicRuleBody, TopicSpec } from './bundle.js';

const topic: TopicSpec = {
  id: 'controllers',
  title: 'Controllers',
  description: 'Users.controller; методы read/create, один вызов provider.',
  skillPath: 'skills/nest/controllers/SKILL.md',
  rulePath: 'rules/nest/controllers.rule.mdc',
  globs: 'src/app/**/*.controller.ts',
  ruleInvariants: [
    'Один вызов provider с тем же именем операции',
    'Методы HTTP: read/create/update/delete, не index',
  ],
};

const fullBody = `# Controllers

Полный текст skill с деталями маршрутов и эталонами Users.controller / User.controller.
Ещё абзац про Swagger, AppResponse и Batch 207 на коллекции.
Ещё про ParseUUIDPipe({ version: '4' }) и legacy appendix controllers/read.ts.
Таблицы маршрутов GET/POST/PATCH/DELETE, один вызов provider, без repository в controller.
Дополнительные разделы про guards, interceptors и вложенные UserViews.controller.
`;

describe('filesFromTopics thin rules', () => {
  it('writes full body to skill and thin body to rule', () => {
    const files = filesFromTopics([topic], () => fullBody);
    const skill = files.find((file) => file.path === topic.skillPath);
    const rule = files.find((file) => file.path === topic.rulePath);

    assert.ok(skill);
    assert.ok(rule);
    assert.ok(skill.content.includes(fullBody.trim()));
    assert.ok(rule.content.includes(`Read \`${topic.skillPath}\``));
    assert.ok(rule.content.includes('Glob-rule не заменяет skill'));
    assert.ok(rule.content.includes('Один вызов provider'));
    assert.ok(!rule.content.includes('ParseUUIDPipe'));
    assert.ok(rule.content.length < skill.content.length);
  });

  it('thinTopicRuleBody lists invariants', () => {
    const body = thinTopicRuleBody(topic);

    assert.match(body, /^# Controllers/m);
    assert.ok(body.includes(topic.description));
    assert.ok(
      body.includes('- Методы HTTP: read/create/update/delete, не index'),
    );
  });
});
