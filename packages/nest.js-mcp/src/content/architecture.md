# Архитектура Nest

Отвечай пользователю на русском. Код, пути и идентификаторы не переводить.

Рекомендуется **`get_topic(workflow)`** при нетривиальной задаче или перед новым файлом: найти и расширить код в **этом** `app/{domain}/`, не создавать параллельное дерево. Эталон `app/users/` — для нового домена и сверки паттерна, не вместо уже существующего домена в репозитории.

## Эталон

Две формы репозитория — не смешивать в одном абзаце:

1. **Много доменов** (основной API): `src/app/{domain}/` + `{Domains}.module.ts`. Эталон **`app/users/`** + **`common/Common.module.ts`** + **`shared/Shared.module.ts`**.
2. **Один сервис** (например storage): `src/app/App.module.ts` и плоские `providers/`, `services/`, `utilities/` прямо в `src/app/`. Вызов чужого API — `src/shared/api/`, не дерево `app/users/`.

Новый код и рефакторинг домена в форме 1 — только по образцу `app/users/`. Не смешивать со старыми деревьями. Appendix Legacy — в конце файла.

## План

В plan mode для каждого ключевого куска — короткий пример: `UsersController.read`, `UsersProvider.read`, `UserService.create`, `UsersReadDto`. Точечные правки — вручную. Sed / find-replace по дереву не писать.

API, DTO и колонки БД: camelCase (`productId`), boolean — `is*`. Таблицы — snake_case (`users`). `@Column({ name })` только если колонка намеренно отличается от свойства.

## Порядок полей

1. Идентичность (`id`, `role`, `status`, FK)
2. Данные сущности
3. Флаги `is*`
4. Диапазоны (`createdAtFrom` / `To`)
5. Связи (`relations`)
6. Поиск / сортировка / пагинация (`search`, `sort`, `order`, `page`, `items`)

## Слои (много доменов)

```
src/
├── app/{domain}/       Users.module.ts, controllers, providers, …
├── common/             Common.module @Global()
├── shared/             Shared.module @Global(); shared/{name}/, shared/api/
└── config/             bootstrap, guards, interceptors
```

`app` → `common`, `shared`, `config`. `common` и `shared` не импортируют `app/{domain}/models`.

## Имена (плоская схема)

| Артефакт | Файл | Класс | Публичный метод |
| --- | --- | --- | --- |
| Модуль | `Users.module.ts` | `UsersModule` | — |
| Список HTTP | `controllers/Users.controller.ts` | `UsersController` | `read`, `create`, `createBatch`, … |
| Одна запись HTTP | `controllers/User.controller.ts` | `UserController` | `read`, `update`, `delete` |
| Вложенный list | `controllers/UserViews.controller.ts` | `UserViewsController` | `read` |
| WebSocket | `controllers/UsersLive.gateway.ts` | `UsersLiveGateway` | `handleConnection` |
| List provider | `providers/Users.provider.ts` | `UsersProvider` | `read`, `createBatch`, … |
| Single provider | `providers/User.provider.ts` | `UserProvider` | `read`, `create`, `update`, `delete` |
| Service | `services/User.service.ts` | `UserService` | `create`, `read`, `update`, `delete` |
| List DTO | `dtos/Users.dto.ts` | `UsersReadDto`, … | — |
| Single DTO | `dtos/User.dto.ts` | `UserCreateDto`, `UserUpdateDto` | — |
| TypeORM | `models/User.model.ts` | `User` | — |
| Enum | `enums/UserRole.enums.ts` | `UserRole` | — |
| Utility | `utilities/resolveUserIsOnline.utility.ts` | `resolveUserIsOnline()` | function |
| Constant | `constants/UserOnlineThresholdMs.constant.ts` | `UserOnlineThresholdMsConstant` | — |
| Cron | `crons/UsersPurge.cron.ts` | `UsersPurgeCron` | `index` |

Импорт только `@/`, путь как на диске.

**HTTP controller и provider:** имя метода = операция (`read`, `create`, …), **не** `index`. Исключения для crons и BatchProvider — **Appendix Legacy**.

## Маршруты (коллекция vs одна запись)

- Коллекция: `@Controller('users')` → `UsersController`.
- Одна запись: `@Controller('users/:id')` → `UserController`, `ParseUUIDPipe({ version: '4' })`.
- Вложенное: `@Controller('users/:id/views')` → `UserViewsController`.
- Создать **одну**: `POST /users/create`. Batch: `POST|PATCH|DELETE /users` с массивом в body.

Подресурсы задаются **префиксом в `@Controller`**, не вложенными param-папками в `controllers/` (см. Appendix Legacy).

## Тесты

Эталон users: **`app/users/tests/**`** зеркалит слой (`providers/`, `crons/`, `utilities/`, `subscribers/`).

При изменении кода — spec в том же изменении по соседу в `app/{domain}/tests/`. Если тестов нет — не заводить suite «на всякий случай».

## Appendix Legacy (только при чтении старого кода / миграции)

Не использовать для нового кода. Не цитировать в примерах в других темах.

| Legacy (было) | Стало (flat) |
| --- | --- |
| Legacy `module.ts` | `{Domains}.module.ts` |
| Legacy `controllers/read.ts`, `*ReadController` | `{Domains}.controller.ts`, `read()` |
| Legacy `controllers/[id]/read.ts` | `{Domain}.controller.ts`, `@Controller('…/:id')` |
| Legacy `providers/read.ts`, `index()` на HTTP | `{Domains}.provider.ts`, `read()` |
| Legacy `services/create.ts`, `index(manager)` | `{Domain}.service.ts`, `create(manager, …)` |
| Legacy `entities/entity.ts` | `models/{Domain}.model.ts` |
| Legacy `dtos/read.ts` | `{Domains}.dto.ts` / `{Domain}.dto.ts` |
| Legacy `enums/status.ts` | `enums/{Name}.enums.ts` |
| Legacy `common/pagination/`, `common/bulk/` | плоский `common/` + `Common.module` |
| Legacy `Bulk*Provider` | `runBatch` в list-provider + `Batch` / `BatchHttpStatusDecorator` |
| Legacy `shared/microservices/`, `integrations/` | `shared/{vendor}/` + `Shared.module` |
| Legacy корневое `tests/app/...` | `app/{domain}/tests/...` |
| Legacy HTTP `index()` | только crons и `BatchProvider.index` в common |

Немигрированный домен в репозитории при доработке **приводить к flat**, не размножать legacy.