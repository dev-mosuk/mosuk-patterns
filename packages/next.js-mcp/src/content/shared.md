# Shared

`src/shared/` — то, что не является экраном.

| Ветка | Роль |
| --- | --- |
| `shared/api/` | Клиент своего backend: по папке на домен (`orders`, `banners`, `authentication`, …) |
| `shared/app/` | Layout, `design/`, hooks, providers — не принадлежит одному API-домену |
| `shared/storage/` | Загрузка файлов |
| `shared/cdek/`, `shared/t-bank/`, … | Внешние интеграции на верхнем уровне `shared/` |

Домен API — отдельная папка (`shared/api/{domain}/`). Не смешивать соседние домены в одном модуле.

Route-only UI в `shared/` не класть. Ему место в `app/.../.partials/`.

UI, переиспользуемый в рамках одного API-домена, класть в `design/` этого домена, не в `shared/app/design/`.

Глобальные utilities без домена (SWR cache, searchParams) — `src/common/` (тема common).

## Эталоны новой схемы

| Эталон | Путь | Для чего |
| --- | --- | --- |
| Домен API (полнота UI) | `shared/api/orders/` | таблицы, kanban, live, фильтры в `api/constants/` |
| Домен + страница | `shared/api/banners/` + `app/banners/` | console list, filters в `constants/BannerFilters.constant.ts` |
| Приложение | `shared/app/design/` | FiltersDrawer, InputSearch, WindowsLayout, IconPicker |

Точечные правки в старых доменах — повторять соседа в том же домене, не мигрировать без явного запроса.

## Дерево домена (новая схема)

```
shared/api/{domain}/
├── api/                              # транспорт: SWR, axios, WebSocket, сериализация query
│   ├── constants/
│   ├── hooks/
│   ├── utilities/
│   ├── functions/
│   └── tests/
├── design/                           # UI домена, папки PascalCase
├── models/                           # export type в *.model.ts
├── enums/                            # один enum на файл, *.enums.ts
├── constants/                        # UI-словари к enum, иногда фильтры toolbar
├── utilities/                        # resolve* без HTTP, *.utility.ts
├── contexts/
├── providers/
├── hooks/                            # не api: context consumer, picker
├── services/                         # редко (authentication)
└── tests/
```

### Минимальный vs полный `api/` (эталон console)

**Banners (минимум):**

```
shared/api/banners/api/
├── hooks/useBannersApi.hook.ts
├── hooks/useBannerIdApi.hook.ts
├── hooks/useBannersMutationsApi.hook.ts
└── utilities/readParams.utility.ts
```

Фильтры toolbar — в `shared/api/banners/constants/BannerFilters.constant.ts`, не в `api/constants/`. Live **не** обязателен.

**Orders (полный):** `api/constants/`, live hooks, `api/functions/publish*Live`, `api/tests/`, …

### Вложенные домены в `shared/api/`

Платформенные API консоли — отдельные папки, например `shared/api/console/settings/` (ключи настроек, сегменты списков). Страница `app/banners` импортирует их напрямую; логику settings не класть в `shared/api/banners/`.

В эталоне **нет:** `index.ts` barrel, `.partials` внутри `design/`, `entities/`, единого `hooks/api/hook.ts`, имён `component.tsx` / `context.ts` без префикса фичи.

### Роли слоёв

| Слой | Содержимое | Не класть сюда |
| --- | --- | --- |
| `api/` | Хуки списка/одной записи/мутаций/live, readParams, apply/publish live | JSX, kit, форматирование для экрана |
| `design/` | Таблицы, тулбары, чипы, select, kanban, row/cells, feature providers | HTTP, глобальные фильтры всего приложения |
| `models/` | Типы ответа API | class-validator, UI labels |
| `utilities/` | `resolveOrderName`, даты, деньги для отображения | axios, mutate |
| `contexts/` + `providers/` (корень) | Состояние домена на несколько маршрутов (фильтры в layout) | Логика одной страницы списка |
| `hooks/` (корень) | `useOrders`, `useBanners`, picker | Прямой SWR без `api/hooks/` |

Детали `api/` — тема api-client. Детали `design/` — тема design.

### Фильтры toolbar / query

Допустимы оба варианта у соседнего домена:

- `api/constants/OrderFilters.constant.ts` (orders)
- `constants/BannerFilters.constant.ts` с типом, реэкспортируемым из `design/BannerToolbar/BannerToolbar.tsx` (banners)

Новый домен — копировать тот же уровень, что у ближайшего переработанного домена в репозитории.

## Legacy пути (старые репозитории и немигрированный код)

Единая матрица — не дублировать в других темах как «живые» пути.

| Было (legacy) | Стало (console voploti) |
| --- | --- |
| `shared/microservices/api/{domain}/` | `shared/api/{domain}/` |
| `shared/microservices/api.storage/` | `shared/storage/` |
| `shared/integrations/{name}/` | `shared/{name}/` (cdek, t-bank, …) |
| `shared/app/components/` kebab + `component.tsx` | `shared/app/design/{Feature}/` |
| `.partials/content/component.tsx` | `.partials/content/Page{Entity}Content.tsx` |
| `contexts/context.ts`, `providers/provider.tsx` на page | `Page{Entity}.context.ts`, `Page{Entity}.provider.tsx` |
| `design/OrderToolbar/components/OrderToolbarMobile.tsx` | предпочтительно `design/.../content/mobile/` (banners, products, …) |
| `hooks/api/hook.ts` | `api/hooks/use*Api.hook.ts` |
| `design/collections/table/...` | `design/{Domain}Table/components/row/` |
| `entities/` | `models/*.model.ts` |

Новый код в переработанном репозитории не заводить в колонке «Было».

## Три уровня provider

| Уровень | Где | Имя | Назначение |
| --- | --- | --- | --- |
| App root | `layout.tsx` | `{Domains}Provider` | Фильтры, overlays; drawer из `design/` |
| Маршрут | `app/{route}/.partials/providers/` | `Page{Entity}Provider` | Список, live, segments, merge params |
| Фича | `design/{Feature}/providers/` | `{Feature}Provider` | variant, row state — ветка UI |

Хуки: `useOrders` / `useBanners` → layout; `usePage{Entity}` → page; `use{Feature}` → feature.

## Интеграция со страницей

- `page.tsx` — `toSearchParamsRecord` (common), props на client.
- `page.client.tsx` — page provider + content.
- `.partials/content/Page*Content.tsx` импортирует `@/shared/api/{domain}/design/{Feature}/{Feature}` и `@/shared/app/design/...`.
- Параметры списка: merge URL/segment с фильтрами; `pickSearchParams` в provider.
- Сегменты, sort constants, route-only drawer/empty — в `app/.../.partials/`.

```tsx
import BannerToolbar from '@/shared/api/banners/design/BannerToolbar/BannerToolbar';
import { InputSearch } from '@/shared/app/design/InputSearch/InputSearch';
import PageBannersSegmentsDrawer from '@/app/banners/.partials/design/PageBannersSegmentsDrawer';
```

## Модели и поля API

- Файлы `models/{Entity}.model.ts`, `export type`, не class.
- Enum: `enums/{Name}.enums.ts`, значения string в camelCase как у backend.
- Константы UI к enum: `constants/{Name}.constant.ts` — `icon`, `label`, `className`.

Импорт типа с API не превращать во вторую «UI-модель». Отдельный mapping snake → camel не добавлять, если backend уже отдаёт camelCase.

## Scaffold API-домена — чеклист

При **новом** домене или полном рефакторинге открыть `shared/api/orders/` и `shared/api/banners/`, повторить состав. Для новой **страницы** console list — `app/banners/.partials/`.

**Создать:**

- `api/hooks/use{Domains}Api.hook.ts`, при необходимости Id / Mutations / Live (имена — у соседа: `useBannerIdApi` vs `useOrdersIdApi`)
- `api/utilities/readParams.utility.ts` при list + даты/пагинация
- `models/`, `enums/`, `constants/`, `design/` PascalCase
- layout filters — `contexts/`, `providers/` в корне домена

**Не создавать:**

- `hooks/api/hook.ts`, barrels `index.ts`, legacy design paths, route UI в `shared/`

## Тесты домена

Colocated: `{domain}/tests/`, `{domain}/api/tests/`, page `.partials/tests/`. Имя spec зеркалит source.

## Варианты auth

- Fork: `shared/api.id/` — только если уже есть в проекте.
- Основной: `shared/api/authentication/`. Второй клиент `api.id` не создавать.

Один проект — один вариант.

## Route handlers

`src/app/(api)/api/**/route.ts` — server-only. Обычное чтение API браузером — через `shared/api/{domain}/api/hooks/`.