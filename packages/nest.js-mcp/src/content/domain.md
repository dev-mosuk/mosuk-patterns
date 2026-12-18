# Домен

`app/{domain}/` — bounded context. Эталон: **`app/users/`**.

## Дерево (flat)

```
app/users/
├── Users.module.ts
├── controllers/
│   ├── Users.controller.ts
│   ├── User.controller.ts
│   ├── UserViews.controller.ts
│   ├── UserView.controller.ts
│   └── UsersLive.gateway.ts
├── providers/
│   ├── Users.provider.ts
│   ├── User.provider.ts
│   ├── UserViews.provider.ts
│   └── ...
├── services/
│   ├── User.service.ts
│   ├── UserAvatar.service.ts
│   └── ...
├── models/
│   ├── User.model.ts
│   ├── UserAvatar.model.ts
│   └── ...
├── dtos/
│   ├── Users.dto.ts
│   ├── User.dto.ts
│   └── ...
├── enums/
│   ├── UserRole.enums.ts
│   └── ...
├── utilities/
├── constants/
├── types/
├── crons/
│   └── UsersPurge.cron.ts
├── subscribers/
└── tests/
    ├── providers/
    ├── crons/
    ├── utilities/
    └── subscribers/
```

Подресурсы — **отдельные controller/provider/service/dto** с префиксом в `@Controller('users/:id/views')`. Старые param-папки в `controllers/` — см. **architecture → Appendix Legacy**.

Домен может быть неполным (только guard без HTTP) — добавлять только нужные папки.

## Users.module.ts

```typescript
@Module({
  imports: [TypeOrmModule.forFeature([User, UserAvatar, UserView, /* … */])],
  controllers: [
    UsersController,
    UserController,
    UserViewsController,
  ],
  providers: [
  // Providers
    UsersProvider,
    UserProvider,
  // Live
    UsersLiveGateway,
    UsersLiveProvider,
  // Services
    UserService,
    UserAvatarService,
  // Crons
    UsersPurgeCron,
  // Subscribers
    UserSubscriber,
  ],
  exports: [UserProvider, UserService],
})
export class UsersModule {}
```

Gateway (`UsersLiveGateway`) регистрируется в `controllers` секции Nest как provider-класс gateway.

`@Global()` на доменном модуле — только если наружу отдаётся guard/interceptor/decorator всего приложения.

## Когда что создавать

| Создавать | Не создавать |
| --- | --- |
| `Users.controller.ts` + `Users.provider.ts` | паттерны из **Appendix Legacy** в architecture |
| `User.service.ts` с `create(manager, …)` | HTTP-метод `index`, action-файлы в `services/` |
| `models/User.model.ts` | папка `entities/` и monolith `entity.ts` |
| `runBatch` в list-provider | наследники bulk-провайдеров из старых деревьев |
| `app/users/tests/**` | корневое `tests/app/` как эталон нового кода |

## Связь слоёв

```mermaid
flowchart LR
  UC[UsersController]
  U1C[UserController]
  UP[UsersProvider]
  UPP[UserProvider]
  US[UserService]
  UC -->|read create createBatch| UP
  U1C -->|read update delete| UPP
  UP -->|create update delete batch| UPP
  UPP -->|transaction| US
```