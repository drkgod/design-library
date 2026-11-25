import { describe, expect, it } from 'vitest';
import { inferModo, inferTipo, recordSchema, safeSegment } from '../src/lib/schema.js';
import { itemRecord } from '../src/normalize/shadcn.js';

const base = {
  id: 'comp/magicui/magic-card', nome: 'Magic Card', tipo: 'componente', fonte: '@magicui',
  data_coleta: '2026-11-25', conteudo_path: 'data/library/components/magicui/magic-card',
};

describe('esquema único', () => {
  it('aplica nulls e listas sem inventar valores', () => {
    const r = recordSchema.parse(base);
    expect(r.licenca).toBeNull();
    expect(r.modo).toBeNull();
    expect(r.tags).toEqual([]);
  });
  it('rejeita campos obrigatórios inválidos', () => {
    expect(() => recordSchema.parse({ ...base, tipo: 'desconhecido' })).toThrow();
    expect(() => recordSchema.parse({ ...base, url_origem: 'não é url' })).toThrow();
  });
  it('classifica modos por palavras-chave sem adivinhar os demais', () => {
    expect(inferModo('Data table com filtros')).toBe('operate');
    expect(inferModo('Pricing hero para landing page')).toBe('persuade');
    expect(inferModo('Dashboard com pricing')).toBe('operate'); // operate tem precedência
    expect(inferModo('Animated WebGL background')).toBe('experience');
    expect(inferModo('Button')).toBeNull();
  });
  it('normaliza componentes shadcn', () => {
    const r = itemRecord({ name: '@x', url: 'https://x.test/{name}.json' }, { name: 'data-table', type: 'registry:component', description: 'Tabela com filtros', dependencies: [], devDependencies: [], registryDependencies: [], files: [] }, { complete: true, itemUrl: 'https://x.test/data-table.json' });
    expect(r.modo).toBe('operate');
    expect(r.status_coleta).toBe('completo');
    expect(r.ponteiro).toBe('npx shadcn add @x/data-table');
  });
  it('protege segmentos de caminho', () => {
    expect(safeSegment('@magicui')).toBe('magicui');
    expect(() => safeSegment('..')).toThrow();
  });
  it('distingue bloco, tela e componente', () => {
    expect(inferTipo({ name: 'pricing-01', type: 'registry:block' })).toBe('bloco');
    expect(inferTipo({ name: 'login-page', type: 'registry:page' })).toBe('tela');
  });
});
