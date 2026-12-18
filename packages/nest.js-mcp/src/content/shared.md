# Shared

`src/shared/` — интеграции с внешними системами. Не импортирует `app/{domain}/models` и dto домена.

Подключается через **`Shared.module.ts`** (`@Global()`).

```
shared/
├── Shared.module.ts
├── cdek/       Cdek.module.ts + services/dtos/types/crons/utilities
├── t-bank/     TBank.module.ts + services/dtos/enums/utilities/certs
├── storage/    Storage.module.ts + services, signStorageMicroserviceToken
└── google/     Google.module.ts + GoogleScriptsExport.service, scripts/*.gs
```

## Правила

- Интеграция = **верхнеуровневая папка** `shared/{vendor}/`. Устаревшие каталоги — см. **architecture → Appendix Legacy**.
- Сервисы **атомарные**: `CdekOrderCreate.service.ts`, `StorageUpdate.service.ts` — без оркестрации сценария users.
- JWT / токен для вызова другого API собирается **внутри** shared-сервиса, не в контроллере домена.
- Добавлять vendor-папку, когда интеграция реально вызывается; не тащить клиент «про запас».

## Подмодуль vendor

Типичная структура:

```
shared/cdek/
├── Cdek.module.ts
├── services/CdekOrderCreate.service.ts
├── dtos/...
├── types/...
├── crons/...
└── utilities/...
```

`Shared.module` импортирует vendor-модули и экспортирует их providers/services, которые нужны `app/`.