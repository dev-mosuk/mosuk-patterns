# Agent workflow (Next.js)

Companion to the Karpathy guidelines above. **Recommended** when non-trivial or before new files (optional on obvious tiny edits).

## When this topic helps

- Approach is not obvious.
- Considering a new file, hook, design folder, or page tree — skim extend-first.
- Temptation to restyle, reorganize, or migrate a route the user did not ask to migrate.

## Existing code first

1. **Locate** the slice: same `shared/api/{domain}/`, same App Router segment, same layer.
2. **Search** neighbors in **this repository** — эталоны `users` / `news` / `contacts` / `my/(content)`, не выдуманные деревья.
3. **Extend** when possible:
   - API → existing `api/hooks/use*Api.hook.ts`.
   - UI домена → existing `design/{Feature}/`.
   - UI маршрута → файл рядом с `page.tsx` или в `(content)/`.
4. **New artifact** only when the pattern requires it (greenfield domain по явному запросу; новая PascalCase design-папка, если фичи нет).
5. **Greenfield domain** → `get_topic(shared)` + architecture; `users`/`news` как pattern references.

## Forbidden without explicit user ask

- Second API client layer.
- `index.ts` barrels in `shared/api/{domain}/`.
- Mass sed across `src/`.
- Migrate route to `(content)/` or off `.partials` without ask.
- Invent Playwright / browser MCP for ordinary fixes. Assemble or rebuild of a screen includes review shots at 1440 and 375.
- New palette, fonts, or cards not on a neighbor screen.
- Read `references/` or `index.ts` as a folder. Catalog cards only via `find_solutions` / `get_solution`, max 3 per screen.
- Open the library when the same-type neighbor is good.
- `[&_.mosuk-…]` when the kit slot has `className`.
- Skip `alt`, icon-only `aria-label`, or page `title`/`description` to match a neighbor gap.
- `llms.txt` or extra "AI markup" unless the user asked.

## Violation → principle

| Mistake | Principle |
| --- | --- |
| New hook without reading `api/hooks/` in domain | Simplicity First |
| Touch unrelated routes | Surgical Changes |
| Assume API/UX without neighbor | Think Before Coding |
| Ship without verify steps | Goal-Driven Execution |

## Mini-example

```
// User: "add news publish button"
// Wrong: new hooks/useNewsActions.ts
// Right: extend api/hooks/useNewsMutationsApi.hook.ts — URL/keys from neighbor
```

## Then read layer topics

`architecture`, `shared`, `api-client`, `design`, `pages`, `hooks`, `providers`, `components`, `common`, `styling`, `accessibility`, `seo`, `ui`. Kit — mosuk-ui MCP.

JSX → `styling` + `accessibility`. `page.tsx` / metadata / JSON-LD → `seo`.
