# DTOs

Группировать по **ресурсу в файле**, не по операции в пути папки.

Эталон: `Users.dto.ts`, `User.dto.ts`, `UserAvatar.dto.ts`.

## Файлы

| Файл | Классы | Назначение |
| --- | --- | --- |
| `Users.dto.ts` | `UsersReadDto`, `UsersCreateDto`, `UsersUpdateDto`, `UsersDeleteDto` | коллекция + batch |
| `User.dto.ts` | `UserCreateDto`, `UserUpdateDto` | одна запись |
| `UserMeta.dto.ts` и др. | вложенные части | nested в create/update |

## UsersReadDto

- `extends PaginationReadDto`.
- Фильтры: `id[]`, `role[]`, `status[]`, диапазоны `*From`/`*To` с `@PaginationArrayReadDecorator` + validators.
- `relations?: string[]` — whitelist constant (`USER_RELATIONS`) + `IsIn`.
- В конце: `declare search?`, `declare sort?`, `declare order?`, `declare page?`, `declare items?` для Swagger.

## Batch DTO

- `UsersCreateDto extends UserCreateDto`.
- `UsersUpdateDto extends UserUpdateDto` + обязательный `id`.
- `UsersDeleteDto` — только `id`.

## UserCreateDto / UserUpdateDto

- Поля с типами `User['field']` где уместно.
- Nested: `meta` → `UserMetaDto` с `@ValidateNested`, `@Type`.
- Avatar/cover — отдельные dto-файлы, импорт в `User.dto.ts`.

class-validator на входе; `@ApiProperty` на полях Swagger. Не валидировать тело вручную в controller.

```typescript
export class UsersReadDto extends PaginationReadDto {
  @PaginationArrayReadDecorator(IsUUID, { each: true })
  id?: string[];

  @PaginationArrayReadDecorator(IsEnum, UserRole, { each: true })
  role?: UserRole[];

  @IsOptional()
  @IsIn(USER_RELATIONS, { each: true })
  relations?: string[];

  declare search?: string;
  declare sort?: string;
  declare order?: 'asc' | 'desc';
  declare page?: number;
  declare items?: number;
}
```