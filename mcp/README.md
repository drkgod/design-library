# Design Library MCP

Servidor MCP local e offline sobre o acervo validado. Ele entrega busca, código real, estilos, regras, referências, receitas e composição de kits. Não faz coleta nem instala código durante as chamadas.

## Ferramentas

- `library_stats`: integridade, contagens e limites.
- `search_design`: busca por intenção, tipo, fonte, modo, framework e paginação.
- `get_component`: código real e metadados.
- `get_style`: DESIGN.md, tokens e previews.
- `get_rule`: regras de interface.
- `get_reference`: referências visuais e previews públicos.
- `get_install_recipe`: arquivos, dependências e integração.
- `compose_ui_kit`: kit coerente para uma intenção, com checklist.

## Rodar localmente

```bash
cd /CAMINHO/ABSOLUTO/design-library
pnpm install
# Extraia o pacote validado em data/ ou defina DESIGN_LIBRARY_DATA_DIR.
pnpm mcp:doctor
pnpm mcp:start
```

O comando `mcp:doctor` testa o protocolo MCP, as oito ferramentas, quatro buscas, leitura de código e um kit de CRM completo.

## Claude Code

Copie `mcp/claude-code.json` para a configuração do cliente, substituindo `/CAMINHO/ABSOLUTO` pelo caminho real. Ou execute, na pasta do projeto:

```bash
claude mcp add design-library --scope user -- pnpm --dir /CAMINHO/ABSOLUTO/design-library mcp:start
```

Defina `DESIGN_LIBRARY_DATA_DIR` se os dados não estiverem em `design-library/data`.

## Cursor

Use `mcp/cursor.json` como base em `.cursor/mcp.json`, com o caminho absoluto correto.

## Codex

Use `mcp/codex.toml` como base, com o caminho absoluto correto.

## HTTP privado opcional

O modo recomendado é stdio. HTTP só é necessário para outra máquina na rede privada:

```bash
MCP_AUTH_TOKEN='troque-por-um-token-longo-e-aleatorio' pnpm mcp:http
# POST http://127.0.0.1:8787/mcp
# Authorization: Bearer <token>
# GET /health não exige token e só informa status.
```

Para bind fora de localhost é obrigatório definir `MCP_ALLOW_REMOTE=true`. Não exponha o serviço diretamente na internet.

## Atualização do snapshot

Colete e valide em staging, nunca durante uma chamada do MCP. Depois de `integrity_check`, testes e buscas de regressão, troque o diretório apontado por `DESIGN_LIBRARY_DATA_DIR` e reinicie o processo. Preserve o snapshot anterior para rollback.
