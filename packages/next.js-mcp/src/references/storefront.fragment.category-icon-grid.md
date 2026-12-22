---
id: storefront.fragment.category-icon-grid
title: Категории в иконках
type: category-icons
layer: fragment
family: category
contexts: [storefront]
status: verified
---

## Когда брать

Нужен компактный выбор категории иконкой.

## Когда не брать

Полная сетка товаров, админский список категорий.

## Слоты

- сетка иконок
- карточка: иконка и подпись
- skeleton
- хвост «все», если нужен

## Композиция

Пустой список без загрузки не рисует сетку.
На узкой ширине сетка с автозаполнением, на широкой — ряд.
Карточка — иконка и короткая подпись, без цены.
Первая иконка может грузиться раньше остальных.
Пока список грузится — skeleton тех же ячеек.
Шаг сетки плотный, без крупных карточек товара.

## Примеры

- data: иконка → иконка → иконка
- loading: skeleton ячеек
- empty: блок не занимает место

## Каркас

```tsx
<section>
  <CategoryIconGrid>
    <CategoryIcon icon label />
    <CategoryIcon icon label />
    <CategoryIcon icon label />
    <AllLink />
  </CategoryIconGrid>
</section>
```

## Что не перенимать

Не подменять этим блоком сетку товаров. Не ставить длинные описания в ячейку.
