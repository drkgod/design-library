import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { DesignLibrary, composeInputSchema, idInputSchema, searchInputSchema } from './library.js';

function text(value: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(value, null, 2) }] };
}

export function createDesignLibraryServer(library = new DesignLibrary()): McpServer {
  const server = new McpServer({ name: 'design-library', version: '1.0.0' }, { maxToolInputElements: 100 });

  server.registerTool('library_stats', {
    title: 'Status do acervo',
    description: 'Mostra versão, integridade, contagens e limites do acervo local e offline.',
    inputSchema: z.object({}),
  }, () => text(library.stats()));

  server.registerTool('search_design', {
    title: 'Buscar no acervo',
    description: 'Busca componentes, blocos, telas, estilos e regras por intenção, com filtros e paginação.',
    inputSchema: searchInputSchema,
  }, (args) => text(library.search(args)));

  server.registerTool('get_component', {
    title: 'Ler componente real',
    description: 'Retorna metadados e os arquivos reais de um componente pelo id obtido em search_design.',
    inputSchema: idInputSchema.extend({ max_bytes: z.number().int().min(1000).max(2000000).default(600000) }),
  }, async (args) => text(await library.getComponent(args.id, args.max_bytes)));

  server.registerTool('get_style', {
    title: 'Ler estilo',
    description: 'Retorna DESIGN.md, tokens observados e previews disponíveis de um estilo.',
    inputSchema: idInputSchema,
  }, async (args) => text(await library.getDocument(args.id)));

  server.registerTool('get_rule', {
    title: 'Ler regra de interface',
    description: 'Retorna uma regra de UX/interface e sua fonte.',
    inputSchema: idInputSchema,
  }, async (args) => text(await library.getDocument(args.id)));

  server.registerTool('get_reference', {
    title: 'Ler referência visual',
    description: 'Retorna metadados, documento e preview público de uma referência visual.',
    inputSchema: idInputSchema,
  }, async (args) => text(await library.getDocument(args.id)));

  server.registerTool('get_install_recipe', {
    title: 'Receita de integração',
    description: 'Lista arquivos, dependências e passos para integrar um componente, sem executar instalação.',
    inputSchema: idInputSchema,
  }, async (args) => text(await library.installRecipe(args.id)));

  server.registerTool('compose_ui_kit', {
    title: 'Compor kit de interface',
    description: 'Monta um kit coerente de componentes reais para uma intenção de produto, com regras, ordem de integração e checklist.',
    inputSchema: composeInputSchema,
  }, async (args) => text(await library.compose(args)));

  server.registerResource('library-report', 'design-library://report', {
    title: 'Relatório do acervo',
    description: 'Cobertura, contagens e limites do snapshot local.',
    mimeType: 'application/json',
  }, () => ({ contents: [{ uri: 'design-library://report', mimeType: 'application/json', text: JSON.stringify(library.stats(), null, 2) }] }));

  server.registerPrompt('build-interface', {
    title: 'Construir interface com o acervo',
    description: 'Fluxo para usar busca, código real e composição sem inventar componentes.',
    argsSchema: { intent: z.string().min(3), mode: z.enum(['operate', 'persuade', 'read', 'experience']).optional() },
  }, ({ intent, mode }) => ({
    messages: [{ role: 'user', content: { type: 'text', text: `Use o Design Library MCP para construir: ${intent}. Modo: ${mode ?? 'inferir'}. Primeiro chame compose_ui_kit. Depois leia os componentes escolhidos, adapte ao design system do cliente, preserve acessibilidade e teste. Não invente componentes ausentes nem copie a identidade de outra marca.` } }],
  }));

  return server;
}
