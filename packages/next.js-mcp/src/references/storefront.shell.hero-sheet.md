---
id: storefront.shell.hero-sheet
title: Мобильный первый экран
type: hero-sheet
layer: shell
family: hero-sheet
contexts: [storefront]
status: verified
---

## Когда брать

Мобильная главная, где первый экран — hero, а содержимое выезжает sheet.

## Когда не брать

Desktop-главная, внутренние страницы, админка.

## Слоты

- hero
- backdrop
- sheet с ручкой
- синхронизация шапки и нижней навигации

## Композиция

Hero занимает первый экран.
Sheet поднимается снизу поверх hero.
Пока экран открыт, мобильная шапка скрыта.
Progress sheet передаётся нижней навигации.
Радиус верха sheet уменьшается по мере открытия.
При уходе со страницы шапка и progress возвращаются.
Содержимое sheet — секции главной, не вторая шапка.

## Примеры

- closed: hero на весь экран, sheet снизу с ручкой
- open: sheet закрывает hero, шапка скрыта
- leave: шапка снова видна

## Каркас

```tsx
<HeroSheet>
  <Hero />
  <Backdrop />
  <Sheet>
    <Handle />
    {/* секции главной */}
  </Sheet>
  <HeaderSync />
  <TabbarProgress />
</HeroSheet>
```

## Что не перенимать

Не оставлять мобильную шапку поверх hero. Не собирать этот каркас на desktop.
