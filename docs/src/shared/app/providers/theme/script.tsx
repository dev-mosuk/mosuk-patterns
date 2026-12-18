'use client';

import { useServerInsertedHTML } from 'next/navigation';
import { useRef } from 'react';

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark')t='light';document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})();`;

export default function ThemeScript() {
  // 0. Флаг однократной вставки
  const inserted = useRef(false);

  // 1. Скрипт в HTML stream до paint (без warning на client render)
  useServerInsertedHTML(() => {
    if (inserted.current) {
      return null;
    }

    inserted.current = true;

    return (
      <script
        dangerouslySetInnerHTML={{
          __html: themeInitScript,
        }}
      />
    );
  });

  // 2. Рендер
  return null;
}
