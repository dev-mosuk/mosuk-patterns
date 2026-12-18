# Agent workflow (Nest)

Stack-specific companion to the Karpathy guidelines above. **Recommended reading** when non-trivial or before new files (optional on obvious tiny edits).

## When this topic helps

- Non-trivial task where the approach is not obvious.
- You are considering a new file, class, or provider — skim extend-first steps below.
- Temptation to "clean up" or refactor outside the request.

For a one-line fix in an obvious place, use judgment.

## Existing code first (decision order)

1. **Locate** the bounded context: same `app/{domain}/`, same layer (controller, provider, service, DTO, model, utility, constant).
2. **Search** the repo for the same concern (grep method names, DTO fields, routes). Open the neighbor file in **this domain**, not only `app/users/`.
3. **Extend** when possible:
   - New filter or field → extend list/single DTO + provider query, same controller method.
   - New side effect → method on existing `*Service` or `*Provider`, registered in the same module.
4. **New artifact** only when the pattern requires separation:
   - Plural vs singular (`Users.controller` / `User.controller`, `UsersProvider` / `UserProvider`).
   - New enum file, new utility file when no neighbor utility fits.
5. **Greenfield domain scaffold** only when the user explicitly asks for a new domain → then follow `get_topic(domain)` and use **`app/users/`** as the pattern reference, not as a replacement for code already in the repo.

## Forbidden without explicit user ask

- Second parallel provider/controller tree for the same feature.
- Mass sed / find-replace across the tree.
- Migrating Legacy appendix layouts into unrelated files.
- Deleting pre-existing dead code you noticed while editing.
- New abstraction layers "for future flexibility".

## Violation → principle

| Mistake | Principle |
| --- | --- |
| New file without searching `app/{domain}/` | Simplicity First |
| Refactor adjacent files or reformat | Surgical Changes |
| Guess requirements, ship silently | Think Before Coding |
| "Make it work" with no verify step | Goal-Driven Execution |

## Short verifiable plan (example)

```
1. Read UsersProvider.read + UsersReadDto in target domain → verify: fields and query shape understood
2. Add status filter to DTO and provider only → verify: compile; neighbor spec updated if present
3. No new controller route if POST/GET list already exists → verify: diff lines trace to request only
```

## Mini-example

```typescript
// User: "add status filter to users list"
// Wrong: new UsersFilterProvider.ts + new controller
// Right: extend UsersReadDto + UsersProvider.read query — field order from neighbor list DTO in same domain
```

## Then read layer topics

Do not duplicate full patterns here. Call `get_topic` for:

- `architecture` — flat layout, `app/users/` reference, Legacy appendix
- `domain`, `controllers`, `providers`, `services`, `dtos`, `entities`
- `common`, `shared` — when touching global modules