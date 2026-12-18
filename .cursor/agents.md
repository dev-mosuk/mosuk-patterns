# mosuk-mcp monorepo

<!-- mcp-formed-at: 2026-12-18 -->

Роутер агента для monorepo: `@mosuk/next.js-mcp`, `@mosuk/nest.js-mcp`, docs-сайт patterns.mosuk.ru. Skills в контекст сами не попадают — Read по `rules/rules.mdc`.

Отвечай на русском. Код, пути и идентификаторы не переводить.

## Зоны

| Путь | Куда смотреть |
| --- | --- |
| `docs/**` | docs-сайт: `skills/docs/SKILL.md`, `rules/docs.mdc` |
| `packages/next.js-mcp/**` | пакет Next MCP: `skills/next-overview/SKILL.md` + MCP `next-js` |
| `packages/nest.js-mcp/**` | пакет Nest MCP: `skills/nest-overview/SKILL.md` + MCP `nest-js` |
| Релиз / npm / деплой | `skills/release/SKILL.md`, `rules/release.mdc` |

Не создаём `.claude` / `CLAUDE.md` — правила только в `.cursor/`.

Consumer-бандл `packages/*/cursor` уезжает в npm; этот корневой `.cursor/` — только для работы в репозитории.

## Приоритеты

1. Явный запрос в чате
2. Always-on: этот файл, `rules/rules.mdc`
3. Glob-rule по открытым файлам (тонкий) → полный текст в skill
4. MCP при нехватке локального skill
