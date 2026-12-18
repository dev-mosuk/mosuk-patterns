# Design (UI API-домена)

Переиспользуемый UI одного backend-домена живёт в `shared/api/{domain}/design/`.

Эталоны: `shared/api/orders/design/` (полный набор виджетов), `shared/api/banners/design/` (toolbar responsive, filters).

Не путать с `shared/app/design/` — тема components.

## Каталог фич (orders)

Плоские папки PascalCase в `design/`, не `design/components/select/`:

`OrderEmpty`, `OrderFilters`, `OrderGrid`, `OrderKanban`, `OrderListItem`, `OrderMultiSelect`, `OrderPaymentChip`, `OrderSelect`, `OrderStatusChip`, `OrderStatusPopover`, `OrderTable`, `OrderToolbar`.

Banners (пример): `BannerTable`, `BannerToolbar`, `BannerGrid`, `BannerFilters`, `BannerStatusPopover`, …

Имя папки = имя **фичи** (PascalCase). Имя **default export** в корне — по соседу в том же домене.

### Имя default export (не всегда = папка)

| Папка | Default export (banners) | Зачем |
| --- | --- | --- |
| `BannerToolbar/` | `BannerToolbarComponent` | агрегатор mobile/desktop |
| `BannerFilters/` | `BannersFilters` | множественное `Banners` в имени компонента |
| `BannerFilters/components/` | `BannersFiltersFields` | то же правило |
| `OrderTable/` | `OrderTable` | совпадает с папкой |
| `OrderTableRow.tsx` | `OrderTableRowComponent` | суффикс `Component` у строки |

Не переименовывать «по правилу из памяти» — открыть файл соседа.

## Имена файлов

| Роль | Путь | Export |
| --- | --- | --- |
| Корень фичи | `design/{Feature}/{Feature}.tsx` | default; имя функции — см. таблицу выше |
| Подкомпонент | `design/{Feature}/components/{Feature}{Part}.tsx` | default |
| Ячейка строки | `.../components/row/cells/{Domain}Row{Column}.tsx` | короткий префикс без Table |
| Context | `contexts/{Feature}.context.ts` | `export const OrderTableContext` |
| Provider | `providers/{Feature}.provider.tsx` | named `export function OrderTableProvider` |
| Hook UI | `hooks/use{Feature}.hook.ts` | named `useOrderTable` |
| Constants | `constants/{Name}.constant.ts` | — |
| Utility | `*.utility.ts` / `*.function.ts` | named |

Суффиксы в имени файла обязательны. **Barrel `index.ts` в design не использовать.**

## Toolbar и responsive (предпочтительно banners)

```
design/BannerToolbar/
├── BannerToolbar.tsx
├── content/
│   ├── desktop/BannerToolbarDesktop.tsx
│   └── mobile/BannerToolbarMobile.tsx
└── components/
    ├── create/BannerToolbarCreate.tsx
    ├── filter/BannerToolbarFilter.tsx
    ├── sort/BannerToolbarSort.tsx
    └── segments/BannerToolbarSegments.tsx
```

Корень — агрегатор; mobile и desktop через container query (не обязательно `useScreenSize` на page):

```tsx
'use client';

import BannerToolbarDesktop from '@/shared/api/banners/design/BannerToolbar/content/desktop/BannerToolbarDesktop';
import BannerToolbarMobile from '@/shared/api/banners/design/BannerToolbar/content/mobile/BannerToolbarMobile';
import classNames from 'classnames';

export default function BannerToolbarComponent(props: BannerToolbarProps) {
  return (
    <div className={classNames('@container/toolbar', 'w-full min-w-0')}>
      <BannerToolbarMobile
        {...props}
        className={classNames('flex w-full min-w-0', '@3xl/toolbar:hidden')}
      />
      <BannerToolbarDesktop
        {...props}
        className={classNames('hidden w-full', '@3xl/toolbar:flex')}
      />
    </div>
  );
}
```

Типы (`BannerToolbarTab`, `BannerToolbarFilters`, …) экспортируются из корня `BannerToolbar.tsx`. Константа сегментов: `BannerToolbarCreateSegmentValue = '__create__'`.

**Orders:** mobile/desktop пока в `components/OrderToolbarMobile.tsx` и `OrderToolbarDesktop.tsx` — при правках toolbar orders копировать соседа; при новой фиче в другом домене — дерево `content/mobile|desktop` как у banners/products.

## Дерево крупной фичи (OrderTable)

```
design/OrderTable/
├── OrderTable.tsx
├── components/
│   ├── OrderTableShell.tsx
│   ├── OrderTableRow.tsx
│   └── row/
│       ├── contexts/OrderTableRow.context.ts
│       ├── providers/OrderTableRow.provider.tsx
│       ├── hooks/useOrderTableRow.hook.ts
│       └── cells/OrderRowNumber.tsx
├── contexts/OrderTable.context.ts
├── providers/OrderTable.provider.tsx
├── hooks/useOrderTable.hook.ts
└── constants/OrderTableColumnWidth.constant.ts
```

- Row provider и context **внутри** `row/` — не поднимать к таблице.
- Списки: `key={index}` (architecture).

```tsx
import OrderTableRowComponent from '@/shared/api/orders/design/OrderTable/components/OrderTableRow';
```

## OrderFilters / BannerFilters

- Drawe UI: default export корня фичи.
- Оболочка: `FiltersDrawer` из `@/shared/app/design/FiltersDrawer/FiltersDrawer`.
- Поля: `components/*Fields.tsx`.
- Banners: тип фильтров может жить в корне `BannerToolbar.tsx`; константы — `constants/BannerFilters.constant.ts`.

## OrderKanban, OrderStatusPopover, OrderSelect

Структура как в эталоне orders — см. соседние папки в `shared/api/orders/design/`. Kanban live может жить в `design/OrderKanban/utilities/publishOrdersKanbanLive.function.ts`.

## Context и типы с корня фичи

```ts
import type {
  OrderTableActions,
  OrderTableVariant,
} from '@/shared/api/orders/design/OrderTable/OrderTable';
```

## Props design-компонентов

`on*`, `is*`, camelCase; вложенные объекты (`pagination`, `sort`, `actions`); `className` последним. Props kit не переписывать.

## Стили

Tailwind / `classNames`, классы темы. CSS modules в design без явного запроса не добавлять.

## Граница с shared/app

Допустимы оболочки приложения (`FiltersDrawer`, `InputSearch`, `IconPicker`, `WindowsLayout`). Domain design не переносить в `shared/app`, пока тот же UI не нужен второму API-домену.

## Domain provider и drawer

`providers/Orders.provider.tsx` в корне домена может монтировать `OrderFilters` из `design/`. Это не заменяет `Page*Provider` на маршруте.

## Legacy design

`design/collections/table/`, `design/components/toolbar/` — только в старых доменах. Новая фича — PascalCase `design/{Feature}/`.

## Эталон пути

Перед новой таблицей, тулбаром, строкой открыть файл в `shared/api/orders/design/` или `shared/api/banners/design/` и повторить состав.