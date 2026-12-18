import type { CursorFile } from './bundle.js';

export const cursorCreateWritePolicy =
  'Записать каждый файл из write, в том числе поверх существующего. Ничего не удалять.';

export const cursorUpdateWritePolicy =
  'Перезаписать пути из write. Пути из keep не трогать. Удалить только пути из delete. Свои строки маршрута в agents.md дописать после записи.';

export type CursorSyncInstall = {
  mode: 'create' | 'update';
  write_policy: string;
  write: CursorFile[];
  keep: string[];
  delete: string[];
};

export function normalizeCursorPath(path: string): string | null {
  const normalized = path
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
    .replace(/^\.cursor\//, '')
    .replace(/^\/+/, '');

  if (!normalized || normalized.split('/').includes('..')) {
    return null;
  }

  return normalized;
}

export function partitionCursorPaths(
  write: readonly CursorFile[],
  paths: readonly string[],
  retired: readonly string[] = [],
): { keep: string[]; delete: string[] } {
  const owned = new Set(write.map((file) => file.path));
  const retiredSet = new Set(
    retired
      .map((item) => normalizeCursorPath(item))
      .filter((item): item is string => item !== null),
  );
  const keep: string[] = [];
  const remove: string[] = [];

  for (const path of paths) {
    const normalized = normalizeCursorPath(path);

    if (!normalized || owned.has(normalized)) {
      continue;
    }

    if (retiredSet.has(normalized)) {
      remove.push(normalized);
      continue;
    }

    keep.push(normalized);
  }

  return { keep, delete: remove };
}

export function cursorFormedAtStamp(formedAt = new Date()): string {
  return `<!-- mcp-formed-at: ${formedAt.toISOString().slice(0, 10)} -->`;
}
