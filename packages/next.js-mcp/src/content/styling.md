# Стили экрана

По умолчанию — дизайн-классы Tailwind + `classNames`. Сырой CSS в `className`, инлайн-`style` для раскладки и палитра «с нуля» не заводить. Модульный CSS не заводить из-за того, что он уже есть у соседа.

Не писать `style={{ height: … }}`, hex/rgb в className и самодельные utility-классы, если шаг есть в шкале темы. Цвет и типографика — классы темы и сосед, не новая палитра в компоненте.

## Kit: слот, не селектор

Если у слота kit есть `className` (`Table.Content`, `Table.Body`, …) — стилизовать его. Не пробивать внутренний host селектором `[&_.mosuk-…]` на родителе.

```tsx
<Table.Content className={classNames('w-full', 'table-fixed')} />
```

Не так: `className="[&_.mosuk-table-content]:w-full"` на `<Table>`, когда слот принимает `className`. То же для любого `*.mosuk-*` внутри kit. Стили самого пакета — MCP mosuk-ui, не копировать `@layer mosuk-ui` в приложение.

## Шкала Tailwind раньше произвольного значения

Сначала класс шкалы (`h-40`, `w-48`, `gap-4`). Произвольные `h-[10rem]`, `w-[13px]`, `gap-[…]` — только когда в шкале нет такого шага (10rem = `h-40`).

## Порядок classNames

`@container` / `group` → overflow → position → display → size → background → text → spacing → border → shadow → cursor → состояние → hover → входной `className` последним.

Display-кластер одним аргументом: `flex flex-1 basis-0` не разносить по строкам. Условие — объект `{ 'class': flag }`, не `flag && 'class'`.

```tsx
classNames(
  '@container/product group/product',
  'flex flex-1 basis-0 items-center',
  'w-full min-w-0',
  'gap-2 px-3',
  {
    'opacity-50': isDisabled,
  },
  'hover:bg-black/5',
  rest?.className,
)
```

`shrink-0` только когда сосед во flex сжимает элемент (`min-w-0`, `truncate`).

`style.module.css` — только по явному запросу. Одно дерево: один host, состояния и дети вложены. Плоские `*With*` / `*Expanded` не заводить. Палитру и шрифт в компоненте не задавать — тема и сосед.

Перед правкой JSX: этот топик (`styling`). Имена контролов и `alt` — тема accessibility.