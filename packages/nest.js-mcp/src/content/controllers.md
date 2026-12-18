# Controllers

Контроллер только маршрутизирует: Swagger, guards/interceptors, **один вызов** provider с тем же именем операции (`read`, `create`, …).

Эталон: `Users.controller.ts`, `User.controller.ts`.

## Именование

| Роль | Файл | Класс | `@Controller` |
| --- | --- | --- | --- |
| Коллекция | `Users.controller.ts` | `UsersController` | `'users'` |
| Одна запись | `User.controller.ts` | `UserController` | `'users/:id'` |
| Вложенная коллекция | `UserViews.controller.ts` | `UserViewsController` | `'users/:id/views'` |
| WebSocket | `UsersLive.gateway.ts` | `UsersLiveGateway` | `path: '/users/live'` |

Множественное число — коллекция и batch; единственное — одна сущность по `:id`.

## Маршруты Users

| Действие | HTTP | Путь | Метод | Provider |
| --- | --- | --- | --- | --- |
| Список | GET | `/users` | `read` | `usersProvider.read` |
| Создать одну | POST | `/users/create` | `create` | `usersProvider.create` |
| Batch create | POST | `/users` | `createBatch` | `usersProvider.createBatch` |
| Batch update | PATCH | `/users` | `updateBatch` | `usersProvider.updateBatch` |
| Batch delete | DELETE | `/users` | `deleteBatch` | `usersProvider.deleteBatch` |
| Одна запись | GET | `/users/:id` | `read` | `userProvider.read` |
| Обновить | PATCH | `/users/:id` | `update` | `userProvider.update` |
| Удалить | DELETE | `/users/:id` | `delete` | `userProvider.delete` → 204 |

Batch: `@BatchHttpStatusDecorator()` + guard ADMIN. Список: `AuthenticationInterceptor` (JWT опционален).

`:id` — `ParseUUIDPipe({ version: '4' })`.

## Обязанности

1. `@ApiTags`, `@ApiOperation`, ответы ошибок — **только здесь**.
2. Guards/interceptors по контракту HTTP.
3. Тело метода — **один** вызов `this.usersProvider.read(...)` / `this.userProvider.update(...)`.
4. Нет repository, transaction, бизнес-правил.

## Gateway

`UsersLiveGateway`: `handleConnection` / `handleDisconnect` → `UsersLiveProvider.attach` / `detach`.

## Пример

```typescript
@ApiTags('Пользователи')
@Controller('users')
export class UsersController {
  constructor(private readonly usersProvider: UsersProvider) {}

  @Get()
  @UseInterceptors(AuthenticationInterceptor)
  @ApiOperation({ summary: 'Список пользователей' })
  async read(
    @AuthenticationDecorator() authentication: Authentication | null,
    @Query() dto: UsersReadDto,
  ): Promise<User[]> {
    return this.usersProvider.read(authentication, dto);
  }

  @Post('create')
  @UseGuards(AuthenticationGuard, AuthorizationUserRoleGuard)
  @AuthorizationUserRoleDecorator(UserRole.ADMIN)
  async create(
    @AuthenticationDecorator() authentication: Authentication,
    @Body() dto: UserCreateDto,
  ): Promise<User> {
    return this.usersProvider.create(authentication, dto);
  }

  @Post()
  @BatchHttpStatusDecorator()
  async createBatch(
    @AuthenticationDecorator() authentication: Authentication,
    @Body() dto: UsersCreateDto[],
  ): Promise<Batch<User>[]> {
    return this.usersProvider.createBatch(authentication, dto);
  }
}
```