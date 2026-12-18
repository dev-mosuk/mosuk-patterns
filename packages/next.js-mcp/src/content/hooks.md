# Hooks

Зоны — не смешивать в одном файле:

| Зона | Путь | Примеры |
| --- | --- | --- |
| Глобальный cache / URL | `common/hooks/`, `common/utilities/` | `useSWRCache` |
| Транспорт API | `shared/api/{domain}/api/hooks/` | `useUsersApi`, `useNewsIdApi` |
| Домен UI / context | `shared/api/{domain}/hooks/` | `useUsers`, picker |
| UI фичи | `shared/api/{domain}/design/{Feature}/hooks/` | `useUserTable` |
| Экран | рядом с `page.tsx` или в `(content)/hooks/` | `usePageContacts` |
| Приложение | `shared/app/hooks/` | `useToasts`, `useHtmlScrollPages` |

Имя: `use{Name}.hook.ts`, named export. Типы props — в том же файле.

## api/hooks

Детали SWR — тема api-client. Все с `'use client'`. Legacy `hooks/api/hook.ts` — только немигрированный домен. Id-хук — имя как у соседа.

## hooks/ (корень домена)

```tsx
export function useUsers() {
  const context = useContext(UsersContext);

  if (!context) {
    throw new Error('useUsers must be used within UsersProvider');
  }

  return context;
}
```

## Страница

```tsx
import { PageContactsContext } from '@/app/contacts/contexts/PageContacts.context';

export function usePageContacts() {
  const context = useContext(PageContactsContext);

  if (!context) {
    throw new Error('usePageContacts must be used within PageContactsProvider');
  }

  return context;
}
```

Промежуточный маршрут: импорт из `@/app/my/(content)/contexts/...`.

## Общие правила

- Хук kit не оборачивать без добавленной логики.
- Не создавать хук ради одного `useState` в компоненте.
