# Common

`src/common/` — глобальные утилиты и хуки без привязки к экрану и без UI домена API. Не дублировать сюда то, что относится к `shared/app/` (layout, toasts, theme) или к `shared/api/{domain}/`.

Импорт только `@/common/...`.

## Состав (эталон console)

| Путь | Роль |
| --- | --- |
| `hooks/useSWRCache.hook.ts` | `useSWRCache()`, `patchSWRCaches` — мутации списков и деталей через SWR cache |
| `utilities/swrCache.utility.ts` | `matchesPattern`, `isInfinitePages` — внутренности cache |
| `utilities/searchParams.utility.ts` | `toSearchParamsRecord`, `pickSearchParams`, `resolveSearchParamTab` — URL query |
| `utilities/toUpdatePayload.utility.ts` | тело PATCH из формы |
| `utilities/uuid.utility.ts` | `isUuidV4` и др. — валидация id на server |
| `types/apiFieldErrors.type.ts` | ошибки полей от API |

Новые cross-cutting helpers без домена — сюда, не в `shared/app/utilities/`, пока они не стали чисто layout/UI приложения.

## searchParams

Server `page.tsx` нормализует `searchParams` и передаёт plain record в client:

```tsx
import { toSearchParamsRecord } from '@/common/utilities/searchParams.utility';
import PageBannersClient from '@/app/banners/page.client';

export default async function PageBanners({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = toSearchParamsRecord(await searchParams);

  return <PageBannersClient query={query} />;
}
```

Page provider подмешивает только нужные ключи из query:

```tsx
import { pickSearchParams } from '@/common/utilities/searchParams.utility';

const PARAM_KEYS = ['search', 'sort', 'order'] as const;

const [params, setParams] = useState(() => ({
  ...getBaseParams(),
  ...pickSearchParams(query ?? {}, PARAM_KEYS),
}));
```

Для табов из query — `resolveSearchParamTab(query, key, tabsMap, fallback)` (если маршрут хранит активный tab в URL).

Валидация dynamic segment на server:

```tsx
import { isUuidV4 } from '@/common/utilities/uuid.utility';
import { notFound } from 'next/navigation';

export default async function PageBanner({
  params,
}: {
  params: Promise<{ bannerId: string }>;
}) {
  const { bannerId } = await params;

  if (!isUuidV4(bannerId)) {
    notFound();
  }

  return <PageBannerClient id={bannerId} />;
}
```

## useSWRCache

Живёт в **mutations** (`api/hooks/use*MutationsApi.hook.ts`), не в page provider:

```tsx
import { useSWRCache } from '@/common/hooks/useSWRCache.hook';

export function useBannersMutationsApi() {
  const { collection, array } = useSWRCache();
  // collection.create / update / delete по паттерну URL соседа
}
```

Детали ключей и паттернов — копировать соседний домен в `shared/api/{domain}/api/hooks/`.

## Границы

| Нужно | Куда |
| --- | --- |
| SWR list/id/live | `shared/api/{domain}/api/hooks/` |
| Тосты, тема, table load more | `shared/app/hooks/` |
| Фильтры домена, readParams | `shared/api/{domain}/api/` или `constants/` домена |
| parseUrl только для одного экрана | `app/.../.partials/utilities/` |

## Тесты

Если в проекте есть spec у соседа в `common/` — зеркалировать путь и стиль. Иначе не заводить suite «на всякий случай».