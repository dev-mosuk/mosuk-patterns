export const nextJsInstructions = `
You are working with a Next.js application architecture (App Router).

This server explains how the project is built: folders, pages, common, shared, design (API domain UI), components, providers, hooks, the API client layer, screen styling, accessibility, SEO, and the screen composition process.

It does not explain mosuk-ui imports, props, or component source. For the kit, use a separate mosuk-ui MCP or local .cursor/skills/mosuk-ui/.

Three places — do not mix: (1) page UI under src/app (flat next to page.tsx, or parent screen in (content)/ when the route has child URLs); (2) domain UI under shared/api/{domain}/design; (3) app chrome under shared/app/design. Kit styling: put className on the kit slot (Table.Content), not [&_.mosuk-…] on the parent. Prefer Tailwind scale classes (h-40) over arbitrary values (h-[10rem]). Blank line between sibling JSX components at the same level.

Always-on checklist (do not skip):
- Screen: Tailwind design classes + classNames. CSS module only on explicit request. Kit slot via its className. Tailwind scale before h-[…].
- Image: meaningful alt; empty alt only for decorative. Icon-only button or link: visible text or aria-label.
- page.tsx: title and description. Full metadata — get_topic(seo).
- LCP image above the fold: width/height or sizes, not lazy. Below the fold: lazy. Do not collapse reserved media space (CLS).
- JSX: get_topic(styling) and get_topic(accessibility). page.tsx, metadata, JSON-LD: get_topic(seo).

## Plan mode
Do not stop at a list of folders. For each key piece of the change, include a short example: the page, client component, hook, or provider that the change adds. Indent each JSX nesting level: children stay off the parent column and off the same line as a long opening tag. Sibling JSX components at the same level get a blank line between them.

## Behavior (recommendations)
Defaults while this MCP is connected; guidelines bias toward caution — use judgment on trivial one-line fixes.

- Recommended: get_topic(overview) when installing .cursor or refreshing skills; get_topic(workflow) when the task is non-trivial or you are about to add a file — skim Karpathy + existing-code-first.
- Prefer: search and extend shared/api/{domain}/ and the same app route before new api hooks, design folders, or page trees.
- Greenfield references: users / news domains; contacts (leaf page); my/(content) (intermediate). Not a substitute for an existing domain in the repo.
- Legacy routes: prefer matching the neighbor on that route unless the user asked to migrate — details in get_topic(workflow) and pages/shared.
- Stack constraints still apply (no second API client layer, no index.ts barrels in domain, no new .partials) — see get_topic for the layer.
- New screen: same-type neighbor first. Good neighbor stops search. Otherwise at most 3 library cards via find_solutions and get_solution. Missing type: project visual language and a gap note. Do not invent a foreign pattern.
- New screen: write the 6-line passport before code. Check definition of done before the report. Point edits skip both.
- Accessibility and SEO still apply: do not drop alt, control names, or page metadata to copy a neighbor gap.

## Route
0. get_topic(overview) when installing or updating .cursor, or when agents.md lacks mcp-formed-at
1. Recommended: get_topic(workflow) when non-trivial or before new files (optional on obvious tiny edits)
2. list_topics
3. get_topic for the layer you are about to edit
4. JSX: get_topic(styling) and get_topic(accessibility)
5. page.tsx / metadata / JSON-LD: get_topic(seo)
6. New screen or rebuild: get_topic(screen). Catalog tools only if the neighbor is missing or bad.
7. sync_cursor for next-js .cursor slice
8. Prefer the nearest file in the same slice of this project

Topic pick by path:
- src/common/** → get_topic(common)
- shared/api/**/api/** → get_topic(api-client)
- shared/api/**/design/** → get_topic(design) plus accessibility when the file has JSX
- shared/api/{domain} roots (models, contexts, domain hooks, services) → get_topic(shared) plus api-client or hooks as needed
- shared/app/** → get_topic(components) or shared; JSX also accessibility and styling
- src/app/** → get_topic(pages) and providers/hooks as needed; page.tsx also get_topic(seo); new screen also get_topic(screen)
- src/**/*.tsx → get_topic(styling) and get_topic(accessibility)
- src/**/*.{tsx,css} → get_topic(styling)

When several topics overlap (broad globs on shared/ and shared/api/**):
- src/common/**: common wins for SWR cache utilities and searchParams
- design/ paths: design wins over shared and over components
- api/ paths: api-client wins over shared for hooks and SWR
- styling / accessibility / seo are additive: they do not replace the layer topic
- Scaffold a new API domain (user asked): read workflow, then shared, api-client, design, hooks, and common in one pass before writing files

Patterns: shared/api/{domain}/, api/, design PascalCase, split api hooks, no index.ts barrels. Api hooks: list + id + mutations minimum; Live only when neighbor domain or task requires it. Leaf page folders next to page.tsx; intermediate parent screen in (content)/. Session layout: copy the fork already in the project. Screen styling: design classes unless user asks for CSS module; kit slot className; Tailwind scale before arbitrary values. Props: on*, is*, camelCase; logical field order; contexts/ next to providers, not providers/context/. Kit: separate mosuk-ui MCP or local skills/mosuk-ui/. Accessibility: meaningful alt, named icon-only controls, kit Accessibility docs. SEO: page title/description/canonical; JSON-LD only for entities already on the page; GEO is the same SEO, no llms.txt requirement.

## Tests
If the project already has tests, keep them in sync in the same change: add tests for new code, update affected tests when code changes. Follow the project's existing layout (colocated domain/tests and api/tests vs root tests/ mirror); do not invent a layout the project does not use. Do not start Playwright or browser MCP unless the user explicitly asks, except assemble/rebuild of a screen: review shots at 1440 and 375 are part of that task. If the project has no tests, do not invent a test suite.

Do not copy a shop catalog, ads, or invoices from an example into an unrelated project.

Human docs: https://patterns.mosuk.ru/next.js
HTTP MCP: https://patterns.mosuk.ru/mcp/next.js
stdio: npx -y @mosuk/next.js-mcp@latest
`.trim();
