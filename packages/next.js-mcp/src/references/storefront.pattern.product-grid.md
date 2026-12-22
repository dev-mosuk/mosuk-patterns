---
id: storefront.pattern.product-grid
title: Сетка товаров
type: product-grid
layer: pattern
family: product-grid
contexts: [storefront]
status: verified
---

## Когда брать

Каталожная сетка карточек товара.

## Когда не брать

Сетка услуг, иконки категорий, админская таблица.

## Слоты

- сетка карточек
- карточка товара
- skeleton
- хвост догрузки

## Композиция

Пустой список без загрузки не рисует сетку.
Две колонки на узкой ширине, три на средней, дальше автозаполнение.
Карточка держит образ, имя и цену.
Первая карточка может грузить образ раньше.
Пока грузится — skeleton тех же карточек.
Сетка не превращается в таблицу.

## Примеры

- data: карточка → карточка → карточка
- loading: skeleton карточек
- empty: сетки нет, empty уровнем выше

## Каркас

```tsx
<section>
  <ProductGrid>
    <ProductCard image title price />
    <ProductCard image title price />
    <ProductCard image title price />
    <Skeleton />
    <LoadMore />
  </ProductGrid>
</section>
```

## Что не перенимать

Не смешивать с сеткой услуг. Не класть в карточку служебный статус склада.
