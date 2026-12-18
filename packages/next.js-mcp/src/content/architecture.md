# Архитектура и имена

Отвечай пользователю на русском. Код, пути и идентификаторы не переводить.

Рекомендуется **`get_topic(workflow)`** при нетривиальной задаче или перед новым файлом: найти и расширить код в **этом** домене и на **этом** маршруте, не создавать параллельное дерево. Эталоны orders/banners — для нового домена и сверки паттерна, не вместо уже существующего `shared/api/{domain}/` в репозитории.

## План

В plan mode не останавливайся на списке папок. Для каждого ключевого куска приведи короткий пример: страница, клиентский компонент, хук или провайдер, который появится в изменении.

Точечные правки по многим файлам (класс, prop, импорт, переименование) — вручную, файл за файлом: открыл, посмотрел смежное, правил. Скрипт sed / node / find-replace по дереву не писать — ломает проект.

Имена props и полей API приложения: callback — `on*`, boolean — `is*`, сущности — camelCase (`product`, `productId`). Новые компоненты в этой схеме. Смежные файлы той же фичи адаптировать. Props kit — MCP mosuk-ui.

## Порядок полей и props

Поля типов, params хуков и props компонентов — логическими группами сверху вниз, не алфавитом и не в случайном порядке:

1. Идентичность и классификация (`id`, `role`, `status`, FK)
2. Данные сущности
3. Флаги `is*`
4. Диапазоны / служебные фильтры
5. Связи (`relations`)
6. Поиск / сортировка / пагинация (`search`, `sort`, `order`, `page`, `items`)
7. Callbacks `on*`, затем `className` / `style` последними

Params call-site выравнивать с порядком полей list DTO того же read.

## Тесты

Сначала проверить, есть ли в проекте тесты (`*.spec.*` / `*.test.*`, test-скрипт, соседние спеки).

- Есть — в том же изменении дописать тесты для нового кода и актуализировать затронутые старые. Путь и runner — у соседа в этом проекте.
- Нет — не вводить тестовый слой «на всякий случай».
- e2e / Playwright / browser MCP — только по явному запросу пользователя.

### Colocated spec в API-домене (эталон orders)

Не выдумывать только Nest-зеркало `tests/` ↔ `src/`, если домен уже хранит spec рядом:

| Source | Test |
| --- | --- |
| `{domain}/utilities/resolveOrderName.utility.ts` | `{domain}/tests/utilities/resolveOrderName.utility.spec.ts` |
| `{domain}/design/.../orderKanbanColumn.utility.ts` | `{domain}/tests/utilities/orderKanbanColumn.utility.spec.ts` |
| `{domain}/api/utilities/applyOrdersLive.utility.ts` | `{domain}/api/tests/utilities/applyOrdersLive.utility.spec.ts` |
| `{domain}/api/functions/publishOrdersLive.function.ts` | `{domain}/api/tests/functions/publishOrdersLive.function.spec.ts` |
| `app/.../.partials/utilities/*.utility.ts` | `app/.../.partials/tests/utilities/*.utility.spec.ts` |

Имя spec повторяет имя source, включая суффикс `.utility` / `.function`.

## Папки

| Маркер | Когда |
| --- | --- |
| `.partials/` | UI маршрута (`app/...`); внутри — **именованные** файлы в новом эталоне (см. pages) |
| `(group)/` | Группа маршрутов. Не сегмент URL |
| `[param]/` | Динамический сегмент |
| `design/{Feature}/` | UI API-домена (PascalCase). **Без** `.partials` внутри |

На маршруте context и provider — соседи: `contexts/Page{Banners}.context.ts` и `providers/Page{Banners}.provider.tsx`.

В `shared/api/{domain}/design/` — `contexts/{Feature}.context.ts` и `providers/{Feature}.provider.tsx`.

```ts
import { OrdersContext } from '@/shared/api/orders/contexts/Orders.context';
import OrderTable from '@/shared/api/orders/design/OrderTable/OrderTable';
```

## Слои

```
src/
├── app/                    экраны, именованные .partials
├── common/                 SWR cache, searchParams, глобальные utilities
├── shared/
│   ├── api/{domain}/       домен backend: api/, design/, models/, …
│   ├── app/                layout, design/, hooks, providers
│   ├── storage/            загрузка файлов
│   ├── cdek/               интеграция (пример)
│   └── t-bank/             интеграция (пример)
```

UI только одного маршрута — `app/.../.partials/`. UI одного API-домена на нескольких экранах — `shared/api/{domain}/design/`. Кросс-доменное приложение — `shared/app/design/`.

Подробная legacy-матрица путей — тема shared (блок «Legacy пути»).

## Приоритет тем (пересечение globs)

Если срабатывает несколько rule/skill одновременно:

| Путь | Главная тема | Не применять к этому пути |
| --- | --- | --- |
| `src/common/**` | **common** | domain api hooks, shared/app UI |
| `shared/api/**/design/**` | **design** | `components.md` (`component.tsx` leaf в shared/app) |
| `shared/api/**/api/**` | **api-client** | unified `hooks/api/hook.ts` из legacy |
| `shared/api/{domain}/hooks/**` (не `api/hooks`) | **hooks** + shared | — |
| `shared/app/**` | **components** | PascalCase `shared/api/**/design/` |

Scaffold нового API-домена: читать **shared + api-client + design + hooks + common** (instructions), не только shared.

## Импорты и экспорт

- Только `@/` и полный путь до файла. Относительные импорты запрещены.
- `page.tsx` и `page.client.tsx` — default export.
- `shared/api/.../design/{Feature}/{Feature}.tsx` — default export корня фичи.
- `shared/app/design/{Feature}/{Feature}.tsx` или `{Feature}.ts` (compound API) — по соседу.
- API-домен в новой схеме: **без** barrel `index.ts` на домен и на design-фичу.
- Глубоко внутри **немигрированного** WindowsLayout допустим `component.tsx` — копировать соседа, не распространять паттерн на новый код.

## Списки

В списках React ключ — индекс массива. Не ставить в `key` id, slug или status.

```tsx
{
  orders.map((order, index) => (
    <OrderTableRowComponent key={index} order={order} rowId={index} />
  ))
}
```

## Тело файла

В runtime-файле с несколькими фазами нумеровать блоки `// 0.`, `// 1.` на русском. Один короткий return без нумерации. Не ставить такие комментарии в enums, constants, `*.types.ts`, `*.model.ts` и CSS.

Рекомендация: пока файл далёк от 1000 строк, мелкие куски UI держать функциями без `export` ниже `export default` в том же `.tsx`.

```tsx
export default function Example({ ...rest }: ExampleProps) {
  // 0. Подготовка данных
  const products = rest.products ?? [];

  // 1. Состояние
  const [open, setOpen] = useState(false);

  // 4. Рендер
  return null;
}
```

В UI, комментариях и ответах агента только короткий дефис `-`.

## Варианты оболочки

Один проект выбирает один вариант и повторяет его. Второй способ в том же приложении не вводить.

- Витрина в `app/(app)/`, кабинет `my/`. Пользователь и сессия — отдельный клиент `shared/api.id/` (если есть в репо), файлы — `shared/storage/`.
- Локаль в `app/[locale]/`, витрина `(default)/`, кабинет `my/`. Сессия в `shared/api/authentication/`. Отдельный клиент `api.id` не заводить. Service worker — группа `(pwa)/`.