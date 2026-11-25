import 'dotenv/config';
import path from 'node:path';
import pLimit from 'p-limit';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from '../lib/args.js';
import { getState, openDb, setState, upsertRecord } from '../lib/db.js';
import { errorDetails, readJson, writeAtomic, writeJson } from '../lib/files.js';
import { HttpClient } from '../lib/http.js';
import { registryEntrySchema, registryIndexSchema, registryItemSchema, safeItemPath, safeSegment, type RegistryEntry, type RegistryItem } from '../lib/schema.js';
import { itemRecord } from '../normalize/shadcn.js';

const PRIORITY = [
  '@coss','@kibo-ui','@reui','@diceui','@shadcn-table','@data-table-filters','@niko-table','@keyline-ui','@dashboardblocks','@dashboardcn','@minidev','@overtrue','@paceui','@billingsdk','@formcn','@formscn','@buzzform','@shadcnblocks','@shadcnuikit','@shadcn-space','@shadcn-studio',
  '@spell','@magicui','@aceternity','@react-bits','@animate-ui','@cult-ui','@kokonutui','@motion-primitives','@tailark','@smoothui','@eldoraui','@skiper-ui','@efferd','@01orbital','@000h-cojeev',
  '@ai-elements','@assistant-ui','@prompt-kit',
];
const args = parseArgs();
const db = openDb();
const http = new HttpClient({ refresh: args.refresh });
const started = new Date().toISOString();
const exists = async (file: string) => { try { await access(file); return true; } catch { return false; } };

function safeFilePath(itemDir: string, relative: string): string {
  const raw = relative.replaceAll('\\', '/').replace(/^\/+/, '');
  const normalized = path.posix.normalize(raw);
  // Alguns registries publicam arquivos fora da pasta do componente (ex.: ../../skills).
  // Preservamos o conteúdo, mas nunca deixamos o caminho escapar do item.
  const external = normalized.startsWith('../') || normalized.includes('/../');
  const stripped = normalized.replace(/^(\.\.\/)+/, '');
  if (!stripped || stripped === '.' || stripped.startsWith('../') || stripped.includes('/../')) throw new Error(`Caminho de arquivo inseguro: ${relative}`);
  const target = path.resolve(itemDir, external ? 'external' : 'files', stripped);
  const base = path.resolve(itemDir, external ? 'external' : 'files');
  if (!target.startsWith(`${base}${path.sep}`)) throw new Error(`Arquivo fora do item: ${relative}`);
  return target;
}

function itemUrls(registry: RegistryEntry, itemName: string): string[] {
  const encoded = itemName.split('/').map(encodeURIComponent).join('/');
  const withName = registry.url.replace('{name}', encoded);
  return withName.includes('{style}')
    ? ['new-york', 'default'].map(style => withName.replace('{style}', style))
    : [withName];
}

async function saveItem(registry: RegistryEntry, item: RegistryItem, payload: unknown, itemUrl: string, fromIndex: boolean) {
  const registryDir = path.join('data/library/components', safeSegment(registry.name));
  const itemDir = path.join(registryDir, safeItemPath(item.name));
  await mkdir(itemDir, { recursive: true });
  await writeJson(path.join(itemDir, 'item.json'), payload);
  for (const file of item.files ?? []) {
    if (typeof file.content !== 'string') continue;
    await writeAtomic(safeFilePath(itemDir, file.path), file.content);
  }
  const licenca = (db.prepare('SELECT licenca FROM records WHERE id=?').get(`comp/${safeSegment(registry.name)}/${safeItemPath(item.name)}`) as { licenca: string | null } | undefined)?.licenca ?? null;
  const record = itemRecord(registry, item, { complete: true, licenca, itemUrl });
  upsertRecord(db, record);
  await writeAtomic(path.join(itemDir, 'meta.yaml'), (await import('yaml')).stringify(record, { lineWidth: 0 }));
  setState(db, 'shadcn-items', `${registry.name}/${item.name}`, 'ok', null, { files: item.files?.length ?? 0, fromIndex });
}

async function main() {
  const raw = await readJson<unknown[]>('data/shadcn/registries.json');
  let registries = raw.map(v => registryEntrySchema.parse(v));
  if (args.registries?.length) registries = registries.filter(r => args.registries!.includes(r.name));
  registries.sort((a, b) => {
    const ai = PRIORITY.indexOf(a.name), bi = PRIORITY.indexOf(b.name);
    return (ai < 0 ? 1000 : ai) - (bi < 0 ? 1000 : bi) || (b.ranking?.itemCount ?? 0) - (a.ranking?.itemCount ?? 0);
  });
  if (args.limit) registries = registries.slice(0, args.limit);
  let total = 0, saved = 0, skipped = 0, failed = 0;
  const failures: unknown[] = [];
  for (const [registryIndex, registry] of registries.entries()) {
    const indexFile = path.join('data/library/components', safeSegment(registry.name), 'registry.index.json');
    if (!await exists(indexFile)) {
      failed++;
      failures.push({ registry: registry.name, message: 'Índice ausente; rode collect:shadcn-directory' });
      continue;
    }
    const parsed = registryIndexSchema.safeParse(await readJson(indexFile));
    if (!parsed.success) continue;
    const items = parsed.data.items;
    console.log(`REGISTRY [${registryIndex + 1}/${registries.length}] ${registry.name}: ${items.length} itens`);
    const limit = pLimit(args.concurrency ?? 16);
    let registryFailed = 0;
    await Promise.all(items.map(item => limit(async () => {
      total++;
      const key = `${registry.name}/${item.name}`;
      const itemDir = path.join('data/library/components', safeSegment(registry.name), safeItemPath(item.name));
      const metaFile = path.join(itemDir, 'meta.yaml');
      if (args.resume && await exists(metaFile)) { skipped++; return; }
      if (args.resume) {
        const previous = getState(db, 'shadcn-items', key);
        const status = previous?.erro ? (JSON.parse(previous.erro) as { status?: number }).status : undefined;
        if (status && [401, 402, 403, 404].includes(status)) { skipped++; return; }
      }
      try {
        const inline = (item.files ?? []).some(f => typeof f.content === 'string');
        let payload: unknown = item;
        let normalized = item;
        let itemUrl = itemUrls(registry, item.name)[0]!;
        if (!inline) {
          let rawItem: unknown = null;
          let lastError: unknown;
          for (const candidate of itemUrls(registry, item.name)) {
            try { itemUrl = candidate; rawItem = await http.json<unknown>(candidate); break; }
            catch (error) { lastError = error; }
          }
          if (rawItem === null) throw lastError;
          const result = registryItemSchema.safeParse(rawItem);
          if (!result.success) throw new Error(`Item fora do esquema: ${result.error.issues.slice(0, 2).map(i => i.message).join('; ')}`);
          normalized = result.data;
          payload = rawItem;
        }
        await saveItem(registry, normalized, payload, itemUrl, inline);
        saved++;
        if (saved % 250 === 0) console.log(`PROGRESSO salvos=${saved} cache=${skipped} falhas=${failed} atual=${key}`);
      } catch (error) {
        failed++; registryFailed++;
        const details = errorDetails(error);
        setState(db, 'shadcn-items', key, 'erro', details);
        if (failures.length < 20_000) failures.push({ item: key, ...details });
        if (registryFailed <= 3) console.error(`ERRO ${key}: ${details.message}`);
      }
    })));
    console.log(`FIM ${registry.name}: falhas=${registryFailed}`);
  }
  const report = { etapa: 3, inicio: started, fim: new Date().toISOString(), registries: registries.length, itens_tentados: total, salvos_nesta_execucao: saved, ja_existentes: skipped, falhas: failed, erros: failures };
  await writeJson('reports/etapa-3-shadcn-items.json', report);
  await writeFile('reports/etapa-3-shadcn-items.md', `# Etapa 3 — código dos componentes\n\n- Registries processados: ${registries.length}\n- Itens tentados: ${total}\n- Salvos nesta execução: ${saved}\n- Já existentes (retomada): ${skipped}\n- Falhas: ${failed}\n\nRelatório parcial se houver falhas ou registries não processados. Detalhes no JSON homônimo e em collection_state.\n`);
  console.log(JSON.stringify({ ...report, erros: `${failures.length} detalhados no JSON` }, null, 2));
}
main().finally(() => db.close());
