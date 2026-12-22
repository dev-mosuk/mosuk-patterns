# @mosuk/next.js-mcp

MCP server for mosuk Next.js App Router patterns.

```bash
npx -y @mosuk/next.js-mcp@latest
```

HTTP: https://patterns.mosuk.ru/mcp/next.js  
Docs: https://patterns.mosuk.ru/next.js

Tools: `list_topics`, `get_topic`, `sync_cursor`, `describe_catalog`, `find_solutions`, `get_solution`, `check_code`.

## Quick `.cursor` install

```bash
mkdir -p .cursor/skills .cursor/rules
cp -R node_modules/@mosuk/next.js-mcp/cursor/skills/next-js .cursor/skills/next-js
cp node_modules/@mosuk/next.js-mcp/cursor/rules/next-js.mdc .cursor/rules/next-js.mdc
```

Full topic skills/rules: call `sync_cursor` with `mode: create` (or `update`).
