import 'dotenv/config';
import * as cheerio from 'cheerio';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parse, stringify } from 'yaml';
import pLimit from 'p-limit';
import { parseArgs } from '../lib/args.js';
import { openDb, setState, upsertRecord } from '../lib/db.js';
import { errorDetails, writeAtomic, writeJson } from '../lib/files.js';
import { HttpClient } from '../lib/http.js';
import { recordSchema, safeSegment } from '../lib/schema.js';

interface Source { id: string; name?: string; nome?: string; url: string; metodo?: string; camada?: number | string }
const args = parseArgs();
const http = new HttpClient({ refresh: args.refresh });
const db = openDb();
const raw = parse(await readFile('sources/sources.yaml', 'utf8')) as { sources: Source[] };
const galleries = raw.sources.filter(s => s.metodo === 'gallery' && s.camada === 7 && !/mobbin|refero/i.test(s.id));
const selected = args.limit ? galleries.slice(0, args.limit) : galleries;
const maxItems = args.maxSites ?? Number(process.env.MAX_SITES ?? 500);
const started = new Date().toISOString();
const report: unknown[] = [];

function absolute(url: string, base: string): string | null {
  try { const u = new URL(url, base); return ['http:', 'https:'].includes(u.protocol) ? u.href : null; } catch { return null; }
}

for (const gallery of selected) {
  const slug = safeSegment(gallery.id);
  try {
    const result = await http.fetch(gallery.url, { accept: 'text/html,application/xhtml+xml' });
    const html = result.body.toString('utf8');
    const $ = cheerio.load(html);
    const dir = path.join('data/library/references', slug);
    await mkdir(dir, { recursive: true });
    await writeAtomic(path.join(dir, 'index.html'), html);
    const candidates = new Map<string, { url: string; title: string; image: string | null; tags: string[] }>();
    $('a[href]').each((_, element) => {
      const a = $(element);
      const href = absolute(a.attr('href') ?? '', result.finalUrl);
      if (!href) return;
      const target = new URL(href);
      const current = new URL(result.finalUrl);
      const text = a.text().replace(/\s+/g, ' ').trim();
      const image = a.find('img').first().attr('src') ?? a.find('img').first().attr('data-src') ?? null;
      const likelyWork = target.origin !== current.origin || /\/(site|sites|work|works|project|projects|shot|shots|inspiration|post|posts|entry|entries|page|pages|showcase)\//i.test(target.pathname);
      if (!likelyWork || (!text && !image)) return;
      const key = href.split('#')[0]!;
      if (!candidates.has(key)) candidates.set(key, { url: href, title: text || a.find('img').attr('alt') || target.hostname, image: image ? absolute(image, result.finalUrl) : null, tags: [] });
    });
    const works = [...candidates.values()].slice(0, maxItems);
    const limit = pLimit(4);
    let saved = 0;
    await Promise.all(works.map((work, index) => limit(async () => {
      const id = `${slug}-${String(index + 1).padStart(4, '0')}-${safeSegment(new URL(work.url).hostname)}`;
      const workDir = path.join('data/library/references', id);
      await mkdir(workDir, { recursive: true });
      let preview: string | null = null;
      if (work.image) {
        try {
          const image = await http.fetch(work.image, { accept: 'image/avif,image/webp,image/png,image/jpeg,image/*' });
          const type = image.body.subarray(0, 12).toString('ascii');
          const ext = type.includes('PNG') ? 'png' : type.includes('WEBP') ? 'webp' : image.body[0] === 0xff && image.body[1] === 0xd8 ? 'jpg' : 'bin';
          preview = path.join(workDir, `preview.${ext}`);
          await writeAtomic(preview, image.body);
        } catch { preview = work.image; }
      }
      const record = recordSchema.parse({
        id: `ref/${id}`, nome: work.title, descricao: null, tipo: 'referencia', fonte: gallery.id,
        url_origem: work.url, licenca: null, data_coleta: new Date().toISOString().slice(0, 10),
        tags: ['galeria', slug], conteudo_path: workDir, ponteiro: work.url, preview,
        camada: '7', status_coleta: 'completo', detalhes: { gallery_url: gallery.url, image_source: work.image },
      });
      upsertRecord(db, record);
      await writeFile(path.join(workDir, 'meta.yaml'), stringify(record, { lineWidth: 0 }));
      saved++;
    })));
    setState(db, 'galleries', gallery.id, 'ok', null, { candidates: candidates.size, saved });
    report.push({ gallery: gallery.id, url: gallery.url, status: 'ok', candidates: candidates.size, saved });
    console.log(`OK ${gallery.id}: ${saved} referências`);
  } catch (error) {
    const details = errorDetails(error);
    setState(db, 'galleries', gallery.id, 'erro', details);
    report.push({ gallery: gallery.id, url: gallery.url, ...details, status: 'erro' });
    console.error(`ERRO ${gallery.id}: ${details.message}`);
  }
}
await writeJson('reports/etapa-6-galerias.json', { etapa: 6, inicio: started, fim: new Date().toISOString(), limite_por_galeria: maxItems, resultados: report });
db.close();
