# Providers

Провайдер держит сценарий: права, транзакцию, вызов services и utilities.

Эталон: **`UsersProvider`** (список + batch + делегирование create одной) и **`UserProvider`** (одна запись).

| | UsersProvider | UserProvider |
| --- | --- | --- |
| Зона | список, batch, `create` → делегирует | read/update/delete одной, avatar/cover/sessions |
| Repository | `find` для list | `manager.transaction` для записи |
| List | `createFilterAndSort` → `applyPagination*` → `searchService.index` → `find` → `stripListFields` | — |
| Batch | private `runBatch` | `create`/`update`/`delete` вызываются из batch |

List provider **не дублирует** persist одной записи — вызывает **UserProvider**.

## List flow (`UsersProvider.read`)

1. `entityFields` из `repository.metadata.columns`.
2. Явные `arrayFields`, `rangeFields` под `UsersReadDto`.
3. `applyPaginationFilter` + `applyPaginationSort`.
4. Доменные слои: search, visibility (deleted), role strip — private методы.
5. `createRelations(dto)` — `relations` string[] → `FindOptionsRelations`.
6. `createPagination` — `skip: page * items`, `take: items`.
7. `searchService.index(fields, where, dto.search)` при необходимости.

Права admin / own resource — **в provider**, не в controller. `stripListFields` / `stripReadFields` урезают поля для не-admin.

## Одна запись (`UserProvider`)

`this.userRepository.manager.transaction(async (manager) => { … })` — внутри `userService.create`, `userAvatarService`, и т.д.

`usersProvider.create` → `userProvider.create` → при необходимости `read` для ответа.

## Batch

Private **`runBatch`** в `UsersProvider` (контракт как у abstract `BatchProvider` в common): на каждый элемент — `userProvider.create` / `update` / `delete`, собрать `Batch<T>[]`.

HTTP 207 — декоратор на controller, не в provider.

```typescript
@Injectable()
export class UsersProvider {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly searchService: SearchService,
    private readonly userProvider: UserProvider,
  ) {}

  async read(authentication: Authentication | null, dto: UsersReadDto): Promise<User[]> {
    const { where, order } = this.createFilterAndSort(dto);
    const relations = this.createRelations(dto);
    const { skip, take } = this.createPagination(dto);
    const items = await this.userRepository.find({ where, order, relations, skip, take });
    return this.stripListFields(authentication, items);
  }

  async createBatch(authentication: Authentication, items: UsersCreateDto[]): Promise<Batch<User>[]> {
    return this.runBatch(items, (item) => this.userProvider.create(authentication, item));
  }
}
```