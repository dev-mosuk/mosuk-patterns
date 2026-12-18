export type TopicSpec = {
  id: string;
  title: string;
  description: string;
  skillPath: string;
  rulePath: string;
  globs?: string;
  alwaysApply?: boolean;
  /** Короткие инварианты для thin rule (не полный skill). */
  ruleInvariants?: readonly string[];
};

export type CursorFile = {
  path: string;
  content: string;
};

export function topicSkill(
  name: string,
  description: string,
  body: string,
): string {
  return `---
name: ${name}
description: >-
  ${description}
---

${body.trim()}
`;
}

export function topicRule(
  description: string,
  body: string,
  globs?: string,
  alwaysApply = false,
): string {
  const globLine = globs ? `\nglobs: "${globs}"` : '';

  return `---
description: ${description}${globLine}
alwaysApply: ${alwaysApply}
---

${body.trim()}
`;
}

export function thinTopicRuleBody(topic: TopicSpec): string {
  const lines = [
    `# ${topic.title}`,
    '',
    topic.description,
    '',
    `Перед правками: Read \`${topic.skillPath}\`. Glob-rule не заменяет skill.`,
  ];

  if (topic.ruleInvariants && topic.ruleInvariants.length > 0) {
    lines.push('', 'Инварианты:', '');

    for (const item of topic.ruleInvariants) {
      lines.push(`- ${item}`);
    }
  }

  return lines.join('\n');
}

export function filesFromTopics(
  topics: readonly TopicSpec[],
  read: (id: string) => string,
): CursorFile[] {
  return topics.flatMap((topic) => {
    const body = read(topic.id);

    return [
      {
        path: topic.skillPath,
        content: topicSkill(topic.id, topic.description, body),
      },
      {
        path: topic.rulePath,
        content: topicRule(
          topic.description,
          thinTopicRuleBody(topic),
          topic.globs,
          topic.alwaysApply ?? false,
        ),
      },
    ];
  });
}

export function serviceOrigin(): string {
  return (process.env.SERVICE_URL ?? 'https://patterns.mosuk.ru').replace(
    /\/$/,
    '',
  );
}
