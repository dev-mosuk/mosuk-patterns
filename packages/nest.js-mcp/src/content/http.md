# HTTP-контракт

## Ответ

Успех и ошибка — **`AppResponse`**: `{ message, result, errors }`.

`AppResponseInterceptor` / exception filter — заголовок `X-Request-Id`. Второй формат тела в controller не собирать.

```typescript
throw new AppResponse({
  status: 400,
  message: 'Ошибка',
  errors: { login: 'Занят' },
});
```

## Сессия

| | Guard | Interceptor |
| --- | --- | --- |
| Токен | обязателен → 401 | опционален |
| Как | `@UseGuards(AuthenticationGuard)` | `@UseInterceptors(AuthenticationInterceptor)` |
| Параметр | `@AuthenticationDecorator()` | то же |

Токен: `Authorization: Bearer` или cookie `auth`. Тип: `{ token, user: { id, role } }`.

Роль — второй guard. «Свой ресурс или admin» — в **provider**.

## Маршруты (flat)

| Операция | Метод | Путь |
| --- | --- | --- |
| Список | GET | `/users` |
| Создать одну | POST | `/users/create` |
| Batch create | POST | `/users` |
| Batch update | PATCH | `/users` |
| Batch delete | DELETE | `/users` |
| Одна запись | GET | `/users/:id` |
| Обновить одну | PATCH | `/users/:id` |
| Удалить одну | DELETE | `/users/:id` → 204 |

Глобальный префикс в коде не задаётся.

## Bulk

Тело — **массив** DTO (`UsersCreateDto[]`, …).

Ответ — **`Batch<T>[]`**: `transactionId`, `status`, `data?`, `errors?`.

Смешанный результат — HTTP **207** через **`BatchHttpStatusDecorator()`** на методе controller.

List-provider выполняет **`runBatch`** и вызывает `UserProvider` на элемент (см. Appendix Legacy про старые bulk-провайдеры).

## Swagger

На controller: `@ApiTags`, `@ApiOperation`, `@ApiOkResponse` и типовые ошибки.

Метод controller = имя операции (`read`, `create`, …) и **один** вызов provider с тем же именем.