---
id: storefront.pattern.service-grid
title: Сетка услуг
type: service-grid
layer: pattern
family: service-grid
contexts: [storefront]
status: verified
---

## Когда брать

Сетка карточек услуги на витрине.

## Когда не брать

Сетка товаров, иконки услуг, админский список.

## Слоты

- сетка карточек услуги
- карточка: образ, имя, короткое действие
- skeleton

## Композиция

Две колонки на узкой ширине, три на средней, пять на широкой.
Карточка услуги крупнее иконки и не равна карточке товара.
Пока грузится — skeleton карточек.
Догрузка может добавить ещё skeleton в ту же сетку.
Сетка остаётся сеткой, не списком строк.

## Примеры

- data: карточка услуги → карточка услуги
- loading: skeleton
- empty: empty уровнем выше, не пустые карточки

## Каркас

```tsx
<section>
  <ServiceGrid>
    <ServiceCard image title action />
    <ServiceCard image title action />
    <ServiceCard image title action />
    <Skeleton />
  </ServiceGrid>
</section>
```

## Что не перенимать

Не подменять сеткой товаров. Не класть в карточку внутренний тип услуги.
