# Обзор MCP next-js

Сервер описывает структуру Next.js (App Router): `app/` (плоско или `(content)/`), `shared/api/`, design, hooks, api-client, стили экрана, accessibility, SEO и процесс экрана. Каталог композиции — `describe_catalog` / `find_solutions` / `get_solution`, не папка `references/`. Импорты и props **mosuk-ui** — отдельный MCP kit.

MCP HTTP: `https://patterns.mosuk.ru/mcp/next.js`  
stdio: `npx -y @mosuk/next.js-mcp@latest`  
Документация: [patterns.mosuk.ru/next.js](https://patterns.mosuk.ru/next.js)

## Маршрут работы

1. Нетривиальная задача или новый файл → `get_topic(workflow)`.
2. `list_topics` → `get_topic` по пути файла.
3. JSX → `get_topic(styling)` и `get_topic(accessibility)`. `page.tsx` / metadata → `get_topic(seo)`.
4. Новый экран → `get_topic(screen)`: сосед, иначе не больше 3 карточек, иначе визуальный язык проекта и пробел.
5. Расширять соседний код в том же домене и маршруте; эталоны `users` / `news` / `contacts` / `my/(content)`.

## Установка `.cursor`

Быстрый тонкий бандл из npm:

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/next.js-mcp/cursor/skills/next-js .cursor/skills/next-js
cp node_modules/@mosuk/next.js-mcp/cursor/rules/next-js.mdc .cursor/rules/next-js.mdc
```

Полный набор топиков: `sync_cursor` с `mode: create` или `update`, записать каждый файл из `write`. В `agents.md` — штамп `<!-- mcp-formed-at: … -->`.

## Без MCP в чате (fallback)

1. `sync_cursor` и записать все `write`.
2. Топики — только из `get_topic`.
3. Kit — отдельный mosuk-ui MCP / локальные skills.
4. Не затирать доменные skills проекта.
