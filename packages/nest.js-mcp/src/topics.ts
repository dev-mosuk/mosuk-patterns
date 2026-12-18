import type { TopicSpec } from './lib/index.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const nestJsTopics: TopicSpec[] = [
  {
    id: 'overview',
    title: 'Обзор и установка .cursor',
    description:
      'MCP nest-js, sync_cursor, штамп mcp-formed-at.',
    skillPath: 'skills/nest/overview/SKILL.md',
    rulePath: 'rules/nest/overview.rule.mdc',
    ruleInvariants: [
      'Много доменов: эталон app/users/; один сервис: App.module, не дерево users',
      'Установка: sync_cursor; штамп mcp-formed-at в agents.md',
    ],
  },
  {
    id: 'workflow',
    title: 'Поведение агента',
    description:
      'Recommended before non-trivial work: Karpathy guidelines + discover/extend before new files.',
    skillPath: 'skills/nest/workflow/SKILL.md',
    rulePath: 'rules/nest/workflow.rule.mdc',
    ruleInvariants: [
      'Нетривиальная задача или новый файл → get_topic(workflow)',
      'Расширять код в том же app/{domain}/ (или плоском src/app/), не параллельное дерево',
    ],
  },
  {
    id: 'architecture',
    title: 'Архитектура',
    description:
      'Flat: app/users или App.module; Common.module, Shared.module; appendix Legacy.',
    skillPath: 'skills/nest/architecture/SKILL.md',
    rulePath: 'rules/nest/architecture.rule.mdc',
    globs: 'src/**',
    ruleInvariants: [
      'Много доменов: app/users/ + Common.module + Shared.module',
      'Один сервис: src/app/App.module + плоские providers/services',
      'Импорты только @/; HTTP методы read/create/update/delete, не index',
      'camelCase API/DTO, boolean is*; не размножать legacy',
    ],
  },
  {
    id: 'http',
    title: 'HTTP-контракт',
    description: 'POST /users/create, batch на /users, AppResponse, Batch 207, Swagger на controller.',
    skillPath: 'skills/nest/http/SKILL.md',
    rulePath: 'rules/nest/http.rule.mdc',
    globs: 'src/{app,config}/**/*.{controller,gateway}.ts',
    ruleInvariants: [
      'Одна запись: POST /{resource}/create; batch на коллекции',
      'Swagger и AppResponse на controller; Batch 207',
    ],
  },
  {
    id: 'domain',
    title: 'Домен',
    description: 'Users.module.ts, flat дерево, tests colocated, gateway/subscribers/crons.',
    skillPath: 'skills/nest/domain/SKILL.md',
    rulePath: 'rules/nest/domain.rule.mdc',
    globs: 'src/app/**/*.module.ts',
    ruleInvariants: [
      'Модуль {Domains}.module.ts, flat дерево как app/users/',
      'tests/ colocated в app/{domain}/tests/',
    ],
  },
  {
    id: 'controllers',
    title: 'Controllers',
    description: 'Users.controller / User.controller; методы read/create, один вызов provider.',
    skillPath: 'skills/nest/controllers/SKILL.md',
    rulePath: 'rules/nest/controllers.rule.mdc',
    globs: 'src/app/**/*.controller.ts',
    ruleInvariants: [
      'Один вызов provider с тем же именем операции',
      'Коллекция Users.controller; одна запись User.controller на :id',
      'Методы read/create/update/delete, не index',
    ],
  },
  {
    id: 'providers',
    title: 'Providers',
    description: 'UsersProvider vs UserProvider, runBatch, pagination/search.',
    skillPath: 'skills/nest/providers/SKILL.md',
    rulePath: 'rules/nest/providers.rule.mdc',
    globs: 'src/app/**/*.provider.ts',
    ruleInvariants: [
      'UsersProvider (list/batch) vs UserProvider (одна запись)',
      'runBatch для batch; pagination/search через common',
    ],
  },
  {
    id: 'services',
    title: 'Services',
    description: 'User.service: create/read/update/delete(manager, …).',
    skillPath: 'skills/nest/services/SKILL.md',
    rulePath: 'rules/nest/services.rule.mdc',
    globs: 'src/app/**/*.service.ts',
    ruleInvariants: [
      'User.service: create/read/update/delete(manager, …)',
      'Персистентность только через service + EntityManager',
    ],
  },
  {
    id: 'dtos',
    title: 'DTOs',
    description: 'Users.dto.ts / User.dto.ts; PaginationArrayReadDecorator; batch extends.',
    skillPath: 'skills/nest/dtos/SKILL.md',
    rulePath: 'rules/nest/dtos.rule.mdc',
    globs: 'src/app/**/*.dto.ts',
    ruleInvariants: [
      'Users.dto.ts (list) / User.dto.ts (single)',
      'PaginationArrayReadDecorator; batch extends list DTO',
    ],
  },
  {
    id: 'entities',
    title: 'Models и enums',
    description: 'models/*.model.ts, enums/*.enums.ts, один enum на файл.',
    skillPath: 'skills/nest/entities/SKILL.md',
    rulePath: 'rules/nest/entities.rule.mdc',
    globs: 'src/app/**/{models,enums}/**/*.ts',
    ruleInvariants: [
      'models/*.model.ts; enums/*.enums.ts — один enum на файл',
      'Не entities/entity.ts (legacy)',
    ],
  },
  {
    id: 'utilities',
    title: 'Utilities',
    description: 'function export в *.utility.ts, без персистентности.',
    skillPath: 'skills/nest/utilities/SKILL.md',
    rulePath: 'rules/nest/utilities.rule.mdc',
    globs: 'src/app/**/*.utility.ts',
    ruleInvariants: [
      'function export в *.utility.ts',
      'Без персистентности и HTTP',
    ],
  },
  {
    id: 'constants',
    title: 'Constants',
    description: 'Плоский *.constant.ts без логики.',
    skillPath: 'skills/nest/constants/SKILL.md',
    rulePath: 'rules/nest/constants.rule.mdc',
    globs: 'src/app/**/*.constant.ts',
    ruleInvariants: ['Плоский *.constant.ts без логики'],
  },
  {
    id: 'common',
    title: 'Common',
    description: 'Common.module, PaginationReadDto, applyPagination*, Batch 207.',
    skillPath: 'skills/nest/common/SKILL.md',
    rulePath: 'rules/nest/common.rule.mdc',
    globs: 'src/common/**/*.ts',
    ruleInvariants: [
      'Common.module @Global()',
      'PaginationReadDto / applyPagination*; Batch 207',
    ],
  },
  {
    id: 'shared',
    title: 'Shared',
    description: 'Shared.module; shared/{name}/; shared/api/ для чужого API.',
    skillPath: 'skills/nest/shared/SKILL.md',
    rulePath: 'rules/nest/shared.rule.mdc',
    globs: 'src/shared/**/*.ts',
    ruleInvariants: [
      'Shared.module @Global(); vendor shared/{name}/; клиент shared/api/',
      'Не импортировать app/{domain}/models из shared',
    ],
  },
];

export function nestJsContentDir(): string {
  return path.join(path.dirname(fileURLToPath(import.meta.url)), 'content');
}
