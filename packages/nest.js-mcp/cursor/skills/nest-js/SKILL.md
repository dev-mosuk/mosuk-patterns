---
name: nest-js
description: >-
  Flat NestJS API (mosuk / api.voploti-shaped). Use when editing app/{domain}
  controllers, providers, services, DTOs. Not for Next.js frontend.
---

# nest-js

## Когда читать

Правки `app/{domain}/` (controllers, providers, services, models, dtos). Frontend / Next — отдельный `@mosuk/next.js-mcp`.

## Порядок MCP

Сервер `@mosuk/nest.js-mcp` / HTTP `nest-js`:

1. `list_topics` — id топиков.
2. `get_topic(workflow)` перед нетривиальной задачей или новым файлом.
3. `get_topic` для слоя, который правите.
4. `sync_cursor` — полный набор skills/rules по топикам.

stdio: `npx -y @mosuk/nest.js-mcp@latest`.  
HTTP: `https://patterns.mosuk.ru/mcp/nest.js`.  
Docs: `https://patterns.mosuk.ru/nest.js`.

## Быстрая установка без sync

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/nest.js-mcp/cursor/skills/nest-js .cursor/skills/nest-js
cp node_modules/@mosuk/nest.js-mcp/cursor/rules/nest-js.mdc .cursor/rules/nest-js.mdc
```

Полный бандл топиков — через `sync_cursor`.

## Инварианты

- HTTP методы на controller/provider: `read`, `create`, `update`, `delete`, `createBatch` — не `index` (кроме crons).
- Сначала код в том же `app/{domain}/`; `app/users/` — эталон нового домена.
- Не смешивать legacy (`controllers/read.ts`, `entities/`, BulkCreateProvider) без явной миграции.
- Импорты `@/` only; API/DTO camelCase; булевы `is*`.
