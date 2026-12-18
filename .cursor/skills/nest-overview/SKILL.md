---
name: nest-overview
description: >-
  Пакет @mosuk/nest.js-mcp в этом monorepo. Use when editing
  packages/nest.js-mcp source, cursor/, assemble, content topics.
---

# nest-overview

## Когда читать

Правки `packages/nest.js-mcp/**`: `src/`, `cursor/`, `scripts/assemble.mts`, топики в `src/content/`.

## Карта

- Runtime helpers: `src/lib/`
- Server: `src/create-server.ts`, bin `src/mosuk-nest-js-mcp.ts`
- Consumer quick-install: `cursor/skills/nest-js`, `cursor/rules/nest-js.mdc` → `dist/cursor`
- Сборка: `tsc6` + esbuild assemble (без `@mosuk/mcp-core`)

## Проверка

```bash
npm run build -w @mosuk/nest.js-mcp
npm run test:unit -w @mosuk/nest.js-mcp
```

Контент топиков для агентов-потребителей — через MCP `get_topic`.
