---
name: nest-js
description: >-
  Flat NestJS API (mosuk). Use when editing app/{domain} controllers,
  providers, services, DTOs — or a single-service App.module. Not for Next.js.
---

# nest-js

## Когда читать

Правки `app/{domain}/` (controllers, providers, services, models, dtos) или односервисного `src/app/App.module.ts`. Frontend / Next — отдельный `@mosuk/next.js-mcp`.

## Порядок MCP

1. `list_topics`
2. `get_topic(workflow)` перед нетривиальной задачей или новым файлом
3. `get_topic` для слоя, который правите
4. `sync_cursor` — полный набор skills/rules

stdio: `npx -y @mosuk/nest.js-mcp@latest`.  
HTTP: `https://patterns.mosuk.ru/mcp/nest.js`.

## Быстрая установка без sync

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/nest.js-mcp/cursor/skills/nest-js .cursor/skills/nest-js
cp node_modules/@mosuk/nest.js-mcp/cursor/rules/nest-js.mdc .cursor/rules/nest-js.mdc
```

## Инварианты

- Много доменов: эталон `app/users/`. Один сервис: `App.module` + плоские providers/services в `src/app/`.
- HTTP методы: `read`, `create`, `update`, `delete`, `createBatch` — не `index` (кроме crons).
- Vendor: `shared/{name}/`; клиент чужого API: `shared/api/`.
- Не смешивать legacy (`controllers/read.ts`, `entities/`) без явной миграции.
- Импорты `@/` only; API/DTO camelCase; булевы `is*`.
