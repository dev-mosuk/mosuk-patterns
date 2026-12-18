# Обзор MCP next-js

Сервер описывает структуру Next.js (App Router): `app/`, `shared/api/`, design, hooks, api-client. Импорты и props **mosuk-ui** — отдельный MCP kit (не этот хост).

MCP HTTP: `https://patterns.mosuk.ru/mcp/next.js`  
stdio: `npx -y @mosuk/next.js-mcp@latest`  
Документация: [patterns.mosuk.ru/next.js](https://patterns.mosuk.ru/next.js)

## Маршрут работы

1. Нетривиальная задача или новый файл → `get_topic(workflow)`.
2. `list_topics` → `get_topic` по пути файла (см. instructions сервера).
3. Расширять соседний код в том же домене и маршруте; orders/banners — эталон для нового домена.

## Установка `.cursor`

Быстрый тонкий бандл из npm (без MCP):

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/next.js-mcp/cursor/skills/next-js .cursor/skills/next-js
cp node_modules/@mosuk/next.js-mcp/cursor/rules/next-js.mdc .cursor/rules/next-js.mdc
```

Полный набор топиков:

1. Прочитайте `package.json` и `next.config.*`.
2. Проверьте `{package}/.cursor/` на skills/rules из `list_topics`.
3. Вызовите `sync_cursor` с `mode: create` (первый раз) или `update` (список путей под `.cursor/`).
4. Запишите каждый файл из `write`. В `agents.md` появится штамп `<!-- mcp-formed-at: … -->`.

## Без MCP в чате (fallback)

1. Вызвать `sync_cursor` и записать все `write`.
2. Топики — только из `get_topic`; пути skill/rule — из `list_topics`.
3. Kit — отдельный mosuk-ui MCP / локальные skills проекта, не этот сервер.
4. Не затирать доменные skills проекта.
