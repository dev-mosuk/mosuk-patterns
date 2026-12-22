import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  references,
  type ReferenceContext,
  type ReferenceRecord,
  type ScreenType,
} from '../references/index.js';

export const SOLUTION_READ_LIMIT = 3;
export const FIND_SOLUTIONS_LIMIT = 5;

export function nextJsReferencesDir(): string {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const beside = path.join(here, 'references');

  if (fs.existsSync(beside)) {
    return beside;
  }

  return path.join(here, '..', 'references');
}

export function listVerifiedReferences(
  catalog: readonly ReferenceRecord[] = references,
): ReferenceRecord[] {
  return catalog.filter(
    (item) => item.status === 'verified' && item.layer !== 'antipattern',
  );
}

function matchesContext(
  item: ReferenceRecord,
  context?: ReferenceContext,
): boolean {
  if (!context) {
    return true;
  }

  return item.contexts.includes(context) || item.contexts.includes('shared');
}

function matchesType(item: ReferenceRecord, type?: ScreenType): boolean {
  if (!type || type === 'other') {
    return true;
  }

  return item.type === type;
}

function haystack(item: ReferenceRecord, when: string): string {
  return `${item.id} ${item.title} ${item.problem} ${when}`.toLowerCase();
}

export function readReferenceMarkdown(
  record: ReferenceRecord,
  referencesDir = nextJsReferencesDir(),
): string | null {
  const file = path.join(referencesDir, record.path);

  if (!fs.existsSync(file)) {
    return null;
  }

  return fs.readFileSync(file, 'utf8');
}

export function readWhenLine(markdown: string): string {
  const match = markdown.match(/## Когда брать\n+([^\n#]+)/);

  return match?.[1]?.trim() ?? '';
}

export function describeCatalog(
  type?: ScreenType,
  catalog: readonly ReferenceRecord[] = references,
): { id: string; family: string; problem: string }[] {
  return listVerifiedReferences(catalog)
    .filter((item) => matchesType(item, type))
    .map((item) => ({
      id: item.id,
      family: item.family,
      problem: item.problem,
    }));
}

export function findSolutions(
  query: string,
  type?: ScreenType,
  context?: ReferenceContext,
  catalog: readonly ReferenceRecord[] = references,
  referencesDir = nextJsReferencesDir(),
): { id: string; problem: string; when: string }[] {
  const needle = query.trim().toLowerCase();

  return listVerifiedReferences(catalog)
    .filter((item) => matchesType(item, type) && matchesContext(item, context))
    .map((item) => {
      const markdown = readReferenceMarkdown(item, referencesDir) ?? '';
      const when = readWhenLine(markdown);

      return { item, when };
    })
    .filter(({ item, when }) =>
      needle.length === 0 ? true : haystack(item, when).includes(needle),
    )
    .slice(0, FIND_SOLUTIONS_LIMIT)
    .map(({ item, when }) => ({
      id: item.id,
      problem: item.problem,
      when,
    }));
}

export function getSolution(
  id: string,
  catalog: readonly ReferenceRecord[] = references,
  referencesDir = nextJsReferencesDir(),
): { record: ReferenceRecord; markdown: string } | { error: string } {
  const record = catalog.find((item) => item.id === id);

  if (!record) {
    return { error: `Solution "${id}" is missing.` };
  }

  if (record.status !== 'verified' || record.layer === 'antipattern') {
    return { error: `Solution "${id}" is not served.` };
  }

  const markdown = readReferenceMarkdown(record, referencesDir);

  if (!markdown) {
    return { error: `Solution file "${record.path}" is missing.` };
  }

  return { record, markdown };
}

export function assertSolutionReadLimit(alreadyRead: number): string | null {
  if (alreadyRead >= SOLUTION_READ_LIMIT) {
    return `Already read ${SOLUTION_READ_LIMIT} cards for this screen.`;
  }

  return null;
}
