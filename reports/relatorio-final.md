# Relatório final — design-library

Gerado em 2026-11-25T15:52:33.579Z a partir de `data/library.db`. **Relatório de cobertura real, não promessa de completude.**

## Resumo

- Registros no banco (inclui índices e referências): **188.960**.
- Itens shadcn com código salvo e confirmado: **79.178**.
- Falhas de itens registradas: **15.705**.
- Índices shadcn válidos: **519**; falhas de índice: **17**.
- Diretório oficial: 593 registries; 57 foram marcados `unavailable` e não processados.
- Total anunciado pelo diretório: 158.618 itens. Esse número não representa downloads concluídos.
- Banco SQLite: 233.1 MiB, com FTS5.

## Registros por tipo

| Tipo | Quantidade |
|---|---:|
| bloco | 47.183 |
| componente | 137.661 |
| estilo | 1.691 |
| ferramenta | 12 |
| referencia | 293 |
| regra | 104 |
| tela | 2.016 |

## Registros por camada

| Camada | Quantidade |
|---|---:|
| 1 | 4 |
| 10 | 11 |
| 2 | 112 |
| 3 | 115 |
| 4 | 16 |
| 5 | 188.425 |
| 6 | 11 |
| 7 | 248 |
| 8 | 12 |
| 9 | 6 |

## Status dos registros

| Status | Quantidade |
|---|---:|
| completo | 3.402 |
| indice | 185.449 |
| referencia | 109 |

## Coletas

| Coleta | Estado | Quantidade |
|---|---|---:|
| galleries | erro | 6 |
| galleries | ok | 15 |
| git-repos | ok | 17 |
| shadcn-directory | erro | 17 |
| shadcn-directory | ok | 519 |
| shadcn-items | erro | 15.705 |
| shadcn-items | ok | 79.178 |
| site-capture | erro | 68 |
| site-capture | ok | 29 |

## Erros por HTTP

| Coleta | HTTP | Quantidade |
|---|---:|---:|
| galleries | 403 | 5 |
| galleries | outro | 1 |
| shadcn-directory | 403 | 10 |
| shadcn-directory | 404 | 3 |
| shadcn-directory | 402 | 2 |
| shadcn-directory | outro | 2 |
| shadcn-items | 401 | 11.908 |
| shadcn-items | 403 | 3.039 |
| shadcn-items | 429 | 504 |
| shadcn-items | outro | 129 |
| shadcn-items | 404 | 62 |
| shadcn-items | 503 | 33 |
| shadcn-items | 502 | 30 |
| site-capture | outro | 68 |

401/402 = exige autenticação/pagamento. 403/404 = bloqueio ou ausência. Não houve bypass de login, CAPTCHA ou paywall. Erros temporários podem ser repetidos com `--resume`; erros permanentes são pulados nessa modalidade.

## Índices não obtidos

- @amplo: {"message":"HTTP 403 em https://amplo.ale.design/r/registry.json","status":403,"retryAfter":null}
- @billingsdk: {"message":"HTTP 403 em https://billingsdk.com/r/registry.json","status":403,"retryAfter":null}
- @blockus: {"message":"JSON inválido em https://blockus.lndevui.com/r/registry.json: Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON","status":null,"retryAfter":null}
- @chamaac: {"message":"HTTP 403 em https://chamaac.com/r/registry.json","status":403,"retryAfter":null}
- @heatmap: {"message":"HTTP 403 em https://shadcn-heatmap.pages.dev/r/registry.json","status":403,"retryAfter":null}
- @mui-treasury: {"message":"HTTP 403 em https://mui-treasury.com/r/registry.json","status":403,"retryAfter":null}
- @n3wth: {"message":"JSON inválido em https://kit.n3wth.com/r/registry.json: Unexpected token '<', \"<!DOCTYPE \"... is not valid JSON","status":null,"retryAfter":null}
- @phucbm: {"message":"HTTP 404 em https://phucbm.com/r/registry.json","status":404,"retryAfter":null}
- @prestige: {"message":"HTTP 403 em https://prestigeui.com/r/registry.json","status":403,"retryAfter":null}
- @ratneshc: {"message":"HTTP 402 em https://ratneshc.com/r/registry.json","status":402,"retryAfter":null}
- @scrollxui: {"message":"HTTP 402 em https://www.scrollxui.dev/registry/registry.json","status":402,"retryAfter":null}
- @shadcn-studio: {"message":"HTTP 404 em https://shadcnstudio.com/r/default/registry.json","status":404,"retryAfter":null}
- @shadcn-table: {"message":"HTTP 404 em https://www.shadcn-table.com/r/default/registry.json","status":404,"retryAfter":null}
- @shoogle: {"message":"HTTP 403 em https://shoogle.dev/r/registry.json","status":403,"retryAfter":null}
- @skecher-ui: {"message":"HTTP 403 em https://skecher-ui.com/r/registry.json","status":403,"retryAfter":null}
- @spaceui: {"message":"HTTP 403 em https://www.spaceui.one/r/registry.json","status":403,"retryAfter":null}
- @svgl: {"message":"HTTP 403 em https://svgl.app/r/registry.json","status":403,"retryAfter":null}

## Fontes com mais registros

| Fonte | Registros |
|---|---:|
| @registrydirectory | 48.426 |
| @keyline | 30.195 |
| @hugeicons-animated-vue | 6.122 |
| @shadcnblocks | 5.790 |
| @iconaut | 5.456 |
| @shadcn-ui-blocks | 4.022 |
| @designali | 3.123 |
| @animateicons | 2.852 |
| @beste-ui | 2.586 |
| @reui | 2.038 |
| @vadivam | 2.021 |
| @coolicons | 1.918 |
| @000h-cojeev | 1.876 |
| @cnippet | 1.450 |
| @shadcn-space | 1.368 |
| @movin | 1.350 |
| @shadcnuikit | 1.328 |
| @react-bits | 1.286 |
| @ndeko | 1.216 |
| @watermelon | 1.178 |
| @logoforge | 1.031 |
| @astryx | 1.023 |
| @hyperblur | 1.000 |
| @uiable | 965 |
| @remocn | 940 |
| @hextaui | 904 |
| @0nlytype | 848 |
| @esuiss | 817 |
| @soundcn | 816 |
| @animate-ui | 789 |

## Buscas de validação

- `data table filtros`: 232 resultados
- `pricing`: 1.996 resultados
- `dashboard kpi`: 239 resultados
- `login`: 537 resultados

## Comandos de retomada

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

## Pendências e limites

- SITES_PROPRIOS veio vazio; nenhum site próprio foi inventado.
- A captura de galerias é uma amostra das páginas públicas acessíveis, não o acervo integral pago.
- Mobbin e Refero ficaram como referências/configuração de MCP oficial, sem conteúdo pago.
- Capturas visuais guardam estilos computados observados, não tokens W3C DTCG completos.
- O acervo inclui referências de outras marcas para estudo; identidade de terceiros não deve ser entregue como identidade de cliente.
- A licença é metadado e precisa ser revista antes de redistribuição ou entrega derivada.
- Próxima etapa: construir o servidor MCP sobre `records` e `records_fts`, sem nova coleta on demand.
