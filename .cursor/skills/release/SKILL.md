---
name: release
description: >-
  Версия 1.0.0, npm publish @mosuk/next.js-mcp и @mosuk/nest.js-mcp, деплой
  patterns.mosuk.ru. Use when tagging, publishing, or deploying.
---

# release

## Версия

Версия в обоих `packages/*/package.json` должна совпадать с тегом (`v1.0.1` → `1.0.1`).

## Publish

Trusted Publisher: GitHub `dev-mosuk/mosuk-patterns` + workflow `publish.yml`.

```bash
# bump version in both packages, commit, then:
git tag v1.0.1
git push origin main --tags
```

CI публикует с `--provenance --tag next`, ждёт packument, промоутит `latest` при наличии `NPM_TOKEN`.

## Деплой

Путь: `/var/www/mosuk-patterns/data/www/patterns.mosuk.ru`  
SSH: `mosuk-patterns@mosuk.ru -p 5100`  
Secrets: `SSH_HOST`, `SSH_USER`, `SSH_PORT`, `SSH_KEY`, `DEPLOY_PATH` — не коммитить ключ.

```bash
npm ci && npm run build && npm run build -w web
pm2 startOrReload docs/ecosystem.config.cjs --only patterns_mosuk_ru --update-env
```
