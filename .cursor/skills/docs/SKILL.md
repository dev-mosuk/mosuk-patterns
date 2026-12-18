---
name: docs
description: >-
  Сайт patterns.mosuk.ru (workspace web). Use when editing docs/, MCP HTTP
  routes, layout, menu.
---

# docs

## Когда читать

Любые правки в `docs/**`: страницы топиков, layout, MCP route handlers, pm2/`ecosystem`.

## Структура

- App Router: `docs/src/app/`
- MCP HTTP: `docs/src/app/mcp/next.js/route.ts`, `.../nest.js/route.ts`
- Общий handler: `docs/src/shared/mcp/handle.ts`
- Меню: `docs/src/shared/app/constants/menu/`
- Production: `docs/.env.production`, `docs/ecosystem.config.cjs` → pm2 `patterns_mosuk_ru`

## Сборка

```bash
npm run build
npm run build -w web
```

Пакеты MCP должны быть собраны до docs build (workspace зависит от dist).
