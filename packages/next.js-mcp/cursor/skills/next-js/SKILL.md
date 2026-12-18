---
name: next-js
description: >-
  Архитектура Next.js App Router (mosuk patterns). Use when editing app/,
  shared/api, pages, hooks, providers. Not for mosuk-ui kit props.
---

# next-js

## Когда читать

Любая правка маршрута, `shared/api/{domain}`, design, api-hooks, `.partials`. Редактирование пакета `@mosuk/ui` — не этот skill.

## Порядок MCP

Сервер `@mosuk/next.js-mcp` / HTTP `next-js`:

1. `list_topics` — id топиков.
2. `get_topic(workflow)` перед нетривиальной задачей или новым файлом.
3. `get_topic` по слою файла (pages, shared, api-client, design, …).
4. `sync_cursor` — полный набор skills/rules по топикам.

stdio: `npx -y @mosuk/next.js-mcp@latest`.  
HTTP: `https://patterns.mosuk.ru/mcp/next.js`.  
Docs: `https://patterns.mosuk.ru/next.js`.

## Быстрая установка без sync

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/next.js-mcp/cursor/skills/next-js .cursor/skills/next-js
cp node_modules/@mosuk/next.js-mcp/cursor/rules/next-js.mdc .cursor/rules/next-js.mdc
```

Полный бандл топиков — через `sync_cursor`.

## Инварианты

- Сначала соседний код в том же домене/маршруте; orders/banners — эталон для нового домена.
- Нет второго API-клиента и `index.ts` barrels в domain.
- Kit (импорты/props) — отдельный mosuk-ui MCP / локальные skills, не этот сервер.
