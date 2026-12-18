# Agent workflow (Next.js)

Stack-specific companion to the Karpathy guidelines above. **Recommended reading** when non-trivial or before new files (optional on obvious tiny edits).

## When this topic helps

- Non-trivial task where the approach is not obvious.
- You are considering a new file, hook, design folder, or `.partials` tree — skim extend-first steps below.
- Temptation to restyle, reorganize, or migrate a route the user did not ask to migrate.

For a one-line fix in an obvious place, use judgment.

## Existing code first (decision order)

1. **Locate** the slice: same `shared/api/{domain}/`, same App Router segment (`app/...`), same layer (api hook, design, page partial, context/provider).
2. **Search** for the same concern in that domain and on the same route. Open neighbors in **this repository**, not only `orders` / `banners` examples.
3. **Extend** when possible:
   - New API behavior → extend existing `api/hooks/use*Api.hook.ts` (mutations, list, id) with same URL/SWR keys as siblings in the domain.
   - UI change → extend existing `design/{Feature}/` component or named `.partials` file on the route.
4. **New artifact** only when the pattern requires it:
   - Split api hooks in a **new** domain (user asked for greenfield scaffold).
   - New PascalCase design folder when no feature folder covers the UI.
   - Named `.partials` files match route neighbor (variant A banners), not a parallel legacy tree.
5. **Greenfield API domain** only when the user explicitly asks → read `get_topic(shared)` checklist + `architecture`; use orders/banners as **pattern references**, not as a substitute for an existing `{domain}` in the repo.

## Forbidden without explicit user ask

- Second API client layer on top of existing hooks.
- `index.ts` barrels in `shared/api/{domain}/`.
- Mass sed / find-replace across `src/`.
- Migrate legacy route to banners-shaped layout.
- Invent Playwright / browser MCP runs.
- New palette, fonts, or card layouts not present on a neighbor screen.

## Violation → principle

| Mistake | Principle |
| --- | --- |
| New hook file without reading `api/hooks/` in domain | Simplicity First |
| Touch unrelated routes or reformat JSX | Surgical Changes |
| Assume API shape or UX without checking neighbor | Think Before Coding |
| Ship without stating verify steps | Goal-Driven Execution |

## Short verifiable plan (example)

```
1. Open useBannersMutationsApi + neighbor list hook in domain → verify: URL and cache keys
2. Add publish mutation to existing mutations hook → verify: tsc; colocated spec if neighbor has one
3. Wire button in existing design/BannerRow — no new parallel hooks folder → verify: diff traces to request
```

## Mini-example

```typescript
// User: "add banner publish button"
// Wrong: new hooks/useBannerActions.ts parallel to useBannersMutationsApi
// Right: extend api/hooks/useBannersMutationsApi.hook.ts — URL/keys from neighbor file in same domain
```

## Then read layer topics

Call `get_topic` for:

- `architecture`, `shared`, `api-client`, `design`, `pages`, `hooks`, `providers`, `components`, `common`, `styling`, `ui`
- mosuk-ui MCP for kit imports — not this server