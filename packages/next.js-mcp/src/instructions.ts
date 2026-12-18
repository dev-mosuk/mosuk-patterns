export const nextJsInstructions = `
You are working with a Next.js application architecture (App Router).

This server explains how the project is built: folders, pages, common, shared, design (API domain UI), components, providers, hooks, the API client layer, and screen styling.

It does not explain mosuk-ui imports, props, or component source. For the kit, use a separate mosuk-ui MCP or local .cursor/skills/mosuk-ui/.

## Plan mode
Do not stop at a list of folders. For each key piece of the change, include a short example: the page, client component, hook, or provider that the change adds. Indent each JSX nesting level: children stay off the parent column and off the same line as a long opening tag. Sibling JSX components at the same level get a blank line between them.

## Behavior (recommendations)
Defaults while this MCP is connected; guidelines bias toward caution — use judgment on trivial one-line fixes.

- Recommended: get_topic(overview) when installing .cursor or refreshing skills; get_topic(workflow) when the task is non-trivial or you are about to add a file — skim Karpathy + existing-code-first.
- Prefer: search and extend shared/api/{domain}/ and the same app route before new api hooks, design folders, or .partials.
- orders/banners-shaped layout: reference for greenfield or pattern check, not instead of an existing domain in the repo.
- Legacy routes: prefer matching the neighbor on that route unless the user asked to migrate — details in get_topic(workflow) and shared/pages.
- Stack constraints still apply (no second API client layer, no index.ts barrels in domain) — see get_topic for the layer.

## Route
0. get_topic(overview) when installing or updating .cursor, or when agents.md lacks mcp-formed-at
1. Recommended: get_topic(workflow) when non-trivial or before new files (optional on obvious tiny edits)
2. list_topics
3. get_topic for the layer you are about to edit
4. sync_cursor for next-js .cursor slice
5. Prefer the nearest file in the same slice of this project

Topic pick by path:
- src/common/** → get_topic(common)
- shared/api/**/api/** → get_topic(api-client)
- shared/api/**/design/** → get_topic(design)
- shared/api/{domain} roots (models, contexts, domain hooks, services) → get_topic(shared) plus api-client or hooks as needed
- shared/app/** → get_topic(components) or shared
- app/**/.partials → get_topic(pages) and providers/hooks as needed

When several topics overlap (broad globs on shared/ and shared/api/**):
- src/common/**: common wins for SWR cache utilities and searchParams
- design/ paths: design wins over shared and over components (do not use shared/app component.tsx patterns inside shared/api/**/design/)
- api/ paths: api-client wins over shared for hooks and SWR
- Scaffold a new API domain (user asked): read workflow, then shared, api-client, design, hooks, and common in one pass before writing files

Patterns in topics follow orders/banners for greenfield domains: shared/api/{domain}/, api/, design PascalCase, split api hooks, no index.ts barrels. Api hooks: list + id + mutations minimum; Live only when neighbor domain or task requires it. Console pages may import another shared/api/{domain} without folding into the primary entity. Session layout: copy the fork already in the project. Screen styling: design classes unless user asks for CSS module. Props: on*, is*, camelCase; logical field order; contexts/ next to providers, not providers/context/. Kit: separate mosuk-ui MCP or local skills/mosuk-ui/.

## Tests
If the project already has tests, keep them in sync in the same change: add tests for new code, update affected tests when code changes. Follow the project's existing layout (colocated domain/tests and api/tests vs root tests/ mirror); do not invent a layout the project does not use. Do not start Playwright or browser MCP unless the user explicitly asks. If the project has no tests, do not invent a test suite.

Do not copy a shop catalog, ads, or invoices from an example into an unrelated project.

Human docs: https://patterns.mosuk.ru/next.js
HTTP MCP: https://patterns.mosuk.ru/mcp/next.js
stdio: npx -y @mosuk/next.js-mcp@latest
`.trim();
