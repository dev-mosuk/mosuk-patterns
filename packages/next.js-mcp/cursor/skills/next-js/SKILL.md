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
4. `sync_cursor` — полный набор skills/rules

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
- Слот kit — его `className`, не `[&_.mosuk-…]`. Шкала Tailwind раньше `h-[10rem]`.
- JSX-соседи одного уровня — пустая строка между ними.
- Kit props — отдельный mosuk-ui MCP.
