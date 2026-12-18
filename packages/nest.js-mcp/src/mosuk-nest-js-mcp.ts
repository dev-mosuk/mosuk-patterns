import { runStdioMcp } from './lib/index.js';
import { createNestJsMcpServer } from './create-server.js';

runStdioMcp(createNestJsMcpServer).catch((error) => {
  console.error(error);
  process.exit(1);
});
