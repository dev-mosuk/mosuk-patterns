---
id: storefront.fragment.service-icon-grid
title: Сетка иконок услуг
type: service-icons
layer: fragment
family: service-icons
contexts: [storefront]
status: verified
---

## Когда брать

Быстрый выбор услуги иконкой.

## Когда не брать

Полная сетка карточек услуги.

## Слоты

- сетка иконок
- иконка с подписью

## Композиция

Сетка с автозаполнением узких ячеек.
Ячейка — иконка и короткая подпись.
Шаг плотнее, чем у сетки карточек услуги.
Блок не показывает цену и длинное описание.
На широкой ширине ячейки не растягиваются в карточки.

## Примеры

- data: иконка → иконка → иконка
- few: ряд не растягивает одну иконку на всю ширину
- empty: блок не рисуют

## Каркас

```tsx
<section>
  <ServiceIconGrid>
    <ServiceIcon icon label />
    <ServiceIcon icon label />
    <ServiceIcon icon label />
    <ServiceIcon icon label />
  </ServiceIconGrid>
</section>
```

## Что не перенимать

Не заменять этим блоком сетку услуг. Не копировать сетку категорий один в один, если задача — услуги.
