import type { RegistryEntry, RegistryItem, LibraryRecord } from '../lib/schema.js';
import { inferModo, inferTipo, safeItemPath, safeSegment } from '../lib/schema.js';
import { today } from '../lib/files.js';

export function itemRecord(registry: RegistryEntry, item: RegistryItem, options: { complete: boolean; licenca?: string | null; itemUrl: string; preview?: string | null }): LibraryRecord {
  const registryName = safeSegment(registry.name);
  const itemName = safeItemPath(item.name);
  const text = `${item.name} ${item.title ?? ''} ${item.description ?? ''}`;
  const dependencies = [...new Set([...(item.dependencies ?? []), ...(item.devDependencies ?? []), ...(item.registryDependencies ?? [])])];
  return {
    id: `comp/${registryName}/${itemName}`,
    nome: item.title || item.name,
    descricao: item.description ?? null,
    tipo: inferTipo(item),
    fonte: registry.name,
    url_origem: options.itemUrl,
    licenca: options.licenca ?? null,
    data_coleta: today(),
    modo: inferModo(text),
    tags: [...new Set([item.type, registryName, ...text.toLowerCase().match(/[a-zA-Z][a-zA-Z0-9-]+/g)?.slice(0, 12) ?? []].filter((v): v is string => Boolean(v)))],
    quando_usar: null,
    framework: 'react-tailwind-shadcn',
    dependencias: dependencies,
    preview: options.preview ?? null,
    conteudo_path: `data/library/components/${registryName}/${itemName}`,
    ponteiro: `npx shadcn add ${registry.name}/${item.name}`,
    camada: '5',
    status_coleta: options.complete ? 'completo' : 'indice',
    detalhes: {
      registry_type: item.type ?? null,
      registry_homepage: registry.homepage ?? null,
      registry_health: registry.health?.status ?? null,
      item_name: item.name,
      files: (item.files ?? []).map(f => ({ path: f.path, type: f.type ?? null, target: f.target ?? null, has_content: typeof f.content === 'string' })),
    },
  };
}
