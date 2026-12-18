# Обзор MCP nest-js

Сервер описывает flat Nest API. Много доменов — эталон `app/users/`. Один сервис (storage) — `src/app/App.module.ts`, не дерево users. Не смешивать legacy `controllers/read.ts` без явной миграции.

MCP HTTP: `https://patterns.mosuk.ru/mcp/nest.js`  
stdio: `npx -y @mosuk/nest.js-mcp@latest`  
Документация: [patterns.mosuk.ru/nest.js](https://patterns.mosuk.ru/nest.js)

## Маршрут работы

1. Нетривиальная задача или новый файл → `get_topic(workflow)`.
2. `list_topics` → `get_topic` для слоя, который правите.
3. Сначала код в том же `app/{domain}/`, эталон `app/users/` — для нового домена.

## Установка `.cursor`

Быстрый тонкий бандл из npm (без MCP):

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/nest.js-mcp/cursor/skills/nest-js .cursor/skills/nest-js
cp node_modules/@mosuk/nest.js-mcp/cursor/rules/nest-js.mdc .cursor/rules/nest-js.mdc
```

Полный набор топиков:

1. Прочитайте `package.json` и `nest-cli.json`. Один пакет — один `.cursor/` у корня пакета.
2. Посмотрите `{package}/.cursor/`: есть ли `skills/` и `rules/` из `list_topics`.
3. Вызовите `sync_cursor` с `mode: create` или `update` и списком путей под `.cursor/`.
4. Запишите каждый файл из `write`. В `agents.md` — штамп `<!-- mcp-formed-at: YYYY-MM-DD -->`.

Frontend в монорепо: отдельно подключите `@mosuk/next.js-mcp` / `https://patterns.mosuk.ru/mcp/next.js`.

## Без MCP в чате (fallback)

1. Вызвать `sync_cursor` и записать **каждый** файл из `write`.
2. `keep` не трогать. `delete` — только перечисленные пути.
3. Для топиков: тело — `get_topic(id)`; пути skill/rule как у `list_topics`.
4. Доменные skills репозитория не удалять и не перезаписывать.
