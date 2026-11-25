import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import pLimit, { type LimitFunction } from 'p-limit';

export class HttpError extends Error {
  constructor(public status: number, public url: string, public retryAfter?: string) {
    super(`HTTP ${status} em ${url}${retryAfter ? ` (Retry-After: ${retryAfter})` : ''}`);
    this.name = 'HttpError';
  }
}

export interface HttpClientOptions {
  cacheDir?: string;
  timeoutMs?: number;
  retries?: number;
  perHost?: number;
  globalConcurrency?: number;
  userAgent?: string;
  refresh?: boolean;
}

export interface FetchTextOptions {
  refresh?: boolean;
  headers?: Record<string, string>;
  accept?: string;
}

export interface FetchResult {
  body: Buffer;
  fromCache: boolean;
  status: number;
  finalUrl: string;
}

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export class HttpClient {
  readonly cacheDir: string;
  readonly timeoutMs: number;
  readonly retries: number;
  readonly perHost: number;
  readonly userAgent: string;
  readonly refresh: boolean;
  private hostLimits = new Map<string, LimitFunction>();
  private globalLimit: LimitFunction;
  private hostRetryAfter = new Map<string, number>();
  private inFlight = new Map<string, Promise<FetchResult>>();

  constructor(options: HttpClientOptions = {}) {
    this.cacheDir = options.cacheDir ?? path.resolve('data/cache/http');
    this.timeoutMs = options.timeoutMs ?? Number(process.env.HTTP_TIMEOUT_MS ?? 20_000);
    this.retries = options.retries ?? Number(process.env.HTTP_RETRIES ?? 3);
    this.perHost = options.perHost ?? Number(process.env.HTTP_CONCURRENCY_PER_HOST ?? 8);
    this.globalLimit = pLimit(options.globalConcurrency ?? 48);
    this.userAgent = options.userAgent ?? 'DesignLibraryCollector/0.1 (+public-source-archive; resumable)';
    this.refresh = options.refresh ?? false;
  }

  private paths(url: string) {
    const hash = createHash('sha256').update(url).digest('hex');
    return { body: path.join(this.cacheDir, `${hash}.body`), meta: path.join(this.cacheDir, `${hash}.json`) };
  }

  private limitFor(url: string): LimitFunction {
    const host = new URL(url).host;
    let limit = this.hostLimits.get(host);
    if (!limit) {
      limit = pLimit(this.perHost);
      this.hostLimits.set(host, limit);
    }
    return limit;
  }

  private async cached(url: string): Promise<FetchResult | null> {
    const files = this.paths(url);
    try {
      const [body, metaRaw] = await Promise.all([readFile(files.body), readFile(files.meta, 'utf8')]);
      const meta = JSON.parse(metaRaw) as { status: number; finalUrl: string };
      return { body, fromCache: true, status: meta.status, finalUrl: meta.finalUrl };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  }

  async fetch(url: string, options: FetchTextOptions = {}): Promise<FetchResult> {
    new URL(url); // valida antes de qualquer IO
    if (!(options.refresh ?? this.refresh)) {
      const hit = await this.cached(url);
      if (hit) return hit;
    }
    const key = `${url}\0${JSON.stringify(options.headers ?? {})}\0${options.refresh ?? this.refresh}`;
    const running = this.inFlight.get(key);
    if (running) return running;
    const task = this.globalLimit(() => this.limitFor(url)(() => this.download(url, options)));
    this.inFlight.set(key, task);
    try { return await task; } finally { this.inFlight.delete(key); }
  }

  private async download(url: string, options: FetchTextOptions): Promise<FetchResult> {
    let lastError: unknown;
    for (let attempt = 1; attempt <= this.retries; attempt++) {
      const host = new URL(url).host;
      const blockedUntil = this.hostRetryAfter.get(host) ?? 0;
      if (blockedUntil > Date.now()) await sleep(blockedUntil - Date.now());
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const response = await fetch(url, {
          signal: controller.signal,
          redirect: 'follow',
          headers: {
            'user-agent': this.userAgent,
            accept: options.accept ?? '*/*',
            ...options.headers,
          },
        });
        if (!response.ok) {
          const retryAfter = response.headers.get('retry-after') ?? undefined;
          if (response.status === 429 && retryAfter) {
            const seconds = Number(retryAfter);
            const until = Number.isFinite(seconds) ? Date.now() + seconds * 1000 : Date.parse(retryAfter);
            if (Number.isFinite(until)) this.hostRetryAfter.set(host, until);
          }
          throw new HttpError(response.status, url, retryAfter);
        }
        const body = Buffer.from(await response.arrayBuffer());
        const result = { body, fromCache: false, status: response.status, finalUrl: response.url };
        const files = this.paths(url);
        await mkdir(this.cacheDir, { recursive: true });
        const suffix = `${process.pid}-${Math.random().toString(16).slice(2)}`;
        await writeFile(`${files.body}.${suffix}.tmp`, body);
        await rename(`${files.body}.${suffix}.tmp`, files.body);
        const meta = JSON.stringify({ url, finalUrl: result.finalUrl, status: result.status, bytes: body.length, fetchedAt: new Date().toISOString(), headers: Object.fromEntries(response.headers.entries()) }, null, 2);
        await writeFile(`${files.meta}.${suffix}.tmp`, meta);
        await rename(`${files.meta}.${suffix}.tmp`, files.meta);
        return result;
      } catch (error) {
        lastError = error;
        const status = error instanceof HttpError ? error.status : 0;
        const retryable = status === 0 || status === 408 || status === 425 || status === 429 || status >= 500;
        if (!retryable || attempt === this.retries) break;
        let delay = Math.min(30_000, 500 * 2 ** (attempt - 1));
        if (error instanceof HttpError && error.retryAfter) {
          const seconds = Number(error.retryAfter);
          const parsed = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(error.retryAfter) - Date.now();
          if (Number.isFinite(parsed)) delay = Math.max(delay, Math.min(parsed, 120_000));
        }
        await sleep(delay);
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastError;
  }

  async text(url: string, options: FetchTextOptions = {}): Promise<string> {
    return (await this.fetch(url, options)).body.toString('utf8');
  }

  async json<T>(url: string, options: FetchTextOptions = {}): Promise<T> {
    const text = await this.text(url, { ...options, accept: options.accept ?? 'application/json' });
    try { return JSON.parse(text) as T; }
    catch (error) { throw new Error(`JSON inválido em ${url}: ${(error as Error).message}`); }
  }

  async cacheSize(): Promise<number> {
    try { return (await stat(this.cacheDir)).size; } catch { return 0; }
  }
}
