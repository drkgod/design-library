import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import type { LibraryRecord } from './schema.js';

export function openDb(file = path.resolve(process.env.DESIGN_LIBRARY_DATA_DIR ?? 'data', 'library.db')): Database.Database {
  mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma('journal_mode = WAL');
  db.pragma('synchronous = NORMAL');
  db.pragma('foreign_keys = ON');
  db.exec(`
    CREATE TABLE IF NOT EXISTS records (
      id TEXT PRIMARY KEY,
      nome TEXT NOT NULL,
      descricao TEXT,
      tipo TEXT NOT NULL,
      fonte TEXT NOT NULL,
      url_origem TEXT,
      licenca TEXT,
      data_coleta TEXT NOT NULL,
      modo TEXT,
      tags TEXT NOT NULL DEFAULT '[]',
      quando_usar TEXT,
      framework TEXT,
      dependencias TEXT NOT NULL DEFAULT '[]',
      preview TEXT,
      conteudo_path TEXT,
      ponteiro TEXT,
      camada TEXT,
      status_coleta TEXT NOT NULL DEFAULT 'completo',
      detalhes TEXT NOT NULL DEFAULT '{}'
    );
    CREATE INDEX IF NOT EXISTS records_tipo_idx ON records(tipo);
    CREATE INDEX IF NOT EXISTS records_fonte_idx ON records(fonte);
    CREATE INDEX IF NOT EXISTS records_modo_idx ON records(modo);
    CREATE VIRTUAL TABLE IF NOT EXISTS records_fts USING fts5(
      nome, descricao, tags, quando_usar, id UNINDEXED, content='records', content_rowid='rowid',
      tokenize='unicode61 remove_diacritics 2'
    );
    CREATE TRIGGER IF NOT EXISTS records_ai AFTER INSERT ON records BEGIN
      INSERT INTO records_fts(rowid, nome, descricao, tags, quando_usar, id)
      VALUES (new.rowid, new.nome, new.descricao, new.tags, new.quando_usar, new.id);
    END;
    CREATE TRIGGER IF NOT EXISTS records_ad AFTER DELETE ON records BEGIN
      INSERT INTO records_fts(records_fts, rowid, nome, descricao, tags, quando_usar, id)
      VALUES ('delete', old.rowid, old.nome, old.descricao, old.tags, old.quando_usar, old.id);
    END;
    CREATE TRIGGER IF NOT EXISTS records_au AFTER UPDATE ON records BEGIN
      INSERT INTO records_fts(records_fts, rowid, nome, descricao, tags, quando_usar, id)
      VALUES ('delete', old.rowid, old.nome, old.descricao, old.tags, old.quando_usar, old.id);
      INSERT INTO records_fts(rowid, nome, descricao, tags, quando_usar, id)
      VALUES (new.rowid, new.nome, new.descricao, new.tags, new.quando_usar, new.id);
    END;
    CREATE TABLE IF NOT EXISTS collection_state (
      colecao TEXT NOT NULL,
      chave TEXT NOT NULL,
      estado TEXT NOT NULL,
      erro TEXT,
      atualizado_em TEXT NOT NULL,
      detalhes TEXT NOT NULL DEFAULT '{}',
      PRIMARY KEY (colecao, chave)
    );
  `);
  return db;
}

export function upsertRecord(db: Database.Database, r: LibraryRecord): void {
  db.prepare(`INSERT INTO records (
    id,nome,descricao,tipo,fonte,url_origem,licenca,data_coleta,modo,tags,quando_usar,
    framework,dependencias,preview,conteudo_path,ponteiro,camada,status_coleta,detalhes
  ) VALUES (
    @id,@nome,@descricao,@tipo,@fonte,@url_origem,@licenca,@data_coleta,@modo,@tags,@quando_usar,
    @framework,@dependencias,@preview,@conteudo_path,@ponteiro,@camada,@status_coleta,@detalhes
  ) ON CONFLICT(id) DO UPDATE SET
    nome=excluded.nome,descricao=excluded.descricao,tipo=excluded.tipo,fonte=excluded.fonte,
    url_origem=excluded.url_origem,licenca=excluded.licenca,data_coleta=excluded.data_coleta,
    modo=excluded.modo,tags=excluded.tags,quando_usar=excluded.quando_usar,framework=excluded.framework,
    dependencias=excluded.dependencias,preview=excluded.preview,conteudo_path=excluded.conteudo_path,
    ponteiro=excluded.ponteiro,camada=excluded.camada,status_coleta=excluded.status_coleta,detalhes=excluded.detalhes
  `).run({ ...r, tags: JSON.stringify(r.tags), dependencias: JSON.stringify(r.dependencias), detalhes: JSON.stringify(r.detalhes) });
}

export function upsertRecords(db: Database.Database, records: LibraryRecord[]): void {
  db.transaction((items: LibraryRecord[]) => { for (const r of items) upsertRecord(db, r); })(records);
}

export function setState(db: Database.Database, colecao: string, chave: string, estado: string, erro: unknown = null, detalhes: unknown = {}): void {
  db.prepare(`INSERT INTO collection_state(colecao,chave,estado,erro,atualizado_em,detalhes)
    VALUES (?,?,?,?,?,?) ON CONFLICT(colecao,chave) DO UPDATE SET estado=excluded.estado,erro=excluded.erro,atualizado_em=excluded.atualizado_em,detalhes=excluded.detalhes`)
    .run(colecao, chave, estado, erro ? JSON.stringify(erro) : null, new Date().toISOString(), JSON.stringify(detalhes));
}

export function getState(db: Database.Database, colecao: string, chave: string): { estado: string; erro: string | null } | undefined {
  return db.prepare('SELECT estado,erro FROM collection_state WHERE colecao=? AND chave=?').get(colecao, chave) as { estado: string; erro: string | null } | undefined;
}

const SEARCH_SYNONYMS: Record<string, string[]> = {
  filtro: ['filter', 'filters', 'filtering'], filtros: ['filter', 'filters', 'filtering'],
  tabela: ['table', 'data-table'], tabelas: ['table', 'data-table'],
  formulário: ['form'], formulario: ['form'], formulários: ['form'], formularios: ['form'],
  gráfico: ['chart'], grafico: ['chart'], gráficos: ['charts'], graficos: ['charts'],
  painel: ['dashboard'], preço: ['pricing'], preços: ['pricing'], preco: ['pricing'], precos: ['pricing'],
  botão: ['button'], botao: ['button'], botões: ['buttons'], botoes: ['buttons'],
  ícone: ['icon'], icone: ['icon'], ícones: ['icons'], icones: ['icons'],
  carregamento: ['loading'], entrar: ['login', 'sign-in'], cadastro: ['signup', 'sign-up', 'register'],
};

export function ftsQuery(input: string): string {
  const terms = input.normalize('NFC').match(/[\p{L}\p{N}_-]+/gu) ?? [];
  return terms.map(t => {
    const alternatives = [t, ...(SEARCH_SYNONYMS[t.toLocaleLowerCase('pt-BR')] ?? [])];
    return `(${alternatives.map(v => `"${v.replaceAll('"', '""')}"*`).join(' OR ')})`;
  }).join(' AND ');
}
