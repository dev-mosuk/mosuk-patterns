# Страницы

Три разных места. Не смешивать:

1. **Страница** (`src/app/...`) — UI только этого URL. Не `.partials`. Не `shared/`.
2. **Домен API** (`shared/api/{domain}/design/`) — виджет на нескольких экранах одного backend-домена.
3. **Приложение** (`shared/app/design/`) — виджет без домена.

Эталон конечного маршрута: `app/contacts/`. Эталон промежуточного: `app/my/(content)/`. `console/devices` и `news`, где `design/` лежит рядом с `[id]`, — **не** эталон для нового кода.

## Файлы маршрута

- `page.tsx` — server: metadata, default export `Page{Entity}`.
- Metadata страницы: `title` и `description`; `alternates.canonical` и Open Graph — как у соседнего маршрута того же типа (тема seo). Layout с одними `icons` не заменяет metadata страницы.
- `page.client.tsx` — client: `Page{Entity}Client`.
- Props страницы — в том же файле. Отдельный `page.client.interface.ts` не заводить.
- `searchParams` на server — `toSearchParamsRecord` из `@/common/utilities/searchParams.utility` (тема common).

## Развилка: конечная или промежуточная

**Конечная** — в папке маршрута нет дочернего URL (`[id]`, `create`, ещё один сегмент с `page.tsx`). Папки UI рядом с `page.tsx`:

```
contacts/
├── page.tsx
├── page.client.tsx
├── content/PageContactsContent.tsx
├── design/
├── contexts/
├── providers/
└── hooks/
```

**Промежуточная** — такие дети есть. Свой экран родителя (его `page.tsx` и `design` / `content` / `providers` / …) лежит в `(content)/`. Дети — соседи группы. `(content)` не в URL.

```
my/
├── (content)/
│   ├── page.tsx
│   ├── page.client.tsx
│   ├── design/
│   ├── content/
│   └── providers/
├── personal/
└── transports/
```

Список с деталкой (целевая раскладка):

```
devices/
├── (content)/          # список
│   ├── page.tsx
│   └── design/
└── [id]/               # конечная деталка — папки рядом с её page.tsx
    ├── page.tsx
    └── design/
```

| Что | Куда | Имя |
| --- | --- | --- |
| Экран | `content/Page{Entity}Content.tsx` | default export |
| Loading | `content/Page{Entity}ContentLoading.tsx` | default export |
| Context | `contexts/Page{Entity}.context.ts` | `Page{Entity}Context` |
| Provider | `providers/Page{Entity}.provider.tsx` | `Page{Entity}Provider` |
| Hook | `hooks/usePage{Entity}.hook.ts` | `usePage{Entity}` |
| Route-only UI | `design/Page{Entity}{Name}.tsx` | default export |
| Константы маршрута | `constants/Page{Entity}*.constant.ts` | — |

Список — множественное (`PageDevices`), деталка — единственное (`PageDevice`). Context и provider — соседние папки, не `providers/context/`. Типы — в `*.context.ts`. Отдельный `*.interface.ts` не заводить.

`.partials/` в новом коде не создавать. Старый каркас при точечной правке — повторять соседа; новый маршрут — плоско или `(content)`.

## Responsive

Не норма страницы: `content/mobile` + `content/desktop` + `useScreenSize`. Адаптив списка и toolbar — `@container` в `shared/api/{domain}/design/{Feature}/content/mobile|desktop` (тема design). Оба слоя в DOM, один скрыт классом.

## Провайдер страницы

Только если состояние нужно нескольким веткам. Иначе — в `page.client`. Detail `[id]`: provider может быть тонким (только `id`); данные — в client/content.
