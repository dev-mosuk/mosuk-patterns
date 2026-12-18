# Стили экрана

По умолчанию экран стилизуется дизайн-классами Tailwind. Модульный CSS не заводить из-за того, что он уже есть у соседа.

Порядок классов, когда их много:

`@container` / `group` → overflow → position → display → size → background → text → spacing → border → shadow → cursor → состояние → hover → входной `className` последним.

Display-кластер писать одним аргументом: `flex`, `flex-1` и `basis-0` не разносить по разным строкам.

Условие писать объектом `{ 'class': flag }`. Выражение `flag && 'class'` не использовать. Несколько условий — один объект.

```tsx
classNames(
  '@container/product group/product',
  'flex flex-1 basis-0 items-center',
  'w-full min-w-0',
  'bg-white',
  'text-sm',
  'gap-2 px-3',
  {
    'opacity-50': isDisabled,
    'opacity-100': !isDisabled,
  },
  'hover:bg-black/5',
  rest?.className,
)
```

`shrink-0` не ставить по умолчанию. Он нужен, когда сосед во flex сжимает элемент (`min-w-0`, `truncate`).

`style.module.css` писать только когда пользователь явно просит модульный CSS. В TSX остаются те же дизайн-классы. Модуль — одно дерево: один host, состояния вложены (`&[data-*]`, `&:hover`), дети вложены. Плоские классы `*With*` и `*Expanded` не заводить. `@layer mosuk-ui` и классы `mosuk-*` в приложение не копировать.

```css
.productRow {
  display: flex;

  &[data-disabled='true'] {
    opacity: 0.5;
  }

  .title {
    min-width: 0;
  }
}
```

```tsx
classNames(
  'flex flex-1 basis-0',
  styles.productRow,
  rest?.className,
)
```

Не задавать палитру и шрифт в компоненте. Цвет и типографика берутся из уже подключённой темы и классов соседа.

Стили самого пакета mosuk-ui (host-класс, CSS module фичи, токены) читать через MCP mosuk-ui, не копировать их в приложение.
