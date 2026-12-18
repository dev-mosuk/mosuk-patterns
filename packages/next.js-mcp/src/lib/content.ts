import fs from 'node:fs';
import path from 'node:path';

export class McpContentReadUtility {
  static list(contentDir: string): string[] {
    if (!fs.existsSync(contentDir)) {
      return [];
    }

    return fs
      .readdirSync(contentDir)
      .filter(
        (name) => name.endsWith('.md') && name !== 'karpathy-behavior.md',
      )
      .map((name) => name.slice(0, -3))
      .sort();
  }

  static index(contentDir: string, topic: string): string | null {
    return this.composeTopic(contentDir, topic);
  }

  static composeTopic(contentDir: string, topic: string): string | null {
    const file = path.join(contentDir, `${topic}.md`);

    if (!fs.existsSync(file)) {
      return null;
    }

    const local = fs.readFileSync(file, 'utf8');

    if (topic !== 'workflow') {
      return local;
    }

    const karpathyBehaviorPath = path.join(
      contentDir,
      'karpathy-behavior.md',
    );

    if (!fs.existsSync(karpathyBehaviorPath)) {
      return local;
    }

    const karpathy = fs.readFileSync(karpathyBehaviorPath, 'utf8');

    return `${karpathy.trim()}\n\n---\n\n${local.trim()}\n`;
  }
}
