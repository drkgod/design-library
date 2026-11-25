#!/usr/bin/env python3
"""Etapa 1: cataloga as fontes de fontes-design.md, sem acessar a rede.

Uso (a partir da raiz do repositório):
    python3 scripts/build_sources.py
    python3 scripts/build_sources.py --check

Requer Python 3.10+ e PyYAML 6+. O modo --check não regrava os arquivos:
compara o YAML existente com o parsing e valida o relatório gerado.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import dataclass
from pathlib import Path
import re
import sys
from typing import Any

import yaml

ROOT = Path(__file__).resolve().parents[1]
INPUT = ROOT / "fontes-design.md"
OUTPUT = ROOT / "sources" / "sources.yaml"
REPORT = ROOT / "reports" / "etapa-1-catalogo.md"
METHODS = {"shadcn-registry", "git", "gallery", "site", "mcp", "manual"}
EXPECTED_REGISTRY_COUNT = 593
EXPECTED_STATUS = {"ok": 484, "degradado": 50, "fora do ar": 57, "observando": 2}
URL_RE = re.compile(r"https?://[^\s`·]+")
REGISTRY_RE = re.compile(r"`(@[^`]+)`")


@dataclass(frozen=True)
class Row:
    line: int
    section: int
    subsection: str | None
    cells: list[str]


def cells(line: str) -> list[str]:
    return [cell.strip() for cell in line.strip().strip("|").split("|")]


def urls(text: str) -> list[str]:
    return [url.rstrip(".,;:)") for url in URL_RE.findall(text)]


def slug(text: str) -> str:
    text = re.sub(r"`(@[^`]+)`", r"\1", text)
    text = re.sub(r"\s*\([^)]*\)", "", text)
    text = text.lower().replace("@", "")
    text = re.sub(r"[^a-z0-9]+", "-", text).strip("-")
    if not text:
        raise ValueError(f"Nome sem slug utilizável: {text!r}")
    return text


def source_name(raw: str) -> str:
    """Remove apenas a marcação Markdown do nome, preservando aliases do texto."""
    return re.sub(r"`(@[^`]+)`", r"\1", raw)


def declared_license(collection: str) -> str | None:
    """Extrai o conteúdo declarativo entre parênteses, sem inferir licença."""
    match = re.search(r"\(([^()]*)\)", collection)
    if not match:
        return None
    value = match.group(1).strip()
    # Estes textos são restrições/ausência de declaração, não uma licença.
    if value in {"conferir licença", "licença não declarada", "licença varia por skill"}:
        return None
    return value


def registry_license(description: str) -> str | None:
    """Extrai a oração declarativa, mantendo ressalvas e escopo do texto.

    “Free”/“open source” sozinhos não geram o campo. Quando há uma licença
    explícita, preserva-se a frase inteira (inclusive “parte”, “core”, Pro etc.)
    para não transformar uma licença parcial em licença geral.
    """
    license_token = re.compile(
        r"\b(?:MIT|CC0|Apache(?:\s+2\.0)?|ISC|OFL|BSD(?:-[0-9]-Clause)?|GPL(?:-[0-9.]+)?)\b",
        re.IGNORECASE,
    )
    declarations: list[str] = []
    # O anexo usa ponto final; descrições truncadas continuam sendo preservadas.
    for sentence in re.split(r"(?<=[.!?])\s+", description):
        if license_token.search(sentence):
            declarations.append(sentence.strip())
    return " ".join(declarations) or None


def main_rows(lines: list[str]) -> list[Row]:
    rows: list[Row] = []
    section: int | None = None
    subsection: str | None = None
    for lineno, line in enumerate(lines, 1):
        heading = re.match(r"^## (\d+)\.", line)
        if heading:
            section = int(heading.group(1))
            if section == 11:
                break
            subsection = None
            continue
        subheading = re.match(r"^### (5\.\d+)\s", line)
        if subheading:
            subsection = subheading.group(1)
        if section not in range(1, 11) or not line.startswith("|"):
            continue
        values = cells(line)
        if values[0] in {"Fonte", "Registry", "Diretório", "MCP", "Ferramenta"}:
            continue
        if all(re.fullmatch(r":?-+:?", value) for value in values):
            continue
        rows.append(Row(lineno, section, subsection, values))
    return rows


def annex_rows(lines: list[str]) -> list[Row]:
    rows: list[Row] = []
    in_annex = False
    for lineno, line in enumerate(lines, 1):
        if line.startswith("## Anexo A:"):
            in_annex = True
            continue
        if in_annex and line.startswith("|") and re.match(r"^\| \d+ \|", line):
            rows.append(Row(lineno, 5, "Anexo A", cells(line)))
    return rows


def method_for(row: Row, url: str | None, name: str) -> str:
    if row.section == 5 and name.startswith("@"):
        return "shadcn-registry"
    if row.section == 5 and row.subsection == "5.4":
        if url == "https://ui.shadcn.com/r/registries.json":
            return "shadcn-registry"
        if url and url.startswith("https://github.com/"):
            return "git"
        return "gallery"
    if row.section == 7:
        return "gallery"
    if row.section == 8:
        return "mcp"
    if url is None:
        return "manual"
    if url.startswith("https://github.com/"):
        return "git"
    return "site"


def split_main_row(row: Row) -> list[dict[str, Any]]:
    """Cria um registro por URL/destino, inclusive os três nomes da linha 91."""
    values = row.cells
    raw_name = values[0]
    link_cell = values[-1]
    row_urls = urls(link_cell)
    collection = values[-2] if len(values) >= 3 else ""
    description = " | ".join(values[1:-2]) if len(values) > 3 else ""

    # A linha de formulários tem três registries, três contagens e três URLs.
    names = REGISTRY_RE.findall(raw_name)
    if len(names) > 1:
        if len(names) != len(row_urls):
            raise ValueError(f"Linha {row.line}: nomes e URLs não correspondem")
        counts = [part.strip() for part in values[1].split("/")]
        result = []
        for index, (name, url) in enumerate(zip(names, row_urls)):
            item = make_main_entry(
                row, name, url, collection, description,
                aliases=[n for n in names if n != name],
            )
            if index < len(counts):
                item["item_count_listed"] = int(counts[index].replace(".", ""))
            result.append(item)
        return result

    if not row_urls:
        return [make_main_entry(row, source_name(raw_name), None, collection, description)]

    # Demais linhas com múltiplas URLs são destinos da mesma fonte.
    result = []
    for index, url in enumerate(row_urls):
        item = make_main_entry(row, source_name(raw_name), url, collection, description)
        if len(row_urls) > 1:
            item["destination_index"] = index + 1
        result.append(item)
    return result


def make_main_entry(
    row: Row,
    name: str,
    url: str | None,
    collection: str,
    description: str,
    aliases: list[str] | None = None,
) -> dict[str, Any]:
    method = method_for(row, url, name)
    base = f"s{row.section:02d}-{slug(name)}"
    entry: dict[str, Any] = {
        "id": base if url is None else f"{base}-{slug(url)}",
        "name": name,
        "camada": row.section,
        "url": url,
        "metodo": method,
    }
    if row.subsection:
        entry["subsecao"] = row.subsection
    if aliases:
        entry["aliases"] = aliases
    if description:
        entry["description"] = description
    if collection:
        entry["collection_declared"] = collection
    license_value = declared_license(collection)
    if license_value:
        entry["license_declared"] = license_value
    entry["source_line"] = row.line
    return entry


def make_annex_entry(row: Row) -> dict[str, Any]:
    ranking, registry_raw, homepage, count, status, description = row.cells
    registry = source_name(registry_raw)
    item_count = None if count == "—" else int(count.replace(".", ""))
    entry: dict[str, Any] = {
        "id": f"registry-{ranking}-{slug(registry)}",
        "name": registry,
        "camada": 5,
        "url": homepage,
        "metodo": "shadcn-registry",
        "registry": registry,
        "homepage": homepage,
        "item_count": item_count,
        "health_status": status,
        "description": description,
        "ranking": int(ranking),
        "subsecao": "Anexo A",
        "source_line": row.line,
    }
    license_value = registry_license(description)
    if license_value:
        entry["license_declared"] = license_value
    return entry


def add_relationships(entries: list[dict[str, Any]]) -> None:
    """Liga destinos da mesma linha e a seleção 5.x ao registro do Anexo A."""
    by_line: dict[int, list[dict[str, Any]]] = {}
    for entry in entries:
        if entry.get("subsecao") != "Anexo A":
            by_line.setdefault(entry["source_line"], []).append(entry)
    for group in by_line.values():
        if len(group) > 1:
            ids = [entry["id"] for entry in group]
            for entry in group:
                entry["related_sources"] = [value for value in ids if value != entry["id"]]

    annex_by_registry = {entry["registry"]: entry for entry in entries if "registry" in entry}
    for entry in entries:
        if "registry" in entry or not entry["name"].startswith("@"):
            continue
        annex = annex_by_registry.get(entry["name"])
        if annex:
            entry["registry"] = entry["name"]
            entry["annex_source_id"] = annex["id"]
            annex["listed_in_sections"] = [entry["id"]]


def build(lines: list[str]) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for row in main_rows(lines):
        entries.extend(split_main_row(row))
    entries.extend(make_annex_entry(row) for row in annex_rows(lines))
    add_relationships(entries)
    return entries


def validate(entries: list[dict[str, Any]]) -> dict[str, Any]:
    errors: list[str] = []
    ids = [entry.get("id") for entry in entries]
    if len(ids) != len(set(ids)):
        errors.append("IDs duplicados: " + str([key for key, n in Counter(ids).items() if n > 1]))
    required = {"id", "name", "camada", "url", "metodo"}
    for entry in entries:
        missing = required - entry.keys()
        if missing:
            errors.append(f"{entry.get('id')}: faltam {sorted(missing)}")
        if entry.get("metodo") not in METHODS:
            errors.append(f"{entry.get('id')}: método inválido")
        if entry.get("camada") not in range(1, 11):
            errors.append(f"{entry.get('id')}: camada inválida")
        if entry.get("url") is not None and not re.match(r"^https?://", entry["url"]):
            errors.append(f"{entry.get('id')}: URL inválida")

    registries = [entry for entry in entries if entry.get("subsecao") == "Anexo A"]
    if len(registries) != EXPECTED_REGISTRY_COUNT:
        errors.append(f"Anexo A: {len(registries)} != {EXPECTED_REGISTRY_COUNT}")
    if [entry["ranking"] for entry in registries] != list(range(1, EXPECTED_REGISTRY_COUNT + 1)):
        errors.append("Anexo A: ranking não é sequencial de 1 a 593")
    if len({entry["registry"] for entry in registries}) != EXPECTED_REGISTRY_COUNT:
        errors.append("Anexo A: registry duplicado")
    annex_required = {"registry", "homepage", "item_count", "health_status", "description", "ranking"}
    for entry in registries:
        if annex_required - entry.keys():
            errors.append(f"{entry['id']}: campos do anexo ausentes")
    statuses = Counter(entry["health_status"] for entry in registries)
    if dict(statuses) != EXPECTED_STATUS:
        errors.append(f"Status do anexo: {dict(statuses)} != {EXPECTED_STATUS}")

    main = [entry for entry in entries if entry.get("subsecao") != "Anexo A"]
    expected_main = 149
    if len(main) != expected_main:
        errors.append(f"Seções 1–10: {len(main)} != {expected_main}")
    if len(entries) != expected_main + EXPECTED_REGISTRY_COUNT:
        errors.append(f"Total: {len(entries)} != {expected_main + EXPECTED_REGISTRY_COUNT}")
    if errors:
        raise ValueError("\n".join(errors))
    return {
        "total": len(entries),
        "main": len(main),
        "registries": len(registries),
        "by_section": Counter(entry["camada"] for entry in entries),
        "by_method": Counter(entry["metodo"] for entry in entries),
        "statuses": statuses,
        "null_urls": [entry["id"] for entry in entries if entry["url"] is None],
        "null_item_counts": sum(entry["item_count"] is None for entry in registries),
        "licenses": sum("license_declared" in entry for entry in entries),
    }


def yaml_text(entries: list[dict[str, Any]]) -> str:
    header = """# Gerado por scripts/build_sources.py a partir de fontes-design.md.
# Etapa 1: somente catálogo; nenhum componente foi baixado.
# Anexo A usa camada 5. url: null representa a única fonte local sem URL.
# license_declared reproduz apenas declarações presentes no texto-fonte.
version: 1
source_file: fontes-design.md
sources:
"""
    body = yaml.safe_dump(
        entries, allow_unicode=True, sort_keys=False, width=120, default_flow_style=False
    )
    return header + "\n".join("  " + line if line else line for line in body.splitlines()) + "\n"


def report_text(stats: dict[str, Any]) -> str:
    section_rows = "\n".join(
        f"| {section} | {stats['by_section'].get(section, 0)} |" for section in range(1, 11)
    )
    method_rows = "\n".join(
        f"| {method} | {stats['by_method'].get(method, 0)} |" for method in sorted(METHODS)
    )
    status_rows = "\n".join(
        f"| {status} | {stats['statuses'][status]} |" for status in ["ok", "degradado", "fora do ar", "observando"]
    )
    return f"""# Etapa 1 — Catálogo de fontes

Gerado por `scripts/build_sources.py` exclusivamente a partir de `fontes-design.md`.
Nenhuma URL foi acessada, nenhum componente foi baixado e nenhum repositório foi clonado.

## Resultado verificado

- **Total geral: {stats['total']} entradas**.
- **Seções 1–10: {stats['main']} entradas** (uma por destino; a linha com três registries foi separada).
- **Anexo A: {stats['registries']} registries** (exatamente os 593 exigidos).
- Entradas com `license_declared`: {stats['licenses']}. O campo só aparece quando há declaração textual; não foi inferida licença de “free” ou “open source”.
- Registries do anexo sem `item_count` informado (`null`, original “—”): {stats['null_item_counts']}.

## Contagem por seção/camada

| Seção/camada | Entradas |
|---|---:|
{section_rows}
| **Total** | **{stats['total']}** |

A camada 5 reúne a seleção das subseções 5.1–5.4 e todo o Anexo A, conforme o briefing.

## Contagem por método

| Método | Entradas |
|---|---:|
{method_rows}
| **Total** | **{stats['total']}** |

## Saúde dos 593 registries do Anexo A

| Status no texto | Quantidade |
|---|---:|
{status_rows}
| **Total** | **{stats['registries']}** |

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
"""


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="valida sem regravar os arquivos")
    args = parser.parse_args()
    lines = INPUT.read_text(encoding="utf-8").splitlines()
    entries = build(lines)
    stats = validate(entries)
    expected_yaml = yaml_text(entries)
    expected_report = report_text(stats)

    if args.check:
        if not OUTPUT.exists() or not REPORT.exists():
            raise FileNotFoundError("Catálogo ou relatório ausente; execute sem --check")
        loaded = yaml.safe_load(OUTPUT.read_text(encoding="utf-8"))
        if not isinstance(loaded, dict) or loaded.get("sources") != entries:
            raise ValueError("sources.yaml diverge do parsing atual ou não tem a estrutura esperada")
        if OUTPUT.read_text(encoding="utf-8") != expected_yaml:
            raise ValueError("sources.yaml não corresponde à saída reproduzível")
        if REPORT.read_text(encoding="utf-8") != expected_report:
            raise ValueError("Relatório não corresponde às contagens atuais")
        # Valida novamente o que foi efetivamente lido do YAML, não só o objeto em memória.
        validate(loaded["sources"])
    else:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        REPORT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(expected_yaml, encoding="utf-8")
        REPORT.write_text(expected_report, encoding="utf-8")
        loaded = yaml.safe_load(OUTPUT.read_text(encoding="utf-8"))
        validate(loaded["sources"])

    print(f"OK: {stats['total']} entradas; {stats['main']} nas seções 1–10; {stats['registries']} no Anexo A")
    print("Por seção:", dict(sorted(stats["by_section"].items())))
    print("Por método:", dict(sorted(stats["by_method"].items())))
    print("Saúde do anexo:", dict(stats["statuses"]))
    print(f"Licenças declaradas: {stats['licenses']}; item_count ausente: {stats['null_item_counts']}")
    print(f"YAML: {OUTPUT.relative_to(ROOT)}")
    print(f"Relatório: {REPORT.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except (ValueError, FileNotFoundError, yaml.YAMLError) as exc:
        print(f"ERRO: {exc}", file=sys.stderr)
        raise SystemExit(1)
