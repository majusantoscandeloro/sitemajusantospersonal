# SEO Implementation Report — Maju Santos

Data: 2026-08-10  
Site de produção: https://majusantospersonal.vercel.app  
Repositório: `sitemajusantospersonal` (branch `main`)

---

## Arquitetura anterior

SPA React (Vite) com CSR puro:

- Uma única `index.html` com title/description/OG genéricos.
- Catálogo de programas/consultoria só no cliente (modal na home).
- Sem URLs próprias por produto; Google via sobretudo `/`.
- `vercel.json` com catch-all `/(.*) → /index.html` (soft 404: URLs inexistentes devolviam 200 + home).
- Sitemap incluía rotas transacionais (ex.: cart/checkout) ou era estático incompleto.
- Sem JSON-LD por página no runtime; sem prerender de HTML por rota.

---

## Arquitetura atual

Continua sendo SPA React + Vite + React Router, **sem** migração para Next.js.

Camada SEO adicionada:

1. **URLs canônicas** por conteúdo (`/programas/:slug`, `/consultoria-online`, etc.).
2. **`SeoHead`** por página (title, description, robots, canonical, OG, Twitter, JSON-LD).
3. **Prerender no build** (`scripts/prerender-html.mjs`): gera shells HTML em `dist/<rota>/index.html` com H1, texto, metas e schema — crawlers veem conteúdo sem depender só do JS.
4. **Sitemap automático** no `prebuild` a partir do catálogo.
5. **Vercel sem catch-all**: rotas transacionais → `spa.html`; desconhecidas → 404 HTTP real.
6. **Code splitting** por rota (`React.lazy`) + GA4 opcional via env.

React ainda hidrata no cliente; o prerender é shell SEO, não SSR completo.

---

## Problemas corrigidos

| Problema | Solução |
|---|---|
| Canonical único / genérico | Canonical por `path` via `SeoHead` + `SITE_URL` |
| Produtos sem URL | `/programas/:slug` + página índice `/programas` |
| Consultoria sem landing | `/consultoria-online` (3 planos) |
| HTML vazio para bots | Prerender de 22 páginas no `build` |
| Soft 404 | Removido catch-all; só rewrites SPA explícitos |
| Cart/checkout no SEO | `noindex` + fora do sitemap + `spa.html` |
| Meta keywords | Removida |
| Schema genérico só no HTML | `src/lib/schema.ts` + injeção por página |
| Bundle monolítico | Lazy load das rotas secundárias |
| Biolink separado | Integrado como `/links` (aba do site) |

---

## URLs indexáveis

Base: `https://majusantospersonal.vercel.app`

| Path | Papel |
|---|---|
| `/` | Home |
| `/programas` | Índice de programas |
| `/programas/definicao-total` | Programa |
| `/programas/hipertrofia-feminina-quadriceps` | Programa |
| `/programas/hipertrofia-feminina` | Programa |
| `/programas/treino-em-casa-express` | Programa |
| `/programas/start-inicial` | Programa |
| `/programas/lipedema` | Programa |
| `/programas/em-casa-sem-equipamento` | Programa |
| `/programas/abdominal-slim` | Programa |
| `/programas/definicao-feminina` | Programa |
| `/programas/hipertrofia-feminina-superiores` | Programa |
| `/programas/casa-completo` | Programa |
| `/programas/treino-de-20-minutos` | Programa |
| `/programas/hiit-sem-equipamento` | Programa |
| `/programas/alongamento-e-flexibilidade` | Programa |
| `/programas/desafio-21-dias` | Programa |
| `/programas/desafio-30-dias` | Programa |
| `/consultoria-online` | Consultoria VIP (planos) |
| `/links` | Biolink / hub de links |
| `/eventos` | Índice de eventos |
| `/eventos/wellness-experience` | Landing Wellness |

**Total no sitemap:** 22 URLs.

---

## URLs noindex

Robots: `noindex, follow` (via `NoIndexPageSeo` / `SeoHead`).

| Path | Motivo |
|---|---|
| `/cart` | Carrinho |
| `/checkout` | Checkout |
| `/success` | Pós-compra |
| `/obrigado` | Alias pós-compra |
| `/pending` | Pagamento pendente |
| `/failure` | Pagamento falhou |
| `/minha-conta` | Área logada |
| `/eventos/wellness-experience/inscricao` | Fluxo operacional de inscrição |
| (qualquer 404) | Página `NotFound` |

---

## Produtos

Slug = `productId` com `_` → `-` (`src/lib/slugs.ts`).

### Programas

| Produto | productId | Slug / URL |
|---|---|---|
| Definição Total | `definicao_total` | `/programas/definicao-total` |
| Hipertrofia Feminina — Quadríceps | `hipertrofia_feminina_quadriceps` | `/programas/hipertrofia-feminina-quadriceps` |
| Hipertrofia Feminina — Glúteos | `hipertrofia_feminina` | `/programas/hipertrofia-feminina` |
| Treino em Casa Express | `treino_em_casa_express` | `/programas/treino-em-casa-express` |
| Start Inicial | `start_inicial` | `/programas/start-inicial` |
| Lipedema | `lipedema` | `/programas/lipedema` |
| Em Casa Sem Equipamento | `em_casa_sem_equipamento` | `/programas/em-casa-sem-equipamento` |
| Abdominal Slim | `abdominal_slim` | `/programas/abdominal-slim` |
| Definição Feminina | `definicao_feminina` | `/programas/definicao-feminina` |
| Hipertrofia Feminina — Superiores | `hipertrofia_feminina_superiores` | `/programas/hipertrofia-feminina-superiores` |
| Casa Completo | `casa_completo` | `/programas/casa-completo` |
| Treino de 20 Minutos | `treino_de_20_minutos` | `/programas/treino-de-20-minutos` |
| HIIT Sem Equipamento | `hiit_sem_equipamento` | `/programas/hiit-sem-equipamento` |
| Alongamento e Flexibilidade | `alongamento_e_flexibilidade` | `/programas/alongamento-e-flexibilidade` |
| Desafio 21 dias | `desafio_21_dias` | `/programas/desafio-21-dias` |
| Desafio 30 dias | `desafio_30_dias` | `/programas/desafio-30-dias` |

### Consultoria

Planos **não** têm URL individual; todos em `/consultoria-online`:

| Plano | productId |
|---|---|
| Consultoria VIP — Mensal | `consultoria_mensal` |
| Consultoria VIP — Trimestral | `consultoria_trimestral` |
| Consultoria VIP — Semestral | `consultoria_semestral` |

CTA de pré-cadastro: `CONSULTORIA_PRECADASTRO_URL` → https://apponfit.web.app/

---

## Metadata

Centralizado em:

- `src/config/site.ts` — `SITE_URL`, `DEFAULT_TITLE`, `DEFAULT_DESCRIPTION`, `PATHS`
- `src/lib/seo.ts` — montagem de title/description/canonical/OG
- `src/components/SeoHead.tsx` — aplica tags no `<head>` em runtime
- `scripts/prerender-html.mjs` — mesmas metas no HTML estático do build

Cada página indexável passa `title`, `description` e `path` próprios.  
Programas usam capa do catálogo como OG image quando disponível.

**Não** usamos `<meta name="keywords">`.

---

## Canonical

- Formato: `{SITE_URL}{path}` (ex.: `https://majusantospersonal.vercel.app/programas/definicao-total`).
- Home: `{SITE_URL}/`.
- Páginas noindex **não** canonicam para a home (404 e transacionais têm path próprio + robots noindex).
- Fonte única: `SITE_URL` / `VITE_SITE_URL`.

---

## Sitemap

- Script: `scripts/generate-sitemap.mjs`
- Hook: `prebuild` → `npm run sitemap`
- Saída: `public/sitemap.xml` (copiado no build)
- Inclui estáticas indexáveis + todos os programas do catálogo
- **Não** inclui cart, checkout, success, pending, failure, minha-conta, inscrição wellness

Referenciado em `public/robots.txt`:

```txt
Sitemap: https://majusantospersonal.vercel.app/sitemap.xml
```

---

## Robots

Arquivo: `public/robots.txt`

- `Allow: /` para user-agents relevantes e `*`
- Bloqueio fino de páginas sensíveis é feito por **meta robots `noindex`** (mais adequado em SPA com rotas compartilhando o mesmo host), não por `Disallow` de path no robots.txt

---

## Structured Data

Helpers em `src/lib/schema.ts`, injetados via `SeoHead` e espelhados no prerender:

| Schema | Onde |
|---|---|
| `WebSite` + `Person` + `ProfessionalService` | Home `/` |
| `CollectionPage` + `ItemList` + `BreadcrumbList` | `/programas` |
| `Product` + `Offer` + `BreadcrumbList` | `/programas/:slug` |
| `Service` + `Offer` + `BreadcrumbList` | `/consultoria-online` |
| `Event` + `BreadcrumbList` | `/eventos/wellness-experience` |
| `BreadcrumbList` | `/eventos` |
| `WebPage` + `BreadcrumbList` | `/links` (prerender) |

Disponibilidade `Offer`:

- `InStock` só para produtos em `AVAILABLE_PRODUCT_IDS`
- Demais programas: `PreOrder`
- Wellness: `SoldOut` (inscrições fechadas, conforme estado atual do projeto)

**FAQPage:** não implementado — não havia FAQ visual consolidado suficiente e confiável para schema.

---

## Prerender / SSG

**Escolha:** script Node pós-`vite build` (sem Puppeteer, sem Next.js).

Motivo: menor risco, build previsível, HTML com H1/texto/metas/JSON-LD por rota, compatível com hosting estático Vercel.

Fluxo:

```text
npm run build
  → prebuild: sitemap
  → vite build
  → prerender-html.mjs → dist/<rota>/index.html + dist/spa.html
```

Limitação conhecida: não é hidratação SSR; o React monta no cliente. Para SEO de catálogo/landing isso é suficiente neste estágio.

---

## Vercel

`vercel.json` atual:

- Rewrites SPA **apenas** para: `/cart`, `/checkout`, `/success`, `/obrigado`, `/pending`, `/failure`, `/minha-conta`, `/eventos/wellness-experience/inscricao` → `/spa.html`
- Legado: `/wellnessexperience` e `/wellnessexperience/:path*` → `/eventos/wellness-experience` (rewrite interno)
- **Sem** catch-all para a home

URLs de programas/eventos/links servem o HTML prerenderizado em disco.

**Nota:** o legado Wellness usa rewrite (não `redirect` 308). Funciona para o usuário; se quiser sinal HTTP permanente explícito aos crawlers, pode-se trocar depois para `redirects` 308 — documentado como melhoria opcional, não feito agora para não mudar comportamento de produção sem necessidade.

---

## 404

- Componente `NotFound` com `noindex, follow` e sem canonical da home.
- Na Vercel: path sem arquivo estático e sem rewrite → **HTTP 404**.
- Teste conceitual: `/isso-nao-existe-123456` não deve devolver a home com 200.

---

## Search Console

Passo a passo manual (não feito no código — conforme roteiro):

1. Acesse [Google Search Console](https://search.google.com/search-console) e adicione a propriedade.
2. Preferência: propriedade **Prefixo de URL** `https://majusantospersonal.vercel.app` (ou domínio próprio quando migrar).
3. Verificação recomendada: **HTML tag** ou **DNS** (domínio próprio).  
   - Tag HTML: colar `google-site-verification` no `index.html` **e** garantir que o prerender/SeoHead não a remova — avisar o time com o código quando existir.  
   - **Não inventamos** código de verificação.
4. Após verificar: **Sitemaps** → enviar `https://majusantospersonal.vercel.app/sitemap.xml`.
5. Inspeção inicial sugerida:
   - `/`
   - `/programas`
   - `/programas/definicao-total` (e 2–3 outros programas-chave)
   - `/consultoria-online`
   - `/eventos/wellness-experience`
   - `/links`
6. Acompanhar: Cobertura/Páginas → indexadas vs. excluídas; Performance → consultas, cliques, impressões, CTR, posição.
7. Pedir indexação só das URLs estratégicas; evitar flood.

---

## Analytics

GA4 **preparado**, desligado por padrão.

- Código: `src/components/AnalyticsInit.tsx` (`AnalyticsRoutes`)
- Env: `VITE_GA_MEASUREMENT_ID=G-XXXXXXXX`
- SPA: dispara `page_view` em mudança de rota
- Não interfere no Meta Pixel

Ativação:

1. Criar propriedade GA4 e copiar Measurement ID.
2. Na Vercel → Project → Environment Variables → `VITE_GA_MEASUREMENT_ID`.
3. Redeploy.

---

## Domínio próprio

Quando sair de `*.vercel.app`:

1. Definir `VITE_SITE_URL=https://seudominio.com` na Vercel (Production).
2. Ou alterar `DEFAULT_SITE_URL` em `src/config/site.ts`.
3. Rebuild (regenera sitemap, canonicals, OG, JSON-LD, robots Sitemap URL).
4. Atualizar `public/robots.txt` se o script ainda não reescrever a linha Sitemap automaticamente (hoje a linha do robots aponta o host default — **ao migrar domínio, atualizar essa linha** ou gerar robots no build).
5. No Search Console: nova propriedade do domínio + reenviar sitemap.
6. DNS + HTTPS no painel Vercel (domínio custom).

---

## Novos produtos

Para adicionar um programa sem quebrar SEO:

1. Incluir item em `src/data/catalog.ts` com `productId` estável em `snake_case` e `type: 'programa'`.
2. Garantir detalhes em `programDetails` / imagens conforme o fluxo atual do catálogo.
3. Rodar `npm run build` (sitemap + prerender pegam o novo slug automaticamente).
4. Conferir URL `/programas/<slug-kebab>`.
5. Se for “disponível para compra”, incluir em `AVAILABLE_PRODUCT_IDS` (afeta Offer `InStock`).

Consultoria nova: preferir manter em `/consultoria-online` (mesmo tipo `consultoria`), a menos que haja intenção de busca distinta o bastante para página própria.

---

## Testes realizados

| Teste | Resultado |
|---|---|
| `node scripts/generate-sitemap.mjs` | OK — 22 URLs |
| `npx tsc --noEmit` | OK |
| `npm run build` (vite + prerender) | OK — 22 páginas + `spa.html` |
| HTML prerender `/programas/definicao-total` | H1 + canonical + JSON-LD Product |
| HTML prerender `/links` | title/canonical Links |
| Sitemap sem cart/checkout | Confirmado |
| `robots.txt` com Sitemap | Confirmado |
| Rewrites Vercel só SPA/legado | Confirmado em `vercel.json` |
| Deploy produção | https://majusantospersonal.vercel.app (2026-08-10) |

Lint completo do monorepo não foi critério de bloqueio desta entrega SEO.

---

## Pendências externas

| Item | Onde |
|---|---|
| Verificar site no Search Console | Google Search Console |
| Enviar sitemap e pedir inspeções | Search Console |
| Criar/ativar Measurement ID GA4 | Google Analytics + env Vercel |
| Domínio próprio + DNS + HTTPS | Vercel Dashboard + DNS |
| Atualizar robots Sitemap URL no domínio novo | Repo / build |
| Google Business Profile (local) | Fora do código do site |
| Código `google-site-verification` | Fornecido pelo cliente quando houver |
| Ajustes finos de copy por intenção de busca | Conteúdo editorial (opcional, P3) |
| Imagens: otimização/alts mais profundos | Parcialmente feito; pode evoluir |
| Redirect 308 explícito do legado Wellness | Opcional na Vercel |

---

## Extra entregue além do roteiro SEO original

- Aba **`/links`** (biolink) com Header/Footer do site, SEO, sitemap e prerender.
- CTA de consultoria apontando para pré-cadastro externo https://apponfit.web.app/

---

## Resumo

O site saiu de “quase tudo na home CSR” para uma arquitetura com **URLs próprias, HTML prerenderizado, metadata/canonical/schema por página, sitemap limpo e soft 404 corrigido**, mantendo checkout e área logada fora do índice. O ciclo técnico P1–P2 do roteiro está fechado; P3 restante é sobretudo **configuração externa** (Search Console, GA4, domínio) e copy editorial sob demanda.
