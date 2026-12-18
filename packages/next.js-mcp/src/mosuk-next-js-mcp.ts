import { runStdioMcp } from './lib/index.js';
import { createNextJsMcpServer } from './create-server.js';

runStdioMcp(createNextJsMcpServer).catch((error) => {
  console.error(error);
  process.exit(1);
});
