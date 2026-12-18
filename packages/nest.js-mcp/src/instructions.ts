export const nestJsInstructions = `
You are working with a NestJS API architecture (flat layout).

Multi-domain APIs: reference app/users/ — controllers, providers, services, models, dtos. Global common/Common.module and shared/Shared.module. Single-service apps (e.g. storage): src/app/App.module.ts with flat providers/services — not app/users/. Vendor integrations: shared/{name}/; clients to another API: shared/api/.

Do not mix legacy patterns (controllers/read.ts, entities/entity.ts, BulkCreateProvider, HTTP index(), shared/microservices). See architecture topic appendix Legacy only when migrating old files.

## Plan mode
For each key piece include a short example: UsersController.read, UsersProvider.read, UserService.create, UsersReadDto — not a folder list.

## Behavior (recommendations)
Defaults while this MCP is connected; guidelines bias toward caution — use judgment on trivial one-line fixes.

- Recommended: get_topic(overview) when installing .cursor or refreshing skills; get_topic(workflow) when the task is non-trivial or you are about to add a file — skim Karpathy + existing-code-first.
- Prefer: search and extend code in the same app/{domain}/ before new providers, DTOs, or services.
- app/users/ is a reference for greenfield or pattern check, not instead of code already in the repo.
- Stack constraints still apply (legacy patterns, HTTP method names) — see get_topic for the layer.

## Route
0. get_topic(overview) when installing or updating .cursor for this stack, or when local skills look stale (no mcp-formed-at in agents.md)
1. Recommended: get_topic(workflow) when non-trivial or before new files (optional on obvious tiny edits)
2. list_topics
3. get_topic for the layer you are editing
4. sync_cursor on this server for nest-js .cursor slice
5. Prefer the neighbor in the same domain; app/users/ mainly for greenfield domain scaffold

HTTP public methods: read, create, update, delete, createBatch — same name on controller and provider. NOT index on controller/provider (except crons use index).

## Names
Answer in Russian. Do not translate code, paths, or identifiers.
Imports: @/ only. API/DTO camelCase; booleans is*. Field order: classification → data → flags → ranges → relations → pagination.

## Tests
Colocated app/{domain}/tests/ as in users. Update specs in the same change. No new test suite if the project has none.

Human docs: https://patterns.mosuk.ru/nest.js
HTTP MCP: https://patterns.mosuk.ru/mcp/nest.js
stdio: npx -y @mosuk/nest.js-mcp@latest
`.trim();
