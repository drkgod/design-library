import 'dotenv/config';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createDesignLibraryServer } from './server.js';
import { DesignLibrary } from './library.js';

const library = new DesignLibrary();
const server = createDesignLibraryServer(library);
const client = new Client({ name: 'design-library-doctor', version: '1.0.0' });
const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair();
await Promise.all([server.connect(serverTransport), client.connect(clientTransport)]);
const tools = await client.listTools();
const required = ['library_stats', 'search_design', 'get_component', 'get_style', 'get_rule', 'get_reference', 'get_install_recipe', 'compose_ui_kit'];
for (const name of required) {
  if (!tools.tools.some(t => t.name === name)) throw new Error(`Ferramenta ausente: ${name}`);
}
const call = async (name: string, args: Record<string, unknown>) => {
  const result = await client.callTool({ name, arguments: args });
  const content = result.content as Array<{ type: string; text?: string }>;
  const text = content.find(c => c.type === 'text' && typeof c.text === 'string');
  if (!text?.text || result.isError) throw new Error(`Falha em ${name}: ${JSON.stringify(result)}`);
  return JSON.parse(text.text);
};
const stats = await call('library_stats', {});
if (stats.integrity.integrity_check !== 'ok') throw new Error(`SQLite inválido: ${JSON.stringify(stats.integrity)}`);
const searches: Record<string, number> = {};
for (const query of ['data table filtros', 'pricing', 'dashboard kpi', 'login']) {
  const result = await call('search_design', { query, limit: 3 });
  if (!result.results.length) throw new Error(`Busca vazia: ${query}`);
  searches[query] = result.total;
}
const component = await call('get_component', { id: 'comp/magicui/magic-card' });
if (!component.record.disponivel || !component.files.length) throw new Error('Componente real não foi entregue.');
const recipe = await call('get_install_recipe', { id: 'comp/magicui/magic-card' });
if (!recipe.arquivos.length) throw new Error('Receita sem arquivos.');
const kit = await call('compose_ui_kit', { intent: 'CRM de vendas com lista, filtros, KPIs e login', mode: 'operate', limit: 8 });
if (!kit.pieces.length) throw new Error('Kit vazio.');
console.log(JSON.stringify({
  ok: true,
  transport: 'in-memory MCP protocol',
  tools: tools.tools.map(t => t.name),
  integrity: stats.integrity,
  records: stats.records,
  componentes_confirmados: stats.componentes_com_codigo_confirmado,
  searches,
  component_files: component.files.map((f: { path: string }) => f.path),
  kit_pieces: kit.pieces.length,
  kit_missing_roles: kit.missing_roles,
}, null, 2));
await client.close();
await server.close();
library.close();
