# Common

`src/common/` — кросс-доменная логика. Не импортирует `app/{domain}/models`.

Подключается один раз в `App.module.ts` через **`Common.module.ts`** (`@Global()`).

```
common/
├── Common.module.ts
├── constants/CacheTtl.constant.ts
├── decorators/Batch.decorator.ts
├── decorators/Pagination.decorator.ts
├── dtos/Pagination.dto.ts
├── enums/BatchStatus.enums.ts
├── interceptors/Batch.interceptor.ts
├── providers/Batch.provider.ts      abstract; HTTP batch чаще через runBatch в домене
├── services/CacheUser.service.ts
├── services/CacheSession.service.ts
├── services/Search.service.ts
├── types/Batch.type.ts
├── utilities/applyPaginationFilter.utility.ts
├── utilities/applyPaginationSort.utility.ts
├── utilities/parseQueryBoolean.utility.ts
└── tests/decorators/Pagination.decorator.spec.ts
```

В этом репо **нет** обязательных поддеревьев `pagination/`, `search/`, `bulk/`, `calculations/`, `mail/` — не описывать их как обязательный стандарт.

## SearchService

`SearchService.index(fields, where, request)` — OR / Like для list provider.

## Pagination

- **`PaginationReadDto`**: `search`, `sort`, `order`, `page`, `items`. List DTO домена **extends** + `declare` поля пагинации в конце для Swagger.
- **`PaginationArrayReadDecorator(...validators)`** — массивы и числа из comma-separated query (см. `Pagination.decorator.ts`).
- **`applyPaginationFilter(where, dto, entityFields, arrayFields, rangeFields)`** + **`applyPaginationSort(order, dto, entityFields)`**.

`page` с нуля. `items` — лимит в валидаторе (в эталоне `@Max(250)`).

## Batch HTTP

- **`BatchHttpStatusDecorator()`** → interceptor отвечает **207** при смешанном результате.
- Тело ответа: **`Batch<TResult>[]`** — `transactionId`, `status`, `data?`, `errors?`.
- List-provider домена реализует private **`runBatch`** по контракту `Batch.provider` или вызывает общий helper (не bulk-наследники из Appendix Legacy).

## Кэш

`CacheUser.service`, `CacheSession.service` — инвалидация/чтение по id пользователя и сессии; доменные providers вызывают при необходимости.

## Утилиты common

Функции в `*.utility.ts`, не классы с `static index`, если в проекте уже function-export — следовать соседу в `common/utilities/`.