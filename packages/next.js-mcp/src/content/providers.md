# Providers

Context и provider — соседние иерархии. `providers/context/` не заводить.

| Контекст | Провайдер |
| --- | --- |
| `app/.../contexts/Page{Entity}.context.ts` | `providers/Page{Entity}.provider.tsx` |
| `(content)/contexts/…` | `(content)/providers/…` |
| `shared/api/{domain}/contexts/{Domains}.context.ts` | `providers/{Domains}.provider.tsx` |
| `design/{Feature}/contexts/{Feature}.context.ts` | `design/{Feature}/providers/{Feature}.provider.tsx` |

Файл context: `{Feature}.context.ts` (не голый `context.ts`). Provider: named `export function {Feature}Provider`. Типы — в context-файле. Отдельный `*.interface.ts` не заводить.

## Root layout

Тема, тосты, сессия. Доменный `{Domains}Provider` — если несколько маршрутов читают одно состояние.

## Страница

`Page{Entity}Provider` рядом с `page.tsx` (конечный) или в `(content)/providers/` (промежуточный). Список, merge `pickSearchParams` + api hooks — здесь.

Detail `[id]`: provider может быть тонким — только `id`; данные в client/content.

```tsx
export function PageDeviceProvider({ id, children }: PageDeviceProviderProps) {
  return (
    <PageDeviceContext.Provider value={{ id }}>
      {children}
    </PageDeviceContext.Provider>
  );
}
```

## Design feature

Provider фичи в `design/{Feature}/providers/`. Row — вложенный provider в `components/row/`.

## Runtime

`*.provider.tsx` начинается с `'use client'`. Хук-потребитель читает context из `contexts/`, не из `providers/`.

Legacy `contexts/context.ts` / `providers/provider.tsx` — старые маршруты. Новый — именованные `Page{Entity}.*` (тема pages).
