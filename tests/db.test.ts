import { afterEach, describe, expect, it } from 'vitest';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { ftsQuery, openDb, upsertRecord } from '../src/lib/db.js';
import { recordSchema } from '../src/lib/schema.js';

let dirs: string[] = [];
afterEach(async () => { for (const d of dirs) await rm(d, { recursive: true, force: true }); dirs = []; });

describe('SQLite + FTS5', () => {
  it('grava, atualiza e pesquisa com prefixo', async () => {
    const dir = await mkdtemp(path.join(tmpdir(), 'design-lib-db-')); dirs.push(dir);
    const db = openDb(path.join(dir, 'test.db'));
    const r = recordSchema.parse({ id: 'comp/x/table', nome: 'Data table', descricao: 'Tabela com filtros facetados', tipo: 'componente', fonte: '@x', data_coleta: '2026-11-25', tags: ['tabela', 'filtro'], conteudo_path: 'data/library/components/x/table' });
    upsertRecord(db, r);
    expect(db.prepare('SELECT count(*) n FROM records').get()).toEqual({ n: 1 });
    expect(db.prepare('SELECT id FROM records_fts WHERE records_fts MATCH ?').get(ftsQuery('data filtros'))).toEqual({ id: 'comp/x/table' });
    upsertRecord(db, { ...r, descricao: 'Atualizada' });
    expect(db.prepare('SELECT count(*) n FROM records_fts').get()).toEqual({ n: 1 });
    expect(db.prepare('SELECT descricao FROM records').get()).toEqual({ descricao: 'Atualizada' });
    db.close();
  });
});
