# Etapa 1 — Catálogo de fontes

Gerado por `scripts/build_sources.py` exclusivamente a partir de `fontes-design.md`.
Nenhuma URL foi acessada, nenhum componente foi baixado e nenhum repositório foi clonado.

## Resultado verificado

- **Total geral: 742 entradas**.
- **Seções 1–10: 149 entradas** (uma por destino; a linha com três registries foi separada).
- **Anexo A: 593 registries** (exatamente os 593 exigidos).
- Entradas com `license_declared`: 91. O campo só aparece quando há declaração textual; não foi inferida licença de “free” ou “open source”.
- Registries do anexo sem `item_count` informado (`null`, original “—”): 38.

## Contagem por seção/camada

| Seção/camada | Entradas |
|---|---:|
| 1 | 4 |
| 2 | 8 |
| 3 | 11 |
| 4 | 16 |
| 5 | 639 |
| 6 | 11 |
| 7 | 24 |
| 8 | 12 |
| 9 | 6 |
| 10 | 11 |
| **Total** | **742** |

A camada 5 reúne a seleção das subseções 5.1–5.4 e todo o Anexo A, conforme o briefing.

## Contagem por método

| Método | Entradas |
|---|---:|
| gallery | 27 |
| git | 14 |
| manual | 1 |
| mcp | 12 |
| shadcn-registry | 633 |
| site | 55 |
| **Total** | **742** |

## Saúde dos 593 registries do Anexo A

| Status no texto | Quantidade |
|---|---:|
| ok | 484 |
| degradado | 50 |
| fora do ar | 57 |
| observando | 2 |
| **Total** | **593** |

Os valores conferem com o resumo da seção 5: 484 saudáveis (`ok`), 50 degradados, 57 fora do ar e 2 em observação.

## Decisões e ambiguidades reais

1. **Uma fonte sem URL**: `Impeccable document / extract` (seção 9, linha 208) é uma skill local. Foi preservada com `url: null` e `metodo: manual`; não foi inventada uma URL.
2. **Múltiplos destinos**: URLs distintas de uma mesma linha geram entradas separadas e são ligadas por `related_sources`. A linha 91 contém três fontes (`@formcn`, `@formscn`, `@buzzform`), separadas com seus aliases e contagens.
3. **Seleção × Anexo A**: os registries destacados em 5.1–5.3 também aparecem no anexo. Permanecem como entradas distintas porque carregam contextos diferentes; `annex_source_id` / `listed_in_sections` preservam o relacionamento. Portanto, o total de entradas não é uma contagem de produtos únicos.
4. **Método editorial**: a classificação usa a seção e o destino declarados. Seção 7 = `gallery`; seção 8 = `mcp`; registries da seção 5 = `shadcn-registry`; GitHub = `git`; demais destinos web = `site`; ausência de URL = `manual`. O JSON oficial do diretório usa `shadcn-registry`; os demais diretórios de 5.4 usam `gallery`, exceto o repositório GitHub (`git`).
5. **Licenças parciais ou condicionais**: o texto contém casos como parte MIT/parte paga e “licença por coleção”. `license_declared` é somente a transcrição/extração declarativa, não uma conclusão jurídica nem autorização de coleta. Descrições truncadas no anexo foram preservadas como estão.
6. **Contagens heterogêneas**: `item_count` é o valor do Anexo A, com separador de milhar convertido para inteiro. A contagem da seleção da linha 91 fica em `item_count_listed`; não se somam itens entre seleção e anexo.

## Reprodução e validação

```bash
python3 scripts/build_sources.py
python3 scripts/build_sources.py --check
```

O script valida IDs únicos, campos obrigatórios, métodos, camadas, URLs, sequência e unicidade dos rankings, 593 registries, totais e os quatro valores de saúde. O modo `--check` também faz o round-trip do YAML com PyYAML e exige que o relatório gravado corresponda ao parsing atual.
