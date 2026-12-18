# Models и enums

В flat-схеме персистентность — **`models/*.model.ts`**. Тема MCP по историческому id называется entities; на диске — **models**. Старое расположение — **architecture → Appendix Legacy**.

## Model (TypeORM)

- Файл `models/User.model.ts`, класс **`User`**, `@Entity('users')`.
- Таблицы — snake_case; колонки camelCase, совпадают со свойством.
- `@Column({ name })` только при намеренном отличии.
- PK — UUID `@PrimaryGeneratedColumn('uuid')`.
- Порядок полей: id / FK → классификация → данные → `is*` → timestamps → relations.
- Связанные таблицы: `UserAvatar.model.ts`, `UserView.model.ts`.
- Без таблицы: `UserMeta` как **`export interface UserMeta`** для JSON/meta-колонки.

```typescript
@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ format: 'uuid' })
  id: string;

  @Column({ type: 'enum', enum: UserRole })
  @ApiProperty({ enum: UserRole })
  role: UserRole;

  @Column({ length: 64 })
  @ApiProperty()
  login: string;

  @CreateDateColumn()
  createdAt: Date;

  @OneToOne(() => UserAvatar, (avatar) => avatar.user)
  avatar?: UserAvatar;
}
```

`TypeOrmModule.forFeature` в модуле перечисляет **все** models домена (+ внешние entity других доменов для FK, если нужны — явный импорт).

## Enum

Один enum на файл: **`enums/UserRole.enums.ts`**, суффикс **`.enums.ts`**.

```typescript
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user',
}
```