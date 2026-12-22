import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  assertSolutionReadLimit,
  checkCode,
  describeCatalog,
  findSolutions,
  getSolution,
  references,
} from '../dist/index.js';

describe('references catalog', () => {
  it('ships wave cards as verified files named by id', () => {
    assert.equal(references.length, 19);

    for (const item of references) {
      assert.equal(item.status, 'verified');
      assert.equal(item.path, `${item.id}.md`);
      const result = getSolution(item.id);
      assert.ok(!('error' in result), item.id);
      if (!('error' in result)) {
        assert.ok(result.markdown.includes(`id: ${item.id}`));
        assert.ok(!/voploti|zodchii|ЖСК/i.test(result.markdown));
        const skeleton = result.markdown.match(/## Каркас\n+```tsx\n([\s\S]*?)```/);
        assert.ok(skeleton, `${item.id} missing skeleton`);
        const lines = skeleton[1].replace(/\n$/, '').split('\n');
        assert.ok(
          lines.length >= 8 && lines.length <= 20,
          `${item.id} skeleton lines ${lines.length}`,
        );
      }
    }
  });

  it('does not serve draft or antipattern or foreign context', () => {
    const catalog = [
      ...references,
      {
        id: 'admin.pattern.draft-list',
        title: 'Черновик',
        problem: 'draft',
        type: 'admin-list',
        layer: 'pattern',
        family: 'list',
        contexts: ['admin'],
        status: 'draft',
        path: 'admin.pattern.users-table.md',
      },
      {
        id: 'admin.antipattern.native',
        title: 'Брак',
        problem: 'antipattern',
        type: 'admin-list',
        layer: 'antipattern',
        family: 'list',
        contexts: ['admin'],
        status: 'verified',
        path: 'admin.pattern.users-table.md',
      },
    ];

    assert.equal(getSolution('admin.pattern.draft-list', catalog).error !== undefined, true);
    assert.equal(
      findSolutions('список', 'admin-list', 'storefront', catalog).some(
        (hit) => hit.id === 'admin.pattern.users-table',
      ),
      false,
    );
    assert.equal(
      findSolutions('', 'admin-list', 'admin', catalog).some(
        (hit) => hit.id === 'admin.pattern.draft-list',
      ),
      false,
    );
    assert.equal(
      describeCatalog(undefined, catalog).some(
        (item) => item.id === 'admin.antipattern.native',
      ),
      false,
    );
  });

  it('limits get_solution to 3 cards per screen', () => {
    assert.equal(assertSolutionReadLimit(0), null);
    assert.equal(assertSolutionReadLimit(2), null);
    assert.ok(assertSolutionReadLimit(3));
  });

  it('find_solutions returns at most 5 hits', () => {
    const hits = findSolutions('', undefined, undefined);
    assert.ok(hits.length <= 5);
  });
});

describe('check_code', () => {
  it('flags native controls as error and two primary as warn', () => {
    const findings = checkCode(
      '<input /><button className="button-10">ok</button><Button variant="primary">A</Button><Button variant="primary">B</Button>',
    );

    assert.ok(findings.some((item) => item.rule === 'native-input' && item.severity === 'error'));
    assert.ok(findings.some((item) => item.rule === 'handmade-control'));
    assert.ok(findings.some((item) => item.rule === 'two-primary' && item.severity === 'warn'));
  });

  it('flags ISO helpers, window.confirm and raw alert from eval briefs', () => {
    const findings = checkCode(
      "date.toISOString().slice(0, 10); window.confirm('x'); <p role='alert'>err</p>",
    );

    assert.ok(findings.some((item) => item.rule === 'iso-date'));
    assert.ok(findings.some((item) => item.rule === 'window-confirm'));
    assert.ok(findings.some((item) => item.rule === 'raw-alert'));
  });

  it('does not flag kit Select or InputGroup primary as native or two-primary', () => {
    const findings = checkCode(`
      import { Select } from '@mosuk/ui/components/select';
      <Typography as='label' htmlFor='name'>Имя</Typography>
      <InputGroup variant='primary'><Input id='name' /></InputGroup>
      <InputGroup variant='primary'><Input id='email' /></InputGroup>
      <Select placeholder='Каталог'><Select.Open /></Select>
    `);

    assert.equal(
      findings.some((item) => item.rule === 'native-select' || item.rule === 'native-input'),
      false,
    );
    assert.equal(
      findings.some((item) => item.rule === 'two-primary'),
      false,
    );
  });

  it('flags unlabeled kit fields, handmade icon-10 and Button without handler', () => {
    const findings = checkCode(
      '<Input placeholder="Название" /><button className="icon-10" /><Button size={8}>Ок</Button>',
    );

    assert.ok(findings.some((item) => item.rule === 'unlabeled-field'));
    assert.ok(findings.some((item) => item.rule === 'handmade-control'));
    assert.ok(findings.some((item) => item.rule === 'action-without-handler'));
    assert.ok(findings.some((item) => item.rule === 'native-button'));
  });
});
