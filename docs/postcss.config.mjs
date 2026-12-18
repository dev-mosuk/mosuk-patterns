import path from 'node:path';
import { fileURLToPath } from 'node:url';

const appRoot = path.dirname(fileURLToPath(import.meta.url));

const fixDevCssResolveFrom = {
  postcssPlugin: 'fix-dev-css-resolve-from',
  Once(_root, { result }) {
    if (!result.opts.from) {
      result.opts.from = path.join(appRoot, 'postcss.config.mjs');
    }
  },
};

const isNextDev = process.argv.includes('dev');

const config = {
  plugins: isNextDev
    ? [fixDevCssResolveFrom, '@tailwindcss/postcss']
    : {
        '@tailwindcss/postcss': {},
      },
};

export default config;
