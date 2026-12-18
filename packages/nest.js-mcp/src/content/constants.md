# Constants

Статичный словарь или значение без вычислений.

Эталон: **`constants/UserOnlineThresholdMs.constant.ts`**.

- Файл `constants/{Name}.constant.ts`.
- Плоский `export const UserOnlineThresholdMsConstant = …` или `as const` object.
- Без класса и без `static index`.
- Не класть в `utilities/`.

Кросс-доменное — `common/constants/CacheTtl.constant.ts` без префикса домена в имени, если общее для всего API.

```typescript
export const UserOnlineThresholdMsConstant = 60_000 as const;
```