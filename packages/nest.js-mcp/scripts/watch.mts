import { context } from 'esbuild';
import { assemble, copyContent, esbuildOptions } from './assemble.mts';

await assemble();

const ctx = await context({
  ...esbuildOptions(),
  plugins: [
    {
      name: 'copy-content',
      setup(build) {
        build.onEnd((result) => {
          if (result.errors.length > 0) {
            return;
          }

          copyContent();
          console.log('[watch] @mosuk/nest.js-mcp rebuilt');
        });
      },
    },
  ],
});

await ctx.watch();
console.log('[watch] @mosuk/nest.js-mcp');
