---
name: next-js
description: >-
  Архитектура Next.js App Router (mosuk patterns). Use when editing app/,
  shared/api, pages, hooks, providers. Not for mosuk-ui kit props.
---

# next-js

## Когда читать

Любая правка маршрута, `shared/api/{domain}`, design, api-hooks. Редактирование пакета `@mosuk/ui` — не этот skill.

## Порядок MCP

1. `list_topics`
2. `get_topic(workflow)` перед нетривиальной задачей или новым файлом
3. `get_topic` по слою файла (pages, shared, api-client, design, styling, ui, …)
4. JSX: `get_topic(styling)` и `get_topic(accessibility)`
5. `page.tsx`, metadata, JSON-LD: `get_topic(seo)`
6. `sync_cursor` — полный набор skills/rules

stdio: `npx -y @mosuk/next.js-mcp@latest`.  
HTTP: `https://patterns.mosuk.ru/mcp/next.js`.

## Быстрая установка без sync

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/next.js-mcp/cursor/skills/next-js .cursor/skills/next-js
cp node_modules/@mosuk/next.js-mcp/cursor/rules/next-js.mdc .cursor/rules/next-js.mdc
```

## Инварианты

- Страница ≠ domain design ≠ `shared/app/design`. Конечный маршрут — папки рядом с `page.tsx`; есть дети URL → экран родителя в `(content)/`.
- Эталоны: `users` / `news` / `contacts` / `my/(content)`. Без `.partials` в новом коде.
- Экран: дизайн-классы Tailwind + `classNames`. CSS module только по явному запросу. Слот kit — его `className`, не `[&_.mosuk-…]`. Шкала Tailwind раньше `h-[10rem]`.
- Картинка: осмысленный `alt`; пустой `alt` только у декоративной. Icon-only кнопка или ссылка: видимый текст или `aria-label`.
- `page.tsx`: `title` и `description`. Canonical, Open Graph, JSON-LD — `get_topic(seo)`.
- LCP-картинка первого экрана: размеры или `sizes`, без `lazy`. Ниже сгиба — `lazy`. Место под медиа не схлопывать.
- JSX-соседи одного уровня — пустая строка между ними.
- Новый экран: сосед того же типа; хороший сосед — стоп; иначе `find_solutions` и не больше 3 `get_solution`; типа нет — визуальный язык проекта и пробел. Паспорт перед кодом. Определение готово перед отчётом. Процесс — `get_topic(screen)`.
- Kit props — отдельный mosuk-ui MCP.
