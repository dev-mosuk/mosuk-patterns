# Shared

`src/shared/` — то, что не является экраном.

| Ветка | Роль |
| --- | --- |
| `shared/api/` | Клиент backend: папка на домен (`users`, `news`, `authentication`, …) |
| `shared/app/` | Layout, `design/`, hooks, providers — не одному API-домену |
| `shared/storage/` | Загрузка файлов |
| `shared/{name}/` | Внешние интеграции на верхнем уровне |

Три места: route-only UI — у `page.tsx` или в `(content)/` (тема pages). UI одного домена на нескольких экранах — `shared/api/{domain}/design/`. Кросс-домен — `shared/app/design/`.

Глобальные utilities без домена — `src/common/` (тема common).

## Эталоны

| Эталон | Путь |
| --- | --- |
| Домен API | `shared/api/users/`, `shared/api/news/` |
| Страница конечная | `app/contacts/` |
| Страница промежуточная | `app/my/(content)/` |

Точечные правки в старых доменах — сосед в том же домене, не мигрировать без запроса.

## Дерево домена

```
shared/api/{domain}/
├── api/                 # SWR, axios — не JSX
│   ├── hooks/
│   ├── utilities/
│   └── …
├── design/              # PascalCase фичи, без .partials внутри
├── models/ enums/ constants/ utilities/
├── contexts/ providers/ hooks/
└── tests/
```

Минимум `api/`: `hooks/` list + id + mutations; Live только по соседу. Фильтры toolbar — `constants/` у корня домена или `api/constants/` как у соседа.

Без: `index.ts` barrel, `.partials` в design, `entities/`, `hooks/api/hook.ts`, `component.tsx` без имени фичи.

## Три уровня provider

| Уровень | Где | Имя |
| --- | --- | --- |
| App root | `layout.tsx` | `{Domains}Provider` |
| Маршрут | рядом с `page.tsx` или в `(content)/providers/` | `Page{Entity}Provider` |
| Фича | `design/{Feature}/providers/` | `{Feature}Provider` |

## Модели

`models/{Entity}.model.ts` — `export type`. Enum: `enums/{Name}.enums.ts`. Константы UI к enum: `constants/{Name}.constant.ts`.

## Legacy (коротко)

| Было | Стало |
| --- | --- |
| `shared/microservices/api/{domain}/` | `shared/api/{domain}/` |
| `entities/` | `models/*.model.ts` |
| `.partials/` на маршруте | плоско рядом с `page.tsx` или `(content)/` |
| `hooks/api/hook.ts` | `api/hooks/use*Api.hook.ts` |
| `shared/app/components/{kebab}/component.tsx` | `shared/app/design/{Feature}/` |

Новый код в колонке «Было» не заводить.

## Scaffold

Новый домен — открыть `shared/api/users/` или `shared/api/news/`, повторить состав. Новая страница списка — pages: конечная плоско / промежуточная в `(content)/`.
