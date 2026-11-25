import 'dotenv/config';
import { chromium, type Browser } from 'playwright';
import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from '../lib/args.js';
import { openDb, setState, upsertRecord } from '../lib/db.js';
import { errorDetails, writeAtomic, writeJson } from '../lib/files.js';
import { recordSchema, safeSegment } from '../lib/schema.js';
import { stringify } from 'yaml';

const args = parseArgs();
const db = openDb();
const started = new Date().toISOString();
const maxSites = args.maxSites ?? Number(process.env.MAX_SITES ?? 500);
const exists = async (file: string) => { try { await access(file); return true; } catch { return false; } };

interface CapturedStyle {
  url: string; title: string; tokens: Record<string, unknown>; html: string;
  desktop: Buffer; mobile: Buffer;
}

async function capture(browser: Browser, url: string): Promise<CapturedStyle> {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.setDefaultNavigationTimeout(30_000);
  try {
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    if (response && response.status() >= 400) throw new Error(`HTTP ${response.status()} em ${url}`);
    await page.waitForTimeout(1800);
    const data = await page.evaluate(() => {
      const root = getComputedStyle(document.documentElement);
      const body = getComputedStyle(document.body);
      const headings = [...document.querySelectorAll('h1,h2,h3')].slice(0, 12).map(el => {
        const s = getComputedStyle(el); return { tag: el.tagName.toLowerCase(), fontFamily: s.fontFamily, fontSize: s.fontSize, fontWeight: s.fontWeight, lineHeight: s.lineHeight, color: s.color };
      });
      const variables: Record<string, string> = {};
      for (const sheet of document.styleSheets) {
        try { for (const rule of sheet.cssRules) {
          if (rule instanceof CSSStyleRule && rule.selectorText === ':root') {
            for (const name of rule.style) if (name.startsWith('--')) variables[name] = rule.style.getPropertyValue(name).trim();
          }
        } } catch { /* CSS de outra origem */ }
      }
      const colors = new Set<string>(), fonts = new Set<string>();
      for (const el of [...document.querySelectorAll('body,main,section,div,h1,h2,h3,p,a,button')].slice(0, 400)) {
        const s = getComputedStyle(el); colors.add(s.color); colors.add(s.backgroundColor); fonts.add(s.fontFamily);
      }
      return {
        title: document.title,
        tokens: {
          cssVariables: variables,
          body: { fontFamily: body.fontFamily, fontSize: body.fontSize, color: body.color, backgroundColor: body.backgroundColor },
          headings,
          sampledColors: [...colors].filter(v => v && v !== 'rgba(0, 0, 0, 0)').slice(0, 100),
          sampledFontFamilies: [...fonts].slice(0, 30),
        },
        html: document.documentElement.outerHTML,
      };
    });
    const desktop = await page.screenshot({ fullPage: true, type: 'png' });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    const mobile = await page.screenshot({ fullPage: true, type: 'png' });
    return { url: page.url(), title: data.title, tokens: data.tokens, html: data.html, desktop, mobile };
  } finally { await context.close(); }
}

function designMarkdown(url: string, title: string, tokens: Record<string, unknown>): string {
  return `---\nname: ${JSON.stringify(title)}\nsource: ${JSON.stringify(url)}\nversion: captured\n---\n\n# ${title}\n\nCaptura pública de referência visual. Não é o design system oficial do site.\n\n## Origem\n\n- URL: ${url}\n- Captura: ${new Date().toISOString()}\n- Método: estilos computados via Chromium + screenshots desktop/mobile.\n\n## Tokens extraídos\n\nOs valores observados, sem inferências, estão em \`tokens.json\`. Este arquivo não inventa escalas W3C DTCG quando a fonte não as fornece.\n\n\`\`\`json\n${JSON.stringify(tokens, null, 2)}\n\`\`\`\n`;
}

async function main() {
  let urls: string[] = [];
  if (args.input) urls = (await readFile(args.input, 'utf8')).split(/\r?\n/).map(v => v.trim()).filter(v => /^https?:\/\//.test(v));
  else {
    const rows = db.prepare("SELECT DISTINCT url_origem url FROM records WHERE camada='7' AND url_origem IS NOT NULL AND url_origem != ''").all() as { url: string }[];
    urls = rows.map(r => r.url);
  }
  urls = [...new Set(urls)].slice(0, args.limit ?? maxSites);
  if (!urls.length) { console.log('Nenhuma URL para capturar. SITES_PROPRIOS está vazio no briefing.'); db.close(); return; }
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium', args: ['--no-sandbox'] });
  const report: unknown[] = [];
  try {
    for (const [index, url] of urls.entries()) {
      const domain = safeSegment(new URL(url).hostname);
      const dir = path.join('data/library/styles', domain);
      if (args.resume && await exists(path.join(dir, 'meta.yaml'))) continue;
      try {
        const result = await capture(browser, url);
        await mkdir(dir, { recursive: true });
        await Promise.all([
          writeAtomic(path.join(dir, 'desktop.png'), result.desktop),
          writeAtomic(path.join(dir, 'mobile.png'), result.mobile),
          writeAtomic(path.join(dir, 'page.html'), result.html),
          writeJson(path.join(dir, 'tokens.json'), result.tokens),
          writeAtomic(path.join(dir, 'DESIGN.md'), designMarkdown(result.url, result.title, result.tokens)),
        ]);
        const record = recordSchema.parse({
          id: `style/site/${domain}`, nome: result.title || domain, descricao: 'Captura de estilos computados e screenshots de página pública.',
          tipo: 'estilo', fonte: domain, url_origem: result.url, licenca: null, data_coleta: new Date().toISOString().slice(0, 10),
          tags: ['site-capture', 'tokens', 'screenshot'], conteudo_path: dir, preview: path.join(dir, 'desktop.png'),
          ponteiro: result.url, camada: '7', status_coleta: 'completo', detalhes: { method: 'playwright-computed-styles', dtcg_complete: false },
        });
        upsertRecord(db, record);
        await writeFile(path.join(dir, 'meta.yaml'), stringify(record, { lineWidth: 0 }));
        setState(db, 'site-capture', url, 'ok');
        report.push({ url, status: 'ok', dir });
        console.log(`[${index + 1}/${urls.length}] OK ${domain}`);
      } catch (error) {
        const details = errorDetails(error);
        setState(db, 'site-capture', url, 'erro', details);
        report.push({ url, ...details, status: 'erro' });
        console.error(`ERRO ${url}: ${details.message}`);
      }
    }
  } finally { await browser.close(); }
  await writeJson('reports/etapa-7-site-capture.json', { etapa: 7, inicio: started, fim: new Date().toISOString(), selecionados: urls.length, resultados: report });
  console.log(`Capturas concluídas: ${report.filter((r: any) => r.status === 'ok').length}/${urls.length}`);
}
main().finally(() => db.close());
