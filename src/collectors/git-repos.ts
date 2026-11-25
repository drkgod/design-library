import 'dotenv/config';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { cp, mkdir, readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from '../lib/args.js';
import { openDb, setState, upsertRecord } from '../lib/db.js';
import { errorDetails, readJson, writeAtomic, writeJson } from '../lib/files.js';
import { detectLicense } from '../lib/license.js';
import { inferModo, recordSchema, safeSegment, type LibraryRecord } from '../lib/schema.js';
import { stringify } from 'yaml';

const exec = promisify(execFile);
const args = parseArgs();
const db = openDb();
const started = new Date().toISOString();
const VENDOR = path.resolve('data/vendor');

interface WalkFile { absolute: string; relative: string }
async function walk(dir: string, base = dir): Promise<WalkFile[]> {
  const out: WalkFile[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist' || entry.name === 'build') continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(absolute, base));
    else if (entry.isFile()) out.push({ absolute, relative: path.relative(base, absolute) });
  }
  return out;
}

function githubUrl(repo: string, relative: string): string {
  return `https://github.com/${repo.replaceAll('__', '/')}/blob/HEAD/${relative.split(path.sep).join('/')}`;
}

async function saveRecord(record: LibraryRecord) {
  recordSchema.parse(record);
  upsertRecord(db, record);
  await writeAtomic(path.join(record.conteudo_path!, 'meta.yaml'), stringify(record, { lineWidth: 0 }));
}

async function main() {
  await mkdir(VENDOR, { recursive: true });
  const listFile = args.input ?? 'sources/git-repos.txt';
  const repos = (await readFile(listFile, 'utf8')).split(/\r?\n/).map(v => v.trim()).filter(v => /^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(v));
  const selected = args.limit ? repos.slice(0, args.limit) : repos;
  const report: unknown[] = [];
  for (const url of selected) {
    const repo = url.replace('https://github.com/', '');
    const slug = repo.replaceAll('/', '__');
    const dir = path.join(VENDOR, slug);
    try {
      if (args.resume) {
        try { await stat(path.join(dir, '.git')); }
        catch { await exec('git', ['clone', '--depth', '1', '--filter=blob:none', url, dir], { timeout: 180_000, env: { ...process.env, GIT_LFS_SKIP_SMUDGE: '1' } }); }
      } else {
        await exec('git', ['clone', '--depth', '1', '--filter=blob:none', url, dir], { timeout: 180_000, env: { ...process.env, GIT_LFS_SKIP_SMUDGE: '1' } });
      }
      const { stdout: commit } = await exec('git', ['-C', dir, 'rev-parse', 'HEAD']);
      const files = await walk(dir);
      const license = await detectLicense(dir);
      let styles = 0, rules = 0;
      for (const file of files) {
        const lower = file.relative.toLowerCase();
        const isDesign = path.basename(file.relative).toLowerCase() === 'design.md';
        const isRule = !isDesign && /(^|\/)(skill\.md|agents\.md|claude\.md|guidelines?[^/]*\.md|rules?\/[^/]+\.md|checklist[^/]*\.md)$/.test(lower);
        if (isDesign) {
          const parent = path.basename(path.dirname(file.relative));
          const id = safeSegment(parent === '.' || parent === 'examples' || parent === 'design-md' ? `${slug}-${styles + 1}` : parent);
          const dest = path.join('data/library/styles', id);
          await mkdir(dest, { recursive: true });
          await cp(file.absolute, path.join(dest, 'DESIGN.md'));
          const text = await readFile(file.absolute, 'utf8');
          const description = text.match(/^description:\s*(.+)$/m)?.[1]?.trim() ?? null;
          const record: LibraryRecord = recordSchema.parse({
            id: `style/${slug}/${id}`, nome: parent, descricao: description, tipo: 'estilo', fonte: repo,
            url_origem: githubUrl(repo, file.relative), licenca: license, data_coleta: new Date().toISOString().slice(0, 10),
            modo: inferModo(`${parent} ${description ?? ''}`), tags: ['design-md', slug], framework: null,
            conteudo_path: dest, ponteiro: githubUrl(repo, file.relative), camada: '3', status_coleta: 'completo',
            detalhes: { commit: commit.trim(), source_path: file.relative },
          });
          await saveRecord(record); styles++;
        } else if (isRule) {
          const id = safeSegment(file.relative.replace(/\.md$/i, '').replaceAll(path.sep, '-'));
          const dest = path.join('data/library/rules', `${slug}-${id}`);
          await mkdir(dest, { recursive: true });
          await cp(file.absolute, path.join(dest, 'rule.md'));
          const text = await readFile(file.absolute, 'utf8');
          const title = text.match(/^#\s+(.+)$/m)?.[1]?.trim() ?? path.basename(file.relative);
          const record: LibraryRecord = recordSchema.parse({
            id: `rule/${slug}/${id}`, nome: title, descricao: null, tipo: 'regra', fonte: repo,
            url_origem: githubUrl(repo, file.relative), licenca: license, data_coleta: new Date().toISOString().slice(0, 10),
            modo: inferModo(text.slice(0, 3000)), tags: ['regra', slug], framework: null,
            conteudo_path: dest, ponteiro: githubUrl(repo, file.relative), camada: '2', status_coleta: 'completo',
            detalhes: { commit: commit.trim(), source_path: file.relative },
          });
          await saveRecord(record); rules++;
        }
      }
      setState(db, 'git-repos', repo, 'ok', null, { commit: commit.trim(), styles, rules, license });
      report.push({ repo, commit: commit.trim(), styles, rules, license, status: 'ok' });
      console.log(`OK ${repo}: ${styles} estilos, ${rules} regras, licença=${license}`);
    } catch (error) {
      const details = errorDetails(error);
      setState(db, 'git-repos', repo, 'erro', details);
      report.push({ repo, ...details, status: 'erro' });
      console.error(`ERRO ${repo}: ${details.message}`);
    }
  }
  await writeJson('reports/etapa-4-git-repos.json', { etapa: 4, inicio: started, fim: new Date().toISOString(), repositorios: report });
  console.log(`Concluído: ${report.length} repositórios processados`);
}
main().finally(() => db.close());
