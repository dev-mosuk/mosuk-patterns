# Common

`src/common/` — глобальные утилиты и хуки без экрана и без UI домена. Не дублировать сюда `shared/app/` (layout, toasts) или `shared/api/{domain}/`.

Импорт только `@/common/...`.

## Состав

| Путь | Роль |
| --- | --- |
| `hooks/useSWRCache.hook.ts` | мутации списков/деталей через SWR cache |
| `utilities/searchParams.utility.ts` | `toSearchParamsRecord`, `pickSearchParams` |
| `utilities/toUpdatePayload.utility.ts` | тело PATCH |
| `utilities/uuid.utility.ts` | `isUuidV4` на server |
| `types/apiFieldErrors.type.ts` | ошибки полей API |

Новые cross-cutting helpers без домена — сюда.

## searchParams

```tsx
import { toSearchParamsRecord } from '@/common/utilities/searchParams.utility';
import PageContactsClient from '@/app/contacts/page.client';

export default async function PageContacts({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = toSearchParamsRecord(await searchParams);

  return <PageContactsClient query={query} />;
}
```

Page provider: `pickSearchParams(query, KEYS)`. Dynamic segment: `isUuidV4` + `notFound()`.

## useSWRCache

В **mutations** (`api/hooks/use*MutationsApi.hook.ts`), не в page provider. Ключи — у соседнего домена.

## Границы

| Нужно | Куда |
| --- | --- |
| SWR list/id | `shared/api/{domain}/api/hooks/` |
| Тосты, тема | `shared/app/hooks/` |
| parseUrl одного экрана | рядом с `page.tsx` или в `(content)/utilities/` |

## Тесты

Spec у соседа в `common/` — зеркалировать. Иначе не заводить suite «на всякий случай».
