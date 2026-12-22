# Design (UI API-домена)

Переиспользуемый UI одного backend-домена — `shared/api/{domain}/design/`.

Эталоны: `shared/api/users/design/`, `shared/api/news/design/`. Не путать с `shared/app/design/` (тема components) и UI маршрута (тема pages).

## Каталог фич

Плоские папки PascalCase: `UserTable`, `UserToolbar`, `NewsTable`, `NewsToolbar`, `NewsFilters`, …

Имя папки = фича. Имя default export — по файлу соседа (иногда `UserToolbarComponent`, иногда `UserTable`).

| Роль | Путь |
| --- | --- |
| Корень | `design/{Feature}/{Feature}.tsx` |
| Подкомпонент | `design/{Feature}/components/{Feature}{Part}.tsx` |
| Ячейка | `.../components/row/cells/{Domain}Row{Column}.tsx` |
| Context / provider / hook | `contexts/`, `providers/`, `hooks/` внутри фичи |
| Constants | `constants/{Name}.constant.ts` |

Без barrel `index.ts`. Без `.partials` внутри design.

## Toolbar и responsive

```
design/NewsToolbar/
├── NewsToolbar.tsx
├── content/
│   ├── desktop/NewsToolbarDesktop.tsx
│   └── mobile/NewsToolbarMobile.tsx
└── components/
    ├── create/
    ├── filter/
    └── sort/
```

Корень — агрегатор; mobile и desktop через `@container` (оба в DOM, один скрыт). Это не `content/mobile` на странице.

```tsx
<div className={classNames('@container/toolbar', 'w-full min-w-0')}>
  <NewsToolbarMobile
    {...props}
    className={classNames('flex w-full min-w-0', '@3xl/toolbar:hidden')}
  />
  <NewsToolbarDesktop
    {...props}
    className={classNames('hidden w-full', '@3xl/toolbar:flex')}
  />
</div>
```

## Таблица

```
design/NewsTable/
├── NewsTable.tsx
├── components/row/cells/…
├── contexts/ providers/ hooks/
└── constants/NewsTableColumnWidth.constant.ts
```

Списки: `key={index}` (architecture). Слот kit (`Table.Content`) — свой `className`, не `[&_.mosuk-…]` (styling).

## Props

`on*`, `is*`, camelCase; `className` последним. Props kit не переписывать.

## Имена и картинки

Смысловая картинка в карточке, строке, герое — `alt` с именем сущности. Пустой `alt` только у декорации рядом с тем же текстом.

Icon-only действие (убрать, свернуть, добавить) — видимый текст или `aria-label`. Тема accessibility.

## Граница

Оболочки приложения (`Title`, Layout) — из `shared/app/design/`. Domain design не переносить в `shared/app`, пока UI не нужен второму API-домену.

Legacy `design/collections/…` — только старые домены. Новая фича — PascalCase `design/{Feature}/`.
