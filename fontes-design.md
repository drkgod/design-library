# Fontes de design para o banco próprio

Levantamento feito em 25/11/2026. Todas as URLs foram testadas nessa data. As que deram 403 ou 429 são sites que bloqueiam robôs, mas abrem no navegador (Lapa Ninja, Land-book, Behance, Uiverse, SaaSFrame, Siteinspire). Quando a licença aparece com "(repo)", ela foi conferida no GitHub. As outras vêm do site ou de terceiros e precisam ser relidas antes de baixar.

## Legenda da coluna "Coleta"


---

## 1. Formatos e padrões (o esquema do banco)

| Fonte | O que é | Coleta | Link |
|---|---|---|---|
| DESIGN.md (Google) | Especificação do arquivo que descreve um design system para agentes. Refero, Better Design e awesome-design-md seguem esse formato | LIVRE (Apache 2.0, repo) | https://github.com/google-labs-code/design.md |
| Design Tokens (W3C DTCG) | Formato padrão de tokens em JSON (cor, tipografia, espaçamento, sombra). Versão estável 2025.10 | LIVRE | https://www.designtokens.org/tr/2025.10/format/ |
| shadcn registry | Esquema `registry.json` / `registry-item.json` para distribuir componentes | LIVRE (MIT, repo) | https://ui.shadcn.com/docs/registry |
| Style Dictionary | Converte tokens em CSS, Tailwind, iOS e Android | LIVRE (Apache 2.0) | https://styledictionary.com |

## 2. Método e skills (a camada "tipo Impeccable")

| Fonte | O que é | Coleta | Link |
|---|---|---|---|
| Impeccable | Skill com comandos (shape, critique, audit, polish, extract, document...), modos Persuade/Operate/Read/Experience, piso de qualidade e detector de padrões ruins. Já instalada em `~/.claude/skills/impeccable` (v4.10.0) | LIVRE (Apache 2.0, repo) | https://github.com/pbakaus/impeccable · https://impeccable.style |
| taste-skill | Skill de frontend com regras opinativas contra o visual genérico de IA | LIVRE (MIT, repo) | https://github.com/Leonxlnx/taste-skill |
| UI/UX Pro Max | Skill com base de estilos, paletas, tipografia e regras de UX. Já instalada como plugin | LIVRE (MIT, repo) | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| Anthropic skills | Skills oficiais, inclusive a `frontend-design` | CUIDADO (licença varia por skill) | https://github.com/anthropics/skills |
| Vercel Web Interface Guidelines | Regras concretas de interface: foco, formulários, animação, performance | LIVRE (MIT, repo) | https://github.com/vercel-labs/web-interface-guidelines · https://vercel.com/design/guidelines |
| Laws of UX | Princípios de UX com explicação | SÓ LINK/MCP (conteúdo autoral) | https://lawsofux.com |

## 3. Estilos prontos em DESIGN.md

| Fonte | Tamanho | Coleta | Link |
|---|---|---|---|
| Refero Styles | Mais de 2.000 estilos de sites reais | SÓ LINK/MCP (MCP oficial pago; já bloqueou cliente não oficial) | https://styles.refero.design |
| designmd.app | 759 arquivos (título do site em 25/11/2026) | CUIDADO (licença não declarada) | https://designmd.app |
| designmd.ai | Biblioteca de DESIGN.md | CUIDADO | https://designmd.ai |
| shadcn.io/design | DESIGN.md grátis de marcas reais | CUIDADO | https://www.shadcn.io/design |
| awesome-design-md (VoltAgent) | Cerca de 55 a 59 DESIGN.md (Stripe, Linear, Vercel...), cada um com preview claro e escuro | LIVRE (MIT, repo) | https://github.com/VoltAgent/awesome-design-md |
| awesome-claude-design (VoltAgent) | 68 DESIGN.md | LIVRE (MIT, repo) | https://github.com/VoltAgent/awesome-claude-design |
| Better Design | Design systems com tokens e componentes. Cada um também é um registry shadcn | LIVRE (MIT, repo) | https://better-design.com/design-systems · https://github.com/marvkr/better-design |
| tweakcn | Editor e presets de tema para shadcn | LIVRE (Apache 2.0, repo) | https://tweakcn.com · https://github.com/jnsahaj/tweakcn |
| Mémoire | Contexto de design e checagem de interface para agentes | LIVRE (MIT, repo) | https://github.com/sarveshsea/m-moire |

O DESIGN.md de uma marca real serve como referência de estilo. A identidade de outra empresa não deve ser entregue a cliente.

## 4. Design systems corporativos públicos

São os melhores para **sistemas** (modo Operate), porque documentam tabela, formulário, filtro, estado vazio e mensagem de erro. Estude os padrões, sem copiar a marca.

| Fonte | Destaque | Coleta | Link |
|---|---|---|---|
| Carbon (IBM) | Enterprise, muito dado em tela. Excelente para sistemas | LIVRE (Apache 2.0, repo) | https://carbondesignsystem.com |
| Ant Design | Enterprise e admin, muito usado em ERP | LIVRE (MIT, repo) | https://ant.design |
| Material Design 3 | Google | LIVRE (Apache 2.0, material-web) | https://m3.material.io |
| Spectrum (Adobe) | | LIVRE (Apache 2.0, react-spectrum) | https://spectrum.adobe.com |
| Primer (GitHub) | | LIVRE (MIT, primer/react) | https://primer.style |
| Radix | Primitives, Themes e Colors. É a base do shadcn | LIVRE (MIT, repo) | https://www.radix-ui.com |
| GOV.UK Design System | Referência mundial em formulários e serviços | LIVRE (MIT, govuk-frontend) | https://design-system.service.gov.uk |
| Padrão Digital de Governo (gov.br DS) | Design system do governo brasileiro, em português | CUIDADO (conferir licença) | https://www.gov.br/ds |
| Fluent 2 (Microsoft) | | CUIDADO (licença "other" no repo) | https://fluent2.microsoft.design |
| Atlassian Design System | | CUIDADO (licença própria) | https://atlassian.design |
| Polaris (Shopify) | | CUIDADO (licença própria, "other" no repo) | https://shopify.dev/docs/api/polaris |
| Lightning (Salesforce) | | CUIDADO (licença "other" no repo) | https://www.lightningdesignsystem.com |
| The Component Gallery | Mesmo componente comparado entre dezenas de design systems | SÓ LINK/MCP (curadoria autoral) | https://component.gallery |
| Adele (UXPin) | Repositório de design systems e pattern libraries | SÓ LINK/MCP | https://adele.uxpin.com |
| Design Systems Repo | Coleção de recursos de design system | SÓ LINK/MCP | https://designsystemsrepo.com |
| Open UI | Pesquisa de nome e anatomia de componentes entre bibliotecas | SÓ LINK/MCP | https://open-ui.org |

## 5. Componentes do ecossistema shadcn

O diretório oficial tem **593 registries**: 484 saudáveis, 50 degradados, 57 fora do ar e 2 em observação. Juntos somam cerca de **157 mil itens**. A lista completa está no **Anexo A**; abaixo vai uma seleção por uso. A licença varia por registry. Só as marcadas "(repo)" foram conferidas.

### 5.1 Para sistemas (tabela, formulário, dashboard, admin)

| Registry | Itens | Foco | Coleta | Link |
|---|---|---|---|---|
| `@coss` (antigo Origin UI) | 608 | Componentes de produto no visual padrão do shadcn | CUIDADO | https://coss.com/ui |
| `@kibo-ui` | 41 | Componentes compostos e acessíveis | LIVRE (MIT, repo) | https://www.kibo-ui.com |
| `@reui` | 82 | Componentes de app | CUIDADO | https://reui.io |
| `@diceui` | 267 | Componentes acessíveis | CUIDADO | https://www.diceui.com |
| `@shadcn-table` | 162 | Data table com TanStack Table | CUIDADO | https://www.shadcn-table.com |
| `@data-table-filters` | 15 | Tabela com filtros facetados (OpenStatus) | CUIDADO | https://data-table.openstatus.dev |
| `@niko-table` | 34 | Data table e grid editável | CUIDADO | https://niko-table.com |
| `@keyline-ui` | 189 | Interface densa: toolbar, tabela, inspetor | CUIDADO | https://keyline-ui.dev |
| `@dashboardblocks` | 358 | KPIs, gráficos, tabelas, dashboards completos | CUIDADO | https://www.dashboardblocks.com |
| `@dashboardcn` | 54 | Cards de KPI, gráficos, funis | CUIDADO | https://dashboardcn.com |
| `@minidev` | 557 | Data table, billing, configurações (grátis) | CUIDADO | https://ui.minidev.pro |
| `@overtrue` | 285 | Painel admin e console | CUIDADO | https://ui.overtrue.xyz |
| `@paceui` | 302 | Blocos para app e dashboard | CUIDADO | https://paceui.com |
| `@billingsdk` | 35 | Telas de cobrança e assinatura | CUIDADO | https://billingsdk.com |
| `@formcn` / `@formscn` / `@buzzform` | 9 / 30 / 48 | Construtores de formulário | CUIDADO | https://formcn.dev · https://www.formscn.space · https://form.buildnbuzz.com |
| `@shadcnblocks` | 5.790 | 1.429 blocos e templates de admin; a parte Premium é paga | CUIDADO | https://shadcnblocks.com |
| `@shadcnuikit` | 1.328 | Dashboards admin e templates | CUIDADO | https://shadcnuikit.com |
| `@shadcn-space` | 1.336 | Componentes e blocos variados | CUIDADO | https://shadcnspace.com |
| `@shadcn-studio` | 1.016 | Componentes, blocos e temas | CUIDADO | https://shadcnstudio.com |
| shadcn-admin (template, fora do diretório) | — | Admin completo em shadcn | LIVRE (MIT, repo) | https://github.com/satnaing/shadcn-admin |
| Tremor (biblioteca, fora do diretório) | — | Gráficos e dashboards para copiar e colar | LIVRE (Apache 2.0, repo) | https://www.tremor.so |

### 5.2 Para landing page, marketing e animação

| Registry | Itens | Coleta | Link |
|---|---|---|---|
| `@spell` | 33 | LIVRE (MIT, repo) | https://spell.sh |
| `@magicui` | 260 | LIVRE (MIT, repo) | https://magicui.design |
| `@aceternity` | 321 | CUIDADO (parte paga) | https://ui.aceternity.com |
| `@react-bits` | 1.286 | CUIDADO (licença "other" no repo, não é MIT puro) | https://reactbits.dev |
| `@animate-ui` | 789 | CUIDADO (licença "other" no repo) | https://animate-ui.com |
| `@cult-ui` | 307 | CUIDADO | https://www.cult-ui.com |
| `@kokonutui` | 121 | CUIDADO | https://kokonutui.com |
| `@motion-primitives` | 33 | CUIDADO | https://www.motion-primitives.com |
| `@tailark` | 476 | CUIDADO | https://tailark.com |
| `@smoothui` | 275 | CUIDADO | https://smoothui.dev |
| `@eldoraui` | 115 | CUIDADO | https://eldoraui.site |
| `@skiper-ui` | 37 | CUIDADO | https://skiper-ui.com |
| `@efferd` | 249 | CUIDADO | https://efferd.com |
| `@01orbital` | 602 | CUIDADO (parte MIT, parte paga) | https://01orbital.dev |
| `@000h-cojeev` | 1.876 | CUIDADO | https://cojeev.com/ui |

### 5.3 Para IA e chat (se os sistemas tiverem assistente)

| Registry | Itens | Coleta | Link |
|---|---|---|---|
| `@ai-elements` (Vercel) | 141 | CUIDADO | https://ai-sdk.dev/elements |
| `@assistant-ui` | 175 | CUIDADO | https://www.assistant-ui.com |
| `@prompt-kit` | 23 | CUIDADO | https://www.prompt-kit.com |

### 5.4 Diretórios para descobrir mais

| Diretório | Link |
|---|---|
| Diretório oficial do shadcn (página) | https://ui.shadcn.com/docs/directory |
| Diretório oficial do shadcn (JSON com os 593) | https://ui.shadcn.com/r/registries.json |
| registry.directory (comunidade) | https://github.com/rbadillap/registry.directory |
| shadcn.io: registries | https://www.shadcn.io/awesome/registries |
| 21st.dev (comunidade de componentes) | https://21st.dev |

## 6. Outras bibliotecas de componentes (fora do shadcn)

| Fonte | Destaque | Coleta | Link |
|---|---|---|---|
| HyperUI | HTML + Tailwind, sem JS | LIVRE (MIT, repo) | https://hyperui.dev |
| Flowbite | Tailwind + JS, inclui admin. O núcleo é aberto e o Pro é pago | LIVRE (MIT, repo do núcleo) | https://flowbite.com |
| daisyUI | Classes e temas para Tailwind | LIVRE (MIT, repo) | https://daisyui.com |
| Preline | Tailwind | CUIDADO (licença "other" no repo) | https://preline.co |
| HeroUI | React | LIVRE (Apache 2.0, repo) | https://www.heroui.com |
| Mantine | React, forte para admin | LIVRE (MIT, repo) | https://mantine.dev |
| Park UI | Ark UI + Panda/Tailwind | LIVRE (MIT, repo) | https://park-ui.com |
| Untitled UI React | Tem parte grátis e parte paga | CUIDADO | https://www.untitledui.com/react |
| Uiverse | Elementos da comunidade em HTML/CSS | LIVRE (MIT, repo) | https://uiverse.io |
| Refine | Framework React para admin e CRUD | LIVRE (MIT) | https://refine.dev |
| Tailwind Plus (antigo Tailwind UI + Catalyst) | Pago; a licença proíbe redistribuir | SÓ LINK/MCP | https://tailwindcss.com/plus |

## 7. Referências visuais (galerias de telas e sites)

Todas são **SÓ LINK/MCP**: o acervo pertence aos autores ou é pago. Para sistemas, as mais úteis são Mobbin, Page Flows, SaaSFrame, Nicelydone e SaaS UI.

| Fonte | O que tem | Acesso | Link |
|---|---|---|---|
| Mobbin | Mais de 600 mil telas e fluxos de apps reais | MCP oficial (planos Pro/Team) | https://mobbin.com · https://mobbin.com/mcp |
| Refero | Telas, fluxos e estilos de produtos reais | MCP oficial (pago) | https://refero.design |
| Inspora | Arquivo curado de inspiração (web, branding, produto, motion) | Só navegador | https://www.inspora.design |
| Page Flows (incorporou o Screenlane) | Fluxos de UX gravados | Pago | https://pageflows.com |
| SaaSFrame | Páginas e fluxos de SaaS | Parte paga | https://www.saasframe.io |
| SaaS UI Design | Interfaces de SaaS | Navegador | https://www.saasui.design |
| Nicelydone | Telas de SaaS | Navegador | https://nicelydone.club |
| Lapa Ninja | Mais de 7.300 landing pages | Grátis | https://www.lapa.ninja |
| Land-book | Landing pages | Navegador | https://land-book.com |
| Recent (antigo Godly) | Sites experimentais | Navegador | https://recent.design |
| Awwwards | Sites premiados | Navegador | https://www.awwwards.com |
| Siteinspire | Sites curados | Navegador | https://www.siteinspire.com |
| Minimal Gallery | Sites minimalistas | Navegador | https://minimal.gallery |
| One Page Love | Sites de uma página | Navegador | https://onepagelove.com |
| httpster | Sites curados | Navegador | https://httpster.net |
| Navbar Gallery | Só barras de navegação | Navegador | https://www.navbar.gallery |
| Dark Design | Sites em modo escuro | Navegador | https://www.dark.design |
| Collect UI | Interfaces por categoria | Navegador | https://collectui.com |
| Checklist Design | Checklists de páginas e componentes | Navegador | https://www.checklist.design |
| Cosmos | Moodboards | Navegador | https://www.cosmos.so |
| Dribbble | Shots de designers | Navegador | https://dribbble.com |
| Behance | Projetos de designers | Navegador | https://www.behance.net |
| Figma Community | Arquivos e kits (licença por arquivo) | CUIDADO | https://www.figma.com/community |

## 8. MCPs de design (plugar direto, sem baixar nada)

| MCP | O que faz | Custo | Instalação / link |
|---|---|---|---|
| shadcn MCP | Busca e instala de qualquer registry configurado no `components.json` | Grátis | `npx shadcn@latest mcp init --client claude` · https://ui.shadcn.com/docs/mcp |
| Mobbin MCP | `search_screens`, `search_flows`, `search_sections` | Pro/Team | `claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp` |
| Refero MCP | Estilos, telas e fluxos | Pago (Pro/Team/Lifetime) | `https://api.refero.design/mcp` com token Bearer · https://doc.refero.design/mcp/getting-started |
| Better Design | `find-design-system`, `get-design-system-kit`, `get-ui-principle`, `get-ux-principle`, `find-icons`, `get-review-rules` | Grátis (gera chave na instalação) | `npx better-design` · https://github.com/marvkr/better-design |
| dembrandt | Extrai o design system de um site (logo, cores, tipografia) | Grátis (MIT) | `npx -y dembrandt mcp` · https://github.com/dembrandt/dembrandt |
| 21st.dev Magic | Gera componentes usando a biblioteca 21st como inspiração | Chave de API | https://github.com/21st-dev/magic-mcp |
| Magic UI MCP | Componentes do Magic UI | Grátis (MIT) | https://github.com/magicuidesign/mcp |
| Figma MCP | Lê frames, variáveis e componentes do Figma | Conta Figma | https://help.figma.com/hc/en-us/articles/32132100833559 |
| Playwright MCP | Navega e captura sites (útil na ingestão) | Grátis (Apache 2.0) | https://github.com/microsoft/playwright-mcp |
| Context7 | Documentação atualizada de bibliotecas | Grátis | https://context7.com |
| shadcn.io MCP | Busca em mais de 6.000 blocos | Pago | https://www.shadcn.io/mcp |

## 9. Ferramentas para extrair e baixar

| Ferramenta | Para quê | Coleta | Link |
|---|---|---|---|
| dembrandt | Extrai tokens de qualquer site: `npx dembrandt install-browser` e depois `npx dembrandt seusite.com` | LIVRE (MIT, repo) | https://github.com/dembrandt/dembrandt |
| Playwright | Navegador automatizado: estilos computados, screenshots, HTML de seções | LIVRE (Apache 2.0) | https://playwright.dev |
| Project Wallace | Análise de CSS (cores, fontes, complexidade) | Ferramenta | https://www.projectwallace.com |
| CSS Stats | Estatísticas do CSS de um site | Ferramenta | https://cssstats.com |
| shadcn CLI | `shadcn search`, `shadcn view`, `shadcn add` | LIVRE (MIT) | https://ui.shadcn.com/docs/cli |
| Impeccable `document` / `extract` | Gera DESIGN.md e extrai tokens e componentes de um projeto existente | LIVRE | skill local |

## 10. Ícones, fontes e cores

| Fonte | Coleta | Link |
|---|---|---|
| Lucide (padrão do shadcn) | LIVRE (ISC) | https://lucide.dev |
| Phosphor | LIVRE (MIT) | https://phosphoricons.com |
| Tabler Icons | LIVRE (MIT) | https://tabler.io/icons |
| Heroicons | LIVRE (MIT) | https://heroicons.com |
| Iconify (várias coleções, com API) | CUIDADO (licença por coleção) | https://iconify.design |
| Google Fonts (API pública) | LIVRE (OFL/Apache, por fonte) | https://fonts.google.com |
| Fontshare | CUIDADO (licença própria, grátis) | https://www.fontshare.com |
| Radix Colors (escalas acessíveis) | LIVRE (MIT) | https://www.radix-ui.com/colors |
| UI Colors (gera escala Tailwind a partir de uma cor) | Ferramenta | https://uicolors.app |
| Realtime Colors (testa paleta numa página) | Ferramenta | https://www.realtimecolors.com |
| Coolors (paletas) | Ferramenta | https://coolors.co |

---

## 11. Como baixar em massa

### Registries shadcn (código dos componentes)

```bash
# 1. Lista dos 593 registries
curl -s https://ui.shadcn.com/r/registries.json -o registries.json

# 2. Índice de um registry: troque {name} por "registry" no campo "url"
#    "https://magicui.design/r/{name}.json"  ->  https://magicui.design/r/registry.json
curl -s https://magicui.design/r/registry.json -o magicui-index.json

# 3. Cada item: troque {name} pelo nome do item. O JSON já traz o código em files[].content
curl -s https://magicui.design/r/magic-card.json -o magic-card.json
```

Campos úteis do `registries.json`: `health.status` (`healthy`, `degraded`, `unavailable`, `observing`), `ranking.itemCount` e `homepage`. Os `unavailable` podem ser pulados. Para cada item, guarde o registry de origem, a licença e a data de coleta.

### Repositórios open source

```bash
git clone --depth 1 https://github.com/google-labs-code/design.md
git clone --depth 1 https://github.com/VoltAgent/awesome-design-md
git clone --depth 1 https://github.com/VoltAgent/awesome-claude-design
git clone --depth 1 https://github.com/marvkr/better-design
git clone --depth 1 https://github.com/pbakaus/impeccable
git clone --depth 1 https://github.com/vercel-labs/web-interface-guidelines
git clone --depth 1 https://github.com/satnaing/shadcn-admin
```

### Seus próprios sites

```bash
npx dembrandt install-browser
npx dembrandt seusite.com.br
```

Se tiver o código-fonte dos sites, ele é melhor que qualquer extração: os componentes vêm do jeito que foram escritos.

### Fontes pagas e galerias

Mobbin, Refero e as galerias da seção 7 não devem ser baixadas em massa. Conecte o MCP oficial e, no banco, guarde só o link da tela e a sua anotação (por exemplo: "referência de filtro avançado para o módulo de pedidos").

## 12. Esquema sugerido para cada registro do banco

| Campo | Exemplo |
|---|---|
| `id` | `comp/data-table/niko-table-faceted` |
| `tipo` | `estilo` · `componente` · `bloco` · `tela` · `regra` |
| `fonte` | `@niko-table` |
| `url_origem` | `https://niko-table.com/...` |
| `licenca` | `MIT` |
| `coleta` | `LIVRE` · `CUIDADO` · `SÓ LINK/MCP` |
| `data_coleta` | `2026-11-25` |
| `modo` | `operate` · `persuade` · `read` · `experience` |
| `tags` | `tabela`, `filtro`, `paginação` |
| `quando_usar` | "Listas com mais de 50 linhas e filtros combinados" |
| `preview` | caminho do screenshot |
| `conteudo` ou `ponteiro` | o código ou DESIGN.md (se LIVRE), ou o comando de instalação ou link (nos outros casos) |

---

## Anexo A: os 593 registries do diretório shadcn

Gerado a partir de https://ui.shadcn.com/r/registries.json em 25/11/2026 e ordenado pelo ranking do próprio diretório. "Itens" é o `ranking.itemCount`; "—" significa que o diretório não informa. Instalação: `npx shadcn add <registry>/<item>`.

| # | Registry | Site | Itens | Status | Descrição |
|---|---|---|---|---|---|
| 1 | `@keyline` | https://keylineicons.com | 16.104 | ok | 1,000 icons on one 24×24 grid as React components, in stroke, two-tone, duotone and fill, each with rounded or sharp corners. Free under MIT. |
| 2 | `@hugeicons-animated-vue` | https://hugeicons-animated-vue.rebeaumickael.fr | 6.122 | ok | An open-source collection of animated Hugeicons for Vue 3. |
| 3 | `@coolicons` | https://coolicons.cool | 1.918 | ok | 1,200+ free icons in five styles and three corner radii, on a 24 by 24 grid. Each one installs as a React component without dependencies. |
| 4 | `@react-bits` | https://reactbits.dev | 1.286 | ok | A large collection of animated, interactive & fully customizable React components for building memorable websites. From smooth text animations all the way to... |
| 5 | `@watermelon` | https://ui.watermelon.sh | 1.178 | ok | Free, open-source React components, animated interactions, blocks, dashboards, and templates for shadcn/ui projects. Install with the shadcn CLI and own the... |
| 6 | `@astryx` | https://astryx.atmeta.com | 1.023 | ok | Meta's open source design system: accessible React components, hooks, examples, and page templates. Components install as re-exports of the Astryx package; e... |
| 7 | `@logoforge` | https://logoforge.terravidhal.me | 1.031 | ok | 900+ brand logos for developers as typed React components with automatic dark mode and mono variants. Includes logo cloud sections and African brands. Free a... |
| 8 | `@uiable` | https://uiable.com | 965 | ok | Free, open-source UI component library built with Next.js, React 19, Tailwind CSS v4, and shadcn/ui — beautifully designed components you can copy, customize... |
| 9 | `@vadivam` | https://vadivam.praveenjuge.com | 2.021 | ok | Pixel-perfect 24px outline icons as copy-in React components, with shared size, color, and stroke props. |
| 10 | `@0nlytype` | https://thedirectors.agency/ui | 848 | ok | A component library made of type and nothing else: every control, sign and ornament is set in words. Two typefaces, one accent and a great deal of space. |
| 11 | `@animate-ui` | https://animate-ui.com | 789 | ok | A fully animated, open-source React component distribution. Browse a list of animated primitives, components and icons you can install and use in your projects. |
| 12 | `@siteplane` | https://ui.siteplane.io | 783 | ok | Finished React components with every state and micro-interaction built in, plus a skill for your coding agent. Free with full source. |
| 13 | `@ballmac` | https://ui.ballmac.com | 702 | ok | Accessible React and Tailwind v4 components, blocks and templates with native-app motion, built-in keyboard, RTL and translation support, and an MCP server f... |
| 14 | `@esuiss` | https://suiss.app/ui | 817 | ok | Copy-paste components, patterns, interactions, charts and blocks for React with Next.js and Vite, React Native with Expo, SwiftUI and Jetpack Compose. |
| 15 | `@000h-cojeev` | https://cojeev.com/ui | 1.876 | ok | Expressive React components with organic shapes, purposeful motion, and source you can make your own. |
| 16 | `@intentui` | https://intentui.com | 582 | ok | Accessible React component library to copy, customize, and own your UI. |
| 17 | `@weinc` | https://we.inc/components | 746 | ok | Free MIT-licensed React + Tailwind components, sections and page blocks from WeInc, built for landing pages, SaaS and small business sites. |
| 18 | `@hextaui` | https://hextaui.com | 904 | ok | shadcn/ui components, hooks and AI blocks built on Base UI, with loading, error, empty and other hard states handled. |
| 19 | `@audio-ui` | https://www.audio-ui.dev | 581 | ok | Accessible audio controls for React: knobs, faders, XY pads, meters, waveforms, timelines, sequencers and piano rolls, on headless primitives from @audio-ui/... |
| 20 | `@atomloader` | https://atomloader.roothq.tech | 591 | ok | Lightweight, customizable CSS-animated atoms loaders for React. |
| 21 | `@prosekit` | https://prosekit.dev | 549 | ok | Powerful and flexible rich text editor for React, Vue, Preact, Svelte, and SolidJS. |
| 22 | `@01orbital` | https://01orbital.dev | 602 | ok | Components, blocks and original art for shadcn: rich surfaces, quiet motion, and orbs. A free library under MIT, with full access to the rest. |
| 23 | `@soundcn` | https://soundcn.xyz | 816 | ok | Large collection of game, interface, retro, and voice sound effects for web applications |
| 24 | `@remocn` | https://www.remocn.dev/ | 940 | ok | Production-ready components for Remotion - text animations, backgrounds, transitions, UI blocks, and full scene compositions |
| 25 | `@iconaut` | https://iconaut.design | 3.891 | ok | Free, MIT-licensed icons in line, solid and duotone on one 24 by 24 grid, each drawn natively at 16, 20 and 24px. Each one installs as a React component with... |
| 26 | `@lucide-animated` | https://lucide-animated.com | 469 | ok | An open-source collection of smooth animated lucide icons for your projects |
| 27 | `@registrydirectory` | https://registry.directory | 24.213 | ok | The explorer for the shadcn registry ecosystem. |
| 28 | `@spaceui` | https://www.spaceui.one | 1.149 | ok | An open-source design library built for humans and AI to create expressive, polished, and high-quality interfaces, helping you build better products, faster |
| 29 | `@ns-ui` | https://design.helpmarq.com | 542 | ok | 389 animated React components for Tailwind v4 and React 19, with a CLI and an MCP server. |
| 30 | `@flx` | https://ui.flexnative.com | 415 | ok | A collection of customizable UI blocks with interactive live previews |
| 31 | `@hyperblur` | https://hyperblur.dev | 1.000 | ok | Copy-paste React visual effects, components and page blocks. One shadcn command to install, MCP server for coding agents. |
| 32 | `@ouro` | https://ui.ouroboros.bot | 493 | ok | Human-facing React components built on Base UI and Tailwind CSS, with agent-readable contracts and optional tests. |
| 33 | `@ai2` | https://ai2.design | 414 | ok | Agent-native design system for the shadcn CLI: 51 base components with a full variant, tone and size matrix on an OKLCH token layer, plus 307 styled variatio... |
| 34 | `@kind-ui` | https://kindui.dev/charts/ | 414 | ok | Editable React chart compositions backed by Kind UI Core, with explicit data, accessible interactions, and consumer-controlled animation. |
| 35 | `@klarhimmel` | https://ui.klarhimmel.com | 466 | ok | Free landing page blocks and sections for marketing sites: heroes, pricing, features, FAQs, testimonials and CTAs for React 19 and Tailwind 4 on one design s... |
| 36 | `@glint-ui` | https://glint-ui-seven.vercel.app | 369 | ok | 354 animated React components you copy, paste and own: text effects, cursors, WebGL backgrounds, micro-interactions, UI primitives and mascots. Built with Ta... |
| 37 | `@shadcnmaps` | https://shadcnmaps.com | 363 | ok | Beautiful map components powered by pure SVG. |
| 38 | `@ui-layouts` | https://ui-layouts.com/ | 330 | ok | UI Layouts offers components, effects, design tools, and ready-made blocks that make building modern interfaces more efficient—built with React, Next.js, Tai... |
| 39 | `@plate` | https://platejs.org | 324 | ok | AI-powered rich text editor for React. |
| 40 | `@flagcn` | https://flagcn.dev | 321 | ok | Accessible, source-owned flag components for shadcn/ui with 306 flags in SVG, PNG, WebP, and JPEG plus 4:3, 1:1, and original ratios. |
| 41 | `@heroicons-animated` | https://www.heroicons-animated.com/ | 316 | ok | An open-source collection of 316 beautifully animated heroicons for your projects. |
| 42 | `@spectrumui` | https://ui.spectrumhq.in | 315 | ok | A modern component library built with shadcn/ui and Tailwind CSS. Spectrum UI offers elegant, responsive components and smooth animations designed for high-q... |
| 43 | `@hirael` | https://hirael.com | 316 | ok | A collection of shadcn/ui components, blocks and page templates for building modern, fast and beautiful websites. Built on Radix UI and Base UI. Works with t... |
| 44 | `@pluginui` | https://pluginui.com | 308 | ok | Design modern interfaces for instruments and effects, on the web or in native DAWs. Customizable controls and themes powered by the Maru Audio platform. |
| 45 | `@evilcharts` | https://evilcharts.com | 302 | ok | EvilCharts is an open-source chart UI website built with shadcn and Recharts, beautifully designed and handcrafted. |
| 46 | `@keyframeui` | https://keyframeui.com | 300 | ok | Animated React components built with Tailwind CSS, Motion and GSAP, installable with the shadcn CLI. |
| 47 | `@stealth` | https://www.stealth.pm/ui | 326 | ok | Components that feel alive. A micro-interaction-rich React library: rich motion on every interaction, production-ready with full keyboard, screen reader and... |
| 48 | `@hairline` | https://hairlineui.com/ui | 276 | ok | Interaction-first React components where every change of state morphs: one file each, no animation library, hairline borders. |
| 49 | `@mischief` | https://ui.tinkererslabs.com | 274 | ok | A playful, high-utility shadcn registry: PDF, DOCX and JSON viewers, redaction and bounding boxes, agent chat with tool calls, data tables, command palettes,... |
| 50 | `@cnippet` | https://ui.cnippet.dev/ | 1.450 | ok | Cnippet UI is a production-ready, curated set of accessible and composable React components—built with Base UI and Tailwind CSS. Copy, paste, and ship stunni... |
| 51 | `@shadcn-studio` | https://shadcnstudio.com | 1.016 | ok | An open-source set of shadcn/ui components, blocks, and templates with a powerful theme generator. |
| 52 | `@svgl` | https://svgl.app | 670 | ok | A beautiful library with SVG logos. |
| 53 | `@coss` | https://coss.com/ui | 608 | ok | A new, modern UI component library built on top of Base UI. Built for developers and AI. |
| 54 | `@minidev` | https://ui.minidev.pro | 557 | ok | 500+ free components, blocks and motion pieces for product UI: data tables, billing, settings, command palettes and AI chat. Built on Base UI, Tailwind CSS v... |
| 55 | `@shadcnui-blocks` | https://shadcnui-blocks.com | 542 | ok | A collection of premium, production-ready shadcn/ui blocks, components and templates. |
| 56 | `@rescript-shadcn` | https://rescript-shadcn.miriad.studio | 535 | ok | Shadcn components rewritten in Rescript, compatible with shadcn CLI. |
| 57 | `@tealmac` | https://ui.tealmac.com | 554 | ok | Accessible React and Tailwind CSS v4 components, blocks, templates, charts and themes for shadcn/ui, with keyboard, screen reader, reduced motion and dark mo... |
| 58 | `@preskok` | https://ui-three-mu.vercel.app | 266 | ok | Accessible, production-ready React components built with React Aria Components and Tailwind CSS. |
| 59 | `@magicui` | https://magicui.design | 260 | ok | UI Library for Design Engineers. 150+ free and open-source animated components and effects built with React, Typescript, Tailwind CSS, and Motion. Perfect co... |
| 60 | `@litt` | https://littmd.vercel.app | 253 | ok | Technical precision, lit from above. Controls, overlays, data and agent components on warm stone neutrals, with glass only on what floats. Every token is pre... |
| 61 | `@7ovr` | https://7ovr.com | 248 | ok | A collection of shadcn/ui blocks and page templates for building modern, fast, and beautiful websites. Built on Base UI. Works with CLI and presets. |
| 62 | `@canvas-ui` | https://canvasui.dev/ | 456 | ok | Creative html-in-canvas components. React, Vue, Svelte, TS. |
| 63 | `@ndeko` | https://ui.ndekocode.dev | 1.216 | ok | React components, blocks and templates that animate every change of state, built on Base UI, motion and Tailwind CSS 4, with an MCP server. |
| 64 | `@yukihi` | https://github.com/yukihito-jokyu/design-system | 242 | ok | An accessible React design system with scoped themes, reusable application patterns, and character icons, built for Tailwind CSS v4. |
| 65 | `@devl` | https://devl.dev | 260 | ok | Hand-crafted layouts and UI primitives for shipping fast. |
| 66 | `@cuelark` | https://ui.cuelark.com | 238 | ok | Accessible React components with an AI agent UI kit (prompt input, reasoning, tool calls, plans with approval, citations, traces), GSAP motion and live theming. |
| 67 | `@vip-ui` | https://vip-ui.dev | 292 | ok | Accessible, motion-rich React components, blocks, and charts built on React Aria and Tailwind CSS v4. |
| 68 | `@hugeicons-animated` | https://hugeicons-animated.com | 227 | ok | An open-source collection of animated Hugeicons for React. |
| 69 | `@soundza` | https://soundza.com/soundkit | 252 | ok | Library of CC0 video & UI sound effects and music beds, each with metadata for frame-accurate sync. |
| 70 | `@visant` | https://ui.visantlabs.com | 219 | ok | Brand-aware React components, blocks and app kits from Visant Labs: tokens, motion and analog-sound feedback that dress in your brand. |
| 71 | `@avara-ui` | https://avaraui.com | 228 | ok | Animated React components and website sections you install as source, themed with CSS variables for Next.js and Vite. |
| 72 | `@vue-bits` | https://vue-bits.dev | 218 | ok | An open source collection of high quality, animated, interactive & fully customizable Vue components for building stunning, memorable user interfaces. |
| 73 | `@svelte-bits` | https://sveltebits.xyz | 218 | ok | An open source collection of high quality, animated, interactive & fully customizable Svelte components for building stunning, memorable user interfaces. |
| 74 | `@karaui` | https://karaui.kamisama-v0.my.id | 213 | ok | Animated React components, AI agent interfaces and app blocks built with Motion and Tailwind CSS, with ten switchable design styles. |
| 75 | `@eased` | https://eased.dev | 208 | ok | Motion-first React components and blocks for shadcn, with tuned springs, light and dark themes, and an MCP server for AI agents. |
| 76 | `@aicanvas` | https://aicanvas.me | 205 | ok | Animated React components with AI reproduction prompts, alongside full design systems and templates. Install via CLI or aicanvas MCP, compatible with Claude... |
| 77 | `@lema-ds` | https://ds.lema.ufpb.br | 378 | ok | Enterprise-grade design system and component library for LEMA-UFPB |
| 78 | `@dashral` | https://dashral.com | 213 | ok | Accessible React components with motion editions, plus free blocks for dashboards and landing pages. MIT. |
| 79 | `@venusui` | https://venusui.com | 265 | ok | React components, blocks and page templates for shadcn/ui and Tailwind CSS v4, free under the MIT license. |
| 80 | `@doodle-icons` | https://doodle.oreoui.com | 204 | ok | 200+ free hand-drawn React icons that draw themselves in and wiggle, each installed as its own source file. MIT licensed; a paid Pro set is sold separately. |
| 81 | `@knowns-ui` | https://ui.knowns.dev | 214 | ok | The UI kit for AI products: live agent views, chat, app screens and marketing blocks for React, installed as source you own. |
| 82 | `@bjork-ui` | https://ui.isaiahbjork.com | 188 | ok | Production-ready animated interface components, primitives, and WebGL shader studies for React and Tailwind CSS. |
| 83 | `@ilinxa` | https://ui.ilinxa.com | 187 | ok | High-level composed components for shadcn/ui — kanban, gantt, calendar, media editors, story viewers, flow canvas, forms, and more, each with optional demo f... |
| 84 | `@termcn` | https://termcn.vercel.app | 344 | ok | Beautiful terminal UIs, made simple. Ready to use, customizable terminal UI components for React. |
| 85 | `@viberdy` | https://viberdy.dev | 187 | ok | Animated React and Tailwind components in 14 design styles, from glassmorphism and aurora to kinetic type and dither, each with an AI prompt. 161 are free wi... |
| 86 | `@miseui` | https://miseui.junsu4621.workers.dev | 188 | ok | Whole screens, palettes and living effects for developers who do not design, each with the psychology behind its shape and a rule for when not to use it. |
| 87 | `@chartory` | https://usechartory.com | 198 | ok | 100 free, MIT-licensed chart types for React, laid out from your data at four sizes: sankey, gantt, calendar heatmap, ridgeline and more, in SVG with no char... |
| 88 | `@assistant-ui` | https://www.assistant-ui.com | 175 | ok | Radix-style React primitives for AI chat with adapters for AI SDK, LangGraph, Mastra, and custom backends. |
| 89 | `@diarmuradi` | https://diarmuradi.com | 168 | ok | A shadcn/ui registry for blocks & templates. |
| 90 | `@dashboardblocks` | https://www.dashboardblocks.com | 358 | ok | Dashboard blocks for shadcn/ui: KPIs, charts, tables, funnels, heatmaps and full dashboards. Works with Base UI, Radix UI and React Aria, and every style and... |
| 91 | `@beui` | https://beui.dev | 160 | ok | Bespoke motion components for React. Copy-paste components with shadcn-compatible installs, Tailwind CSS v4, and Motion. |
| 92 | `@react-aria` | https://react-aria.adobe.com | 159 | ok | Customizable Tailwind and Vanilla CSS components with adaptive interactions, top-tier accessibility, and internationalization. |
| 93 | `@goodui` | https://goodui.dev | 195 | ok | Animated components and app blocks for shadcn: scheduling, dashboards, AI chat and more. 132 components and 39 blocks free under MIT, with an optional Pro tier. |
| 94 | `@getitdone` | https://github.com/getitdone-gmbh/kette-design-community | 154 | ok | React primitives for complex business software from the Get IT Done design system. Radix UI based, Tailwind CSS 3, light and dark theme included. |
| 95 | `@reactframe` | https://reactframe.com | 584 | ok | Animated React components, blocks and elements built with Tailwind CSS and Motion. 150+ free, open-source items install with the shadcn CLI; premium componen... |
| 96 | `@motion-lexicon` | https://motion-lexicon.pages.dev | 150 | ok | Copy-ready React page blocks and motion components with bilingual previews, reduced-motion paths, and shadcn Registry delivery. |
| 97 | `@smoothui` | https://smoothui.dev | 275 | ok | A collection of beautifully crafted motion components built with React, Framer Motion, and TailwindCSS. Designed to elevate microinteractions, each component... |
| 98 | `@organui` | https://organui.com | 148 | ok | Healthcare and life sciences components: 3D organ viewers, anatomy trees, vital signs, lab results, ECG traces, medication schedules and molecule viewers. |
| 99 | `@localmode` | https://localmode.ai | 147 | ok | Local-first, offline AI UI primitives + blocks - run ML models (chat, RAG, vision, audio) entirely in the browser. No servers, no API keys. |
| 100 | `@constella` | https://constella.aayush.cv | 148 | ok | Base UI and StyleX components built to one design system: forms, overlays, data tables, charts and AI chat. |
| 101 | `@pulld` | https://pulld.pages.dev | 146 | ok | Typed, accessible, theme-aware React/Tailwind components installable by the shadcn CLI or your AI coding agent. Free atoms plus composed Pro blocks. |
| 102 | `@snapcn` | https://snapcn.dev | 147 | ok | Remotion video components for React: animation and motion graphics for product demo videos. Text reveals, karaoke captions, device mockups, logo stings and f... |
| 103 | `@thegridcn` | https://thegridcn.com | 144 | ok | A Tron-inspired shadcn/ui theme system with Greek god color schemes, glow intensity levels, and sci-fi components like DataCard, HUD, Radar, and more. |
| 104 | `@kanpeki` | https://kanpeki.vercel.app | 259 | ok | A set of perfect-designed components built on top of React Aria and Motion. |
| 105 | `@uiception` | https://uiception.com | 140 | ok | Launch with everything built. Just make it yours. |
| 106 | `@oui` | https://oui.mw10013.workers.dev | 137 | ok | React Aria Components with shadcn characteristics.Copy-and-paste react aria components that run side-by-side with shadcn components. |
| 107 | `@silicon-ui` | https://ui.teamofsilicons.com | 134 | ok | Free, open source React components and blocks with calm, physical motion. Live previews with editable props, Markdown docs and llms.txt for AI tools. |
| 108 | `@velora` | https://velora.colorlib.com | 132 | ok | 100 animated React components and 31 free section blocks for Tailwind CSS 4 — accessible, reduced-motion safe and MIT licensed. |
| 109 | `@wigggle-ui` | https://wigggle-ui.vercel.app | 131 | ok | A beautiful collection of copy-and-paste widgets for your next project. |
| 110 | `@atroui` | https://www.atroui.com | 126 | ok | Dark-first React / Next.js components and marketing blocks. Install with the shadcn CLI and own the source. |
| 111 | `@notra` | https://ui.usenotra.com | 126 | ok | Components and blocks for building modern dashboards, straight from the design system behind Notra. |
| 112 | `@affectui` | https://www.affectui.com | 127 | ok | Agent-ready React components for AI products – tool calls, thinking states, approvals, chat and inputs. One file each, no dependencies. |
| 113 | `@predict` | https://predict.designali.com | 226 | ok | The shared building blocks behind PREDICT dashboards, reports, and clinical tools. Every component below is live. Try it, then open its docs. |
| 114 | `@8bitcn` | https://www.8bitcn.com | 121 | ok | A set of 8-bit styled retro components. Works with your favorite frameworks. Open Source. Open Code. |
| 115 | `@bevel` | https://bevel-ui.vercel.app | 121 | ok | Tactile, skeuomorphic React components for real product work: guarded switches, annunciators, motorized faders, split-flap boards. Base UI and Tailwind CSS v4. |
| 116 | `@boldkit` | https://boldkit.dev | 119 | ok | Neubrutalism component library with 43 components, 42 SVG shapes, thick borders, and hard shadows. Supports React, Vue, and Nuxt. Built on shadcn/ui. |
| 117 | `@crucible` | https://crucibleui.com | 118 | ok | Animated React components with real heat: 100+ free, MIT-licensed WebGL and canvas backgrounds, text effects, cards, data viz, and AI chat UI. TypeScript, Ta... |
| 118 | `@geturui` | https://geturui.com | 120 | ok | Animated React components, blocks, charts and AI-chat UI built with Tailwind CSS v4 and Motion. Free MIT library with an MCP server so coding agents can inst... |
| 119 | `@gooseui` | https://gooseui.pro | 126 | ok | Open source component library with animated components, beautiful effects, and custom toast notifications. Built with Radix UI and Tailwind CSS. |
| 120 | `@caliper` | https://caliperui.site | 117 | ok | React components, blocks and complete product screens drawn to one specification. Accessible by default, with every state designed. Free parts are MIT and in... |
| 121 | `@shadcn-dashboard` | https://shadcndashboard.dev | 756 | degradado | Shadcn Dashboard is a collection of modern, production-ready dashboard layouts, components, and UI patterns built on top of shadcn/ui and Tailwind CSS. It’s... |
| 122 | `@eldoraui` | https://eldoraui.site | 115 | ok | An open-source, modern UI component library for React, built with TypeScript, Tailwind CSS, and Framer Motion. Eldora UI offers beautifully crafted, reusable... |
| 123 | `@uai` | https://uaiblocks.dev | 115 | ok | Compound React components and page blocks with motion and micro-interactions built in, including AI agent UI (prompt composer, thinking, approvals) and Brazi... |
| 124 | `@gridcn` | https://gridcn.vercel.app | 114 | ok | An editable, composable data grid for the shadcn/ui ecosystem: range selection, spreadsheet clipboard, fill handle, pinning, undo/redo, and streaming updates... |
| 125 | `@creance` | https://creance.pages.dev | 112 | ok | React components for supervising AI agents: approvals, tool calls, run timelines, diff review and handoffs. 109 components, light and dark. |
| 126 | `@xevrion` | https://lab.xevrion.dev | 204 | ok | A lab of small, crafted interaction experiments for React, built with Tailwind CSS v4 and Motion. Buttons, inputs, cards and playful objects, each with a liv... |
| 127 | `@moduix-react` | https://moduix.dev | 110 | ok | Ark-first React components, blocks, and themes with native CSS, available as a package or a shadcn-compatible copy-owned registry. |
| 128 | `@cnippet-blocks` | https://blocks.cnippet.dev/ | 111 | ok | Cnippet Blocks: 110+ free, production-ready website sections (heroes, pricing, features, FAQs, testimonials, footers and more) built with Base UI and Tailwin... |
| 129 | `@bundui` | https://bundui.io | 217 | ok | A collection of 150+ handcrafted UI components built with Tailwind CSS and shadcn/ui, covering marketing, e-commerce, dashboards, real estate, and more. |
| 130 | `@pestoui` | https://pestoui.vercel.app | 122 | ok | Free, open-source React components for agent and dashboard products, built on Radix and Tailwind CSS v4. |
| 131 | `@persianlabsui` | https://ui.persian-labs.ir | 105 | ok | RTL-first, copy-paste React components and UI blocks for Persian interfaces, built on Base UI and Tailwind CSS. Includes unique Persian-focused patterns with... |
| 132 | `@mui-treasury` | https://www.mui-treasury.com | 192 | ok | A collection of hand-crafted interfaces built on top of MUI components |
| 133 | `@devsloka` | https://ui.devsloka.in | 103 | ok | Animated React components, blocks, backgrounds and hooks built with Tailwind CSS and Motion. Copy the source and make it yours. |
| 134 | `@nostalgia-ui` | https://nostalgia-ui.com | 102 | ok | Mac OS 9 styled components for React. 60 retro UI primitives with platinum bevels, system fonts, and pixel-perfect details. Pure CSS, zero images. |
| 135 | `@beamline` | https://beamline.io | 130 | ok | Free MIT React components from Beamline UI, with the base styles and looks they need. The complete system of components and app screens for coding agents is... |
| 136 | `@blode` | https://blode.co/ui | 100 | ok | An open-source registry of accessible React components built on Base UI and Tailwind CSS v4. Install with one command, then own the source. |
| 137 | `@motiq` | https://motiq.dev | 100 | ok | Production-ready animated React and Next.js components — accessible, reduced-motion-safe and RSC-safe — installable as editable source with the shadcn CLI. F... |
| 138 | `@uiset` | https://uiset.dev | 129 | ok | Components, kits, templates and themes for Vercel's UI SDK: its 55 components styled, plus a data grid, chat, rich text, charts and five skins. |
| 139 | `@designali` | https://designali.com | 3.123 | ok | Where thoughtful design meets production-ready code. I design and build digital experiences that look great, feel intuitive, and work beautifully. |
| 140 | `@wisty` | https://ui.wisty.ai | 99 | ok | Salesforce Lightning (SLDS 2) for shadcn/ui: the shadcn primitives restyled, plus lookups, data tables, charts and Salesforce app blocks. Radix and Base UI. |
| 141 | `@soonish` | https://soonish.rushikeshmahajan.com | 92 | ok | 91 loading animations for React, each on a 5×5 grid of dots, animated with plain CSS. Server Component-ready. |
| 142 | `@kashi` | https://kashi.sepantapouya.com/docs/installation/ | 97 | ok | A Persian, RTL-first design system: Jalali date pickers, Iranian national ID, bank card and IBAN inputs, an Iran provinces map and 70+ accessible React compo... |
| 143 | `@dotmatrix` | https://dotmatrix.zzzzshawn.cloud | 91 | ok | Production-ready dot-matrix loading components for React, featuring square, circular, and triangle animations with polished motion. |
| 144 | `@honestui` | https://www.honestui.com | 91 | ok | React UI components, animated interactions, shaders, and charts distributed as editable source. |
| 145 | `@keyframery` | https://keyframery.com | 94 | ok | An open-source motion layer for shadcn/ui. One <Cuts /> line animates your dialogs, sheets, tabs and toasts; four helpers animate lists, numbers, skeletons a... |
| 146 | `@chamaac` | https://chamaac.com | 90 | ok | A collection of beautiful, animated components to elevate your web projects instantly. |
| 147 | `@elements` | https://www.tryelements.dev | 360 | degradado | Full-stack shadcn/ui components that go beyond UI. Add auth, monetization, uploads, and AI to your app in seconds. |
| 148 | `@pacekit` | https://ui.pacekit.dev | 302 | ok | Carefully built UI blocks for real apps and dashboards, designed to integrate smoothly from early ideas to production releases. |
| 149 | `@ikas` | https://builders.ikas.com/docs/app-development/ui-kit | 85 | ok | UI components and screen patterns for building apps on ikas. |
| 150 | `@panelui` | https://panelui.dev/docs/web | 84 | ok | Tailwind CSS components for React: KPI tiles, a lane board, flow diagrams, an interactive globe and more, from the PanelUI design system. |
| 151 | `@cubby-ui` | https://www.cubby-ui.dev | 83 | ok | An opinionated component library with curated styling and simplified patterns for common use cases. Built on Base UI and Tailwind CSS 4. |
| 152 | `@payload-components` | https://www.payload-components.xyz | 83 | ok | MIT registry of typed Payload CMS blocks for Payload v3 + Next.js. Each block installs as reviewable source; the companion CLI also wires collection config,... |
| 153 | `@usva` | https://usva.build | 83 | ok | A React design language in three themes, where kajo is atmospheric and dark, sisu is dense and quick, and savi is the light ground. One token vocabulary unde... |
| 154 | `@pantoken` | https://pantoken.app | 82 | ok | InstUI design tokens, themes, components, and interactions. |
| 155 | `@reui` | https://reui.io | 82 | ok | Free shadcn/ui components and copy-paste examples, plus custom ReUI primitives, forever. |
| 156 | `@keyline-ui` | https://keyline-ui.dev | 189 | ok | React components for dense, work-heavy interfaces: toolbars, data tables, menus, inspectors and app shells. Built on Base UI, installed as source. Free under... |
| 157 | `@furin` | https://furin.dev | 92 | ok | Animated React components with zero dependencies: text effects, living backgrounds, tilt cards, cursors and loaders. |
| 158 | `@neobrutal-ui` | https://neobrutal-ui.andongmin.com | 81 | ok | Neobrutalist React UI with staged press feedback, shared themes, and editable Next.js page templates, built with Base UI. |
| 159 | `@corsair-ui` | https://corsairui.vercel.app | 148 | ok | Copy-and-own React components for Tailwind CSS 3 and 4: forms, overlays, site chrome, motion, animated text and backgrounds. |
| 160 | `@uiarc` | https://uiarc.dev | 147 | ok | React components and blocks with motion built in. Source you own, with Markdown docs and llms.txt so AI tools install them correctly. |
| 161 | `@8starlabs-ui` | https://ui.8starlabs.com | 80 | ok | A set of beautifully designed components designed for developers who want niche, high-utility UI elements that you won't find in standard libraries. |
| 162 | `@neumorphism-ui` | https://neumorphism-ui.andongmin.com | 80 | ok | Source-owned neumorphic React UI with Base UI primitives, editable templates, operational charts, Fumapress documentation, and light/dark presets. |
| 163 | `@optics` | https://optics.agusmayol.com.ar | 79 | ok | A design system that distributes re-styled components, utilities, and hooks ready to use. |
| 164 | `@quill` | https://www.quilldesignsystem.com | 79 | ok | An editorial design system for digital products — warm neutral grounds, ink-toned type, five themes and four accents, 51 blocks, WCAG 2.1 AA, and agent-ready... |
| 165 | `@cortexcn` | https://www.cortexcn.dev | 87 | ok | The shadcn/ui components on the Cortexcn design tokens, page blocks for heroes, features, services, and loaders, and an agent kit with skills and a DESIGN.md... |
| 166 | `@ncdai` | https://chanhdai.com/components | 78 | ok | Pixel-perfect, uniquely crafted. |
| 167 | `@kavynui` | https://www.kavynui.com | 101 | ok | Monochrome animated React components and page sections that follow your theme: buttons, navigation, maps, scroll scenes and shader backgrounds. Each one is a... |
| 168 | `@neon-ui` | https://ui.neon.com | 77 | ok | Production-ready components for agent platforms built on Neon. Database branching, connection strings, usage metering and project management UI, built with B... |
| 169 | `@tweenly` | https://trytweenly.vercel.app | 77 | ok | Animated React components built on Motion and GSAP. Tweak every prop live, copy the code, and own it. |
| 170 | `@zippystarter` | https://zippystarter.com | 77 | ok | Expertly crafted blocks, components & themes for shadcn/ui. |
| 171 | `@agentcn` | https://agentcn.vercel.app | 76 | ok | Production-ready agents, made simple. Ready to use, customizable AI agent recipes. Built on Eve and Flue. |
| 172 | `@ark-cn` | https://ark-cn.vercel.app | 76 | ok | Accessible shadcn/ui components built with React, TypeScript, and Tailwind CSS. Copy-paste ready, and customizable. Built by ARK UI. |
| 173 | `@sortui` | https://sortui.dev | 76 | ok | A design system built on shadcn/ui: every component restyled on one token set, plus AI chat, diff and usage components and ready-made blocks. |
| 174 | `@facade` | https://facadeui.dev | 135 | ok | Accessible sections and page templates for marketing websites: heroes, feature grids, pricing tables, FAQs and footers. Built with Base UI and Tailwind CSS v4. |
| 175 | `@ssych` | https://ui.ssych.com | 133 | ok | Dark, data-dense React components for high-stakes decision surfaces: trading books, screeners, agent screens. Hand-drawn SVG charts, no chart runtime. |
| 176 | `@audiocn-solid` | https://audiocn-solid.jhonra121.workers.dev | 72 | ok | Audio components for Solid, distributed as source through shadcn. |
| 177 | `@odysseyui` | https://www.odysseyui.com/docs | 288 | ok | A design focused component library for Next.js, built for speed, flexibility and developer experience. |
| 178 | `@1st-pouf` | https://1st-pouf.worksonmy.dev | 71 | ok | Puffy, pastel claymorphism components and app blocks for React, built with Tailwind CSS v4 and Radix UI. |
| 179 | `@dotgrain` | https://dotgrain.space | 75 | ok | React components rendered as dither and ASCII: backgrounds, media, text effects, controls, charts and a hero block, with real DOM text and one tiny WebGL2 en... |
| 180 | `@retab` | https://ui.retab.com | 130 | ok | Document-processing UI components for Retab — file, OCR, and data viewers, schema builders, dropzones, and extraction blocks, built on shadcn/ui. |
| 181 | `@sevenui` | https://sevenui.dev | 69 | ok | Base UI powered components, distributed through the shadcn registry. |
| 182 | `@uselayouts` | https://uselayouts.com | 69 | ok | A collection of premium animated React components and micro-interactions built with Motion for building fluid, professional interfaces. |
| 183 | `@shadcn-table` | https://www.shadcn-table.com | 162 | ok | Open-source React data table for shadcn/ui, built on TanStack Table. Sorting, filtering, pagination, grouping, pinning. Installs as source via shadcn CLI. |
| 184 | `@vllnt-ui` | https://ui.vllnt.com | 322 | degradado | VLLNT UI — agent-first React components for AI-native products, from UI primitives to finance and ops domains. Accessible, Radix + Tailwind, you own the code. |
| 185 | `@corecn` | https://corecn.vercel.app | 67 | ok | A collection of shadcn-based React components, charts, animated components, and blocks built by corecn. |
| 186 | `@uploadcn` | https://uploadcn.dev | 67 | ok | Production-ready file uploads: dropzones, queues, resumable S3 and R2 uploads, and 58 blocks for every style. |
| 187 | `@cupertinoui` | https://www.cupertino-ui.com | 71 | ok | macOS-style components for shadcn/ui with a free MIT-licensed core, CSS-variable theming, and light and dark appearance. |
| 188 | `@ui95` | https://ui95.dev | 71 | ok | Retro Windows 95 style components for shadcn. Square corners, four-ink palettes, ordered dither, stepped motion and synthesized click sounds. |
| 189 | `@materialcn` | https://github.com/guillermo-rebolledo/materialcn | 66 | ok | Material 3 Expressive for shadcn/ui. Base UI primitives restyled with M3 tokens extracted from the official Figma kit, so stock shadcn markup renders as Mate... |
| 190 | `@roiui` | https://roiui.com | 121 | ok | Roi UI is a library that offers UI components and blocks built with Base UI primitives. Some blocks and components use motion (framer). Everything is open-so... |
| 191 | `@kokonutui` | https://kokonutui.com | 121 | ok | Collection of stunning components built with Tailwind CSS, shadcn/ui and Motion to use on your websites. |
| 192 | `@afterglow` | https://afterglow.thebuilder.dk | 66 | ok | A complete terminal UI system for shadcn with Base UI components, terminal-specific building blocks, and eight phosphor color themes. |
| 193 | `@glasscn` | https://glasscn-components.vercel.app/ | 65 | ok | A shadcn-compatible registry of glassmorphism components inspired by Apple |
| 194 | `@paletteui` | https://paletteui.xyz | 65 | ok | Curated OKLCH color themes for shadcn/ui + visual theme editor with CSS, Tailwind v4, and Figma export. |
| 195 | `@drift-ui` | https://drift-ui.dev | 69 | ok | The components shadcn/ui leaves out, like tags input, stepper, tree view and file dropzone. Tailwind v4, with Radix and Base UI builds. |
| 196 | `@uniquel` | https://uniquel.io | 65 | ok | Minimalist components for React / Next.js: animated backgrounds, galleries, badges, and conversion blocks. Built with Tailwind CSS and Motion, installable wi... |
| 197 | `@gammaui` | https://www.gammaui.com | 63 | ok | Beautifully designed landing page components built with React & Tailwind CSS & Motion. |
| 198 | `@yiui` | https://yiui.dev | 64 | ok | Chinese-first React components in a line-grid style: bar controls, motion graphics, charts, an AI chat panel and an app shell template. Built on Base UI. |
| 199 | `@whiskeyjack` | https://whiskeyjack.net | 62 | ok | A Tauri-first design system: thumb-first components with Metro-style pivot navigation, frosted bottom nav, and tap-again confirmations, on a CSS-variable tok... |
| 200 | `@gc-solid` | https://binnodon.github.io/gc-solid-ui | 61 | ok | SolidJS port of shadcn-ui components built with Kobalte primitives. 57+ components with full TypeScript support and Vega theme. |
| 201 | `@ikada` | https://sproutboat.com/ikada | 69 | ok | The Sproutboat design system: calm, dense dashboard components on Base UI and Tailwind v4 with OKLCH tokens, toasts with undo, and charts. |
| 202 | `@spotcheck` | https://spotcheckui.com | 69 | ok | React components for checking what AI did: diffs you accept hunk by hunk, a trace waterfall, a model race and a sign-off stamp, with motion and some 3D. |
| 203 | `@nusaiba` | https://nusaiba.dev | 119 | ok | Motion-first shadcn marketing blocks for landing pages — heroes, pricing, FAQs, footers, and more. Built on base-nova with intentional animation and CLI inst... |
| 204 | `@corr` | https://ui.corr.sh | 60 | ok | A collection of shadcn-based React components, charts, animated components, and blocks built over time. |
| 205 | `@bash` | https://bash-ui-registry.vercel.app | 60 | ok | Animated components and charts, plus themes for whole design systems, built on one shared set of tokens so every component works in any theme. |
| 206 | `@brut-ui` | https://www.brut-ui.site | 59 | ok | Production-minded neo-brutalist shadcn components with three configurable flavours, strengths, and radius modes. |
| 207 | `@fibo` | https://fibo.toribryan.com | 58 | ok | An achromatic design system on Base UI: the standard parts plus playful niche components, with semantic tokens that match Figma variables one to one. |
| 208 | `@washiveil` | https://washiveil.alexchih.com | 58 | ok | Washi at the ground, veils above, three lights beneath. A design system with Chinese & Japanese typography considered from the start. |
| 209 | `@wensity` | https://ui.wensity.com/components | 103 | ok | React and Next.js UI primitives, components, and motion, themeable end to end from one design token contract. Built on Base UI and Tailwind CSS v4. Free Wens... |
| 210 | `@microkit` | https://microkit.co | 57 | ok | Copy-paste microinteractions for React: animated buttons, hover effects, tabs and inputs. Each one installs as a single self-contained TypeScript and Tailwin... |
| 211 | `@tailwind-admin` | https://tailwind-admin.com/ | 102 | ok | Tailwind Builder provides free tailwind admin dashboard templates, components and ui-blocks built with React, Next.js, Tailwind CSS, and shadcn/ui to help yo... |
| 212 | `@basecn` | https://basecn.dev | 56 | ok | Beautifully crafted shadcn/ui components powered by Base UI |
| 213 | `@componentry` | https://componentry.fun | 56 | ok | Beautiful, interactive React + Tailwind components for modern product UIs. |
| 214 | `@iandefined` | https://ui.iandefined.com | 56 | ok | Thoughtful React components, blocks, hooks, and utilities for product engineers, built with Base UI and Tailwind CSS v4. |
| 215 | `@skrewww` | https://skrewww.com | 56 | ok | Open-source React and TypeScript design system with a token-driven foundation, live documentation, and machine-readable component contracts for coding agents. |
| 216 | `@starseam` | https://starseam.astroicers.link | 56 | ok | A registry modelled on the star-riveted helmet: plates on a lacquer ground, rivets only on real seams, console/report as two materials, ink-only code highlig... |
| 217 | `@tuiparts` | https://tuiparts.sh | 56 | ok | OpenTUI recipes, made simple. Ready to use, customizable terminal UI recipes for Core, React, and Solid. |
| 218 | `@uicapsule` | https://uicapsule.com | 56 | ok | A curated collection of components that spark joy. Featuring interactive concepts, design experiments, and components in the intersection of AI/UI. |
| 219 | `@unlumen-ui` | https://ui.unlumen.com | 235 | degradado | Primitives and components with serious attention to animation and design. Copy, own, ship. |
| 220 | `@pastaui` | https://pastaui.com | 55 | ok | Open-source React components for AI agent interfaces: conversations, tool calls, approvals, background runs, and rich outputs. |
| 221 | `@better-auth-ui` | https://better-auth-ui.com | 54 | ok | Drop-in authentication components for Better Auth applications. |
| 222 | `@dashboardcn` | https://dashboardcn.com | 54 | ok | Dashboard and analytics components for shadcn/ui. KPI cards, charts, funnels, ranked lists, heatmaps, data tables, and the cards that combine them. Free and... |
| 223 | `@easeui` | https://easeui.dev | 54 | ok | Open-source React components with natural motion, installable as source. |
| 224 | `@interior` | https://www.interior.dev | 54 | ok | Copy-paste React micro-interactions: a headless hook plus a styled example in one self-contained file, with motion as the only dependency. |
| 225 | `@saastro` | https://ui.saastro.io | 54 | ok | Landing page blocks for Astro. Zero-JS .astro blocks with no dependencies — installable in an Astro project without React — plus interactive React blocks on... |
| 226 | `@shuip` | https://shuip.plvo.dev | 54 | ok | Business-focused React components, blocks and form fields for Next.js, built on shadcn/ui with React Hook Form, TanStack Form and TanStack Query. |
| 227 | `@audiocn` | https://audiocn.dev | 53 | ok | Audio components for React, built the shadcn way. Level meters, visualizers, faders, knobs, channel strips, a complete mixer, players and sound pads. |
| 228 | `@fluid` | https://www.fluidfunctionalism.com | 95 | ok | Fluid components used exclusively in service of functional clarity. Proximity hover, spring animations, font-weight transitions, and animated focus rings. |
| 229 | `@opaline` | https://opaline.buildlab.in | 52 | ok | Liquid glass components for React — real backdrop refraction, Apple-inspired, minimal and premium. Docks, sheets, command palette, knobs and more. |
| 230 | `@stacklyui` | https://dev.stacklyui.in | 52 | ok | Animated React components — built with Tailwind CSS and Motion, installable via the shadcn CLI. Copy-paste source you own and can customize. |
| 231 | `@sudokw` | https://gpuixui.sudokw.com | 175 | ok | Native React components for GPUix, in shadcn's API and shipped as source you own, rendered by a GPU runtime instead of the DOM. |
| 232 | `@exabase` | https://exawizards.com/exabase/design/ | 61 | ok | A collection of UI components based on the exaBase Design System, built with React and Tailwind CSS. |
| 233 | `@loading-ui` | https://loading-ui.com | 50 | ok | Spinners, loaders, and loading animations for modern web apps. Free and open-source. |
| 234 | `@wideset` | https://wideset.co | 65 | ok | Wideset, the Widelab design system: React components, tokens and stylesheets. |
| 235 | `@fewtone` | https://ui.fewtone.com | 49 | ok | Accessible, customizable React components for Next.js and Tailwind CSS, built on Radix with smooth motion. |
| 236 | `@gymnopedies` | https://gymnopedies.shoota.work | 49 | ok | A dark, serif, glow-leaning shadcn registry of read-only components for blogs, essays, and long-form reading experiences — inspired by the quiet, candlelit c... |
| 237 | `@plotcn` | https://plotcn.vercel.app | 49 | ok | Source-first React visualization components for Recharts, D3.js, and Google Charts |
| 238 | `@frame12` | https://frame12.dev | 53 | ok | Comic-inspired React UI with ink-framed panels, screentone charts, 12fps stepped motion, accessible components, application blocks, and an enforceable design... |
| 239 | `@buzzform` | https://form.buildnbuzz.com | 48 | ok | Type-safe, schema-based forms for shadcn/ui apps. Auto-generate UI with validation and state out-of-the-box with minimal boilerplate. |
| 240 | `@joyco` | https://registry.joyco.studio | 48 | ok | Components including MobileMenu, ScrollArea with gradients, Chat UI, HLSVideoPlayer, and Marquee. |
| 241 | `@soldevelo` | https://registry.soldevelo.com | 48 | ok | Components, blocks and templates from the open-source projects SolDevelo builds, starting with OpenLMIS. Built on Base UI. |
| 242 | `@dimaac` | https://ui.dimaac.com | 48 | ok | Animated React components from the DiMaac builds: GSAP, WebGL and physics, light and dark, with live previews and a prompt for your AI agent. |
| 243 | `@velobits` | https://ui.velobits.dev | 48 | ok | An open source collection of accessible, contrast-gated React components on a warm neutral palette and a two-tier glass material — the VeloBits design system... |
| 244 | `@indiacn` | https://indiacn.in | 48 | ok | UX4G 2.0 design system for India — many accessible React components and an 8-color theme preset for native apps. |
| 245 | `@prequelui` | https://prequelui.terravidhal.me | 57 | ok | Animated, open-source blocks for shadcn/ui: charts, metrics, tables and feeds with purposeful motion, reduced-motion support and light/dark themes. MIT, with... |
| 246 | `@tentui` | https://tentui.com | 64 | ok | Animated React components and copy-paste blocks for shadcn/ui: pricing, CTA, FAQ, footer and 404 sections, plus interactive pieces like OTP fields, wheel pic... |
| 247 | `@sf-fleet-hud` | https://sf-fleet-hud.vercel.app | 47 | ok | A dark sci-fi fleet-ops UI kit. Restyled primitives plus HUD widgets: radar, gauges, telemetry bars, an interactive dot globe and dependency-free charts. Dar... |
| 248 | `@einui` | https://ui.eindev.ir | 46 | ok | Beautiful, responsive Shadcn components with frosted glass morphism. Built for modern web applications with full dark mode support. |
| 249 | `@d2` | https://ui.d2studio.dev | 118 | ok | Ultra modern monospace component library for React and Tailwind CSS v4 — AI cards, bento grids, dashboards, hero sections and animated pixel spinners. |
| 250 | `@sona-ui` | https://sonaui.com | 45 | ok | A modern UI component library built with React and TailwindCSS to help you build beautiful and accessible web applications faster. |
| 251 | `@tetra-ui` | https://tetra-ui.com | 45 | ok | Delightful components for a clean, accessible and modern component library for React Native. |
| 252 | `@liquid-charts` | https://liquid.ojieame.design | 45 | ok | React charts drawn in glass, liquid and light: 17 families and 58 charts, installed as source you own. Free for any use, with a small credit; keyboard and sc... |
| 253 | `@mekai-ui` | https://ui.mekaigames.com | 53 | ok | Animated React components for apps, landing pages and games: text effects, backgrounds, app UI, forms and game UI like XP bars and health bars. |
| 254 | `@fancy-ui` | https://fancy-ui.rama.app | 161 | ok | 145 animated React components with motion, glow and sound effects, built with Tailwind CSS v4. |
| 255 | `@scrollxui` | https://www.scrollxui.dev | 180 | degradado | ScrollX UI is an open-source React and shadcn-compatible component library for animated, interactive, and customizable user interfaces. It offers motion-driv... |
| 256 | `@fab-ui` | https://fab-ui.com | 44 | ok | A collection of beautifully designed UI components for building modern web applications. |
| 257 | `@glassyui` | https://glassyui.com | 44 | ok | Glassy UI for React and Next.js: 37 glass components, a CSS glass theme, and drop-in component sets. |
| 258 | `@docscn` | https://docscn.dev | 43 | ok | Documentation components built on Fumadocs Core: docs layouts, sidebars, tables of contents, search and MDX components. A drop-in replacement for Fumadocs UI. |
| 259 | `@ephemera` | https://ephemera.kerrshift.com | 43 | ok | A paper UI design system: shadcn/ui-compatible components styled as stationery, with six paper themes, fonts and theme CSS that install in one step. |
| 260 | `@sc1m` | https://sc1m.vercel.app | 43 | ok | Multi-brand design system components built on Base UI and Tailwind CSS v4 — semantic tokens, swappable brand layers, dark mode out of the box. |
| 261 | `@oidc` | https://ui.shadcn.com/oidc | 78 | ok | A component registry for OIDC policy forms. Pick identity providers, a form library, and a validation library, preview in the builder, then copy the code int... |
| 262 | `@mewo` | https://www.mewo-ui.com | 42 | ok | Animated React components and page sections built on Tailwind CSS v4, powered by Motion and GSAP. Every item respects prefers-reduced-motion and installs onl... |
| 263 | `@cult-ui` | https://www.cult-ui.com | 307 | ok | Cult UI is a rare, curated set of shadcn-compatible, headless and composable components—tastefully animated with Framer Motion. |
| 264 | `@newtui` | https://newtui.dev | 99 | ok | Discord-inspired components built on a shared --newt-* token system. Copy-paste React components, with Vue and plain HTML/CSS versions. |
| 265 | `@isometric` | https://isometric.buildlab.in | 41 | ok | Isometric line figures and UI primitives for React. SVG drawings that answer the pointer, and buttons, cards and tabs that stand on their own depth. |
| 266 | `@videojs` | https://videojs.org/docs/guides/installation/shadcn | 41 | ok | Video, audio, and live player skins from Video.js, the open source web video player. Add a full skin or individual controls as editable React and Tailwind CS... |
| 267 | `@paceui` | https://paceui.com | 302 | ok | Carefully built UI blocks for real apps and dashboards, designed to integrate smoothly from early ideas to production releases. |
| 268 | `@brainless` | https://brainless.swerdlow.dev | 40 | ok | Claude Code, Codex, and Grok interfaces as shadcn components — accessible React terminal-agent UI for docs, demos, and product surfaces. |
| 269 | `@liquefy-ui` | https://liquefy-ui.com | 40 | ok | Liquid Glass components for React: WebGL edge refraction and pointer-driven springs over accessible Base UI primitives. TypeScript, RSC-ready, with an MCP se... |
| 270 | `@swiftui-flx` | https://swiftui.flexnative.com | 40 | ok | SwiftUI components for iPhone, iPad and Mac, the shadcn/ui way. Native controls, design tokens, themes and dark mode. Install with the shadcn CLI and own the... |
| 271 | `@terrae` | https://www.terrae.dev | 40 | ok | Composable, animated map components for React. Built with TypeScript, Tailwind CSS, Mapbox GL JS, and MapLibre GL. Perfect companion for shadcn/ui. |
| 272 | `@soralabs` | https://ui.soralabs.studio | 73 | ok | Motion-first React primitives and animated UI components for shadcn/ui. Copy, customize, and ship fluid interfaces. |
| 273 | `@tile-ui` | https://github.com/zmide/tile-ui | 72 | ok | A lightweight React component library built around a shared SCSS design system and distributed as editable source through the shadcn CLI. |
| 274 | `@rawkitui` | https://rawkitui.zerodegree.tech | 39 | ok | Pop-Brutalist UI primitives for React: 30 components with hard shadows, high-contrast borders, motion spring physics, and Lucide icons. MIT. |
| 275 | `@solaceui` | https://www.solaceui.com | 39 | ok | Production-ready and tastefully crafted sections, animated components, and full-page templates for Next.js, Tailwind CSS & Motion |
| 276 | `@bklit` | https://ui.bklit.com | 71 | ok | Open-source composable chart components for React — line, area, bar, pie, radar, maps, and more. Built with Visx, Motion, and shadcn/ui. |
| 277 | `@mebius` | https://www.mebius.design | 58 | ok | Animated chart cards and forms for React 19 and Tailwind CSS v4, each designed in Figma first. A starter pack of 10 charts and 10 forms is MIT and open to ev... |
| 278 | `@extend` | https://ui.extend.ai | 70 | ok | A collection of UI components for building document agents and human-in-the-loop review workflows. |
| 279 | `@liquikit` | https://liquikit.dev | 38 | ok | Liquid glass components for React with physically based refraction that works in Chrome, Safari and Firefox. Built on Base UI. |
| 280 | `@pane` | https://pane.theui.company | 38 | ok | Liquid glass components for React. |
| 281 | `@katok-ui` | https://katok-ui.jeongmin.dev | 38 | ok | Unofficial KakaoTalk (카카오톡) chat UI for React: chat bubbles, chat list, message input, and Kakao AlimTalk (알림톡) / Brand Message previews with API-shaped prop... |
| 282 | `@fluent2-react-kit` | https://fluent2-react-kit.graund.io | 37 | ok | Fluent 2-inspired React components with shadcn-style APIs. Design tokens with light, dark, and high-contrast themes, Base UI primitives, Tailwind CSS v4. Ind... |
| 283 | `@skiper-ui` | https://skiper-ui.com/ | 37 | ok | Brand new uncommon components for your Next.js project. Use with ease through shadcn CLI 3.0, featuring fast-growing components and collections that are easy... |
| 284 | `@scrimui` | https://scrimui.dev | 68 | ok | Free, open-source React components and patterns for AI interfaces, including prompts, streaming messages, reasoning, tool calls, citations, agents, memory, v... |
| 285 | `@pinfold` | https://pinfold.indranildev.in | 51 | ok | Accessible React components from one typed config: data grid, date picker, command palette and more. |
| 286 | `@mksingh` | https://mksingh.dev/docs | 36 | ok | A personal registry of production-ready ShadCN components and utilities. Everything is built to drop into your existing ShadCN project with no extra setup. |
| 287 | `@diceui` | https://www.diceui.com/ | 267 | ok | Accessible shadcn/ui components built with React, TypeScript, and Tailwind CSS. Copy-paste ready, and customizable. |
| 288 | `@billingsdk` | https://billingsdk.com | 35 | ok | BillingSDK is an open-source React and Next.js component library for SaaS billing and payments. It offers ready-to-use, customizable components for subscript... |
| 289 | `@nteract` | https://nteract-elements.vercel.app/ | 35 | ok | Components for interactive computing notebooks. |
| 290 | `@ericts` | https://ui.ericts.com | 64 | ok | Motion-focused shadcn-compatible components, hooks, and blocks for polished React interfaces. |
| 291 | `@supabase` | https://supabase.com/ui | 67 | ok | A collection of React components and blocks built on the shadcn/ui library that connect your front-end to your Supabase back-end via a single command. |
| 292 | `@niko-table` | https://niko-table.com | 34 | ok | Composable, open-code data tables and an editable data grid built on TanStack Table: faceted and advanced filters, sorting, row and column drag-and-drop, vir... |
| 293 | `@wa-ui` | https://ui.meta-cloud-api.site | 34 | ok | Production-ready WhatsApp Web UI components built on WDS design tokens with Tailwind CSS v4 and @base-ui/react. |
| 294 | `@clover-ui` | https://cloverui.xyz | 34 | ok | Modern React components for thoughtful interfaces. Built with Motion and Tailwind CSS. |
| 295 | `@navui` | https://ui.navdeepsingh.dev | 62 | ok | shadcn-compatible components, blocks, and illustrations that adapt to your existing design configuration. |
| 296 | `@motion-primitives` | https://www.motion-primitives.com | 33 | ok | Beautifully designed motions components. Easy copy-paste. Customizable. Open Source. Built for engineers and designers. |
| 297 | `@shaderscn` | https://www.shaderscn.com | 33 | ok | Copy-paste shader sections and components for shadcn/ui, built on Paper Shaders. |
| 298 | `@ecomcn` | https://ecomcn.vercel.app | 31 | ok | E-commerce blocks for shadcn/ui, organised by the purchase funnel — product cards and grids, URL-driven filters, sort, load more, quick view, empty states an... |
| 299 | `@shadcnhooks` | https://shadcn-hooks.com | 58 | ok | A comprehensive React Hooks Collection built with Shadcn. |
| 300 | `@limeplay` | https://limeplay.winoffrg.dev | 55 | ok | Modern UI Library for building media players in React. Powered by Shaka Player. |
| 301 | `@jyotirmoydas` | https://jyotimoydas.in/components | 34 | ok | A Collection of iOS Inspired Liquid Glass Components and Much More with Fluid Animations and Refractions |
| 302 | `@retroui` | https://retroui.dev | 54 | ok | A Neobrutalism styled React + TailwindCSS UI library for building bold, modern web apps. Perfect for any project using Shadcn/ui. |
| 303 | `@iconiq` | https://iconiqui.com | 120 | ok | Iconiq is a collection of icons designed for web applications. It is a modern, clean, and minimalistic icon set that is perfect for web applications. |
| 304 | `@formscn` | https://www.formscn.space | 30 | ok | Production-ready shadcn/ui forms visually with drag-and-drop. |
| 305 | `@ogimagecn` | https://ogimagecn.vercel.app | 30 | ok | Beautiful OG images, made simple. Ready to use, customizable Open Graph image components for React. |
| 306 | `@plopui` | https://plopui.com | 32 | ok | Hand-drawn React UI, imperfect on purpose: sticker buttons, washi-tape tags and a marker font, built on accessible native elements (WCAG AA). Installs the @p... |
| 307 | `@glassyui-native` | https://glassyui.com/mobile | 29 | ok | Glassy UI for Expo: 29 React Native components, drawing the system's own glass on iOS 26 and blur elsewhere. |
| 308 | `@skecher-ui` | https://skecher-ui.com | 38 | ok | React animated components that contains life, built with Tailwind CSS v4 and motion. |
| 309 | `@glass-ui` | https://glass-ui.crenspire.com | 50 | ok | A shadcn-ui compatible registry distributing 40+ glassmorphic React/TypeScript components with Apple-inspired design. Components include enhanced visual effe... |
| 310 | `@pipecat` | https://ui.pipecat.ai | 28 | ok | Components, hooks, visualizers, and composable blocks for Pipecat and voice AI. |
| 311 | `@threecn` | https://threecn.dev | 28 | ok | 3D scenes for shadcn/ui. Theme-aware React Three Fiber components, one command away. |
| 312 | `@beadkit` | https://beadkit.dev | 27 | ok | Learning primitives for AI-native interfaces: inline quizzes, flashcards, sequences, and mastery meters with streaming support and xAPI telemetry. |
| 313 | `@cardcn` | https://cardcn.dev | 27 | ok | A set of beautifully-designed shadcn card components |
| 314 | `@gpt-vis` | https://gpt-vis.antv.vision | 27 | ok | AI-native visualization components for LLM projects. Render 26 chart types from vis syntax strings or config objects. |
| 315 | `@photocn` | https://photocn.dev | 27 | ok | The photo editor for shadcn/ui. Typed React components on a WebGL engine: adjustments, curves, filters, crop and transform, export. Add the whole editor with... |
| 316 | `@c15t` | https://c15t.com | 27 | ok | Cookie banners and consent preferences for Next.js, React, and TanStack Start, built with shadcn/ui and c15t. |
| 317 | `@baselayer` | https://www.baselayer.dev | 26 | ok | A collection of components built on React Aria, Tailwind CSS, and tailwind-variants. |
| 318 | `@openstatus` | https://openstatus.dev/registry | 26 | ok | Hand-crafted, accessible components for building beautiful status pages. |
| 319 | `@scrollfx` | https://scrollfx-ui.vercel.app | 33 | ok | Scroll-drawn sections for React and Tailwind: a hero, chart, features, steps, changelog and pricing, each with a pen-plotter drawing that draws itself as the... |
| 320 | `@chewypixel` | https://chewypixel.io/components | 25 | ok | Animated components from the Chewypixel templates, built with Motion. |
| 321 | `@turn` | https://turnui.xyz | 25 | ok | Minimal, accessible components for AI apps: chat, agents and tool use. Streaming-first, built on Base UI and Tailwind. |
| 322 | `@blocks-so` | https://blocks.so | 81 | ok | A set of clean, modern application building blocks for you in your applications. Free and Open Source |
| 323 | `@channel3` | https://trychannel3.com/developers/ui | 24 | ok | Open-source React components for building shopping experiences on the Channel3 product API: search, filters, product detail, offer comparison, and price hist... |
| 324 | `@cligentic` | https://cligentic.railly.dev | 24 | ok | Copy-paste TypeScript primitives for agent-first CLIs: trust ladders, killswitches, JSON mode, audit logs, and cross-platform utilities. |
| 325 | `@forgeui` | https://forgeui.in/ | 24 | ok | Beautifully designed components that you can copy and paste into your apps. Accessible. Customizable. Open Source. |
| 326 | `@frame` | https://system.beibeidesign.com | 24 | ok | React components for AI agent and conversational interfaces, including chat, messages, confirmations, and workflow states. |
| 327 | `@shadcndesign` | https://www.shadcndesign.com | 524 | degradado | A growing collection of high-quality blocks and themes for shadcn/ui. |
| 328 | `@akoder` | https://akoder.xyz | 23 | ok | Motion-rich React components and data visualizations — dotted world maps, GitHub activity maps, sliders, carousels, and terminal-style blocks built on Tailwi... |
| 329 | `@prompt-kit` | https://www.prompt-kit.com | 23 | ok | Core building blocks for AI apps. High-quality, accessible, and customizable components for AI interfaces. |
| 330 | `@studio-blocks` | https://studio-blocks.arhamkhnz.com | 23 | ok | A collection of minimal, reusable UI blocks built with React, Tailwind CSS, and shadcn/ui. |
| 331 | `@upfork` | https://upfork.dev | 23 | ok | React + Tailwind CSS components and landing pages. The free ones install with no setup; the rest with an UpFork token. |
| 332 | `@calendarcn` | https://calendarcn.xyz | 25 | ok | A calendar for React inspired by Notion Calendar. Day, week, month and agenda views with drag and resize, keyboard shortcuts, and ICS import and export. |
| 333 | `@kibo-ui` | https://www.kibo-ui.com/ | 41 | ok | Kibo UI is a custom registry of composable, accessible and open source components designed for use with shadcn/ui. |
| 334 | `@dentil` | https://www.dentil.dev | 25 | ok | Dashboard primitives: a server-driven data table with Linear-style filters, promise-based modals and sheets, a date picker, and phone, currency, address and... |
| 335 | `@detent` | https://detentui.com | 27 | ok | Components and blocks for products that should feel expensive: considered motion, real states, and source you own. |
| 336 | `@delta` | https://deltacomponents.dev | 22 | ok | A shadcn registry for AI and media-rich interfaces — streaming LLM chat, zoomable images, swipeable card decks, interactive maps, plus dashboard and landing-... |
| 337 | `@tomei` | https://tomei.zubeyr.dev | 26 | ok | Award-level components, sections and pages for landing pages and dashboards. |
| 338 | `@sureui` | https://sureui.com | 21 | ok | Open source confirmation components for shadcn/ui: undo, hold to confirm, type to confirm and more. Built on Base UI. |
| 339 | `@aayurt` | https://8848.aayurtshrestha.com.np | 39 | ok | Minimal, precise Himalayan-inspired React components on Radix primitives and Tailwind CSS. Buttons, overlays, tables, forms and agentic patterns you can own. |
| 340 | `@vectorstudio-ir` | https://github.com/vectorstudio-ir/ui | 66 | ok | Vectorstudio UI design system: 60 shadcn-compatible primitives on @base-ui/react, RTL/Persian first, 578-icon pixel-icon library, Tailwind v4 + orange brand... |
| 341 | `@23rd` | https://23rd.dev | 20 | ok | Opinionated components for shippers. |
| 342 | `@contentbit` | https://contentbit.dev | 20 | ok | React components that render Content Blocks: plain Markdown with schema-validated directive blocks. Built for content written by humans, CMSes, and LLMs. |
| 343 | `@slide-cn` | https://slide-cn.com | 20 | ok | A component library to build slide decks using code. |
| 344 | `@dgit` | https://ui.dgit.co | 19 | ok | Quiet, sharp React components for dashboards and sign-in screens: a neutral light and dark theme, pill buttons, menus, an account menu, an app header, a side... |
| 345 | `@knock-codes` | https://knock.codes | 19 | ok | Copy-paste, session-gated access blocks for React — PIN/Knock Code unlock screens, protected routes/layouts/modals, a headless useKnockCodes hook, and full-p... |
| 346 | `@ramonclaudio-coderabbit` | https://ramonclaudio.com/registries/coderabbit | 19 | ok | A framework-agnostic API client, pluggable storage adapters (LocalStorage, Convex, Supabase, PostgreSQL, MySQL), and React components for generating develope... |
| 347 | `@nekode` | https://ui.nekode.id | 35 | ok | Composed ready to use shadcn components, just plug and play. |
| 348 | `@spell` | https://spell.sh | 33 | ok | Beautiful, sophisticated UI components designed for modern React and Tailwind CSS applications. |
| 349 | `@afterglowui` | https://afterglowui.vercel.app | 35 | ok | Glass sidebars, liquid controls and animated icons for React, built with Tailwind CSS and shadcn/ui. |
| 350 | `@agents-ui` | https://livekit.com/ui | 18 | ok | This is a shadcn/ui component registry that distributes copy-paste React components for building LiveKit AI Agent interfaces. |
| 351 | `@amarjay-ui` | https://ui.amarjay.com | 18 | ok | Customizable UI components and interactive blocks built with React, Tailwind CSS, and shadcn/ui. |
| 352 | `@crafterui` | https://crafterui.com | 18 | ok | Motion and interaction components for React and Tailwind. 3D carousels, scroll letter reveals, a Dynamic Island, cursor hit-testing and rolling countdowns, i... |
| 353 | `@motokoui` | https://motokoui.com | 18 | ok | Components, application blocks, templates, and starter kits for modern React applications. |
| 354 | `@onchain-ui` | https://onchain-ui.dev | 18 | ok | Web3 components for shadcn apps. Wallet identity, token logos, balances, and market UI primitives for EVM products. |
| 355 | `@spark-ui` | https://spark-ui-olive.vercel.app | 18 | ok | Open-source React components and animated UI building blocks, installable as source with the shadcn CLI. |
| 356 | `@wick-charts` | https://wick-charts.eeff.io/integrations/shadcn/ | 18 | ok | Realtime canvas charts for shadcn/ui that stay smooth while data streams in. Colors come from your theme tokens, in light and dark mode. |
| 357 | `@manifest` | https://ui.manifest.build | 32 | ok | Agentic UI toolkit for building MCP Apps. Open-source components and blocks ready to use within your chat app. |
| 358 | `@avertra-ui` | https://micomponents.micustomer.io | 31 | ok | A collection of React components built with Tailwind CSS, designed to help you create beautiful and responsive user interfaces with ease. |
| 359 | `@tonic` | https://tonic-ui-alpha.vercel.app | 25 | ok | Tonic UI. Chat composer and thinking indicator adapted from Pearl. |
| 360 | `@commercn` | https://commercn.com | 17 | ok | Shadcn UI Blocks for Ecommerce websites |
| 361 | `@creative-ui` | https://ui.krutikraut.com | 17 | ok | Creative components and Claude Code skills by Krutik Raut. Install UI blocks or drop a full design skill into .claude/skills with one shadcn command. |
| 362 | `@satoriui` | https://satoriui.site | 31 | ok | A comprehensive suite of high-fidelity interaction components. It offers motion-driven components that designed with motion-react and tailwindcss, that blend... |
| 363 | `@utilcn` | https://utilcn.dev | 17 | ok | Fullstack registry items to start those big features. Utilcn has ChatGPT Apps, file uploading (with progress bars) and downloading, and a way to make your en... |
| 364 | `@tokenui` | https://www.tokenui.dev | 17 | ok | Beautiful, interactive documentation components for your design tokens following industry standards. |
| 365 | `@pmndrs` | https://pmndrs.github.io/design-system | 16 | ok | The Poimandres design system: Material Design 3 colours, fonts, a shadcn preset, logos, Figma tokens and brand guidelines for pmndrs apps. |
| 366 | `@framecn` | https://framecn.vercel.app | 15 | ok | Beautiful videos, made simple. Ready to use, customizable video components for React. |
| 367 | `@data-table-filters` | https://data-table.openstatus.dev | 15 | ok | Data tables for React and shadcn/ui: faceted filters, sorting, infinite scroll, row detail sheet, and server-side filtering with Drizzle. Built on TanStack T... |
| 368 | `@dualkit` | https://dualkit.dev | 15 | ok | Bilingual Arabic and English components for Gulf products: RTL-aware buttons, sheets, tabs and toasts, Gulf money, Hijri dates and Arabic digit input. |
| 369 | `@knot-ui` | https://knot-ui.trupal.me | 15 | ok | A registry of animated, cinematic React components and UI blocks for shadcn — buttons, cards, folders, navbars and more, built with Tailwind CSS v4 and Motion. |
| 370 | `@nexus-ui` | https://nexus-ui.dev | 15 | ok | Open-source component library of composable, copy-paste primitives for building AI interfaces (chat, streaming, multimodal) |
| 371 | `@quiz-ui` | https://quiz-ui-phi.vercel.app | 15 | ok | Headless, Radix-based components for building quiz funnels — shadcn-style distribution, style entirely via className. |
| 372 | `@pixelact-ui` | https://pixelactui.com | 28 | ok | Playful pixel art style components library built on top of shadcn. Perfect for retro style projects and games. |
| 373 | `@abui` | https://abui.io | 22 | degradado | A shadcn-compatible registry of reusable components, blocks, and utilities conforming to Vercel's components.build specification |
| 374 | `@hexui` | https://hexui.sh | 34 | ok | A shadcn/ui registry of high-quality React blocks and templates. |
| 375 | `@asanshay` | https://ds.asanshay.com | 27 | ok | Clean, beautiful, and simple UI primitives and AI elements. |
| 376 | `@tool-ui` | https://www.tool-ui.com | 27 | ok | Open source React components for rendering AI tool call widgets and rich assistant outputs. |
| 377 | `@flightcn` | https://flightcn.yencheng.dev | 14 | ok | Flight routes on interactive maps with great-circle arcs, airport markers, multi-leg journeys, and optional animation, built for mapcn. |
| 378 | `@moumenlab` | https://lab.moumen.dev | 14 | ok | A small lab of the components we build every day, rethought for better feel. |
| 379 | `@paddle` | https://developer.paddle.com/ | 14 | ok | Drop-in components for building checkouts, pricing pages, and subscription management screens using Paddle Billing. |
| 380 | `@paceui-gsap` | https://gsap.paceui.com | 29 | ok | Animated GSAP components crafted for smooth interaction and rich detail. |
| 381 | `@tenvell` | https://tenvell.space | 14 | ok | Minimal React components with thin liquid-glass surfaces, subtle hover depth, four glass finishes, and light and dark themes. Editable source, original typog... |
| 382 | `@shitui` | https://shitui.in | 20 | ok | An open-source React component library crafted with Tailwind CSS and Motion — interactive by nature, beautiful by default. |
| 383 | `@grootstudio` | https://grootstudio.vercel.app | 26 | ok | A premium, open source component registry for SEO-friendly, high-performance React applications |
| 384 | `@animateicons` | https://animateicons.in | 1.500 | degradado | Animated Lucide and Huge style icons for React, built with motion/react. Each icon installs as a single editable file. |
| 385 | `@agentblog` | https://agentblog.dev | 13 | ok | A complete blog for Next.js, installed like a component. Built to be read and cited by AI search engines. |
| 386 | `@tessli` | https://tessli.vercel.app/library | 13 | ok | Sections, pages and components on shadcn/ui primitives, each with notes on when to use it, when not to, the UI rules it follows and the generic default it re... |
| 387 | `@microinteractions` | https://microinteractions.dev | 13 | ok | Small interaction studies, each with a live demo, its timing, and a React component that themes itself with your shadcn tokens. |
| 388 | `@lens-blocks` | https://lensblocks.com | 24 | ok | A collection of social media components for use with Lens Social Protocol. |
| 389 | `@shadcn-space` | https://shadcnspace.com | 1.336 | degradado | ShadcnSpace is a collection of extra-ordinary, highly customizable shadcn/ui components, blocks, and themes to build modern UIs with speed and clarity. |
| 390 | `@slidecn` | https://slidecn.vercel.app | 26 | ok | Beautiful presentations, made simple. Ready to use, customizable presentation components for React. |
| 391 | `@alexandrejoly` | https://alexandrejoly.me | 12 | ok | Composable shadcn components that cover the details: a notification badge, an onboarding flow, a hint, infinite scroll and a CSS-only marquee. |
| 392 | `@clerk` | https://clerk.com/docs/guides/development/shadcn-cli | 12 | ok | The easiest way to add authentication and user management to your application. Purpose-built for React, Next.js, Remix, and The Modern Web. |
| 393 | `@gamekitui` | https://gamekitui.com | 12 | ok | Drop-in, themeable browser games for shadcn — Snake, 2048, Minesweeper, and more. Each is a single self-contained file with zero dependencies. |
| 394 | `@ha-components` | https://hacomponents.keshuac.com | 12 | ok | A collection of customisable components to build Home Assistant dashboards. |
| 395 | `@sekei` | https://www.sekei.design/shad-fx | 12 | ok | Canvas effects for React, copied into your project as source. Starts with ordered dither: fire, lightning, sonar rings, a light beam, a sloshing fluid, rain... |
| 396 | `@waves-cn` | https://waves-cn.vercel.app | 12 | ok | A collection of wave players and waveform components built with wavesurfer.js and shadcn/ui. |
| 397 | `@twelfth` | https://ui.twelfth.ai | 12 | ok | Components for category managers and retail buying teams: price position, sales vs forecast with P10–P90 bands, weeks of cover, pricing scoreboards and micro... |
| 398 | `@babelize` | https://elements.babelize.co | 11 | ok | Open-source localization components for shadcn/ui: language switchers, a phone input with country search, a localized navbar, and a translation widget. |
| 399 | `@kapwa` | https://kapwa-two.vercel.app | 11 | ok | Cleanly designed components purposely built for open-source government portals. |
| 400 | `@stickies` | https://stickies.live/docs | 11 | ok | Sticky notes: a composable note, a board with drag, resize and pan, and hooks to copy and paste notes between apps in the open Stickies format. |
| 401 | `@morphiq` | https://morphiq.prathampatel.design | 29 | ok | Interfaces that move. Refractive glass, motion and depth for React — a GPU-accelerated prism lens and a cursor-reactive ASCII field, with every setting expos... |
| 402 | `@movin` | https://movin.design/components/ | 1.350 | degradado | 288 animated UI components: buttons, toggles, checkboxes, inputs, loaders, radios and cards. Zero dependencies for most, Framer Motion for a few, with a plai... |
| 403 | `@axicharts` | https://axidify.github.io/axicharts/shadcn/registry | 10 | ok | MIT React chart blocks for dashboards — composable ChartContainer + shadcn-compatible chartConfig, live uPlot canvas, and ECharts adapters. Six installable r... |
| 404 | `@blobz` | https://blobz.lirena.in | 10 | ok | Playful, deterministic blob avatars for React. |
| 405 | `@flowui` | https://flowui-registry.vercel.app | 10 | ok | Everyday use react components to make the development flow easier for the devs. |
| 406 | `@lmscn` | https://lmscn.vercel.app | 10 | ok | LMS components for building interactive learning experiences — quiz, flashcards, matching, fill-in-the-blank, word scramble, sequencing, reading comprehensio... |
| 407 | `@mapcn` | https://mapcn.dev | 10 | ok | Beautiful maps, made simple. Ready to use, customizable map components for React. Built on MapLibre. Styled with Tailwind CSS. |
| 408 | `@turbopills-ui` | https://www.turbopills.com/ui/docs | 10 | ok | Beautiful, accessible, and customizable React components for your telehealth applications. |
| 409 | `@emend` | https://getemend.vercel.app | 9 | ok | AI editing components for Tiptap. Add reviewable AI edits to an existing editor or start with a full editor. |
| 410 | `@formcn` | https://formcn.dev | 9 | ok | Build production-ready forms with a few clicks using shadcn components and modern tools. |
| 411 | `@signoff-ui` | https://signoff-ui.vercel.app | 13 | ok | Review what your agent changed and approve what it may do: multi-file diff review, tool approvals with rules, tool call timeline and run telemetry, for AI SD... |
| 412 | `@ai-elements` | https://ai-sdk.dev/elements | 141 | degradado | Pre-built components like conversations, messages and more to help you build AI-native applications faster. |
| 413 | `@starck` | https://ui.starck.studio | 16 | ok | Product-proven React components from STARCK, built on shadcn with polished motion, responsive behavior, and accessible defaults. |
| 414 | `@republic` | https://www.republicmarketing.co.uk/ui/ | 13 | ok | Free React components with motion: scroll heroes, photo galleries, testimonials and feature blocks with original photography. Built with Tailwind CSS and Mot... |
| 415 | `@layout-kit` | https://layout.csikie.com | 8 | ok | Typed React layout primitives for shadcn: Stack, Row, Col, Grid, GridItem, and Page, with responsive gap, alignment, and column props. |
| 416 | `@vilqor` | https://midnight-lite.vilqor.com | 8 | ok | Midnight: a dark landing page theme and blocks for AI and SaaS products. A night sky, a guilloche rosette, a serif hero, product tiles with cited sources, a... |
| 417 | `@toggles` | https://toggles.dev | 14 | ok | Animated dark/light mode toggles |
| 418 | `@notionic` | https://notionic.dev | 7 | ok | Render Notion pages in React Server Components: code blocks, callouts, tables, toggles, tabs, KaTeX equations and Mermaid diagrams for notionic. |
| 419 | `@shadcnuikit` | https://shadcnuikit.com | 1.328 | degradado | Launch your projects faster with admin dashboards, website templates, components, blocks, and pre-built real-world examples. |
| 420 | `@kinematic` | https://kinematic.design | 7 | ok | An activity component for React: one live surface for uploads, agents, music, calls and timers that morphs between them instead of stacking toasts. |
| 421 | `@gaia` | https://ui.heygaia.io | 29 | degradado | Production-ready UI components designed for building beautiful AI assistants and conversational interfaces, from the team behind GAIA. |
| 422 | `@easeout` | https://www.easeoutstudio.com | 7 | ok | Interaction components tuned by hand: a curved image wall, an OTP input that talks back, a magnetic dock, flip buttons and a spring slider. Motion and Tailwi... |
| 423 | `@blobatar` | https://blobatar.dev | 6 | ok | Deterministic geometric avatars generated from any string — an Avatar that falls back to a blobatar when a user has no picture. |
| 424 | `@brio` | https://brioui.com | 6 | ok | Everyday React components with the edge cases handled: FAQ, pricing toggle, code input and more. One file each. |
| 425 | `@nuqs` | https://nuqs.dev/registry | 6 | ok | Custom parsers, adapters and utilities from the community for type-safe URL state management. |
| 426 | `@simple-ai` | https://www.simple-ai.dev | 6 | ok | Curated agent examples you can copy into your app. Chat page, input, tools, and a worked fold. |
| 427 | `@emoji-components` | https://emoji.brianhung.me | 9 | ok | Emoji picker, shortcode suggestions, and reactions for React. |
| 428 | `@svg-scroll-draw` | https://svg-scroll-draw.vercel.app/blocks | 9 | ok | Scroll animation blocks for React and Tailwind: a signature that draws itself, reveal cards, counters, sticky and pinned features, text reveals, a horizontal... |
| 429 | `@atelier` | https://www.atelier-ui.com | 51 | degradado | A WebGL and Motion system for React that runs many effects on one shared canvas. Shader, cursor, scroll and text effects, 3D galleries, plus page transitions... |
| 430 | `@qrdx` | https://qrdx.dev/docs/developers/shadcn | 8 | ok | QR code components built on the qrdx library: a styled QR code with download buttons, a card, a share dialog, a generator, a scanner, and Wi-Fi and vCard codes. |
| 431 | `@algolia` | https://sitesearch.algolia.com | 5 | ok | Enterprises and developers use Algolia's AI search infrastructure to understand users and show them what they're looking for. |
| 432 | `@awwwardedui` | https://awwwardedui.vercel.app | 5 | ok | A curated registry of production-ready creative components and motion effects for React. |
| 433 | `@voraui` | https://voraui.vercel.app | 5 | ok | Open source crypto market analytics components for shadcn/ui - candlestick trading charts, BTC rainbow chart, Fear & Greed and Altseason gauges, live from fr... |
| 434 | `@kaui` | https://kaui-shadcn-registry.vercel.app | 10 | ok | Personal well crafted components for Shadcn ui |
| 435 | `@wds` | https://wds-shadcn-registry.netlify.app/ | 10 | ok | A collection of accessible components built for use with Shadcn. |
| 436 | `@amplo` | https://amplo.ale.design | 9 | ok | OKLCH-native, Display-P3-aware composable fill picker with WCAG/APCA contrast metrics, gamut detection, and full keyboard accessibility. |
| 437 | `@trophy-ui` | https://ui.trophy.so | 18 | ok | Open-source gamification UI components for streaks, achievements, leaderboards, points, and more. Built on shadcn/ui and Tailwind CSS. |
| 438 | `@better-upload` | https://better-upload.com | 4 | ok | Simple and easy file uploads for React. Upload directly to any S3-compatible service with minimal setup. |
| 439 | `@mediadrop` | https://www.mediadrop.dev | 4 | ok | Drag-and-drop file upload blocks for React built on react-mediadrop — dropzone, avatar uploader, multi-file upload form, and direct-to-S3 upload. |
| 440 | `@typedora-ui` | https://typedora-ui.netlify.app | 4 | ok | Typedora UI is a next-generation extension layer for shadcn/ui, designed to bring full type-safety to your UI components. |
| 441 | `@wxcn` | https://wxcn.dev/react | 4 | ok | Theme-aware React weather, tide, and moon forecast components built with shadcn/ui. |
| 442 | `@zriz` | https://zriz.dev | 6 | ok | An image cropper for React with the feel of the crop tool in iOS Photos. |
| 443 | `@ui-shrushank` | https://www.shrutishankarnarayanan.com/components | 8 | ok | Free React and Tailwind components with Framer Motion interaction states and Tailwind CSS styling: buttons, badge, text field, toggle switch and breadcrumbs. |
| 444 | `@nordaun` | https://ui.nordaun.com | 8 | ok | Simple components for your extraordinary creations. |
| 445 | `@efferd` | https://efferd.com/ | 249 | degradado | A collection of beautifully crafted Shadcn/UI blocks, designed to help developers build modern websites with ease. |
| 446 | `@nightmarquee` | https://nightmarquee.com | 13 | ok | Cinematic Next.js page designs with real footage. Free designs install with no key; paid ones need a NightMarquee plan and a licence key. |
| 447 | `@dot` | https://bydot.co | 20 | degradado | Motion-first React components built with Framer Motion. |
| 448 | `@elsecase` | https://elsecase.vercel.app | 3 | ok | Production React workflows for loading, empty, error, responsive data, form validation, retry, and recovery. |
| 449 | `@gamifykit` | https://gamifykit.com | 3 | ok | A collection of fully composable components that extend shadcn/ui with a focus on common gamification UI patterns. |
| 450 | `@hazeglow` | https://hazeglow.dev | 3 | ok | Animated, grainy gradient blocks for React: a hero, a call to action and a card, themed by your CSS variables. WebGL2, zero dependencies. |
| 451 | `@krave-docs` | https://computer-vision-mediapipe.vercel.app | 3 | ok | A professional collection of reusable, real-time computer vision components powered by MediaPipe |
| 452 | `@stepper` | https://francozeta-stepper.vercel.app | 3 | ok | A modern, accessible and composable Stepper component for React and Tailwind CSS. Built for shadcn/ui-style workflows with registry-first distribution. |
| 453 | `@facadeui` | https://facadeui.com | 59 | degradado | Animated components and page blocks for local business, real estate and agency websites: booking slots, opening hours, listing grids, valuation funnels, revi... |
| 454 | `@auth0` | https://auth0.com | 6 | ok | Official Auth0 Universal Components for Web. Accelerate development with pre-built, embeddable UI for enterprise SSO, MFA, and organization management |
| 455 | `@bits-ui` | https://bits-ui.netlify.app | 6 | ok | Bits UI — a curated, open-source registry of reusable React & Next.js components, hooks, and utilities (shadcn-compatible). Focused on accessibility, composa... |
| 456 | `@delego` | https://github.com/Delego-Dev/registry | 6 | ok | Design-system registry for Delego — intent-bound action authorization for AI agents. Theme (OKLCH) plus signature components: decision pill, signed receipt,... |
| 457 | `@tactile` | https://tactileui.dev | 6 | ok | Interface pieces that behave like hardware: an odometer that carries, a liquid-damped compass, a pull-cord lamp, engraved plates and a machined footer. Vanil... |
| 458 | `@cloudlet` | https://cloudlet.dev/toaster | 3 | ok | A React toaster whose stack collapses to a pill and morphs into the Island, with operations, forms and spring motion, themed by your shadcn tokens. |
| 459 | `@systaliko-ui` | https://systaliko-ui.vercel.app | 172 | degradado | UI component library, Designed for flexibility, built for customization, and crafted to scale across variants and use cases. |
| 460 | `@bricked` | https://bricked-ui.vercel.app | 93 | degradado | A chunky pixel-art kit for React and Svelte apps. Pick any of the 91 pieces. |
| 461 | `@tailark` | https://tailark.com | 476 | degradado | Shadcn blocks designed for building modern marketing websites. |
| 462 | `@ratneshc` | https://ratneshc.com/components | 6 | degradado | A curated component registry built on shadcn/ui. |
| 463 | `@gtm` | https://pumpgtm.com | 2 | ok | Stripe billing components by PumpGTM: an in-app cancel flow with save offers, and one subscription state for every access check. |
| 464 | `@lytenyte` | https://www.1771technologies.com | 2 | ok | LyteNyte Grid is a high performance, light weight, headless, React data grid. Our registry provides LyteNyte Grid themed using Tailwind and the Shadcn theme... |
| 465 | `@pixel-openspace` | https://pixel-openspace.vercel.app | 2 | ok | A pixel-art open space where your scheduled jobs and AI agents come to work: running jobs sit and type, failed ones smoke. |
| 466 | `@shadcn-ui-blocks` | https://www.shadcn-ui-blocks.com | 4.022 | degradado | Shadcn blocks across standard collections and handcrafted premium collections, plus a beautiful templates. Start free, then unlock more with Pro. |
| 467 | `@layish` | https://layish.vercel.app | 2 | ok | Composed shadcn blocks. Ask wraps Questionnaire with review, cancel, auto-advance, and HITL results for AI SDK addToolOutput. |
| 468 | `@ibiui` | https://ui.ibidi.dev | 41 | degradado | Motion-first React, Tailwind CSS, and AI UI components with MCP connectors and spring physics. |
| 469 | `@3d-viewer` | https://shadcn-3d-viewer.vercel.app | 4 | ok | A composable 3D model viewer for shadcn/ui with inspection, animation, multiple cameras, screenshots, and fullscreen support. |
| 470 | `@dominik-ui` | https://dominikkoch.dev/ui | 4 | ok | Opinionated components and tools for building modern AI interfaces. |
| 471 | `@styleui` | https://www.styleui.dev/ | 4 | degradado | Expertly crafted layouts and components for your next big idea |
| 472 | `@shadcnblocks` | https://shadcnblocks.com | 5.790 | degradado | A shadcn/ui registry with 1429 blocks, 1189 component variants, 14 templates, themes, and admin dashboard patterns. |
| 473 | `@shadcnstore` | https://www.shadcnstore.com | 292 | degradado | A growing collection of shadcn/ui components, blocks, and templates for building modern web apps. |
| 474 | `@rowpine` | https://rowpine.com | 2 | ok | Pivot tables, a pivot designer, and Excel and PDF export for TanStack Table. Exports match the screen: groups as Excel outlines with SUBTOTAL formulas, filte... |
| 475 | `@agentfaces` | https://ajibadedapo.github.io/agentfaces/ | 1 | ok | Animated faces for AI agents that show thinking, working, needs you, done, listening and speaking, with voice lip sync. |
| 476 | `@amap` | https://map.ling.pub | 1 | ok | Beautiful map components with amap. 100% Free, Zero config, one command setup. |
| 477 | `@benday` | https://benday.kacemmathlouthi.dev | 1 | ok | Turn any logo into an animated Ben-Day dot field: a thinking indicator for AI and agent interfaces, baked from your own mark. |
| 478 | `@colorshot` | https://orshot.com/open-source/colorshot | 1 | ok | Color and gradient picker for React with linear, radial and conic gradients, OKLCH, an eyedropper and swatch groups, themed with your shadcn/ui tokens. |
| 479 | `@flowkit-ui` | https://flowkit-ui.vzkiss.com | 1 | ok | Opinionated, accessible components on Base UI and shadcn-style primitives — starting with a Creatable Combobox. |
| 480 | `@gauge-ui` | https://www.gauge-ui.dev | 1 | ok | Composable SVG gauge primitives for React: arcs, zones, ticks, needles and nested gauges, with spring or tween animation. |
| 481 | `@harshj` | https://shadcn-transfer-list-d4gb-two.vercel.app | 1 | ok | Transfer List (dual-listbox) for moving items between two lists, with search, check-all and keyboard support. Works with Radix and Base UI. |
| 482 | `@json-view-cn` | https://json-view-cn.vercel.app | 1 | ok | A collapsible, syntax-highlighted JSON tree viewer component for React, built with Base UI |
| 483 | `@kinetic` | https://kinetic.itsjay.in | 1 | ok | A Figma-like scrub number field for shadcn/ui (base-nova). Digit animation by Calligraph. |
| 484 | `@openmirai` | https://www.openmirai.dev | 1 | ok | Open-source React and TypeScript tools from OpenMirai. |
| 485 | `@pastecn` | https://pastecn.com | 1 | ok | pastebin + shadcn = pastecn. Paste your code and get a shadcn-compatible registry URL instantly. |
| 486 | `@react-slot` | https://react-slot.vercel.app/ | 1 | ok | Vue-style slot composition for React - Fine-grained control over component composition |
| 487 | `@sans` | https://sans.sansorigin.com | 1 | ok | UI components and effects from sans's personal site, including a reverse-engineered Claude Code CLI terminal spinner. |
| 488 | `@shadcnloaders` | https://shadcn-loaders.vercel.app | 1 | ok | A public registry of shadcn-inspired animated loaders and loading states. |
| 489 | `@shivraj-roy` | https://www.shivrajroy.in | 1 | ok | Playful on the surface. Precise underneath. |
| 490 | `@shover` | https://shover-ui.vercel.app | 1 | ok | A collection of customizable and tasteful components for shadcn/ui. |
| 491 | `@toc-cn` | https://tocn.vercel.app | 1 | ok | Documentation-style in-page table of contents with scroll spy, animated SVG tree indicator, and mobile sticky collapsible. |
| 492 | `@videocn` | https://videocn.dev | 1 | ok | A complete video player for shadcn/ui: HLS, DASH and live streams, quality switching, keyboard shortcuts, and your theme out of the box. |
| 493 | `@visited-map` | https://visitedmap.vercel.app | 1 | ok | An SVG world map that highlights the countries you've visited, lived in or want to see, with city pins, stats and optional zoom. No tiles or API keys. Works... |
| 494 | `@zenoadmin` | https://github.com/zeno-admin/shadcn-editor | 1 | ok | A bilingual Lexical rich text editor built with shadcn/ui, with extensible plugins, nodes, and toolbar controls. |
| 495 | `@emstein-ui` | https://ui.emstein.com | 1 | ok | Virtualized table components for shadcn/ui with sorting, resizing, and row selection. |
| 496 | `@aceternity` | https://ui.aceternity.com | 321 | degradado | A modern component library built with Tailwind CSS and Motion for React, Aceternity UI contains unique and interactive components that can make your landing... |
| 497 | `@ding` | https://ding.yusufcengiz.dev | 1 | ok | A toast with spring physics for React. Only one toast is on screen, and a new call morphs it in place instead of stacking. |
| 498 | `@crd-ui` | https://crd-ui.juanda.co | 1 | ok | Credit and debit card preview for React payment forms, with live brand detection, a 3D flip to the CVC and themeable variants. |
| 499 | `@csvjetty` | https://www.csvjetty.com | 1 | ok | CSV import for React with column mapping, validation, inline correction, and an account-free demo. MIT integration code for the hosted CSVJetty service. |
| 500 | `@medium-zoom` | https://medium-zoom.francoischalifour.com | 1 | ok | Accessible React image zoom powered by medium-zoom, with keyboard controls and theme-aware styling. |
| 501 | `@tablecn` | https://table-cn.vercel.app | 2 | ok | Data table and filter builder blocks with search, sorting, pagination and URL-synced filters. Built for Radix UI, Base UI and React Aria. |
| 502 | `@cognicatch` | https://cognicatch.dev | 4 | ok | Adaptive Error Boundaries and graceful fallback UIs (Banners, Modals, Toasts). |
| 503 | `@vernostudio` | https://verno-studio.vercel.app/components | 5 | ok | The full OKLCH scale plus every variable shadcn components read, so anything you install lands on the same tokens instead of its own colors. |
| 504 | `@kobra` | https://kobra.systems | 97 | degradado | Polished components for teams building exceptional products and experiences. |
| 505 | `@nested-motion` | https://nested-motion.vercel.app | 2 | ok | Beautiful, composable React animation components built with Motion. |
| 506 | `@baraile-loader` | https://shadcn-braille-loader.vercel.app | 1 | ok | A simple braille-inspired loader components for shadcn/ui. |
| 507 | `@diklein` | https://diklein.com/components | 1 | ok | A growing collection of design-forward React components by Dave Klein, extracted from the components powering diklein.com. |
| 508 | `@dsikeres1` | https://dsikeres1.github.io/react-date-range-picker/ | 1 | ok | A headless, composable date & date range picker for React. 5 picker types, 15 locales, dark mode, accessible. Zero dependencies. |
| 509 | `@jpmarques` | https://piemenu.jpmarqu.es | 1 | ok | A radial pie menu for React. Press, drag toward an item, and release. Full keyboard support, ARIA menu roles, and animations. |
| 510 | `@shadcn-editor` | https://shadcn-editor.vercel.app | 1 | ok | Accessible, Customizable, Rich Text Editor. Made with Lexical and Shadcn/UI. Open Source. Open Code. |
| 511 | `@text-ui` | https://joelachance.github.io/text-ui/docs | 1 | ok | A shadcn/ui registry with EchoText (`echo-text`): layered stroke text that follows the pointer—minimal setup, drop-in component. |
| 512 | `@beste-ui` | https://ui.beste.co | 2.586 | degradado | Production-ready UI blocks for landing pages, dashboards, and web apps. |
| 513 | `@mozaika` | https://mozaika.design | 550 | degradado | Design systems measured from real product UIs — color roles, typography and spacing as themes installable with the shadcn CLI. Free open shelf; companion MCP... |
| 514 | `@shadcncraft` | https://shadcncraft.com | 693 | degradado | A starter collection of polished shadcn/ui components and blocks built to production standards. Part of a larger Figma + React system designed to scale with... |
| 515 | `@mizzle` | https://mizzle.saddy.me | 381 | degradado | Animated React components installed as source. Text Reveal, Number Roll, Link, Field and Input are free; the rest comes with a one-time license. |
| 516 | `@nextui` | https://nextui.dev | 119 | degradado | Agent UI components for React and Tailwind: chat, streaming, tool calls, approvals and artifacts, animated. Agent primitives are free under MIT; the rest ins... |
| 517 | `@prestige` | https://prestigeui.com | 224 | degradado | Animated React components and full-page blocks built with Tailwind CSS and Motion. Free components, with Pro blocks and templates unlocked by a license key. |
| 518 | `@illos` | https://illos.dev | 172 | degradado | Animated SVG illustrations for product sites and apps in four styles (Shader, HUD, Isometric, Interface), each in light and dark. Free ones install without a... |
| 519 | `@initium` | https://initium.sh | 252 | degradado | Conversion-focused marketing blocks and landing page sections for shadcn/ui, with a visual style editor, agent skills, and the first block of every category... |
| 520 | `@herocn` | https://herocn.dev/ | 666 | degradado | HeroUI's design system, shadcn's abstraction. |
| 521 | `@n3wth` | https://kit.n3wth.com | 49 | observando | Flat, minimal, iOS-inspired design system. 49 components, hooks, and blocks installable with the shadcn CLI. |
| 522 | `@shoogle` | https://shoogle.dev | 0 | ok | Search shadcn blocks and components across community registries from the CLI |
| 523 | `@craftui` | https://www.craftui.space | 146 | degradado | Animated, interaction-first components for React: 70+ loaders, interactive SVG icons, plus blocks, sections and UI primitives. Built with Tailwind CSS v4 and... |
| 524 | `@tween-ui` | https://tween-ui.staticmania.com | 138 | degradado | GSAP & CSS animated React components and blocks. One file each, no shared runtime, reduced-motion handled. |
| 525 | `@overtrue` | https://ui.overtrue.xyz | 285 | degradado | Editable components and blocks for admin panels, dashboards, and consoles. Built with shadcn/ui and Tailwind CSS. |
| 526 | `@taki` | https://taki-ui.com | 540 | fora do ar | Beautifully designed, accessible components that you can copy and paste into your apps. Made with React Aria Components and Shadcn tokens. |
| 527 | `@tailgrids` | https://tailgrids.com | 61 | degradado | React UI Components, Powered by Tailwind CSS |
| 528 | `@balick` | https://ui.balick.me | 137 | degradado | Blocks for shadcn/ui designed to fit together: compose a page, then install it with one command. |
| 529 | `@stylexui` | https://stylexui.dev | 18 | degradado | High-performance StyleX & Base UI toolkit for modern dashboards. Modular blocks and production templates, built with zero runtime CSS overhead. |
| 530 | `@paykit-sdk` | https://www.usepaykit.dev | 21 | degradado | Unified payments SDK for builders — handle checkout, billing, and webhooks across Stripe, PayPal, Adyen, and regional gateways with a single integration. |
| 531 | `@blockus` | https://blockus.lndevui.com | 500 | degradado | Production-ready React blocks built on shadcn/ui and Tailwind — drop them in, swap the copy, ship the page. Heroes, pricing and footer sections crafted by hand. |
| 532 | `@jolyui` | https://www.jolyui.dev | 199 | fora do ar | JolyUI is a modern React component library built with TypeScript and Tailwind CSS. |
| 533 | `@heyompatil` | https://heyompatil.me/components | 76 | fora do ar | Crafted UI components, micro-interactions, and visual effects for React and Next.js. |
| 534 | `@aevr` | https://ui.aevr.online | 6 | fora do ar | A small collection of focused, production‑ready components and primitives for React/Next.js projects—built on shadcn/ui and complementary libraries. |
| 535 | `@seamui` | https://seamui.dev | 305 | fora do ar | Own-your-code components rebuilt on Base UI with a motion.dev feel layer — springs, touch feedback, and depth — plus an agent-workbench tier (composer, voice... |
| 536 | `@lumiui` | https://www.lumiui.dev | 67 | fora do ar | Composable React components powered by Base UI and Tailwind CSS — Build fast, customize everything. |
| 537 | `@shadcn-exchange` | https://shadcn.exchange | 5.553 | fora do ar | Search blocks from every public shadcn registry with live previews, and add them from the CLI. |
| 538 | `@inferencesh` | https://ui.inference.sh | 14 | fora do ar | batteries-included agent components by inference.sh. chat interfaces with streaming, tool invocation rendering, syntax-highlighted code blocks, markdown rend... |
| 539 | `@animbits` | https://animbits.dev | 99 | fora do ar | AnimBits is a collection animated UI components for React that use Framer Motion. The components provided include buttons, cards, text, icons, lists, loaders... |
| 540 | `@tour` | https://onboarding-tour.vercel.app | 1 | fora do ar | A component for building onboarding tours. Designed to integrate with shadcn/ui. |
| 541 | `@shadcn-map` | https://shadcn-map.vercel.app | 33 | fora do ar | A map component for shadcn/ui. Built with Leaflet and React Leaflet. |
| 542 | `@agentui` | https://www.agentui.pro | 21 | fora do ar | Open-source React components for AI agent conversations, reasoning, tools, approvals, and streamed responses. |
| 543 | `@blockdex` | https://blockdex.dev | 382 | fora do ar | Discover a verified open-source cohort from Magic UI and EvilCharts through BlockDex; installs resolve to the original publishers. |
| 544 | `@motion-menu` | https://motion-menu-two.vercel.app | 598 | fora do ar | 596 motion/3D UI patterns — scroll-driven WebGL, shader passes, spring choreography — as ready HTML/CSS/JS. 26 free, or $149 once for the rest. |
| 545 | `@approvals-ui` | https://approvals-ui.vercel.app | 6 | fora do ar | Approval workflow components for React Flow: quorum gates, amount thresholds, a policy lint (segregation of duties, single approver on high value), and plain... |
| 546 | `@amicro` | https://amicro.vercel.app | 176 | fora do ar | Open-source React micro-interactions and UI component registry powered by Motion. |
| 547 | `@emailcn` | https://emailcn.vercel.app | 338 | fora do ar | Beautiful emails, made simple. Ready to use, customizable email components for React. |
| 548 | `@loadercn` | https://loadercn.vercel.app | 89 | fora do ar | Animated loaders for React and shadcn/ui. Zero dependencies, pure CSS animation, no Tailwind required. Install with the shadcn CLI or copy one file. |
| 549 | `@livedocs` | https://livedocs.xyz | 41 | fora do ar | Dashboard-grade charts and UI primitives on semantic tokens: area, line, bar, pie, radar, sankey, KPI cards, meters, plus button, card, badge, input. |
| 550 | `@nysgpt` | https://gov.nysgpt.com | 68 | fora do ar | The legislative record as installable parts: flags and seals for every U.S. jurisdiction, state district boundaries with a point-to-representative join, and... |
| 551 | `@evex` | https://evex.sh | 23 | fora do ar | Installable AI agent recipes for Eve apps, including PR review, data analysis, and workflow automation agents. |
| 552 | `@pulkitxm` | https://pulkit.page | 31 | fora do ar | Animated shadcn components powered by GSAP and Framer Motion. Built for expressive UIs. |
| 553 | `@elevenlabs-ui` | https://ui.elevenlabs.io | 50 | fora do ar | A collection of Open Source agent and audio components that you can customize and extend. |
| 554 | `@arc` | https://witharc.co/components | 2 | fora do ar | Animated, accessible UI components built with React and Tailwind CSS. |
| 555 | `@darx` | https://darshitdev.in/arts | 1 | fora do ar | Magic 3D Tabs component featuring mouse-interactive 3D rotation, floating particles background effect, and smooth spring animations. |
| 556 | `@abstract` | https://build.abs.xyz | — | fora do ar | A collection of React components for the most common crypto patterns |
| 557 | `@ai-blocks` | https://webllm.org/blocks | — | fora do ar | AI components for the web. No server. No API keys. Built on WebLLM. |
| 558 | `@aniui` | https://aniui.dev | — | fora do ar | Beautiful, accessible React Native components (Uniwind or NativeWind) — copy, paste, own the code. 93 components plus pre-built screen blocks, installable wi... |
| 559 | `@blockforge` | https://blockforge.terravidhal.me | — | degradado | 170+ production-grade shadcn/ui blocks, forged to ship. Full source in TypeScript + Tailwind CSS, plus a page builder and starter pages. Copy, paste, ship. |
| 560 | `@creative-tim` | https://www.creative-tim.com/ui | — | fora do ar | A collection of open-source UI components, blocks and AI Agents. Integrate them in v0, Lovable, Claude or in your application. |
| 561 | `@doras-ui` | https://ui.doras.to/ | — | fora do ar | A collection of beautiful, reusable component blocks built with React |
| 562 | `@emerald-ui` | https://emerald-ui.com | — | fora do ar | Emerald UI - collection of components built with Motion, GSAP, Tailwind CSS and shadcn/ui. |
| 563 | `@evilbuttons` | https://evilbuttons.radiumcoders.com/docs | — | fora do ar | A shadcn/ui registry featuring a collection of animated buttons built with Motion. Each component is designed to add punchy, interactive feedback to your UI... |
| 564 | `@fonttrio` | https://www.fonttrio.xyz | — | fora do ar | Curated font pairing registry for shadcn. Three fonts. One command. Install perfectly configured typography (heading + body + mono) with shadcn add. Includes... |
| 565 | `@formdef` | https://formdef.mauricereim.de | — | fora do ar | Form widgets for TanStack Form on Base UI: text, select, combobox, multi-select, dates, tags and arrays, wired for labels, descriptions and accessible errors... |
| 566 | `@grainly-icons` | https://grainlyicons.abhii.space | — | fora do ar | Animated grainy icons |
| 567 | `@headcodecms` | https://headcodecms.com | — | fora do ar | A Minimalistic Web CMS for Next.js, optimized for Cache Components. |
| 568 | `@heatmap` | https://shadcn-heatmap.pages.dev | — | degradado | Beautiful, accessible heatmap components for React: GitHub-style calendar, weekday x hour matrix, date x hour, and status timeline. Built with shadcn/ui conv... |
| 569 | `@icons-animated` | https://icons.lndev.me | — | fora do ar | An open-source library of meticulously animated icons (Tabler, Phosphor, and more) for your projects, inspired by lucide-animated.com |
| 570 | `@jalco` | https://ui.justinlevine.me | — | fora do ar | A curated collection of GitHub-integrated, documentation, and developer-facing components. Self-contained, zero-dependency, and production-ready. |
| 571 | `@launchui` | https://www.launchuicomponents.com/ | — | degradado | Carefully crafted landing page components and templates built with React, Shadcn/ui and Tailwind. |
| 572 | `@moleculeui` | https://www.moleculeui.design/ | — | fora do ar | A modern React component library focused on intuitive interactions and seamless user experiences. |
| 573 | `@neobrutalism` | https://www.neobrutalism.dev | — | fora do ar | A collection of neobrutalism-styled components based on shadcn/ui |
| 574 | `@nessra-ui` | https://nessra-ui.vercel.app | — | fora do ar | Beautiful, accessible components built with Tailwind CSS v4 and Radix UI. Includes auth blocks, data tables, and TanStack Form integration. |
| 575 | `@nexus-elements` | https://elements.nexus.availproject.org/docs/view-components | — | fora do ar | Ready-made React components for almost any use case. Use as is or customise and go to market fast |
| 576 | `@nexus-labs` | https://nexus-ui.com | — | fora do ar | Motion-native animated components for Next.js — backgrounds, heroes, inputs, carousels, and more. Open source. Copy-ready TypeScript. |
| 577 | `@openpolicy` | https://www.openpolicy.sh | — | fora do ar | Open-source components for building terms, privacy policies and cookie banners. |
| 578 | `@phucbm` | https://phucbm.com/components | — | observando | A collection of modern React UI components with GSAP animations. |
| 579 | `@pureui` | https://pure.kam-ui.com/ | — | fora do ar | Pure UI is a curated collection of refined, animated, and accessible components built with Base UI, Tailwind CSS, Motion, and other high-quality open source... |
| 580 | `@react-easy-modals` | https://react-easy-modals-docs.vercel.app | — | fora do ar | Modal component for react-easy-modals. Integrates with shadcn Dialog for a simple, powerful modal system with TypeScript support and promise-based API. |
| 581 | `@remotionui` | https://remotionui.com | — | fora do ar | Copy-paste motion components for Remotion video projects - 200 captions, charts, transitions, backgrounds, and full compositions. |
| 582 | `@saaskit` | https://saaskit-theta.vercel.app | — | fora do ar | 10 essential shadcn/ui components for B2B SaaS: Pricing, Billing, Usage, and Onboarding. Minimalist Soft Brutalist design. |
| 583 | `@sabraman` | https://sabraman.ru/components | — | fora do ar | Legacy skeuomorphic UI components and blocks for shadcn. |
| 584 | `@shark` | https://shark.vini.one | — | fora do ar | shadcn/ui-style components built on Ark UI. |
| 585 | `@shieldcn` | https://shieldcn.dev | — | fora do ar | Beautiful README badges as a service. A shields.io alternative with the visual quality of shadcn/ui. Drop-in SVG badge components for npm, GitHub, Discord, a... |
| 586 | `@square-ui` | https://square.lndev.me | — | fora do ar | Collection of beautifully crafted open-source layouts UI built with shadcn/ui. |
| 587 | `@tailwind-builder` | https://tailwindbuilder.ai/ | — | fora do ar | Tailwind Builder is a collection of free ui blocks and components and provide ai tools to generate production-ready forms, tables, and charts in seconds. Bui... |
| 588 | `@uitripled` | https://ui.tripled.work | — | degradado | An open-source, Production-ready UI components and blocks powered by shadcn/ui and Framer Motion |
| 589 | `@untld` | https://ui.untldlabs.com | — | fora do ar | A set of beautifully designed components for modern web applications. |
| 590 | `@uui` | https://uui.app | — | degradado | Inspiration for UI Interfaces. Discover UI ideas, micro-interactions, and components drawn from real products. |
| 591 | `@w3-kit` | https://w3-kit.com | — | fora do ar | Web3 UI components for blockchain dApps. Includes wallet connection, token swaps, NFT cards, staking interfaces, and 20+ more crypto components. |
| 592 | `@wandry-ui` | http://ui.wandry.com.ua/ | — | fora do ar | A set of open source fully controlled React Inertia form elements |
| 593 | `@xcn` | https://ui.radiumcoders.com | — | fora do ar | Hand-crafted, beautiful, and minimal UI components built with Tailwind CSS and Motion. |
