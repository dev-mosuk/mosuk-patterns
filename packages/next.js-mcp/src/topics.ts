import type { TopicSpec } from './lib/index.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const nextJsTopics: TopicSpec[] = [
  {
    id: 'overview',
    title: 'Обзор и установка .cursor',
    description:
      'MCP next-js, sync_cursor, штамп mcp-formed-at.',
    skillPath: 'skills/next-overview/SKILL.md',
    rulePath: 'rules/next-overview/rule.mdc',
    ruleInvariants: [
      'Установка: sync_cursor; штамп mcp-formed-at в agents.md',
      'Kit: отдельный mosuk-ui MCP или local skills/mosuk-ui/',
    ],
  },
  {
    id: 'workflow',
    title: 'Поведение агента',
    description:
      'Recommended before non-trivial work: Karpathy guidelines + discover/extend before new files.',
    skillPath: 'skills/next-workflow/SKILL.md',
    rulePath: 'rules/next-workflow/rule.mdc',
    ruleInvariants: [
      'Нетривиальная задача или новый файл → get_topic(workflow)',
      'Расширять shared/api/{domain}/ и тот же app route до новых деревьев',
    ],
  },
  {
    id: 'architecture',
    title: 'Архитектура и имена',
    description:
      'Маркеры папок, слои app/common/shared, импорты @/, приоритет тем, тесты colocated.',
    skillPath: 'skills/core/SKILL.md',
    rulePath: 'rules/core.mdc',
    globs: 'src/**',
    ruleInvariants: [
      'Импорты только @/; без barrel index.ts на API-домен',
      'Слои: app/ экраны, common/ утилиты, shared/api|app|storage',
      'Props: on*, is*, camelCase; порядок: id → данные → is* → relations → pagination → on*',
      'key в списках — индекс массива',
      'Тесты — по соседу; нет suite «на всякий случай»',
    ],
  },
  {
    id: 'common',
    title: 'Common',
    description:
      'Глобальный слой src/common: SWR cache, searchParams, toUpdatePayload, apiFieldErrors — без UI домена.',
    skillPath: 'skills/next-common/SKILL.md',
    rulePath: 'rules/common.mdc',
    globs: 'src/common/**/*.{ts,tsx}',
    ruleInvariants: [
      'src/common — без UI домена',
      'SWR cache, searchParams, toUpdatePayload, apiFieldErrors',
    ],
  },
  {
    id: 'pages',
    title: 'Страницы',
    description:
      'page.tsx, page.client; UI плоско или (content); mobile/desktop опционально.',
    skillPath: 'skills/pages/SKILL.md',
    rulePath: 'rules/pages.mdc',
    globs: 'src/app/**/*.{ts,tsx}',
    ruleInvariants: [
      'page.tsx / page.client.tsx — default export',
      'UI маршрута плоско у page или в (content)/',
      'contexts/ и providers/ — соседние иерархии у маршрута',
    ],
  },
  {
    id: 'shared',
    title: 'Shared',
    description:
      'shared/api, app, storage, интеграции; дерево домена; эталоны orders и banners; legacy matrix.',
    skillPath: 'skills/next-shared/SKILL.md',
    rulePath: 'rules/shared.mdc',
    globs: 'src/shared/**/*.{ts,tsx}',
    ruleInvariants: [
      'Домен: shared/api/{domain}/; app UI домена — design/; кросс-домен — shared/app/',
      'Эталоны orders/banners для новой схемы; старое — по соседу',
      'Route-only UI не класть в shared/',
    ],
  },
  {
    id: 'design',
    title: 'Design API-домена',
    description:
      'UI в shared/api/{domain}/design: PascalCase, row/cells, toolbar content/mobile|desktop. Эталон orders + banners.',
    skillPath: 'skills/design/SKILL.md',
    rulePath: 'rules/design.mdc',
    globs: 'src/shared/api/**/design/**/*.{ts,tsx}',
    ruleInvariants: [
      'PascalCase папки фич; default export корня фичи',
      'Не копировать shared/app component.tsx leaf-паттерн',
      'Эталон orders + banners',
    ],
  },
  {
    id: 'components',
    title: 'Компоненты приложения',
    description:
      'shared/app/design PascalCase, shared/app/hooks и providers; не kit. Props on*, is*, camelCase.',
    skillPath: 'skills/components/SKILL.md',
    rulePath: 'rules/components.mdc',
    globs: 'src/shared/app/**/*.{ts,tsx}',
    ruleInvariants: [
      'shared/app/design — не kit (mosuk-ui)',
      'Props on*, is*, camelCase',
    ],
  },
  {
    id: 'providers',
    title: 'Providers',
    description:
      'Contexts и providers — соседние иерархии. Root, страница и component-local, граница с kit.',
    skillPath: 'skills/providers/SKILL.md',
    rulePath: 'rules/providers.mdc',
    globs: 'src/**/{contexts,providers}/**/*.{ts,tsx}',
    ruleInvariants: [
      'contexts/ рядом с providers/, не providers/context/',
      'Kit state — mosuk-ui/providers, не копировать contexts kit',
    ],
  },
  {
    id: 'hooks',
    title: 'Hooks',
    description:
      'common, api/hooks, domain hooks, design hooks, page .partials, shared/app/hooks.',
    skillPath: 'skills/hooks/SKILL.md',
    rulePath: 'rules/hooks.mdc',
    globs: 'src/**/hooks/**/*.{ts,tsx}',
    ruleInvariants: [
      'api/hooks — split SWR; domain hooks отдельно от transport',
      'Не unified hooks/api/hook.ts из legacy',
    ],
  },
  {
    id: 'api-client',
    title: 'Клиент API',
    description:
      'Слой api/: split-хуки SWR/axios/WebSocket, filters, live publish; вариант api.id против authentication.',
    skillPath: 'skills/api/SKILL.md',
    rulePath: 'rules/api.mdc',
    globs: 'src/shared/api/**/*.{ts,tsx}',
    ruleInvariants: [
      'Split-хуки: list + id + mutations; Live только по соседу',
      'Без второго слоя API-клиента; без index.ts barrel на домен',
    ],
  },
  {
    id: 'styling',
    title: 'Стили экрана',
    description: 'Порядок classNames и вариант CSS modules.',
    skillPath: 'skills/styles/SKILL.md',
    rulePath: 'rules/styles.mdc',
    globs: 'src/**/*.{tsx,css}',
    ruleInvariants: [
      'classNames (не cn/cva); design classes по умолчанию',
      'CSS modules — только если сосед так делает',
    ],
  },
  {
    id: 'ui',
    title: 'Сборка экрана',
    description:
      'Эталон соседнего экрана, без выдуманных палитр и карточек. Вложенный JSX с отступом на каждый уровень.',
    skillPath: 'skills/ui/SKILL.md',
    rulePath: 'rules/ui.mdc',
    globs: 'src/**/*.tsx',
    ruleInvariants: [
      'Соседний экран проекта главнее общего совета',
      'Не выдумывать палитры, шрифты и новые карточки',
      'JSX: дети не на колонке родителя и не в одной строке с длинным открывающим тегом',
    ],
  },
];

export function nextJsContentDir(): string {
  return path.join(path.dirname(fileURLToPath(import.meta.url)), 'content');
}
