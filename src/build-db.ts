import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'yaml';
import { openDb, upsertRecord } from './lib/db.js';
import { recordSchema, type LibraryRecord } from './lib/schema.js';
import { writeJson } from './lib/files.js';

async function metaFiles(dir: string): Promise<string[]> {
  const out: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await metaFiles(file));
    else if (entry.isFile() && entry.name === 'meta.yaml') out.push(file);
  }
  return out;
}

const db = openDb();
const invalid: unknown[] = [];
let valid = 0;
try {
  const files = await metaFiles(path.resolve('data/library'));
  for (const file of files) {
    try {
      const raw = parse(await readFile(file, 'utf8')) as unknown;
      const parsed = recordSchema.safeParse(raw);
      if (!parsed.success) {
        invalid.push({ file, errors: parsed.error.issues });
        continue;
      }
      upsertRecord(db, parsed.data as LibraryRecord);
      valid++;
    } catch (error) { invalid.push({ file, error: (error as Error).message }); }
  }
  db.exec("INSERT INTO records_fts(records_fts) VALUES('rebuild')");
  await writeJson('reports/etapa-9-build-db.json', { registros_lidos: files.length, registros_validos_upsert: valid, invalidos: invalid.length, erros: invalid });
  console.log(JSON.stringify({ arquivos_meta: files.length, validos: valid, invalidos: invalid.length }, null, 2));
} finally { db.close(); }
