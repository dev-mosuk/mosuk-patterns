# Компоненты приложения

UI в `shared/app/`, не mosuk-ui и не `shared/api/{domain}/design/`.

| Путь | Роль |
| --- | --- |
| `shared/app/design/{Feature}/` | UI на нескольких экранах (PascalCase) |
| `shared/app/hooks/` | `useToasts`, scroll hooks, … |
| `shared/app/providers/` | theme, toasts, gdpr |
| `shared/app/utilities/` | не searchParams (то — common) |

Компонент одного маршрута — `app/.../design/` или `(content)/design/`, не `shared/app/`.

## Имена и импорты

Папка фичи — PascalCase: `Title`, `Layout`, `InputMask`, `SortPopover`.

| Паттерн | Файл |
| --- | --- |
| Default React | `{Feature}.tsx` |
| Compound API | `{Feature}.ts` + `Object.assign` |
| Подкомпонент | `components/{Name}.tsx` (именованный файл) |

```tsx
import TitleComponent from '@/shared/app/design/Title/components/Title';

export const Title = Object.assign(TitleComponent, {});
```

Импорт снаружи — до entry:

```tsx
import { Title } from '@/shared/app/design/Title/Title';
```

Без barrel `shared/app/design/index.ts`. `components/component.tsx` — только внутри немигрированных веток; новый код — `components/{Name}.tsx`.

## Props

`on*`, `is*`, camelCase. Порядок: данные → `is*` → `on*` → `className` последним. Props kit не переписывать.

## Состояние

Context/provider у фичи: `design/{Feature}/contexts/` и `providers/`. App-level: `shared/app/providers/`, context в `shared/app/contexts/`.

## Стили

Дизайн-классы темы. `style.module.css` — только по явному запросу. Kit — MCP mosuk-ui.

## Имена и картинки

Смысловая картинка — `alt`. Icon-only кнопка или ссылка оболочки — видимый текст или `aria-label`. Тема accessibility.
