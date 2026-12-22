import type { TopicSpec } from './lib/index.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const nextJsTopics: TopicSpec[] = [
  {
    id: 'overview',
    title: 'Обзор и установка .cursor',
    description: 'MCP next-js, sync_cursor, штамп mcp-formed-at.',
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
      'Эталоны users/news/contacts/my/(content); не мигрировать маршрут без запроса',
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
      'Страница ≠ domain design ≠ shared/app design',
      'Props: on*, is*, camelCase; key в списках — индекс',
    ],
  },
  {
    id: 'common',
    title: 'Common',
    description:
      'Глобальный слой src/common: SWR cache, searchParams, toUpdatePayload — без UI домена.',
    skillPath: 'skills/next-common/SKILL.md',
    rulePath: 'rules/common.mdc',
    globs: 'src/common/**/*.{ts,tsx}',
    ruleInvariants: [
      'src/common — без UI домена',
      'SWR cache, searchParams, toUpdatePayload',
    ],
  },
  {
    id: 'pages',
    title: 'Страницы',
    description:
      'page.tsx, page.client; конечный маршрут плоско; промежуточный — экран в (content)/.',
    skillPath: 'skills/pages/SKILL.md',
    rulePath: 'rules/pages.mdc',
    globs: 'src/app/**/*.{ts,tsx}',
    ruleInvariants: [
      'page.tsx / page.client.tsx — default export',
      'page.tsx: title, description; canonical и Open Graph — тема seo',
      'Конечный: design/content/providers рядом с page.tsx',
      'Есть дети URL → экран родителя в (content)/',
      'contexts/ и providers/ — соседние иерархии; без .partials в новом коде',
    ],
  },
  {
    id: 'shared',
    title: 'Shared',
    description:
      'shared/api, app, storage; дерево домена; эталоны users и news; legacy matrix.',
    skillPath: 'skills/next-shared/SKILL.md',
    rulePath: 'rules/shared.mdc',
    globs: 'src/shared/**/*.{ts,tsx}',
    ruleInvariants: [
      'Домен: shared/api/{domain}/; app UI домена — design/; кросс-домен — shared/app/',
      'Эталоны users/news; route-only UI не в shared/',
    ],
  },
  {
    id: 'design',
    title: 'Design API-домена',
    description:
      'UI в shared/api/{domain}/design: PascalCase, toolbar content/mobile|desktop. Эталон users + news.',
    skillPath: 'skills/design/SKILL.md',
    rulePath: 'rules/design.mdc',
    globs: 'src/shared/api/**/design/**/*.{ts,tsx}',
    ruleInvariants: [
      'PascalCase папки фич; без .partials внутри design',
      'Адаптив toolbar — @container content/mobile|desktop, не page content/mobile',
      'Эталон users + news',
      'Смысловая картинка — alt; icon-only контрол — имя (accessibility)',
    ],
  },
  {
    id: 'components',
    title: 'Компоненты приложения',
    description:
      'shared/app/design PascalCase, именованные components/{Name}.tsx; не kit.',
    skillPath: 'skills/components/SKILL.md',
    rulePath: 'rules/components.mdc',
    globs: 'src/shared/app/**/*.{ts,tsx}',
    ruleInvariants: [
      'shared/app/design — не kit (mosuk-ui)',
      'components/{Name}.tsx, не component.tsx как норма',
      'Props on*, is*, camelCase',
      'Смысловая картинка — alt; icon-only контрол — имя (accessibility)',
    ],
  },
  {
    id: 'providers',
    title: 'Providers',
    description:
      'Contexts и providers — соседние иерархии. Root, страница и feature-local.',
    skillPath: 'skills/providers/SKILL.md',
    rulePath: 'rules/providers.mdc',
    globs: 'src/**/{contexts,providers}/**/*.{ts,tsx}',
    ruleInvariants: [
      'contexts/ рядом с providers/, не providers/context/',
      'Типы в *.context.ts; без *.interface.ts на page',
    ],
  },
  {
    id: 'hooks',
    title: 'Hooks',
    description:
      'common, api/hooks, domain hooks, design hooks, page hooks, shared/app/hooks.',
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
      'Слой api/: split-хуки SWR/axios; Live по соседу; authentication vs api.id.',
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
    description:
      'Дизайн-классы Tailwind по умолчанию; порядок classNames; слот kit через className; шкала раньше h-[10rem].',
    skillPath: 'skills/styles/SKILL.md',
    rulePath: 'rules/styles.mdc',
    globs: 'src/**/*.{tsx,css}',
    alwaysApply: true,
    ruleInvariants: [
      'Дизайн-классы Tailwind + classNames (не cn/cva); CSS module только по явному запросу',
      'Не сырой CSS и не новая палитра в className; тема и сосед',
      'Слот kit — его className, не [&_.mosuk-…] на родителе',
      'Шкала Tailwind (h-40) раньше произвольного h-[10rem]',
    ],
  },
  {
    id: 'accessibility',
    title: 'Accessibility',
    description:
      'alt, имя кнопки/ссылки/диалога, label, контраст, семантика. Kit — docs mosuk-ui.',
    skillPath: 'skills/accessibility/SKILL.md',
    rulePath: 'rules/accessibility.mdc',
    globs: 'src/**/*.tsx',
    alwaysApply: true,
    ruleInvariants: [
      'Смысловая картинка — alt; пустой alt только у декоративной',
      'Icon-only кнопка/ссылка/диалог — видимый текст или aria-label',
      'Не перекрывать видимый текст чужим aria-label',
      'Палитру не выдумывать; kit Accessibility — MCP mosuk-ui',
    ],
  },
  {
    id: 'seo',
    title: 'SEO',
    description:
      'metadata, canonical, JSON-LD, robots/sitemap. GEO = тот же SEO, без llms.txt.',
    skillPath: 'skills/seo/SKILL.md',
    rulePath: 'rules/seo.mdc',
    globs: 'src/app/**/*.{ts,tsx}',
    ruleInvariants: [
      'page.tsx: title, description, canonical, Open Graph по соседу',
      'JSON-LD только для сущности на странице; поля = видимый текст',
      'GEO: индексируемый HTML и обычный SEO; llms.txt не требовать',
      'LCP-картинка: размеры/sizes, не lazy на первом экране',
    ],
  },
  {
    id: 'ui',
    title: 'Сборка экрана',
    description:
      'Сосед того же типа, иначе до 3 карточек библиотеки; пустая строка между JSX-соседями.',
    skillPath: 'skills/ui/SKILL.md',
    rulePath: 'rules/ui.mdc',
    globs: 'src/**/*.tsx',
    ruleInvariants: [
      'Сосед того же типа: хороший — стоп; иначе не больше 3 карточек',
      'a11y и SEO не отменяются соседской вёрсткой',
      'Пустая строка между JSX-соседями одного уровня',
      'JSX: дети не на колонке родителя и не в одной строке с длинным открывающим тегом',
    ],
  },
  {
    id: 'screen',
    title: 'Процесс экрана',
    description:
      'Сосед, библиотека до 3 карточек, паспорт, определение готово, check_code и ревьюер.',
    skillPath: 'skills/screen/SKILL.md',
    rulePath: 'rules/screen.mdc',
    globs: 'src/**/*.tsx',
    ruleInvariants: [
      'Новый экран: get_topic(screen) до кода',
      'Хороший сосед закрывает поиск; иначе не больше 3 карточек',
      'Паспорт перед кодом; определение готово перед отчётом',
      'Каталог не читать папкой; только find_solutions и get_solution',
    ],
  },
];

export function nextJsContentDir(): string {
  return path.join(path.dirname(fileURLToPath(import.meta.url)), 'content');
}
