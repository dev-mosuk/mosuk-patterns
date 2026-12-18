---
name: next-overview
description: >-
  Пакет @mosuk/next.js-mcp в этом monorepo. Use when editing
  packages/next.js-mcp source, cursor/, assemble, content topics.
---

# next-overview

## Когда читать

Правки `packages/next.js-mcp/**`: `src/`, `cursor/`, `scripts/assemble.mts`, топики в `src/content/`.

## Карта

- Runtime helpers: `src/lib/` (bundle, topics, sync_cursor, stdio)
- Server: `src/create-server.ts`, bin `src/mosuk-next-js-mcp.ts`
- Consumer quick-install: `cursor/skills/next-js`, `cursor/rules/next-js.mdc` → копируется в `dist/cursor`
- Сборка: `tsc6` + esbuild assemble (без `@mosuk/mcp-core`)

## Проверка

```bash
npm run build -w @mosuk/next.js-mcp
npm run test:unit -w @mosuk/next.js-mcp
```

Контент топиков для агентов-потребителей — через MCP `get_topic`, не дублировать сюда целиком.
