# @mosuk/nest.js-mcp

MCP server for mosuk NestJS flat API patterns.

```bash
npx -y @mosuk/nest.js-mcp@latest
```

HTTP: https://patterns.mosuk.ru/mcp/nest.js  
Docs: https://patterns.mosuk.ru/nest.js

Tools: `list_topics`, `get_topic`, `sync_cursor`.

## Quick `.cursor` install

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/nest.js-mcp/cursor/skills/nest-js .cursor/skills/nest-js
cp node_modules/@mosuk/nest.js-mcp/cursor/rules/nest-js.mdc .cursor/rules/nest-js.mdc
```

Full topic skills/rules: call `sync_cursor` with `mode: create` (or `update`).
