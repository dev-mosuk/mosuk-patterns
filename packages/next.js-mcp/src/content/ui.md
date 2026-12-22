# Сборка экрана

Перед разметкой прочитать ближайший экран того же типа в этом проекте и повторить состав: секции, пустое состояние, drawer, отступы.

Не генерировать новую палитру, шрифт, лендинговую сетку или карточку, которой нет у соседа. Текст и заголовки — из компонентов проекта (`Typography`, `Section`, `Empty`, `Drawer` из kit, если сосед так делает).

Пустое состояние, ошибка загрузки и список без данных — отдельные ветки, как у соседа.

Соседний экран этого репозитория важнее общего совета по «красивому» UI: состав секций, пустое состояние, отступы.

Сосед не отменяет accessibility и SEO: `alt`, имя icon-only контрола, `title`/`description` страницы ставить даже если у соседа дыра. Детали — темы accessibility и seo. Стили экрана — тема styling (дизайн-классы Tailwind).

## Отступ и пробел между соседями

У тега с детьми открывающий тег, дети и закрывающий тег — на разных строках. Каждый уровень вложенности — один отступ. Детей не прижимать к длинной строке атрибутов и не оставлять на колонке родителя.

Соседние JSX-компоненты **одного уровня** разделять пустой строкой. Это про читаемость дерева: `Table.Header.Column`, `Section`, `div` — любые соседи. Внутрь одного тега пустые строки между детьми не обязательны.

```tsx
<Table.Header.Column id="name" isSortable isRowHeader>
  {({ sortDirection }) => (
    <Table.Header.Column.Sortable sortDirection={sortDirection}>
      Новость
    </Table.Header.Column.Sortable>
  )}
</Table.Header.Column>

<Table.Header.Column id="content" isSortable>
  {({ sortDirection }) => (
    <Table.Header.Column.Sortable sortDirection={sortDirection}>
      Текст
    </Table.Header.Column.Sortable>
  )}
</Table.Header.Column>
```

Импорт kit, имена props и запрет копировать исходники пакета — MCP mosuk-ui.
