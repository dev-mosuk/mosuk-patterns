---
name: release
description: >-
  Версия 1.0.0, npm publish @mosuk/next.js-mcp и @mosuk/nest.js-mcp, деплой
  patterns.mosuk.ru. Use when tagging, publishing, or deploying.
---

# release

## Версия

Строго **`1.0.0`** в `packages/next.js-mcp/package.json` и `packages/nest.js-mcp/package.json`. Тег git: `v1.0.0`.

## Publish (локально)

```bash
npm run build
cd packages/next.js-mcp/dist && npm publish --access public
cd packages/nest.js-mcp/dist && npm publish --access public
```

CI `publish.yml` на тегах `v*` — для следующих релизов (trusted publisher / `NPM_TOKEN`).

## Деплой

Путь: `/var/www/mosuk-patterns/data/www/patterns.mosuk.ru`  
SSH: `mosuk-patterns@mosuk.ru -p 5100`  
Secrets: `SSH_HOST`, `SSH_USER`, `SSH_PORT`, `SSH_KEY`, `DEPLOY_PATH` — не коммитить ключ.

```bash
npm ci && npm run build && npm run build -w web
pm2 startOrReload docs/ecosystem.config.cjs --only patterns_mosuk_ru --update-env
```
