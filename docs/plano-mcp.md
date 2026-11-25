# Plano — Design Library MCP

## Objetivo

Entregar um MCP próprio, local e offline para agentes construírem interfaces com referências concretas do acervo. Nenhuma chamada de busca, leitura ou composição depende dos registries externos.

## Princípio

O MCP não é só um pesquisador de nomes. Ele deve entregar **código real + estilo compatível + regras + dependências + instrução de uso**, com proveniência e limites explícitos. O agente continua responsável por integrar, adaptar a identidade do cliente e testar o resultado.

## Arquitetura

```text
Claude Code / Cursor / Codex / outro cliente MCP
                       │ stdio (padrão)
                       ▼
             design-library-mcp
                       │ somente leitura
                       ▼
          data/library.db + data/library/
                       │
        busca FTS5 / leitura de arquivos locais
                       │
       código, DESIGN.md, regras, previews e metadados
```

- **Transporte principal:** stdio, um processo por estação, sem porta aberta.
- **Transporte secundário:** Streamable HTTP somente se houver necessidade de compartilhar na rede. Nessa modalidade exigir token, bind privado e rate limit; não expor diretamente na internet.
- **Dados:** SQLite aberto em modo leitura e caminhos confinados à raiz do acervo. O processo do MCP nunca executa coletores, `npx shadcn add`, código dos componentes ou scripts vindos dos registros.
- **Atualização:** fora do caminho do MCP, em diretório de staging. Só entra em produção após testes, integridade do banco e troca atômica do snapshot.

## Ferramentas do MCP

### Descoberta e leitura

| Ferramenta | Entrega |
|---|---|
| `library_stats` | versão do snapshot, contagens, integridade, cobertura e limites |
| `search_design` | busca por intenção, tipo, fonte, modo, framework e licença; ranking e paginação |
| `get_component` | metadados, dependências, código real, provenance e instruções de integração |
| `get_style` | DESIGN.md, tokens observados, screenshots disponíveis e limitações |
| `get_rule` | regras de UX/interface e suas fontes |
| `get_reference` | referência visual, preview público e anotações |
| `get_install_recipe` | arquivos a copiar, dependências npm e dependências internas a resolver; não executa instalação |

### Composição

`compose_ui_kit` recebe uma intenção concreta, por exemplo:

```json
{
  "intent": "CRM de vendas com lista, filtros, KPIs, detalhe do lead e login",
  "mode": "operate",
  "framework": "react-tailwind-shadcn",
  "style_id": "opcional",
  "limit": 12
}
```

Retorna um kit coerente:

1. estilo e regras escolhidos;
2. componentes/blocos por papel (`app-shell`, `login`, `kpi`, `data-table`, `filters`, `detail`, `empty`, `error`);
3. código e dependências de cada peça;
4. ordem sugerida de integração;
5. pendências de compatibilidade e licenças;
6. checklist de aceite: responsivo, teclado, loading, vazio, erro, contraste e testes.

A composição é determinística e auditável. Não inventa componente que não existe no acervo e não chama IA externa.

## Segurança e qualidade

- Resolver todo caminho contra a raiz do acervo; rejeitar traversal, symlink para fora e arquivo fora do registro.
- Banco somente leitura; consultas parametrizadas; limite de resultado e de bytes por resposta.
- Não executar código baixado nem instalar dependências durante uma chamada MCP.
- Separar `completo`, `indice`, `referencia` e `parcial`; item sem código nunca é apresentado como código disponível.
- Licença é metadado, não autorização jurídica. Referência de marca não vira identidade de cliente.
- Logs sem conteúdo sensível e sem código completo; telemetria local opcional, sem envio a terceiros.
- Resposta grande usa paginação ou leitura por arquivo; não despejar milhares de componentes numa chamada.

## Instalação por estação

1. Instalar Node 22 e pnpm.
2. Clonar o repositório privado e rodar `pnpm install`.
3. Extrair o pacote validado em `data/` ou apontar `DESIGN_LIBRARY_DATA_DIR` para ele.
4. Rodar `pnpm mcp:doctor`: existência dos arquivos, integridade SQLite, FTS, contagens, leitura de um componente e quatro buscas.
5. Registrar o comando local `pnpm mcp:start` no cliente, com o diretório de dados no ambiente.
6. Rodar um teste real no cliente: buscar uma tabela, abrir o código, compor um kit e gerar uma tela pequena.

## Operação e atualização

```text
snapshot atual em produção (read-only)
          ↑ troca atômica após QA
staging: coleta → build → testes → relatório → pacote versionado
```

- Nomear snapshots por data e guardar SHA-256 do pacote e do banco.
- Atualização sob demanda ou semanal, nunca dentro da resposta do MCP.
- Antes da troca: `integrity_check`, FTS reconstruído, testes, buscas de regressão e amostra de arquivos.
- Reiniciar o processo stdio após a troca; clientes reconectam automaticamente na próxima chamada quando aplicável.
- Manter o snapshot anterior para rollback. Não apagar o anterior antes de validar o novo.

## Aceite da primeira versão

- Inicialização MCP e descoberta das ferramentas em pelo menos um cliente real.
- `search_design` retorna resultados coerentes para `data table filtros`, `pricing`, `dashboard kpi` e `login`.
- `get_component` devolve arquivos reais e caminhos válidos, com dependências.
- `compose_ui_kit` entrega um kit completo para um CRM e para uma landing page.
- Nenhuma requisição externa durante busca, leitura ou composição.
- Relatório de cobertura e falhas disponível; nenhum item indisponível é apresentado como completo.

## Fases

1. **Fundação:** doctor, leitura segura, stats e search.
2. **Conteúdo:** componentes, estilos, regras, referências e install recipe.
3. **Composição:** kit por intenção e checklist de qualidade.
4. **Cliente e release:** configuração real, teste ponta a ponta, pacote versionado e runbook.
5. **Depois, se necessário:** HTTP privado e atualização agendada. Não é pré-requisito para o MCP local funcionar.
