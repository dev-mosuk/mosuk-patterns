# Providers

Context и provider — соседние иерархии. Context держит `createContext` и типы. Provider зависит от context. `providers/context/` не заводить.

## Имена файлов

| Контекст | Провайдер |
| --- | --- |
| `app/.../.partials/contexts/Page{Entity}.context.ts` | `providers/Page{Entity}.provider.tsx` |
| `shared/app/design/.../contexts/{Feature}.context.ts` | `providers/{Feature}.provider.tsx` |
| `shared/api/{domain}/contexts/{Domains}.context.ts` | `providers/{Domains}.provider.tsx` |
| `design/{Feature}/contexts/OrderTable.context.ts` | `design/{Feature}/providers/OrderTable.provider.tsx` |

Context-файл называется **`{Feature}.context.ts`**, не голый `context.ts`, в новой схеме.

Provider: named export `export function {Feature}Provider`. Файл `{Feature}.provider.tsx`. Props при необходимости — `{Feature}.provider.types.ts`.

Context — `.ts`. В client-дереве допустима первая строка `'use client'` в context-файле домена (как у orders), имя всё равно `{Feature}.context.ts`.

## Root layout

Тема, тосты, сессия, kit-providers. Доменный `{Domains}Provider` — если несколько маршрутов читают одно состояние.

```tsx
'use client';

export function OrdersProvider({ children }: OrdersProviderProps) {
  const [filtersValue, setFiltersValue] = useState<OrderFilters>(OrderFiltersEmpty);

  return (
    <OrdersContext.Provider value={value}>
      {children}
      <OrderFilters isOpen={filtersOpen} />
    </OrdersContext.Provider>
  );
}
```

## Страница (эталон banners)

`Page{Banners}Provider` в `app/banners/.partials/providers/PageBanners.provider.tsx`. Список, segments, merge `pickSearchParams` + api hooks — здесь.

```
.partials/
├── contexts/PageBanners.context.ts      # PageBannersContextValue в том же файле
├── providers/PageBanners.provider.tsx
└── hooks/usePageBanners.hook.ts
```

Отдельные `context.interface.ts` / `provider.interface.ts` на page **не** заводить, если соседный маршрут (banners) держит типы в context-файле.

Detail `[id]` (banners): provider может быть **тонким** — только проброс `id` в context; `use{Domain}IdApi` и layout title — в `page.client.tsx`, тяжёлая логика — в content / design.

```tsx
export function PageBannerProvider({ id, children }: PageBannerProviderProps) {
  return (
    <PageBannerContext.Provider value={{ id }}>
      {children}
    </PageBannerContext.Provider>
  );
}
```

## Design feature

Provider фичи в `design/{Feature}/providers/`. Row — вложенный provider в `components/row/providers/`.

```
design/OrderTable/components/row/
├── contexts/OrderTableRow.context.ts
├── providers/OrderTableRow.provider.tsx
└── hooks/useOrderTableRow.hook.ts
```

## shared/app

`shared/app/providers/theme/`, `toasts/`. Feature-local — внутри `shared/app/design/{Feature}/providers/`.

## Runtime

`*.provider.tsx` начинается с `'use client'`.

Хук-потребитель: `usePage{Entity}`, `use{Feature}` — читает context из `contexts/`, не из `providers/`.

## Legacy page

`contexts/context.ts`, `providers/provider.tsx`, `*.interface.ts` — старые маршруты. Новый console list — именованные `Page{Entity}.*` (тема pages).