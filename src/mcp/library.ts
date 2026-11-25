import Database from 'better-sqlite3';
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { z } from 'zod';
import { ftsQuery } from '../lib/db.js';

export const TIPOS = ['estilo', 'componente', 'bloco', 'tela', 'regra', 'referencia', 'ferramenta'] as const;
export const MODOS = ['operate', 'persuade', 'read', 'experience'] as const;

export const searchInputSchema = z.object({
  query: z.string().min(1).max(300).describe('Intenção ou termos de busca, em português ou inglês.'),
  tipo: z.enum(TIPOS).optional(),
  fonte: z.string().max(150).optional(),
  modo: z.enum(MODOS).optional(),
  framework: z.string().max(100).optional(),
  somente_com_codigo: z.boolean().default(true),
  limit: z.number().int().min(1).max(50).default(10),
  offset: z.number().int().min(0).max(100000).default(0),
});
export const idInputSchema = z.object({ id: z.string().min(1).max(500) });
export const composeInputSchema = z.object({
  intent: z.string().min(3).max(1000),
  mode: z.enum(MODOS).optional(),
  style_id: z.string().max(500).optional(),
  framework: z.string().max(100).default('react-tailwind-shadcn'),
  limit: z.number().int().min(3).max(20).default(10),
});

export type SearchInput = z.infer<typeof searchInputSchema>;
export type ComposeInput = z.infer<typeof composeInputSchema>;
export type RecordRow = {
  id: string; nome: string; descricao: string | null; tipo: string; fonte: string;
  url_origem: string | null; licenca: string | null; data_coleta: string; modo: string | null;
  tags: string; quando_usar: string | null; framework: string | null; dependencias: string;
  preview: string | null; conteudo_path: string | null; ponteiro: string | null;
  camada: string | null; status_coleta: string; detalhes: string;
};

export interface LibraryFile { path: string; content: string; bytes: number }
export type PublicRecord = Omit<RecordRow, 'tags' | 'dependencias' | 'detalhes'> & {
  tags: string[];
  dependencias: string[];
  detalhes: Record<string, unknown>;
};
export interface ComponentResult {
  record: PublicRecord & { disponivel: boolean };
  files: LibraryFile[];
  truncated: boolean;
}

function parseJson<T>(value: string, fallback: T): T {
  try { return JSON.parse(value) as T; } catch { return fallback; }
}

export function publicRecord(row: RecordRow) {
  return {
    ...row,
    tags: parseJson<string[]>(row.tags, []),
    dependencias: parseJson<string[]>(row.dependencias, []),
    detalhes: parseJson<Record<string, unknown>>(row.detalhes, {}),
  };
}

export class DesignLibrary {
  readonly root: string;
  readonly dbFile: string;
  private readonly allowedRoots: string[];
  private db: Database.Database;

  constructor(dataDir = process.env.DESIGN_LIBRARY_DATA_DIR ?? 'data') {
    const configuredRoot = realpathSync(path.resolve(dataDir));
    const libraryLink = path.join(configuredRoot, 'library');
    this.root = existsSync(libraryLink) && statSync(libraryLink).isDirectory() ? realpathSync(libraryLink) : configuredRoot;
    this.dbFile = path.join(configuredRoot, 'library.db');
    const aggregatorRoot = path.resolve(configuredRoot, '..', 'work', 'design-library', 'registrydirectory-complete');
    this.allowedRoots = [this.root];
    if (existsSync(aggregatorRoot)) this.allowedRoots.push(realpathSync(aggregatorRoot));
    const workspaceAggregator = path.resolve(process.cwd(), '..', 'work', 'design-library', 'registrydirectory-complete');
    if (existsSync(workspaceAggregator) && !this.allowedRoots.includes(realpathSync(workspaceAggregator))) this.allowedRoots.push(realpathSync(workspaceAggregator));
    if (!existsSync(this.dbFile)) throw new Error(`Banco não encontrado: ${this.dbFile}`);
    this.db = new Database(this.dbFile, { readonly: true, fileMustExist: true });
    this.db.pragma('query_only = ON');
    this.db.pragma('busy_timeout = 5000');
  }

  close() { this.db.close(); }

  integrity() {
    return this.db.prepare('PRAGMA integrity_check').get() as { integrity_check: string };
  }

  stats() {
    const one = (sql: string) => (this.db.prepare(sql).get() as { n: number }).n;
    const dbHash = createHash('sha256').update(readFileSync(this.dbFile)).digest('hex');
    return {
      snapshot: path.basename(this.root),
      data_dir: this.root,
      sqlite_sha256: dbHash,
      integrity: this.integrity(),
      records: one('SELECT count(*) n FROM records'),
      componentes_com_codigo_confirmado: one("SELECT count(*) n FROM collection_state WHERE colecao='shadcn-items' AND estado='ok'"),
      indices_validos: one("SELECT count(*) n FROM collection_state WHERE colecao='shadcn-directory' AND estado='ok'"),
      falhas_itens: one("SELECT count(*) n FROM collection_state WHERE colecao='shadcn-items' AND estado='erro'"),
      por_tipo: this.db.prepare('SELECT tipo,count(*) n FROM records GROUP BY tipo ORDER BY tipo').all(),
      por_modo: this.db.prepare('SELECT modo,count(*) n FROM records GROUP BY modo ORDER BY modo').all(),
      offline: true,
      limites: [
        'O acervo é um subconjunto verificável, não os 158.618 itens anunciados pelo diretório.',
        'Licença é metadado; revise antes de redistribuir ou entregar trabalho derivado.',
        'Referências de marca servem para estudo, não para entregar a identidade de terceiros a cliente.',
      ],
    };
  }

  search(input: SearchInput) {
    const args = searchInputSchema.parse(input);
    const conditions: string[] = [];
    const params: unknown[] = [];
    if (args.somente_com_codigo) {
      conditions.push("(r.id IN (SELECT 'comp/' || substr(cs.chave,2) FROM collection_state cs WHERE cs.colecao='shadcn-items' AND cs.estado='ok') OR r.tipo IN ('estilo','regra','referencia','ferramenta'))");
    }
    if (args.tipo) { conditions.push('r.tipo = ?'); params.push(args.tipo); }
    if (args.fonte) { conditions.push('r.fonte = ?'); params.push(args.fonte); }
    if (args.modo) { conditions.push('r.modo = ?'); params.push(args.modo); }
    if (args.framework) { conditions.push('r.framework = ?'); params.push(args.framework); }
    const match = ftsQuery(args.query);
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const matchParams = match ? [match, ...params] : params;
    const matchWhere = match ? `WHERE records_fts MATCH ?${conditions.length ? ` AND ${conditions.join(' AND ')}` : ''}` : where;
    const total = match
      ? (this.db.prepare(`SELECT count(*) n FROM records_fts JOIN records r ON r.rowid=records_fts.rowid ${matchWhere}`).get(...matchParams) as { n: number }).n
      : (this.db.prepare(`SELECT count(*) n FROM records r ${where}`).get(...params) as { n: number }).n;
    const rows = match
      ? this.db.prepare(`SELECT r.*, bm25(records_fts) AS rank FROM records_fts JOIN records r ON r.rowid=records_fts.rowid ${matchWhere} ORDER BY rank LIMIT ? OFFSET ?`).all(...matchParams, args.limit, args.offset) as RecordRow[]
      : this.db.prepare(`SELECT r.*, 0 AS rank FROM records r ${where} ORDER BY r.nome LIMIT ? OFFSET ?`).all(...params, args.limit, args.offset) as RecordRow[];
    return { query: args.query, total, offset: args.offset, limit: args.limit, results: rows.map(publicRecord) };
  }

  getRecord(id: string): RecordRow {
    const parsed = idInputSchema.parse({ id });
    const row = this.db.prepare('SELECT * FROM records WHERE id = ?').get(parsed.id) as RecordRow | undefined;
    if (!row) throw new Error(`Registro não encontrado: ${parsed.id}`);
    return row;
  }

  private safeDirectory(relative: string | null): string {
    if (!relative) throw new Error('Registro não possui conteúdo local.');
    const normalized = relative.replaceAll('\\', '/').replace(/^\/+/, '');
    const withoutData = normalized === 'data' ? '' : normalized.startsWith('data/library/') ? normalized.slice('data/library/'.length) : normalized.startsWith('data/') ? normalized.slice(5) : normalized;
    const candidate = path.resolve(this.root, withoutData);
    const isAllowed = (value: string) => this.allowedRoots.some(root => value === root || value.startsWith(`${root}${path.sep}`));
    if (!isAllowed(candidate)) throw new Error('Caminho fora do acervo.');
    const real = realpathSync(candidate);
    if (!isAllowed(real)) throw new Error('Symlink para fora do acervo.');
    if (!statSync(real).isDirectory()) throw new Error('Conteúdo não é diretório.');
    return real;
  }

  private async readFiles(directory: string, maxBytes = 600_000): Promise<{ files: LibraryFile[]; truncated: boolean }> {
    const files: LibraryFile[] = [];
    let total = 0, truncated = false;
    const walk = async (dir: string): Promise<void> => {
      const entries = await readdir(dir, { withFileTypes: true });
      entries.sort((a, b) => a.name.localeCompare(b.name));
      for (const entry of entries) {
        const full = path.join(dir, entry.name);
        const stat = lstatSync(full);
        if (stat.isSymbolicLink()) continue;
        if (entry.isDirectory()) { await walk(full); continue; }
        if (!entry.isFile() || ['item.json', 'registry.index.json', 'meta.yaml'].includes(entry.name)) continue;
        if (stat.size > 250_000 || total + stat.size > maxBytes) { truncated = true; continue; }
        const real = realpathSync(full);
        if (!real.startsWith(`${directory}${path.sep}`)) continue;
        const content = await readFile(real, 'utf8');
        files.push({ path: path.relative(directory, real).split(path.sep).join('/'), content, bytes: stat.size });
        total += stat.size;
      }
    };
    await walk(directory);
    return { files, truncated };
  }

  async getComponent(id: string, maxBytes = 600_000): Promise<ComponentResult> {
    const row = this.getRecord(id);
    const dir = this.safeDirectory(row.conteudo_path);
    const { files, truncated } = await this.readFiles(dir, maxBytes);
    const hasCode = files.some(f => /\.(tsx?|jsx?|vue|svelte|css|html|json|md)$/i.test(f.path));
    return { record: { ...publicRecord(row), disponivel: hasCode }, files, truncated };
  }

  async getDocument(id: string) {
    const row = this.getRecord(id);
    const dir = this.safeDirectory(row.conteudo_path);
    const candidates = row.tipo === 'regra' ? ['rule.md'] : ['DESIGN.md', 'tokens.json', 'index.html'];
    const documents: LibraryFile[] = [];
    for (const name of candidates) {
      const file = path.join(dir, name);
      if (!existsSync(file)) continue;
      const stat = statSync(file);
      if (stat.size > 1_000_000) continue;
      documents.push({ path: name, content: await readFile(file, 'utf8'), bytes: stat.size });
    }
    const previews = ['desktop.png', 'mobile.png', 'preview.png', 'preview.jpg', 'preview.webp']
      .filter(name => existsSync(path.join(dir, name))).map(name => path.join(dir, name));
    return { record: publicRecord(row), documents, previews, disponivel: documents.length > 0 };
  }

  async installRecipe(id: string) {
    const component = await this.getComponent(id);
    const dependencies = component.record.dependencias;
    const shadcnPrimitives = new Set(['utils','input','button','badge','card','form','table','dialog','select','tabs','label','checkbox','popover','command','calendar','dropdown-menu','separator','tooltip','avatar','skeleton','textarea','switch','slider','progress','accordion','alert','alert-dialog','aspect-ratio','breadcrumb','carousel','chart','collapsible','context-menu','drawer','hover-card','menubar','navigation-menu','pagination','radio-group','resizable','scroll-area','sheet','sidebar','sonner','toggle','toggle-group']);
    const npm = dependencies.filter(d => !d.startsWith('@/') && !d.startsWith('http') && !d.endsWith('.json') && !shadcnPrimitives.has(d));
    const internal = dependencies.filter(d => d.startsWith('@/') || d.startsWith('http') || d.endsWith('.json') || shadcnPrimitives.has(d));
    return {
      record: component.record,
      arquivos: component.files.map(f => ({ path: f.path, bytes: f.bytes })),
      dependencias_npm_candidatas: [...new Set(npm)],
      dependencias_internas_a_resolver: [...new Set(internal)],
      modo_de_uso: 'Copie os arquivos para o projeto, resolva imports e instale dependências após revisar. O MCP não executa instalação nem código.',
      avisos: ['Revise a licença da fonte.', 'Adapte tokens e identidade ao projeto do cliente.', 'Teste imports, acessibilidade, responsividade e estados de erro/vazio.'],
    };
  }

  async compose(input: ComposeInput) {
    const args = composeInputSchema.parse(input);
    const mode = args.mode ?? (/\b(crm|dashboard|admin|erp|tabela|filtro|pedido|formulário|sistema)\b/i.test(args.intent) ? 'operate' : 'persuade');
    const roles = mode === 'operate'
      ? [
          ['app-shell', 'app shell sidebar navigation'],
          ['login', 'login sign in authentication'],
          ['kpi', 'dashboard kpi metric card'],
          ['data-table', 'data table filters sorting pagination'],
          ['detail', 'detail drawer sheet inspector'],
          ['form', 'form input validation'],
          ['empty', 'empty state'],
          ['error', 'error state retry'],
        ] as const
      : [
          ['hero', 'hero landing page'],
          ['features', 'features section benefits'],
          ['pricing', 'pricing plans'],
          ['testimonial', 'testimonial social proof'],
          ['faq', 'faq accordion'],
          ['cta', 'call to action cta'],
          ['footer', 'footer navigation'],
        ] as const;
    const pieces = [];
    const missing = [];
    for (const [role, query] of roles.slice(0, args.limit)) {
      const result = this.search({ query, modo: mode, framework: args.framework, somente_com_codigo: true, limit: 1, offset: 0 });
      const selected = result.results[0];
      if (!selected) { missing.push(role); continue; }
      const component = await this.getComponent(selected.id, 250_000);
      pieces.push({ papel: role, record: component.record, files: component.files, truncated: component.truncated });
    }
    let style = null;
    if (args.style_id) style = await this.getDocument(args.style_id);
    const rules = this.search({ query: mode === 'operate' ? 'interface forms accessibility table' : 'interface motion accessibility landing', tipo: 'regra', somente_com_codigo: false, limit: 3, offset: 0 }).results;
    return {
      intent: args.intent,
      mode,
      framework: args.framework,
      style,
      rules,
      pieces,
      missing_roles: missing,
      integration_order: pieces.map((p, i) => `${i + 1}. ${p.papel}: ${p.record.nome} (${p.record.id})`),
      checklist: [
        'Aplicar o design system do cliente; não copiar a marca da referência.',
        'Revisar licenças e dependências antes da integração.',
        'Validar teclado, foco, contraste, responsivo e reduced motion.',
        'Implementar estados loading, vazio, erro e sucesso com dados reais.',
        'Rodar typecheck, testes e build antes de publicar.',
      ],
      offline: true,
    };
  }
}
