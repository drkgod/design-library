import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createServer, type Server } from 'node:http';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { HttpClient, HttpError } from '../src/lib/http.js';

let server: Server;
let url: string;
let cacheDir: string;
let hits: Record<string, number>;

beforeEach(async () => {
  hits = {};
  cacheDir = await mkdtemp(path.join(tmpdir(), 'design-lib-http-'));
  server = createServer((req, res) => {
    const route = req.url ?? '/';
    hits[route] = (hits[route] ?? 0) + 1;
    if (route === '/retry') {
      if (hits[route]! < 3) { res.writeHead(500); res.end('falha'); return; }
      res.end('conseguiu'); return;
    }
    if (route === '/429') { res.writeHead(429, { 'Retry-After': '0' }); res.end('limite'); return; }
    if (route === '/json') { res.setHeader('content-type', 'application/json'); res.end('{"ok":true}'); return; }
    res.end('conteúdo');
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  if (!address || typeof address === 'string') throw new Error('sem porta');
  url = `http://127.0.0.1:${address.port}`;
});
afterEach(async () => {
  await new Promise<void>((resolve, reject) => server.close(e => e ? reject(e) : resolve()));
  await rm(cacheDir, { recursive: true, force: true });
});

describe('HTTP com cache e retry', () => {
  it('busca uma vez e reutiliza o cache', async () => {
    const http = new HttpClient({ cacheDir });
    expect(await http.text(`${url}/a`)).toBe('conteúdo');
    expect((await http.fetch(`${url}/a`)).fromCache).toBe(true);
    expect(hits['/a']).toBe(1);
  });
  it('tenta de novo em 500 e persiste a resposta', async () => {
    const http = new HttpClient({ cacheDir, retries: 3 });
    expect(await http.text(`${url}/retry`)).toBe('conseguiu');
    expect(hits['/retry']).toBe(3);
  });
  it('não esconde 429', async () => {
    const http = new HttpClient({ cacheDir, retries: 1 });
    await expect(http.text(`${url}/429`)).rejects.toBeInstanceOf(HttpError);
  });
  it('faz parse de JSON', async () => {
    const http = new HttpClient({ cacheDir });
    expect(await http.json(`${url}/json`)).toEqual({ ok: true });
    expect(JSON.parse(await readFile((http as unknown as { paths: (u: string) => { meta: string } }).paths(`${url}/json`).meta, 'utf8')).status).toBe(200);
  });
});
