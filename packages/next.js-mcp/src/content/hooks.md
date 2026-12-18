# Hooks

Зоны — не смешивать в одном файле:

| Зона | Путь | Примеры |
| --- | --- | --- |
| Глобальный cache / URL | `common/hooks/*.hook.ts`, `common/utilities/*.utility.ts` | `useSWRCache` |
| Транспорт API | `shared/api/{domain}/api/hooks/*.hook.ts` | `useOrdersApi`, `useBannerIdApi`, `useBannersMutationsApi` |
| Домен UI / context | `shared/api/{domain}/hooks/*.hook.ts` | `useOrders`, `useBanners`, `useOrdersPicker` |
| UI фичи | `shared/api/{domain}/design/{Feature}/hooks/*.hook.ts` | `useOrderTable`, `useBannerGrid` |
| Экран | `app/.../.partials/hooks/` | `usePageBanners` |
| Приложение | `shared/app/hooks/` | `useToasts`, `useTableLoadMore`, `useLayoutActions` (WindowsLayout) |

Имя файла: `use{Name}.hook.ts`. Named export `export function use{Name}`. Типы props — в том же файле.

## common

`useSWRCache` — только mutations и patch кэша SWR (тема common). Не оборачивать в доменный хук без необходимости.

## api/hooks

Детали SWR, filters, live — тема api-client. Все api-хуки с `'use client'`.

Legacy: `hooks/api/hook.ts` — пока домен не мигрирован.

Именование Id-хука — как у соседа (`useBannerIdApi` vs `useOrdersIdApi`).

## hooks/ (корень домена)

```tsx
export function useBanners() {
  const context = useContext(BannersContext);

  if (!context) {
    throw new Error('useBanners must be used within BannersProvider');
  }

  return context;
}
```

## design/.../hooks

Читают context из `design/{Feature}/contexts/{Feature}.context.ts`.

## Страница

```tsx
import { PageBannersContext } from '@/app/banners/.partials/contexts/PageBanners.context';

export function usePageBanners() {
  const context = useContext(PageBannersContext);

  if (!context) {
    throw new Error('usePageBanners must be used within PageBannersProvider');
  }

  return context;
}
```

Имя `usePage{Entity}` или как у соседа маршрута.

## shared/app/hooks

UI приложения без домена API: toasts, theme, table pagination, layout actions.

## Общие правила

- Хук kit не оборачивать без добавленной логики.
- Не создавать хук ради одного `useState` в компоненте.
- Порядок `params` list API — тема api-client.