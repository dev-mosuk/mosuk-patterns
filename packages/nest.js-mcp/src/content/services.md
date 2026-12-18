# Services

Сервис — одна атомарная операция с БД через `EntityManager`. Без проверки роли, без оркестрации сценария.

Эталон: **`User.service.ts`**, **`UserAvatar.service.ts`**.

## Контракт

- Файл на сущность/подресурс: `services/User.service.ts`.
- Методы: **`create`**, **`read`**, **`update`**, **`delete`** — имена операций, не `index`.
- `EntityManager` всегда **аргумент**; транзакцию открывает **provider**.
- Не вызывает другие domain services для сценария (оркестрация в provider).

Если только расчёт без `save`/`remove` — **utility**, не service.

```typescript
@Injectable()
export class UserService {
  async create(manager: EntityManager, dto: UserCreateDto): Promise<User> {
    return manager.save(User, { ...dto });
  }

  async read(
    manager: EntityManager,
    criteria: FindOptionsWhere<User>,
    relations?: FindOptionsRelations<User>,
  ): Promise<User | null> {
    return manager.findOne(User, { where: criteria, relations });
  }

  async update(manager: EntityManager, id: string, dto: UserUpdateDto): Promise<User> {
    await manager.update(User, { id }, dto);
    return manager.findOneByOrFail(User, { id });
  }

  async delete(manager: EntityManager, id: string): Promise<void> {
    await manager.softDelete(User, { id });
  }
}
```

## PATCH: `undefined` и `null`

- `undefined` — поле не трогать.
- `null` для связи — снять / очистить; для массива — не проверять только `=== undefined` (иначе `null.length`).

Массив:

```typescript
if (featuresDto === undefined) return;
if (featuresDto === null) featuresDto = [];
```

Связь 1:1: `null` снимает запись. Тип: `features?: T[] | null`.