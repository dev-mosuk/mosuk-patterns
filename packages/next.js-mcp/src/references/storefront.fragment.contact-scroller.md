---
id: storefront.fragment.contact-scroller
title: Скроллер контактов
type: contact-scroller
layer: fragment
family: contact
contexts: [storefront]
status: verified
---

## Когда брать

Горизонтальная лента карточек на витрине.

## Когда не брать

Админская таблица контактов.

## Слоты

- лента
- карточка
- skeleton
- стрелки на широкой ширине

## Композиция

Пустая лента без загрузки не рисуется.
На узкой ширине видно две карточки с заглядыванием следующей.
Дальше ширина карточки ограничена, лента листается.
Пока грузится — три skeleton-карточки.
Стрелки появляются на широкой ширине и имеют имя.
Лента не превращается в таблицу.

## Примеры

- data: карточка → карточка → карточка
- loading: skeleton ленты
- empty: блок скрыт

## Каркас

```tsx
<ContactScroller>
  <ContactCard />
  <ContactCard />
  <ContactCard />
  <Skeleton />
  <Prev />
  <Next />
</ContactScroller>
```

## Что не перенимать

Не копировать админский список. Не оставлять стрелки без aria-label.
