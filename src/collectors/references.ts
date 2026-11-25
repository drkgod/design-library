import 'dotenv/config';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse, stringify } from 'yaml';
import { openDb, upsertRecord } from '../lib/db.js';
import { recordSchema, safeSegment, type LibraryRecord } from '../lib/schema.js';
import { writeJson } from '../lib/files.js';

interface Source { id: string; nome?: string; name?: string; camada?: number | string; url: string; metodo?: string; method?: string; descricao?: string; description?: string; license_declared?: string | null }
const raw = parse(await readFile('sources/sources.yaml', 'utf8')) as Source[] | { sources?: Source[]; fontes?: Source[] };
const sources = Array.isArray(raw) ? raw : raw.sources ?? raw.fontes ?? [];
const db = openDb();
let count = 0;
for (const source of sources) {
  if (source.metodo === 'shadcn-registry' || source.method === 'shadcn-registry') continue;
  const name = source.nome ?? source.name ?? source.id;
  const id = safeSegment(source.id);
  const dir = path.join('data/library/references', id);
  await mkdir(dir, { recursive: true });
  const record = recordSchema.parse({
    id: `ref/${id}`, nome: name, descricao: source.descricao ?? source.description ?? null,
    tipo: source.metodo === 'mcp' || source.method === 'mcp' ? 'ferramenta' : 'referencia', fonte: source.id,
    url_origem: source.url, licenca: source.license_declared ?? null, data_coleta: new Date().toISOString().slice(0, 10),
    tags: [String(source.camada ?? ''), source.metodo ?? source.method ?? 'manual'].filter(Boolean),
    conteudo_path: dir, ponteiro: source.url, camada: String(source.camada ?? ''), status_coleta: 'referencia',
    detalhes: { metodo: source.metodo ?? source.method ?? 'manual', acesso: 'consultar fonte; conteúdo não capturado por este coletor' },
  }) as LibraryRecord;
  upsertRecord(db, record);
  await writeFile(path.join(dir, 'meta.yaml'), stringify(record, { lineWidth: 0 }));
  count++;
}
const configs = {
  claude: {
    shadcn: 'npx shadcn@latest mcp init --client claude',
    mobbin: 'claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp --header "Authorization: Bearer ${MOBBIN_TOKEN}"',
    refero: 'claude mcp add refero --scope user --transport http https://api.refero.design/mcp --header "Authorization: Bearer ${REFERO_TOKEN}"',
    betterDesign: 'npx better-design', dembrandt: 'npx -y dembrandt mcp', playwright: 'npx @playwright/mcp@latest',
  },
  cursor: { mobbin: { type: 'http', url: 'https://api.mobbin.com/mcp', headers: { Authorization: 'Bearer ${MOBBIN_TOKEN}' } }, refero: { type: 'http', url: 'https://api.refero.design/mcp', headers: { Authorization: 'Bearer ${REFERO_TOKEN}' } }, dembrandt: { command: 'npx', args: ['-y', 'dembrandt', 'mcp'] }, playwright: { command: 'npx', args: ['@playwright/mcp@latest'] } },
  codex: { note: 'Preencher tokens no ambiente; não gravar segredos neste arquivo.', dembrandt: { command: 'npx', args: ['-y', 'dembrandt', 'mcp'] }, playwright: { command: 'npx', args: ['@playwright/mcp@latest'] } },
};
await mkdir('mcp', { recursive: true });
await writeJson('mcp/servers.json', configs);
await writeFile('mcp/README.md', '# MCPs oficiais\n\nEstas são configuras de apoio, não um servidor MCP próprio. Preencha `.env` a partir de `.env.example`. Mobbin e Refero exigem plano/token; não há bypass nem conteúdo pago no acervo. `servers.json` traz comandos para Claude Code e configurações-base para Cursor e Codex.\n');
await writeJson('reports/etapa-8-referencias.json', { referencias: count, mcps: Object.keys(configs.claude) });
console.log(`${count} referências cadastradas`);
db.close();
