import 'dotenv/config';
import { createServer, IncomingMessage, ServerResponse } from 'node:http';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { createDesignLibraryServer } from './server.js';

const host = process.env.MCP_HOST ?? '127.0.0.1';
const port = Number(process.env.MCP_PORT ?? 8787);
const token = process.env.MCP_AUTH_TOKEN;
if (!token || token.length < 24) throw new Error('MCP_AUTH_TOKEN precisa ter pelo menos 24 caracteres para HTTP.');
if (host !== '127.0.0.1' && host !== 'localhost' && process.env.MCP_ALLOW_REMOTE !== 'true') {
  throw new Error('HTTP remoto exige MCP_ALLOW_REMOTE=true e uma rede privada. Não exponha diretamente na internet.');
}

function authorized(req: IncomingMessage) {
  const header = req.headers.authorization ?? '';
  const expected = `Bearer ${token}`;
  const actual = Buffer.from(header);
  const wanted = Buffer.from(expected);
  return actual.length === wanted.length && timingSafeEqual(actual, wanted);
}

const server = createServer(async (req: IncomingMessage, res: ServerResponse) => {
  if (req.url === '/health' && req.method === 'GET') {
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ ok: true, name: 'design-library', offline: true }));
    return;
  }
  if (req.url !== '/mcp' || req.method !== 'POST') {
    res.writeHead(404); res.end('Not found'); return;
  }
  if (!authorized(req)) {
    res.writeHead(401, { 'content-type': 'application/json' });
    res.end(JSON.stringify({ error: 'unauthorized' })); return;
  }
  const mcp = createDesignLibraryServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  try {
    await mcp.connect(transport);
    await transport.handleRequest(req, res);
  } catch (error) {
    console.error('[design-library] erro HTTP', error);
    if (!res.headersSent) { res.writeHead(500, { 'content-type': 'application/json' }); res.end(JSON.stringify({ error: 'internal_error' })); }
  } finally {
    res.on('close', () => { void transport.close(); void mcp.close(); });
  }
});
server.listen(port, host, () => console.error(`[design-library] MCP HTTP privado em http://${host}:${port}/mcp`));
