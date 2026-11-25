import { z } from 'zod';

export const TIPOS = ['estilo', 'componente', 'bloco', 'tela', 'regra', 'referencia', 'ferramenta'] as const;
export const MODOS = ['operate', 'persuade', 'read', 'experience'] as const;

export const recordSchema = z.object({
  id: z.string().min(1).max(500).regex(/^[a-zA-Z0-9@_.:/-]+$/, 'id contém caracteres inseguros'),
  nome: z.string().min(1),
  descricao: z.string().nullable().default(null),
  tipo: z.enum(TIPOS),
  fonte: z.string().min(1),
  url_origem: z.string().url().nullable().default(null),
  licenca: z.string().nullable().default(null),
  data_coleta: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  modo: z.enum(MODOS).nullable().default(null),
  tags: z.array(z.string()).default([]),
  quando_usar: z.string().nullable().default(null),
  framework: z.string().nullable().default(null),
  dependencias: z.array(z.string()).default([]),
  preview: z.string().nullable().default(null),
  conteudo_path: z.string().nullable().default(null),
  ponteiro: z.string().nullable().default(null),
  camada: z.string().nullable().default(null),
  status_coleta: z.enum(['completo', 'indice', 'parcial', 'referencia']).default('completo'),
  detalhes: z.record(z.string(), z.unknown()).default({}),
});
export type LibraryRecord = z.infer<typeof recordSchema>;

export const registryEntrySchema = z.object({
  name: z.string().min(1),
  homepage: z.string().url().nullable().optional(),
  url: z.string().min(1),
  description: z.string().nullable().optional(),
  health: z.object({ status: z.string() }).passthrough().optional(),
  ranking: z.object({ itemCount: z.number().nullable().optional(), score: z.number().optional() }).passthrough().optional(),
}).passthrough();
export type RegistryEntry = z.infer<typeof registryEntrySchema>;

export const registryItemSchema = z.object({
  name: z.string().min(1),
  type: z.string().nullable().optional(),
  title: z.string().nullable().optional(),
  description: z.string().nullable().optional(),
  dependencies: z.array(z.string()).optional().default([]),
  devDependencies: z.array(z.string()).optional().default([]),
  registryDependencies: z.array(z.string()).optional().default([]),
  files: z.array(z.object({
    path: z.string().min(1),
    content: z.string().optional(),
    type: z.string().optional(),
    target: z.string().optional(),
  }).passthrough()).optional().default([]),
}).passthrough();
export type RegistryItem = z.infer<typeof registryItemSchema>;

export const registryIndexSchema = z.object({
  name: z.string().optional(),
  homepage: z.string().optional(),
  items: z.array(registryItemSchema),
}).passthrough();
export type RegistryIndex = z.infer<typeof registryIndexSchema>;

export function inferModo(text: string): typeof MODOS[number] | null {
  const value = text.toLocaleLowerCase('pt-BR');
  if (/\b(tabela|table|data[- ]?grid|filtro|filter|dashboard|formul[aá]rio|form|admin|kpi|crud|billing|settings)\b/i.test(value)) return 'operate';
  if (/\b(hero|pricing|landing|marketing|testimonial|cta|feature section)\b/i.test(value)) return 'persuade';
  if (/\b(blog|article|editorial|documentation|docs|typography|prose|leitura)\b/i.test(value)) return 'read';
  if (/\b(animation|animated|motion|3d|webgl|game|interactive|experience)\b/i.test(value)) return 'experience';
  return null;
}

export function inferTipo(item: Pick<RegistryItem, 'type' | 'name' | 'description'>): LibraryRecord['tipo'] {
  const type = item.type ?? '';
  if (/block|page|template/i.test(type)) return type.includes('page') ? 'tela' : 'bloco';
  if (/style|theme/i.test(type)) return 'estilo';
  const text = `${item.name} ${item.description ?? ''}`;
  if (/\b(landing page|dashboard template|login page|page template)\b/i.test(text)) return 'tela';
  if (/\b(hero|pricing|faq|testimonial|footer|section|block)\b/i.test(text)) return 'bloco';
  return 'componente';
}

export function safeSegment(value: string): string {
  const clean = value.replace(/^@/, '').replace(/[^a-zA-Z0-9_.-]+/g, '-').replace(/^-+|-+$/g, '');
  if (!clean || clean === '.' || clean === '..') throw new Error(`Segmento inseguro: ${value}`);
  return clean.slice(0, 180);
}

export function safeItemPath(value: string): string {
  const segments = value.split('/').map(safeSegment);
  if (segments.some(s => !s)) throw new Error(`Nome de item inseguro: ${value}`);
  return segments.join('/');
}
