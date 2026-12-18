# Клиент API

SWR и axios живут в слое `api/` домена. JSX не вызывает axios напрямую — только хуки и functions из `api/`.

URL, ключи SWR и имена хуков брать у соседнего файла того же домена. Второй клиентский слой поверх уже существующего не собирать. Рекомендуется **`get_topic(workflow)`** перед новым файлом в `api/hooks/`: по возможности расширить существующий хук.

## Где лежит транспорт (новая схема)

```
shared/api/{domain}/api/
├── constants/          # типы фильтров, empty, keys для query
├── hooks/              # см. набор ниже
├── utilities/          # readParams, apply*Live (если есть live)
├── functions/          # publish*Live (если есть live)
└── tests/              # опционально
```

У **banners** минимальный слой: только `api/hooks/` + `api/utilities/readParams.utility.ts` — без `constants/`, `functions/`, `tests/` и без Live. У **orders** — полный набор включая live.

Базовый URL — `NEXT_PUBLIC_API_URL`. Типы в `models/` — контракт backend (camelCase).

### Legacy

До миграции домена допустим `hooks/api/hook.ts`. **Новый** домен — split-хуки в `api/hooks/`, эталон `orders` / `banners`.

Сессия в console часто через re-export:

```tsx
import { useAuthentication } from '@/shared/api/authentication/hooks/api/hook';
```

Путь auth — как у соседа в том же репозитории; не дублировать токен в page provider.

## Набор api/hooks (по необходимости)

Все файлы: `'use client'`, суффикс `.hook.ts`, named export. Типы props — в том же файле.

| Хук | Когда | Пример |
| --- | --- | --- |
| `use{Domains}Api` | список / infinite | `useBannersApi.hook.ts` |
| `use{Domain}IdApi` | одна запись | `useBannerIdApi.hook.ts` — имя по соседу |
| `use{Domains}MutationsApi` | create / update / delete | + `useSWRCache` из common |
| `use{Domains}LiveApi` | **только если нужен live** | `useOrdersLiveApi.hook.ts` |

Базовый CRUD — три первых. **Live не добавлять каждой сущности** (у banners его нет — норма). Live + `api/functions/publish*Live` — копировать с orders, если в задаче явно нужен WebSocket.

`Page*Provider` комбинирует хуки; mega-hook в новой схеме не собирать.

### Список: useOrdersApi

```tsx
export interface UseOrdersApiProps {
  isAvailable: boolean;
  params: Record<string, string>;
}

export interface UseOrdersApiResponse {
  data: Order[];
  isReading: boolean;
  isPaginating: boolean;
  isHasMore: boolean;
  size: number;
  setSize: (
    size: number | ((size: number) => number),
  ) => Promise<Order[][] | undefined>;
  onLoadMore: () => void;
  error: Error | undefined;
  mutate: SWRInfiniteKeyedMutator<Order[][]>;
}
```

Ключ infinite, `expandDateBounds`, `resolvePageSize`, опции SWR — копировать `useOrdersApi.hook.ts` в `shared/api/orders/api/hooks/`.

Auth: `Authorization: Bearer` из `useAuthentication` (путь authentication в проекте).

### Мутации и useSWRCache

Кэш списков — из **common**, не из shared/app:

```tsx
import { useSWRCache } from '@/common/hooks/useSWRCache.hook';

export function useBannersMutationsApi(): UseBannersMutationsApiResponse {
  const { collection, array } = useSWRCache();

  const create = useCallback(
    async (body: UseBannersMutationsApiCreateData = {}) => {
      const response = await axios.post<Banner>(`${API}/banners/create`, body, {
        headers: { Authorization: `Bearer ${authentication?.token}` },
        withCredentials: true,
      });

      if (response?.data?.id) {
        collection.create('/banners', response.data);
      }

      return response.data;
    },
    [authentication?.token, collection],
  );

  return { create, update, delete, isLoading, errors };
}
```

Эндпоинты orders: `POST /orders/create`, `PATCH /orders/{id}` — по файлу соседа.

### Live: useOrdersLiveApi

WebSocket `/orders/live` или `/orders/{id}/live`; subscribe с token; `onTick` → apply/publish utilities.

## Фильтры и query

- Тип фильтров: `api/constants/{Domain}Filters.constant.ts` **или** `constants/{Domain}Filters.constant.ts` у корня домена (banners).
- Поля фильтров для URL — **`string`**.
- `resolve*FiltersToRecord` / `FromRecord` / `bannerFiltersFromRecord` — мост к `params` списка.

```tsx
const readParams = useMemo(
  () => ({
    ...params.value,
    ...resolveOrderFiltersToRecord(filters.value),
  }),
  [filters.value, params.value],
);

const list = useOrdersApi({ isAvailable: true, params: readParams });
```

## Live pipeline (orders)

1. `api/utilities/ordersLiveTick.utility.ts`
2. `api/utilities/applyOrdersLive.utility.ts`
3. `api/functions/publishOrdersLive.function.ts`
4. `api/functions/publishOrderDetailLive.function.ts` для detail

## Picker

`hooks/useOrdersPicker.hook.ts` в корне домена — debounce + несколько `useOrdersApi`.

## Auth import

Импорт сессии — путь, принятый в проекте (`shared/api/authentication/`). Токен не дублировать в page provider вручную.

## Storage

Файлы — `shared/storage/`, не вложенный `api.storage` в microservices.

## Варианты сессии

- Fork: `shared/api.id/` только если уже в репо.
- Иначе: `shared/api/authentication/`. Отдельный `api.id` не добавлять.

## Route handlers

`src/app/(api)/api/**/route.ts` — server-only. Чтение API браузером — `api/hooks/`.