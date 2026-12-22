export type CheckSeverity = 'error' | 'warn';

export type CheckFinding = {
  severity: CheckSeverity;
  rule: string;
  message: string;
};

const UUID =
  /\b[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\b/i;
const ISO_DATE = /\b\d{4}-\d{2}-\d{2}\b/;

function openingTags(source: string, name: string): string[] {
  const tags: string[] = [];
  const needle = `<${name}`;
  let from = 0;

  while (from < source.length) {
    const start = source.indexOf(needle, from);

    if (start === -1) {
      break;
    }

    const after = source[start + needle.length];

    if (after && /[A-Za-z0-9.]/.test(after)) {
      from = start + needle.length;
      continue;
    }

    let i = start + needle.length;
    let quote: string | null = null;

    while (i < source.length) {
      const ch = source[i];

      if (quote) {
        if (ch === quote) {
          quote = null;
        }
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === '>') {
        tags.push(source.slice(start, i + 1));
        break;
      }

      i += 1;
    }

    from = start + needle.length;
  }

  return tags;
}

function tagHas(tag: string, pattern: RegExp): boolean {
  return pattern.test(tag);
}

function isWrappedByLabel(source: string, index: number): boolean {
  const before = source.slice(0, index);
  const open = before.lastIndexOf('<label');
  const close = before.lastIndexOf('</label>');

  return open !== -1 && open > close;
}

function hasNearbyFieldLabel(source: string, index: number): boolean {
  const window = source.slice(Math.max(0, index - 420), index);

  return (
    /as=['"]label['"]/.test(window) ||
    /htmlFor=/.test(window) ||
    /<label\b/.test(window)
  );
}

function labeledByHtmlFor(source: string, tag: string): boolean {
  const id = tag.match(/\bid=['"]([^'"]+)['"]/)?.[1];

  if (!id) {
    return false;
  }

  return source.includes(`htmlFor='${id}'`) || source.includes(`htmlFor="${id}"`);
}

function unlabeledKitFields(source: string): boolean {
  const names = ['Input', 'Select', 'Textarea'];

  for (const name of names) {
    const needle = `<${name}`;
    let from = 0;

    while (from < source.length) {
      const start = source.indexOf(needle, from);

      if (start === -1) {
        break;
      }

      const after = source[start + needle.length];

      if (after === '.' || (after && /[A-Za-z0-9]/.test(after))) {
        from = start + needle.length;
        continue;
      }

      const tag = openingTags(source.slice(start), name)[0] ?? '';

      if (
        !tagHas(tag, /aria-label=/) &&
        !tagHas(tag, /aria-labelledby=/) &&
        !labeledByHtmlFor(source, tag) &&
        !isWrappedByLabel(source, start) &&
        !hasNearbyFieldLabel(source, start)
      ) {
        return true;
      }

      from = start + needle.length;
    }
  }

  return false;
}

function buttonWithoutHandler(source: string): boolean {
  return openingTags(source, 'Button').some(
    (tag) =>
      !tagHas(tag, /\bonClick=/) &&
      !tagHas(tag, /\bonPress=/) &&
      !tagHas(tag, /\btype=/) &&
      !tagHas(tag, /\bhref=/) &&
      !tagHas(tag, /\bas=/) &&
      !tagHas(tag, /\bformAction=/),
  );
}

function primaryButtonCount(source: string): number {
  return openingTags(source, 'Button').filter((tag) =>
    /variant=['"]primary['"]/.test(tag),
  ).length;
}

export function checkCode(source: string): CheckFinding[] {
  const findings: CheckFinding[] = [];

  if (/<input\b/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'native-input',
      message: 'Native <input> вне kit. Заменить на Input kit.',
    });
  }

  if (/<select\b/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'native-select',
      message: 'Native <select> вне kit. Заменить на Select kit.',
    });
  }

  if (/<button\b/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'native-button',
      message: 'Native <button> вне kit. Заменить на Button kit.',
    });
  }

  if (/<input[^>]*type=['"]checkbox['"]/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'native-checkbox',
      message: 'Native checkbox вне kit.',
    });
  }

  if (/\b(button-10|input-10|icon-10)\b/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'handmade-control',
      message: 'Самодельные button-10 / input-10 / icon-10. Взять контрол kit.',
    });
  }

  if (/JSON\.stringify\s*\(/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'json-stringify',
      message: 'JSON.stringify в UI. Показать человеческую ошибку.',
    });
  }

  if (UUID.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'uuid-visible',
      message: 'UUID в исходнике экрана. Не показывать внутренний id.',
    });
  }

  if (ISO_DATE.test(source) || /toISOString\s*\(/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'iso-date',
      message: 'ISO-дата в UI. Форматировать дату по-человечески.',
    });
  }

  if (/window\.confirm\s*\(/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'window-confirm',
      message: 'window.confirm вместо диалога kit.',
    });
  }

  if (/<p[^>]*role=['"]alert['"]/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'raw-alert',
      message: 'Сырой <p role="alert">. Показать ошибку компонентом проекта.',
    });
  }

  if (/\b(manual|stats|ai|snapshot)\b/.test(source)) {
    findings.push({
      severity: 'error',
      rule: 'internal-enum',
      message: 'Служебное слово manual / stats / ai / snapshot в UI.',
    });
  }

  if (unlabeledKitFields(source)) {
    findings.push({
      severity: 'error',
      rule: 'unlabeled-field',
      message: 'Поле kit без подписи. Placeholder не заменяет label.',
    });
  }

  if (buttonWithoutHandler(source)) {
    findings.push({
      severity: 'error',
      rule: 'action-without-handler',
      message: 'Button без обработчика, ссылки или type submit.',
    });
  }

  if (primaryButtonCount(source) > 1) {
    findings.push({
      severity: 'warn',
      rule: 'two-primary',
      message: 'Больше одной Button variant="primary" во фрагменте. Оставить одну.',
    });
  }

  if (/min-w-\[/.test(source)) {
    findings.push({
      severity: 'warn',
      rule: 'arbitrary-min-w',
      message: 'Arbitrary min-w вместо Table kit.',
    });
  }

  return findings;
}
