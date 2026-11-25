# design-library

Acervo próprio de estilos, componentes, regras e referências de design, preparado para alimentar um MCP em etapa futura. Este repositório contém o código, o catálogo e os relatórios; o conteúdo pesado fica em `data/`, fora do Git.

## Requisitos

- Node 22 e pnpm 10
- Git
- Chromium para capturas visuais (`CHROMIUM_PATH` configurável)

## Uso

```bash
pnpm install
cp .env.example .env
pnpm test
pnpm typecheck
python3 scripts/build_sources.py --check
pnpm collect:shadcn-directory
pnpm collect:shadcn-items --resume
pnpm collect:git-repos --resume
pnpm collect:galleries --max-sites 500
pnpm collect:site-capture --max-sites 500 --resume
pnpm collect:references
pnpm build:db
pnpm search "data table filtros"
```

Todos os downloads usam cache por URL, concorrência limitada por host, retry com backoff e timeout. `--resume` reutiliza itens concluídos. `--registries @spell,@magicui,@kibo-ui` restringe uma execução. Não há bypass de autenticação, CAPTCHA ou paywall.

## Dados

- `data/library/components/<registry>/<item>/`: JSON, arquivos e `meta.yaml`.
- `data/library/styles/`: DESIGN.md, tokens e capturas quando disponíveis.
- `data/library/rules/`: regras extraídas dos repositórios.
- `data/library/references/`: referências e previews públicos.
- `data/vendor/`: clones rasos dos repositórios.
- `data/library.db`: SQLite com FTS5.

`DESIGN_LIBRARY_DATA_DIR` permite apontar o banco para outra área de dados. O pacote de dados é distribuído separadamente deste repositório.

## Limites conhecidos

- O diretório oficial tinha 593 registries na coleta; 57 foram marcados como indisponíveis e pulados.
- Registries e itens que exigem autenticação ficam registrados como erro, sem tentativa de contorno.
- `SITES_PROPRIOS` veio vazio; nenhum site próprio foi inventado.
- As capturas de sites guardam estilos computados observados. Elas não fingem ser tokens W3C DTCG completos.
- A licença é metadado e precisa ser verificada antes de redistribuir ou entregar trabalho derivado a cliente.

## Relatórios

`reports/` registra cada etapa, erros e comandos de retomada. O relatório final consolida os números realmente verificados.
