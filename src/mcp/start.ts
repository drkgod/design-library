import 'dotenv/config';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createDesignLibraryServer } from './server.js';

const server = createDesignLibraryServer();
await server.connect(new StdioServerTransport());
console.error('[design-library] MCP stdio pronto; acervo local, somente leitura.');
