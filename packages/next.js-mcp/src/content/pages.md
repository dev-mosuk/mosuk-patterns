# Страницы

## Файлы маршрута

- `page.tsx` — server: metadata и default export `Page{Entity}`.
- `page.client.tsx` — client: `Page{Entity}Client`.
- Параметры `[slug]` / `[id]` читать на сервере и передавать вниз.
- Props страницы писать в том же файле. Отдельный `page.client.interface.ts` не заводить.

Для `searchParams` на server — `toSearchParamsRecord` из `@/common/utilities/searchParams.utility` (тема common).

```tsx
import { toSearchParamsRecord } from '@/common/utilities/searchParams.utility';
import PageBannersClient from '@/app/banners/page.client';

export default async function PageBanners({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const query = toSearchParamsRecord(await searchParams);

  return <PageBannersClient query={query} />;
}
```

```tsx
export default function PageProduct() {
  return <PageProductClient slug="demo" />;
}
```

## Куда класть UI маршрута

Всё, что не переиспользуется, — в `.partials/` этого маршрута. **Какой каркас выбрать** — по ближайшему маршруту того же типа в проекте, не по умолчанию из этого файла.

### Вариант A — console / admin list (эталон banners)

Один экран списка в `.partials/content/Page{Entity}Content.tsx`. **Не обязательно** делить page content на `mobile/` и `desktop` — адаптация часто в **design** домена (`BannerToolbar`, container queries).

```tsx
// page.client.tsx (banners)
'use client';

import PageBannersContent from '@/app/banners/.partials/content/PageBannersContent';
import { PageBannersProvider } from '@/app/banners/.partials/providers/PageBanners.provider';

export default function PageBannersClient({
  query,
}: {
  query?: Record<string, string>;
}) {
  return (
    <PageBannersProvider query={query}>
      <PageBannersContent />
    </PageBannersProvider>
  );
}
```

Content импортирует `BannerTable`, `BannerToolbar`, `BannerGrid` из `@/shared/api/banners/design/...` и route-only UI из `.partials/design/`, общие виджеты из `@/shared/app/design/...`.

Именованное дерево `.partials/` (новый console-эталон):

```
.partials/
├── constants/PageBannersEmpty.constant.ts
├── constants/PageBannersSort.constant.ts
├── content/PageBannersContent.tsx
├── content/PageBannersContentLoading.tsx
├── contexts/PageBanners.context.ts       # типы PageBannersContextValue в том же файле
├── design/PageBannersEmpty.tsx             # UI только этого маршрута
├── design/PageBannersSegmentsDrawer.tsx
├── enums/PageBannersView.enums.ts
├── hooks/usePageBanners.hook.ts
├── providers/PageBanners.provider.tsx    # named export PageBannersProvider
├── tests/utilities/...
├── types/BannerConsoleSegment.type.ts
└── utilities/parseBannerConsoleSegments.utility.ts
```

| Что | Куда | Имя |
| --- | --- | --- |
| Экран маршрута | `.partials/content/Page{Entity}Content.tsx` | default export |
| Loading | `.partials/content/Page{Entity}ContentLoading.tsx` | default export |
| Context | `.partials/contexts/Page{Entity}.context.ts` | `Page{Entity}Context` |
| Provider | `.partials/providers/Page{Entity}.provider.tsx` | `Page{Entity}Provider` |
| Hook страницы | `.partials/hooks/usePage{Entity}.hook.ts` | `usePage{Entity}` |
| Route-only UI | `.partials/design/Page{Entity}{Name}.tsx` | default export |
| Константы страницы | `.partials/constants/Page{Entity}*.constant.ts` | — |
| Типы только маршрута | `.partials/types/` | — |

**Именование list vs detail:** список — множественное число (`PageBanners*`, `usePageBanners`); маршрут `[bannerId]` — единственное (`PageBanner*`, `usePageBanner`).

`loading.tsx` у маршрута — default export, рендер `Page{Entity}ContentLoading` из `.partials/content/`.

### Page provider (banners): что ещё держит list

- Фильтры layout: `useBanners()` из `{Domains}Provider` в root layout (`BannersProvider` + drawer `BannerFilters`).
- Сегменты: `useConsoleSettingsApi` из **`shared/api/console/settings/`** (`ConsoleSettingKey.BannersSegments`) — отдельный API-домен, не вкладывать в `banners`.
- Сид фильтров из URL: `pickSearchParams(query, BANNER_FILTER_KEYS)` + `bannerFiltersFromRecord`, не только `search` / `sort` / `order`.
- View state: `PageBannersView` в `.partials/enums/PageBannersView.enums.ts` (`as const`, не обязательно TS `enum`); provider вычисляет skeleton / empty / error / list.

### Responsive list в content (banners)

Помимо toolbar в `design/`, список может переключать grid и table в **content** через container query на `Section` — оба в DOM, один скрыт:

```tsx
<BannerGrid
  {...listProps}
  className={classNames(
    'flex @3xl/section:hidden',
    'flex-1 flex-col',
    'min-h-0 max-h-full',
  )}
/>
<BannerTable
  {...listProps}
  className={classNames(
    'hidden @3xl/section:grid',
    'flex-1',
    'min-h-0 max-h-full',
  )}
/>
```

Это не variant B (`content/mobile|desktop`); не дублировать с `useScreenSize`, если сосед так сделал.

Mobile/desktop на **странице** для console list не обязателен. Toolbar — тема design (`content/mobile|desktop` или `@container/toolbar`).

### Детальная страница `[id]`

Эталон `app/banners/[bannerId]/`:

- Server `page.tsx` — `isUuidV4` из common + `notFound()` (тема common).
- `page.client.tsx` вызывает `use{Domain}IdApi` до provider (заголовок layout, 404).
- `Page{Entity}Provider` на detail может быть **тонким** — только `id` в context; данные уже в client/content.
- `.partials/design/` — секции карточки (`PageBannerMain`, `PageBannerToolbar`, …).

```tsx
'use client';

import { useBannerIdApi } from '@/shared/api/banners/api/hooks/useBannerIdApi.hook';
import { useLayoutActions } from '@/shared/app/design/WindowsLayout/hooks/useLayoutActions.hook';

export default function PageBannerClient({ id }: { id: string }) {
  const { setTitle } = useLayoutActions();
  const { banner: data, bannerError: error } = useBannerIdApi({
    isAvailable: true,
    id,
  });
  // effect setTitle …
  return (
    <PageBannerProvider id={id}>
      <PageBannerContent />
    </PageBannerProvider>
  );
}
```

### Вариант B — page content mobile + desktop

Опционально для витрины и маршрутов, где нет адаптации в `design/`. Два слоя content у маршрута:

```
.partials/components/{name}/component.tsx
.partials/content/mobile/component.tsx
.partials/content/desktop/component.tsx
```

| Что | Куда | Имя |
| --- | --- | --- |
| Кусок страницы | `.partials/components/{name}/component.tsx` | `Page{Entity}{Name}` |
| Слой mobile | `.partials/content/mobile/component.tsx` | `Page{Entity}Mobile` |
| Слой desktop | `.partials/content/desktop/component.tsx` | `Page{Entity}Desktop` |
| Drawer / dialog | `.partials/overlays/{drawer\|dialog}/{name}/component.tsx` | `Page{Entity}Drawer{Name}` |
| Пустой экран | `.partials/components/empty/component.tsx` | `Page{Entity}Empty` |

`page.client` после `isMounted` рендерит один слой (вариант B). `isDesktop` из `useScreenSize` — `Page{Entity}Desktop`, иначе `Page{Entity}Mobile`. Оба слоя в DOM не держать и не прятать второй через `lg:hidden`. Куски из `components/` подключает слой, не `page.client`. Отдельный корневой `component.tsx` у слоёв не заводить. Секции не класть в `blocks/`.

```tsx
'use client';

import { useScreenSize } from 'mosuk-ui/hooks/screen-size';

export default function PageMainClient() {
  const { isDesktop } = useScreenSize();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }

  if (isDesktop) {
    return <PageMainDesktop />;
  }

  return <PageMainMobile />;
}
```

### Устаревший каркас page (legacy)

Старые console-маршруты (orders до миграции partials):

- `.partials/content/component.tsx` вместо `Page{Entity}Content.tsx`
- `contexts/context.ts` + `context.interface.ts`, `providers/provider.tsx`
- пустой экран в `components/empty/component.tsx`, drawer в `overlays/`

Точечные правки — по соседу на том же маршруте. **Новый** console list — вариант A (banners), не legacy.

## Провайдер страницы

Заводить, только если состояние нужно нескольким веткам и его нельзя прокинуть напрямую. Иначе состояние остаётся в `page.client`.

Context и provider — соседи внутри `.partials`. Контракт — тема providers.

Новый эталон:

```
.partials/
├── contexts/PageBanners.context.ts
├── providers/PageBanners.provider.tsx
└── hooks/usePageBanners.hook.ts
```

Вариант B: `page.client` собирает `Provider`, затем слои mobile и desktop. Вариант A: `Provider` + один `Page{Entity}Content`. Не вкладывать `providers/context/`.

`Page*Provider` использует `pickSearchParams`, доменные `use*Api`, при необходимости `@/common/` и `use{Banners}` из layout-домена — как у соседа маршрута.

## Варианты оболочки

- `(app)/{route}/`, кабинет `(app)/my/`.
- `app/[locale]/(default)/{route}/.partials/` и `app/[locale]/my/.../.partials/`.

Стили страницы — дизайн-классы. `style.module.css` только когда пользователь явно просит модульный CSS. Форма модуля — тема стилей: одно дерево с одним host.

Не копировать каркас сайта документации (`src/app/(docs)`, PageArticle, рецепт страницы компонента). Это один репозиторий, не общий Next.