export interface CollectorArgs {
  limit?: number;
  resume: boolean;
  refresh: boolean;
  registries?: string[];
  concurrency?: number;
  input?: string;
  maxSites?: number;
}

export function parseArgs(argv = process.argv.slice(2)): CollectorArgs {
  const result: CollectorArgs = { resume: false, refresh: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = argv[i + 1];
    if (arg === '--') continue;
    if (arg === '--resume') result.resume = true;
    else if (arg === '--refresh') result.refresh = true;
    else if (arg === '--limit' && next) result.limit = positiveInt(next, '--limit'), i++;
    else if (arg === '--registries' && next) result.registries = next.split(',').map(v => v.trim()).filter(Boolean), i++;
    else if (arg === '--concurrency' && next) result.concurrency = positiveInt(next, '--concurrency'), i++;
    else if (arg === '--input' && next) result.input = next, i++;
    else if (arg === '--max-sites' && next) result.maxSites = positiveInt(next, '--max-sites'), i++;
    else throw new Error(`Argumento desconhecido ou incompleto: ${arg}`);
  }
  return result;
}
function positiveInt(value: string, name: string): number {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1) throw new Error(`${name} precisa ser inteiro positivo`);
  return n;
}
