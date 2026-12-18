# Shared

`src/shared/` — интеграции и клиенты к другим API. Не импортирует `app/{domain}/models` и dto домена.

Подключается через **`Shared.module.ts`** (`@Global()`).

## Две роли

| Роль | Путь | Пример |
| --- | --- | --- |
| Vendor / интеграция | `shared/{name}/` | `storage/`, `revisor/` |
| Клиент другого API (микросервис) | `shared/api/{domain}/` | в storage: `shared/api/users/`, `sessions/` |

Не `shared/microservices/`, не `integrations/`.

## Vendor

```
shared/
├── Shared.module.ts
├── storage/     Storage.module.ts + services/dtos/types/utilities
└── revisor/     Revisor.module.ts + services/…
```

- Интеграция = верхнеуровневая папка `shared/{name}/`.
- Сервисы атомарные: `Storage.service.ts`, `RevisorAuth.service.ts` — без оркестрации сценария users.
- JWT / токен для вызова другого API — внутри shared-сервиса, не в контроллере домена.
- Добавлять vendor, когда интеграция реально вызывается.

## Один сервис (storage)

Не описывать как `app/users/`. Корень HTTP — `src/app/App.module.ts` + плоские `providers/`, `services/`. Чужой основной API — `src/shared/api/`.
