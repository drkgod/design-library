import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createDesignLibraryServer } from '../src/mcp/server.js';
import { DesignLibrary } from '../src/mcp/library.js';

let library: DesignLibrary;
let server: ReturnType<typeof createDesignLibraryServer>;
let client: Client;

beforeEach(async () => {
  library = new DesignLibrary();
  server = createDesignLibraryServer(library);
  client = new Client({ name: 'test-client', version: '1.0.0' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(b), client.connect(a)]);
});
afterEach(async () => { await client.close(); await server.close(); library.close(); });

async function call(name: string, args: Record<string, unknown>) {
  const result = await client.callTool({ name, arguments: args });
  const content = result.content as Array<{ type: string; text?: string }>;
  const text = content.find(c => c.type === 'text');
  if (!text?.text || result.isError) throw new Error(JSON.stringify(result));
  return JSON.parse(text.text);
}

describe('Design Library MCP', () => {
  it('anuncia as oito ferramentas e o recurso', async () => {
    const tools = await client.listTools();
    expect(tools.tools.map(t => t.name).sort()).toEqual(['compose_ui_kit','get_component','get_install_recipe','get_reference','get_rule','get_style','library_stats','search_design']);
    const resources = await client.listResources();
    expect(resources.resources.some(r => r.uri === 'design-library://report')).toBe(true);
  });
  it('valida integridade e buscas', async () => {
    const stats = await call('library_stats', {});
    expect(stats.integrity.integrity_check).toBe('ok');
    for (const query of ['data table filtros', 'pricing', 'dashboard kpi', 'login']) {
      const result = await call('search_design', { query, limit: 3 });
      expect(result.results.length).toBeGreaterThan(0);
    }
  });
  it('entrega código real e receita', async () => {
    const component = await call('get_component', { id: 'comp/magicui/magic-card' });
    expect(component.record.disponivel).toBe(true);
    expect(component.files.some((f: { path: string }) => f.path.endsWith('.tsx'))).toBe(true);
    const recipe = await call('get_install_recipe', { id: 'comp/magicui/magic-card' });
    expect(recipe.arquivos.length).toBeGreaterThan(0);
  });
  it('compõe um kit de CRM completo', async () => {
    const kit = await call('compose_ui_kit', { intent: 'CRM com filtros, KPIs e login', mode: 'operate', limit: 8 });
    expect(kit.pieces).toHaveLength(8);
    expect(kit.missing_roles).toEqual([]);
    expect(kit.offline).toBe(true);
  });
  it('rejeita entrada inválida e registro inexistente', async () => {
    await expect(call('get_component', { id: 'comp/magicui/magic-card', max_bytes: 1 })).rejects.toThrow();
    await expect(call('get_component', { id: 'comp/nao-existe' })).rejects.toThrow();
  });
});
