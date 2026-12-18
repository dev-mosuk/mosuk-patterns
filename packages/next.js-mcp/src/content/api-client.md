# Клиент API

SWR и axios — в `api/` домена. JSX не вызывает axios напрямую. URL и ключи SWR — у соседнего файла того же домена. Второй клиентский слой не собирать. Перед новым файлом в `api/hooks/` — `get_topic(workflow)`.

## Где лежит транспорт

```
shared/api/{domain}/api/
├── hooks/              # list, id, mutations; Live по необходимости
├── utilities/          # readParams, …
├── constants/          # опционально
└── tests/              # опционально
```

Минимум: `api/hooks/` + при list `api/utilities/readParams.utility.ts`. Live не обязателен. Базовый URL — `NEXT_PUBLIC_API_URL`. Типы — `models/` (camelCase).

Legacy `hooks/api/hook.ts` — только немигрированный домен. Новый — split в `api/hooks/`, эталон `users` / `news`.

## Набор hooks

Все: `'use client'`, `use{Name}.hook.ts`, named export.

| Хук | Когда | Пример |
| --- | --- | --- |
| `use{Domains}Api` | список | `useUsersApi` |
| `use{Domain}IdApi` | одна запись | `useUserIdApi` — имя по соседу |
| `use{Domains}MutationsApi` | create / update / delete | + `useSWRCache` из common |
| `use{Domains}LiveApi` | только если нужен live | — |

`Page*Provider` комбинирует хуки; mega-hook не собирать.

### Мутации и useSWRCache

```tsx
import { useSWRCache } from '@/common/hooks/useSWRCache.hook';

export function useNewsMutationsApi(): UseNewsMutationsApiResponse {
  const { collection } = useSWRCache();
  // POST `${API}/news/create` → collection.create('/news', data)
  return { create, update, delete, isLoading, errors };
}
```

Auth: `Authorization: Bearer` из `useAuthentication` (путь в проекте). Токен не дублировать в page provider.

## Фильтры

Тип фильтров: `constants/{Domain}Filters.constant.ts` у корня домена или `api/constants/` — как у соседа. Поля для URL — `string`. Merge в provider: `resolve*FiltersToRecord` + params списка.

## Auth / storage / route handlers

- Сессия: `shared/api/authentication/`. Отдельный `api.id` не добавлять, если его нет в репо.
- Файлы: `shared/storage/`.
- `src/app/(api)/api/**/route.ts` — server-only. Браузер — через `api/hooks/`.
