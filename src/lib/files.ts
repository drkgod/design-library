import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { stringify } from 'yaml';
import type { LibraryRecord } from './schema.js';

export async function writeAtomic(file: string, content: string | Buffer): Promise<void> {
  await mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}-${Math.random().toString(16).slice(2)}.tmp`;
  await writeFile(tmp, content);
  await rename(tmp, file);
}

export async function writeJson(file: string, value: unknown): Promise<void> {
  await writeAtomic(file, `${JSON.stringify(value, null, 2)}\n`);
}

export async function readJson<T>(file: string): Promise<T> {
  return JSON.parse(await readFile(file, 'utf8')) as T;
}

export async function writeRecord(root: string, record: LibraryRecord): Promise<void> {
  if (!record.conteudo_path) throw new Error(`Registro sem conteúdo: ${record.id}`);
  const dir = path.join(root, record.conteudo_path);
  await writeAtomic(path.join(dir, 'meta.yaml'), stringify(record, { lineWidth: 0 }));
}

export function errorDetails(error: unknown) {
  const e = error as { status?: number; message?: string; retryAfter?: string };
  return { message: e.message ?? String(error), status: e.status ?? null, retryAfter: e.retryAfter ?? null };
}

export function today(): string { return new Date().toISOString().slice(0, 10); }
