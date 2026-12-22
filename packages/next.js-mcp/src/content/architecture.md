# Архитектура и имена

Отвечай на русском. Код, пути и идентификаторы не переводить.

Рекомендуется **`get_topic(workflow)`** при нетривиальной задаче или перед новым файлом: расширить код в **этом** домене и на **этом** маршруте. Эталоны `users` / `news` — для нового домена, не вместо уже существующего `shared/api/{domain}/`.

## План

В plan mode для каждого ключевого куска — короткий пример: страница, client, хук или провайдер. Точечные правки — вручную, файл за файлом. Sed / find-replace по дереву не писать.

Props: callback `on*`, boolean `is*`, сущности camelCase. Props kit — MCP mosuk-ui.

## Порядок полей

1. Идентичность (`id`, `role`, `status`, FK)
2. Данные
3. Флаги `is*`
4. Диапазоны / служебные фильтры
5. Связи
6. Поиск / сортировка / пагинация
7. `on*`, затем `className` / `style`

## Тесты

Есть suite в проекте — дописать/обновить в том же изменении по соседу. Нет — не вводить. e2e / Playwright — только по явному запросу.

Colocated: `{domain}/tests/`, `{domain}/api/tests/`, `app/.../tests/` рядом с utilities маршрута.

## Папки

| Маркер | Когда |
| --- | --- |
| `(group)/` | Группа маршрутов, не сегмент URL; экран родителя — `(content)/` |
| `[param]/` | Динамический сегмент |
| `design/{Feature}/` | UI API-домена (PascalCase), без `.partials` внутри |

На маршруте: `contexts/Page{Entity}.context.ts` и `providers/Page{Entity}.provider.tsx` — соседи. В `shared/api/{domain}/design/` — `contexts/{Feature}.context.ts` и `providers/{Feature}.provider.tsx`.

## Слои

```
src/
├── app/                 экраны: плоско или (content)/
├── common/              SWR cache, searchParams
└── shared/
    ├── api/{domain}/    api/, design/, models/, …
    ├── app/             layout, design/, hooks, providers
    └── storage/         файлы
```

Страница → тема pages. Домен design → тема design. Приложение → тема components. Не смешивать в одном абзаце.

## Приоритет тем

| Путь | Главная тема |
| --- | --- |
| `src/common/**` | common |
| `shared/api/**/design/**` | design |
| `shared/api/**/api/**` | api-client |
| `shared/api/{domain}/hooks/**` | hooks + shared |
| `shared/app/**` | components |
| `src/app/**` | pages |
| `src/**/*.tsx` | styling + accessibility (дополнительно к слою) |
| `src/app/**/page.tsx` | pages + seo |

Scaffold домена: shared + api-client + design + hooks + common.

## Импорты

Только `@/` и полный путь. Без barrel `index.ts` на API-домен. `page.tsx` / `page.client.tsx` — default export. Корень design-фичи — default export.

## Списки

В списках React ключ — индекс массива, не id/slug.

## Тело файла

В runtime с несколькими фазами — блоки `// 0.`, `// 1.` на русском. В enums/constants/types/CSS — нет. В ответах агента — короткий дефис `-`.
