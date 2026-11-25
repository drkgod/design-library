import 'dotenv/config';
import pLimit from 'p-limit';
import path from 'node:path';
import { mkdir, writeFile } from 'node:fs/promises';
import { parseArgs } from '../lib/args.js';
import { openDb, setState, upsertRecords } from '../lib/db.js';
import { errorDetails, readJson, writeJson } from '../lib/files.js';
import { HttpClient } from '../lib/http.js';
import { registryEntrySchema, registryIndexSchema, safeSegment, type RegistryEntry, type LibraryRecord } from '../lib/schema.js';
import { itemRecord } from '../normalize/shadcn.js';

const DIRECTORY_URL = 'https://ui.shadcn.com/r/registries.json';
const args = parseArgs();
const db = openDb();
const http = new HttpClient({ refresh: args.refresh });
const started = new Date().toISOString();

async function licenseFromGitHub(registry: RegistryEntry): Promise<string | null> {
  const candidates = [registry.homepage, registry.url].filter((v): v is string => Boolean(v));
  const repo = candidates.map(v => v.match(/github\.com\/([^/]+)\/([^/#?]+)/i)).find(Boolean);
  if (!repo) return null;
  const owner = repo[1]!, name = repo[2]!.replace(/\.git$/, '');
  const headers: Record<string, string> = process.env.GITHUB_TOKEN ? { authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
  try {
    const data = await http.json<{ license?: { spdx_id?: string } | null }>(`https://api.github.com/repos/${owner}/${name}`, { headers });
    return data.license?.spdx_id && data.license.spdx_id !== 'NOASSERTION' ? data.license.spdx_id : null;
  } catch { return null; }
}

async function main() {
  const raw = await http.json<unknown>(DIRECTORY_URL);
  if (!Array.isArray(raw)) throw new Error('registries.json não é uma lista');
  let registries = raw.map(v => registryEntrySchema.parse(v));
  if (args.registries?.length) registries = registries.filter(r => args.registries!.includes(r.name));
  registries = registries.filter(r => r.health?.status !== 'unavailable');
  if (args.limit) registries = registries.slice(0, args.limit);
  await mkdir('data/library/components', { recursive: true });
  await writeJson('data/shadcn/registries.json', raw);
  const limit = pLimit(args.concurrency ?? 12);
  let done = 0, recordsTotal = 0;
  const failures: unknown[] = [];
  await Promise.all(registries.map(registry => limit(async () => {
    const key = registry.name;
    try {
      const candidates = registry.url.includes('{style}')
        ? ['new-york', 'default'].map(style => registry.url.replace('{style}', style).replace('{name}', 'registry'))
        : [registry.url.replace('{name}', 'registry')];
      let indexRaw: unknown = null;
      let indexUrl = candidates[0]!;
      let lastError: unknown;
      for (const candidate of candidates) {
        try { indexUrl = candidate; indexRaw = await http.json<unknown>(candidate); break; }
        catch (error) { lastError = error; }
      }
      if (indexRaw === null) throw lastError;
      const parsed = registryIndexSchema.safeParse(indexRaw);
      if (!parsed.success) throw new Error(`Índice fora do esquema: ${parsed.error.issues.slice(0, 3).map(i => i.message).join('; ')}`);
      const index = parsed.data;
      const licenca = await licenseFromGitHub(registry);
      const dir = path.join('data/library/components', safeSegment(registry.name));
      await writeJson(path.join(dir, 'registry.index.json'), indexRaw);
      const records: LibraryRecord[] = index.items.map(item => itemRecord(registry, item, {
        complete: (item.files?.some(f => typeof f.content === 'string') ?? false),
        licenca,
        itemUrl: registry.url.replace('{name}', encodeURIComponent(item.name)),
      }));
      upsertRecords(db, records);
      setState(db, 'shadcn-directory', key, 'ok', null, { items: records.length, indexUrl, licenca });
      recordsTotal += records.length;
      done++;
      console.log(`[${done}/${registries.length}] ${key}: ${records.length} itens`);
    } catch (error) {
      const details = errorDetails(error);
      setState(db, 'shadcn-directory', key, 'erro', details);
      failures.push({ registry: key, ...details });
      console.error(`ERRO ${key}: ${details.message}`);
    }
  })));
  const report = { etapa: 2, inicio: started, fim: new Date().toISOString(), diretorio_total: raw.length, processados: registries.length, sucesso: done, falhas: failures.length, itens_indexados: recordsTotal, erros: failures };
  await writeJson('reports/etapa-2-shadcn-directory.json', report);
  await writeFile('reports/etapa-2-shadcn-directory.md', `# Etapa 2 — diretório shadcn\n\n- Registries no diretório: ${raw.length}\n- Processados nesta execução: ${registries.length}\n- Índices válidos: ${done}\n- Falhas: ${failures.length}\n- Itens indexados nesta execução: ${recordsTotal}\n\nOs erros detalhados estão no JSON homônimo. Itens marcados como indisponíveis pelo diretório foram pulados.\n`);
  console.log(JSON.stringify(report, null, 2));
  if (done === 0 && registries.length > 0) process.exitCode = 1;
}
main().finally(() => db.close());
