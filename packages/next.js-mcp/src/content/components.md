# Компоненты приложения

Это UI приложения в `shared/app/`, не пакет mosuk-ui и не `shared/api/{domain}/design/`.

## Где лежит код

| Путь | Роль |
| --- | --- |
| `shared/app/design/{Feature}/` | Переиспользуемый UI на нескольких экранах (PascalCase) |
| `shared/app/hooks/` | `useToasts`, `useTableLoadMore`, `useTheme`, … |
| `shared/app/providers/` | theme, toasts |
| `shared/app/utilities/` | view transitions, не searchParams (то — common) |
| `shared/app/constants/` | константы layout |

Компонент одного маршрута — `app/.../.partials/design/`, не `shared/app/`.

## Имена и импорты (новый эталон)

- Папка фичи — **PascalCase**: `FiltersDrawer`, `InputSearch`, `IconPicker`, `WindowsLayout`.

Три entry-паттерна корня фичи:

| Паттерн | Файл | Пример |
| --- | --- | --- |
| Default React | `{Feature}.tsx` | простые обёртки |
| Compound API | `{Feature}.ts` | `Object.assign(Component, { Open })` — IconPicker, InputSearch, FiltersDrawer |
| Legacy leaf | `components/component.tsx` | только внутри немигрированных веток (WindowsLayout) |

`InputSearch.ts` / `FiltersDrawer.ts` реэкспортируют UI из `components/component.tsx`:

```tsx
import InputSearchComponent from '@/shared/app/design/InputSearch/components/component';

export const InputSearch = Object.assign(InputSearchComponent, {});
```

Импорт снаружи — всегда до entry-файла:

```tsx
import { FiltersDrawer } from '@/shared/app/design/FiltersDrawer/FiltersDrawer';
import { InputSearch } from '@/shared/app/design/InputSearch/InputSearch';
import { IconPickerResolveUtility } from '@/shared/app/design/IconPicker/IconPicker';
```

- Не собирать barrel `shared/app/design/index.ts`.
- Подкомпоненты: `components/`, `hooks/`, `contexts/`, `utilities/` — по соседу.

## Имена props приложения

| Роль | Имя | Пример |
| --- | --- | --- |
| callback | `on` + глагол | `onLoadMore` |
| boolean | `is` + признак | `isHasMore` |
| сущность / значение | camelCase | `productId` |

Порядок: сущность → `is*` → `on*` → `className` последним. Props kit не переписывать.

## Структура фичи

Пока файл небольшой — один корневой компонент. Папки `components/` — когда кусок нужен отдельно или файл близок к 1000 строк.

Responsive внутри фичи приложения (если нужен):

```
design/{Feature}/{Feature}.tsx          # агрегатор
design/{Feature}/content/mobile/...
design/{Feature}/content/desktop/...
```

Как в domain design (BannerToolbar) — или container queries в корне.

## Состояние фичи

Именованные context/provider у новых фич в `design/{Feature}/contexts/` и `providers/`. Старый kebab + `context.ts` / `provider.tsx` — только внутри немигрированных веток (часть WindowsLayout).

App-level: `shared/app/providers/`, context в `shared/app/contexts/` — не внутри provider.

## Стили

Дизайн-классы темы. `style.module.css` только по явному запросу пользователя, одно дерево с одним host.

## Legacy shared/app

Старые репозитории: `shared/app/components/{kebab}/component.tsx`, `.partials` внутри leaf. В console voploti новый UI — только `shared/app/design/{Feature}/`. Матрица путей — тема shared.

Kit и запрет копировать `.partials` пакета — MCP mosuk-ui.