# design-library

Acervo próprio de estilos, componentes, regras e referências de design, preparado para alimentar um MCP em etapa futura. Este repositório contém o código, o catálogo e os relatórios; o conteúdo pesado fica em `data/`, fora do Git e é distribuído como pacote separado.

## Estado da entrega — 25/11/2026

Pacote validado `design-library-data-2026-11-25.tar.gz` (732,5 MB):

- **79.178 itens shadcn com código salvo e confirmado**.
- **188.960 registros** no SQLite, incluindo índices e referências.
- **519 índices shadcn válidos**; 17 falhas de índice; 57 registries marcados `unavailable` pelo diretório oficial.
- 47.183 blocos, 137.661 componentes, 2.016 telas, 1.691 estilos, 104 regras, 293 referências e 12 ferramentas.
- 17 repositórios Git clonados e processados.
- 29 capturas visuais concluídas; 68 falhas registradas.
- Banco SQLite com FTS5 e buscas em português/inglês.

O diretório anuncia 158.618 itens; esse número não representa downloads concluídos. **O pacote é um subconjunto verificável, não o acervo integral.** Itens com 401/402 exigem autenticação/pagamento e não foram contornados. Demais falhas e comandos de retomada estão em `reports/relatorio-final.md`.

## Requisitos

- Node 22 e pnpm 10
- Git
- Chromium para capturas visuais (`CHROMIUM_PATH` configurável)

## Instalação e validação

```bash
pnpm install
cp .env.example .env
pnpm test
pnpm typecheck
python3 scripts/build_sources.py --check
```

## Coleta e retomada

```bash
pnpm collect:shadcn-directory
pnpm collect:shadcn-items --resume
pnpm collect:git-repos --resume
pnpm collect:galleries --max-sites 500
pnpm collect:site-capture --max-sites 500 --resume
pnpm collect:references
pnpm build:db
pnpm report
```

Todos os downloads usam cache por URL, concorrência limitada por host, retry com backoff e timeout. `--resume` reutiliza itens concluídos e evita repetir erros HTTP permanentes. `--registries @spell,@magicui,@kibo-ui` restringe uma execução. Não há bypass de autenticação, CAPTCHA ou paywall.

## Banco e busca

```bash
pnpm search "data table filtros"
pnpm search "pricing"
pnpm search "dashboard kpi"
pnpm search "login"
```

`DESIGN_LIBRARY_DATA_DIR` permite apontar o banco para outra área de dados.

## Layout dos dados

- `data/library/components/<registry>/<item>/`: JSON, arquivos e `meta.yaml`.
- `data/library/styles/`: DESIGN.md, tokens e capturas quando disponíveis.
- `data/library/rules/`: regras extraídas dos repositórios.
- `data/library/references/`: referências e previews públicos.
- `data/vendor/`: clones rasos dos repositórios.
- `data/library.db`: SQLite com FTS5.
- `data/cache/`: respostas HTTP para retomada sem novo download.

## Limites conhecidos

- `SITES_PROPRIOS` veio vazio; nenhum site próprio foi inventado.
- Galerias e capturas são amostras das páginas públicas acessíveis, não acervos pagos integrais.
- Mobbin e Refero ficaram como referências/configurações de MCP oficial, sem conteúdo pago.
- Capturas guardam estilos computados observados, não tokens W3C DTCG completos.
- A licença é metadado e precisa ser revista antes de redistribuição ou entrega derivada.
- Referências de outras marcas servem para estudo; identidade de terceiros não deve ser entregue como identidade de cliente.

## Próxima etapa

Construir o servidor MCP sobre `records` e `records_fts`, usando o pacote local e sem coleta on demand.
