# Utilities

Расчёт или сборка значения **без** записи в БД и **без** вызова services.

Эталон users: **`utilities/resolveUserIsOnline.utility.ts`** — function export.

## Контракт (voploti)

- Файл `utilities/{name}.utility.ts`.
- Экспорт **функции** или named function: `export function resolveUserIsOnline(...)`.
- Не `@Injectable`.
- Если в старом домене ещё класс со `static index` — при рефакторинге к users-shaped переводить в function export.

Подзадачи — приватные функции в том же файле или локальные helpers без персистентности.

```typescript
export function resolveUserIsOnline(lastSeenAt: Date | null, thresholdMs: number): boolean {
  if (!lastSeenAt) return false;
  return Date.now() - lastSeenAt.getTime() < thresholdMs;
}
```

Если метод принимает только примитивы и не знает домен — место в `common/utilities/*.utility.ts`.

Если делает `manager.save` / оркестрирует services — это **service** или **provider**, не utility.