O SEO do site está organizado em três frentes comerciais, cada uma com URL, título e conteúdo próprios. A home funciona como hub da marca. O HTML publicado em 7 de dezembro de 2026 já entrega essas páginas pré-renderizadas. Não há, no código nem nesta consulta, dado de posição, tráfego ou Core Web Vitals.

A classificação consolidada também está no canvas diagnostico-seo, ao lado do chat.

1. Estratégia geral
A estratégia separa três serviços para não disputarem a mesma URL:

Marília, presencial: /personal-trainer-marilia
Consultoria online, Brasil e exterior: /consultoria-online
Programas prontos no Majunity GO: /programas e uma URL por programa visível
A home apresenta as três frentes e leva para essas páginas. Links, UGC e eventos existem e são indexáveis, com papel de biolink, portfólio e encontro presencial, não de página principal de personal ou consultoria.

Não existe <meta name="keywords">. O mapa de intenção fica em src/data/searchIntent.ts e o próprio arquivo diz que ele serve para título, description e organização interna. As expressões abaixo são as que o código declara e as que o texto publica. Não são posições medidas no Google.

Há SEO individual nas quatro landings e nas dez páginas de programa visíveis. As páginas legais, de links, de eventos e de UGC têm título e description próprios, com menos camada de intenção. Carrinho, checkout, pagamento, conta e inscrição do evento são noindex.

Nove programas continuam no catálogo e no mapa de intenção, mas estão em HIDDEN_PRODUCT_IDS. Eles não entram no sitemap nem no pré-render. A URL /programas/treino-em-casa-express responde 404 no domínio publicado.

2. Estratégia por página
O título e a description abaixo são os do HTML inicial, gerados no build. O canonical de todas as páginas indexáveis é https://majusantos.com.br mais o caminho, sem barra final, exceto na home. O robots desse HTML é index, follow, max-image-preview:large. Depois que o JavaScript hidrata, SeoHead passa a gravar index, follow.

Homepage — https://majusantos.com.br/
Conferido no ar: título, canonical, robots, H1 e JSON-LD.

Título: Maju Santos | Personal Trainer em Marília, Consultoria e Programas
Description: Personal trainer presencial em Marília, consultoria online personalizada para todo o Brasil e programas de treino no Majunity GO.
H1: Seu corpo. Sua rotina. Seu treino.
H2: Três formas de treinar comigo; Programas mais procurados; Mais Procurados; Programas especiais; Emagrecimento; Hipertrofia; Seu programa completo no Majunity GO; Resultados que vão além do treino; Treino com objetivo e estratégia; Um pouco sobre mim; Quer um acompanhamento mais próximo?; Escolha o plano da Consultoria VIP; Antes de comprar; Pronta para começar?
H3: Personal trainer presencial; Consultoria online; Programas de treinamento. Os cards de programa usam H3 com o nome do produto. O rodapé também usa H3 para o nome “Maju Santos”.
Expressões do conteúdo: personal trainer presencial em Marília, consultoria online, programas de treinamento, Majunity GO, Educação Física, mais de 6 anos, mais de 500 alunas.
Intenção: navegacional e comercial ampla, de quem procura a Maju ou uma das três modalidades. A consulta local específica fica na landing de Marília, não neste H1.
JSON-LD publicado: WebSite, Person, ProfessionalService (areaServed: BR, telefone, priceRange: $$), FAQPage com as seis perguntas de src/data/siteFaq.mjs.
Canonical: https://majusantos.com.br/
Links internos: menu e rodapé para programas, personal, consultoria, links, UGC e eventos; cards para as três landings; carrosséis para as páginas de programa visíveis; planos de consultoria na própria home, com link para /consultoria-online.
Indexação: index, follow, prioridade 1.0 no sitemap.
Papel: hub. Apresenta a marca e distribui a autoridade para as três páginas de serviço.
Os carrosséis “Desafios” e “Treinos em Casa” não aparecem: os produtos desses grupos estão ocultos e ProgramCarousel não renderiza lista vazia.

Personal trainer — https://majusantos.com.br/personal-trainer-marilia
Conferido no ar: título, canonical, robots, H1 e hidratação.

Título: Personal Trainer em Marília para Mulheres | Maju Santos
Description: Personal trainer em Marília com foco no treinamento feminino. Treinos individualizados para emagrecimento, hipertrofia e força. Conheça a Maju Santos.
H1: Personal Trainer em Marília para mulheres
H2: Conheça sua personal trainer em Marília; Um acompanhamento pensado para os seus objetivos; Mais do que um treino, um acompanhamento de verdade; Como funciona o acompanhamento presencial em Marília; Mulheres reais, histórias de evolução; O próximo passo da sua evolução começa aqui; Outras formas de treinar comigo; Perguntas frequentes sobre personal trainer em Marília
H3: Emagrecimento; Hipertrofia e definição muscular; Força e condicionamento físico; Início ou retorno à musculação; Constância e qualidade de vida; Conhecendo você; Planejamento do treinamento; Acompanhamento presencial; Evolução contínua; Consultoria VIP; Programas de treinamento; e as dez perguntas do FAQ
Expressões: personal trainer em Marília, Marília/SP, treinamento feminino, emagrecimento, hipertrofia, força, musculação, Maria Julia Candeloro dos Santos, Educação Física, mais de 6 anos, mais de 500 alunas
Intenção: local e comercial, de quem busca personal trainer para mulheres em Marília. O preço não é publicado; o caminho é o WhatsApp.
JSON-LD: WebPage, Person, Service com areaServed Marília/São Paulo e público mulheres, BreadcrumbList, FAQPage (src/data/personalTrainerFaq.mjs)
Canonical: a própria URL
Links internos: breadcrumb para a home; consultoria e programas no bloco final; menu e rodapé. Há também um link externo para o perfil do Google, porque GOOGLE_BUSINESS_PROFILE_URL está preenchida.
Indexação: indexável, prioridade 0.9 no sitemap.
Papel: página local. A home e as outras landings apontam para ela quando o assunto é atendimento presencial.
Consultoria — https://majusantos.com.br/consultoria-online
Conferido no ar: título, canonical, robots e H1.

Título: Consultoria Online Personal Trainer Feminina | Maju Santos
Description: Consultoria online com personal trainer para mulheres. Treino personalizado, acompanhamento profissional e aplicativo próprio Majunity GO.
H1: Consultoria online com personal trainer para mulheres
H2: Você se identifica com alguma dessas situações?; Muito mais do que receber um treino; Toda a sua consultoria na palma da mão; Da contratação ao seu primeiro treino; Um planejamento pensado para aquilo que você deseja conquistar; Resultados reais de mulheres reais; Quem estará com você nessa jornada?; Escolha o acompanhamento ideal para você; Onde você estiver, podemos evoluir juntas; Outras formas de treinar comigo; Perguntas frequentes sobre consultoria online; Pronta para investir na sua evolução?
H3: Treinamento personalizado; Acompanhamento individual; Análise da execução; Progressão do treinamento; Flexibilidade; Suporte profissional; Escolha seu plano; Vamos conhecer você; Receba seu planejamento; Acesse o Majunity GO; Evolua com acompanhamento; Personal trainer presencial em Marília; Programas de treinamento Majunity GO; Consultoria VIP Mensal, Trimestral e Semestral; e as perguntas do FAQ
Expressões: consultoria online, personal trainer para mulheres, treino personalizado, Majunity GO, emagrecimento, hipertrofia feminina, glúteos, definição, Brasil e exterior
Intenção: comercial, de quem quer acompanhamento individual à distância. Os três planos ficam na mesma URL. A contratação vai para o pré-cadastro em https://apponfit.web.app/, fora do carrinho.
JSON-LD: WebPage, Person, Service com ofertas dos três planos, área Brasil e Exterior, BreadcrumbList, FAQPage
Canonical: a própria URL
Links internos: breadcrumb; App Store e Google Play; personal e programas no bloco final; menu e rodapé
Indexação: indexável, prioridade 0.9
Papel: página nacional e internacional. Não compete com a URL de Marília: o texto separa presencial, consultoria e programa pronto.
Programas — https://majusantos.com.br/programas
Conferido no ar: título, canonical, robots e H1.

Título: Programas de Treinamento Feminino | Maju Santos
Description: Conheça os programas de treinamento feminino da Maju Santos. Treinos estruturados por objetivo e nível, com vídeos e acompanhamento dos seus registros no aplicativo Majunity GO.
H1: Programas de treinamento feminino
H2: Acesso vitalício; Encontre o programa ideal para você; Existe um programa para cada fase da sua evolução; Todo o seu treinamento na palma da mão; Do seu objetivo ao primeiro treino; Muito mais do que uma sequência de exercícios; Conheça quem desenvolve seus treinos; Escolha a melhor forma de treinar comigo; Perguntas frequentes; Encontre seu próximo passo
H3: Iniciante; Intermediário; Avançado; nome de cada programa na vitrine; Programas de Treinamento Majunity; Consultoria VIP; Personal Trainer presencial; perguntas do FAQ
Expressões: programas de treinamento feminino, objetivo, nível, academia, Majunity GO, acesso vitalício, Educação Física
Intenção: comercial e de comparação, de quem quer escolher um programa pronto. Os filtros organizam o catálogo publicado.
JSON-LD: CollectionPage com ItemList dos programas visíveis, BreadcrumbList, FAQPage
Canonical: a própria URL
Links internos: cada card leva à página do programa; blocos para consultoria e personal; menu e rodapé
Indexação: indexável, prioridade 0.9
Papel: vitrine. A intenção específica de cada objetivo fica na URL do programa.
Páginas individuais dos programas
As dez URLs abaixo estão no sitemap com prioridade 0.8. O título publicado de /programas/start-inicial confere com o mapa: “Start Inicial — Treino para iniciantes na academia | Maju Santos”. O JSON-LD inicial dessa URL é Product, Brand, Offer e BreadcrumbList, com og:image institucional.

O miolo é o mesmo em src/pages/ProgramPage.tsx:

H1: nome do catálogo, com o subtítulo dentro do mesmo H1
H2: “O que inclui”, quando o item tem lista de recursos; “Outros programas relacionados”; “Outras formas de treinar com a Maju”
H3: não há H3 fixo nessa página
Canonical: https://majusantos.com.br/programas/{slug}
Indexação: indexável e pré-renderizada
Links internos: breadcrumb Início → Programas → programa; até quatro programas da mesma categoria; consultoria e personal no bloco final
Papel: página de produto, uma intenção por URL. A vitrine fica em /programas; Marília e consultoria ficam nas landings.
URL	Título SEO	Intenção principal declarada
/programas/hipertrofia-feminina-quadriceps
Hipertrofia Feminina — Foco em Quadríceps | Maju Santos
treino feminino para hipertrofia de quadríceps
/programas/hipertrofia-feminina
Hipertrofia Feminina — Foco em Glúteos | Maju Santos
treino feminino para glúteos
/programas/start-inicial
Start Inicial — Treino para iniciantes na academia | Maju Santos
treino para iniciantes na academia
/programas/lipedema
Lipedema Inicial — Movimento e força | Maju Santos
treino para lipedema
/programas/lipedema-intermediario
Lipedema Intermediário — Movimento e força | Maju Santos
treino para lipedema intermediário
/programas/lipedema-avancado
Lipedema Avançado — Força e estética | Maju Santos
treino avançado para lipedema
/programas/abdominal-slim
Abdominal Slim — Fortalecimento de core e postura | Maju Santos
treino de abdômen e core
/programas/definicao-feminina
Definição Feminina — Treino para emagrecer e definir | Maju Santos
treino feminino para emagrecer e definir
/programas/hipertrofia-feminina-superiores
Hipertrofia Feminina — Foco em Superiores | Maju Santos
treino feminino para superiores
/programas/hipertrofia-feminina-intermediario
Hipertrofia Feminina — Intermediário | Maju Santos
treino de hipertrofia feminina intermediário
As descriptions estão em src/data/searchIntent.ts, uma por productId, com duração, contexto (academia, casa ou baixo impacto) e Majunity GO. O H1 usa o título do catálogo, que é mais curto que o título SEO. Exemplo conferido: H1 “Start Inicial”, título “Start Inicial — Treino para iniciantes na academia | Maju Santos”.

Fora do ar, com intenção escrita e página não publicada: Definição Total, Treino em Casa Express, Em Casa Sem Equipamento, Casa Completo, Treino de 20 Minutos, HIIT Sem Equipamento, Alongamento e Flexibilidade, Desafio 21 Dias e Desafio 15 Dias.

Outras páginas públicas
URL	Título	H1	Schema no pré-render	Papel
/links
Links | Maju Santos
Maju Santos
WebPage e BreadcrumbList
Biolink. Os cards vêm de planilha no navegador; o HTML estático traz a casca da página.
/eventos
Eventos | Maju Santos
Eventos
BreadcrumbList
Lista o Wellness Experience em Marília.
/eventos/wellness-experience
Wellness Experience | Maju Santos
Wellness Experience
Event no Vixe Club, Av. das Esmeraldas, 2681, Marília, oferta esgotada
Página do encontro.
/ugc-creator
UGC Creator | Maju Santos
Maju Santos
ProfilePage e BreadcrumbList
Portfólio para marcas, separado do SEO de personal.
/privacidade
Política de privacidade | Maju Santos
Política de privacidade
Nenhum
Institucional, prioridade 0.3.
/termos
Termos de uso | Maju Santos
Termos de uso
Nenhum
Institucional, prioridade 0.3.
/wellnessexperience responde 200, não 301. O HTML servido é o da página nova, com canonical https://majusantos.com.br/eventos/wellness-experience e robots indexável. Isso vem do rewrite em vercel.json.

3. SEO técnico
Pré-render. O build em package.json gera o sitemap, o bundle do cliente, o bundle SSR e roda scripts/prerender-html.mjs. Esse script grava um index.html por rota indexável, com o corpo real do React (renderToString) e data-hydrate="true". No ar, a home, as três landings e /programas/start-inicial trazem H1, data-hydrate e JSON-LD. Rotas de compra usam spa.html, sem hidratação e sem H1 até o JavaScript.

Sitemap e robots. public/sitemap.xml e public/robots.txt estão no ar. O sitemap tem 20 URLs, lastmod 2026-12-07, que é a data de geração do script, não uma data editorial por página. O robots permite Googlebot, Bingbot, Twitterbot, facebookexternalhit e *, e aponta o sitemap oficial. Não há Disallow.

Canonical e robots. src/lib/seo.ts monta a URL absoluta. O HTML inicial inclui max-image-preview:large. O SeoHead do cliente grava só index, follow. /cart publicado está noindex, follow, com canonical da home, porque o spa.html nasce com o caminho /. O componente React corrige título e caminho depois da execução do JavaScript.

Open Graph e Twitter. O index.html define tipo, site name, locale pt_BR, imagem 1200×630 e card summary_large_image. Cada página pré-renderizada troca título, description e URL. A imagem do HTML inicial permanece https://majusantos.com.br/og-image.jpg?v=2, inclusive na página de produto. O cliente, na página de programa, troca og:image pela capa depois da hidratação.

JSON-LD. src/lib/schema.ts e o pré-render descrevem os mesmos tipos principais. O Product do HTML inicial não inclui imagem; o JSON-LD do cliente inclui. Em /links, o pré-render coloca JSON-LD, e o SeoHead da página não envia jsonLd, então a hidratação remove esse script.

Breadcrumbs. Há breadcrumb visual e BreadcrumbList em personal, consultoria, programas, produto, eventos, UGC e wellness. A home não tem breadcrumb. O componente src/components/ui/breadcrumb.tsx é o primitivo visual do design system; o usado nas páginas é PageBreadcrumb.tsx.

Redirecionamentos. vercel.json não tem a chave redirects. O arquivo config/domain-redirects.pending.json está marcado como pendente. No domínio publicado, www.majusantos.com.br e majusantospersonal.vercel.app respondem 308 para https://majusantos.com.br, e o path do host antigo é preservado. Essa regra não está no vercel.json deste repositório. /wellnessexperience é rewrite 200, como descrito acima. O React também faz Navigate dessa rota antiga para a nova, só depois do JavaScript.

404. Uma URL desconhecida responde HTTP 404 da plataforma. src/pages/NotFound.tsx existe, com noindex, e entra na navegação interna do React. Não há 404.html no repositório nem rewrite genérico para o SPA. Um slug de programa oculto ou inexistente, acessado direto, cai nesse 404 da plataforma, não na tela “Programa não encontrado”.

Imagens e lazy load. A home faz preload de /hero.webp. Heróis usam fetchpriority="high", largura e altura. LazyImage observa a viewport e aplica loading="lazy". Várias fotos abaixo da dobra também usam loading="lazy". A capa do programa em ProgramPage tem decoding="async" e dimensões, sem loading="lazy". O script scripts/optimize-images.mjs gera WebP e não faz parte do npm run build. Parte dos resultados ainda está em JPG.

Performance e Core Web Vitals. O código prepara pré-render, preload do herói, preconnect das fontes e lazy load. Não há biblioteca de Web Vitals nem número de LCP, INP ou CLS no repositório. Qualquer nota de performance depende de medição externa.

Responsividade. As páginas usam breakpoints do Tailwind (sm, md, lg) em hero, grades e tipografia. Este diagnóstico não fez passagem visual em viewport de celular.

Acessibilidade e semântica. index.html declara lang="pt-BR". Há header, main, nav e footer. Imagens de conteúdo têm alt. O link “Pular para o conteúdo” existe na home, em personal, consultoria e programas. Links, eventos, UGC, produto e wellness não usam esse componente. Perguntas frequentes usam details e summary.

4. SEO local
A página feita para Marília é /personal-trainer-marilia. O texto diz atendimento presencial em Marília/SP, público feminino, e manda horários e valores para o WhatsApp. Não publica rua, bairro, academia, horário nem coordenada. O FAQ de src/data/personalTrainerFaq.mjs repete isso de propósito: as respostas não inventam endereço nem horário.

No schema publicado:

Person, em src/lib/schema.ts: Maria Julia Candeloro dos Santos, jobTitle Personal Trainer, telefone +55 14 91011-7854, endereço só com Marília, SP, BR, credencial “Graduação em Educação Física”, sameAs com WhatsApp, Instagram, TikTok e o link do Google https://maps.app.goo.gl/82HoKDh8PJatq6TA8
Service da landing: “Personal trainer presencial em Marília”, cidade Marília dentro do estado de São Paulo, audiência mulheres
ProfessionalService na home: área atendida “BR”, sem endereço de rua
Event do Wellness: Vixe Club, Av. das Esmeraldas, 2681, Marília
src/config/site.ts deixa explícito que LocalBusiness fica de fora enquanto não houver endereço comercial, horário e coordenadas. Não há GeoCoordinates nem openingHours. A landing mostra o botão “Confira minhas avaliações no Google” porque a URL do perfil está preenchida. Não há schema de avaliação.

5. Autoridade e relevância
O que o site publica hoje, nas landings e na home:

Nome profissional: Maju Santos e, no texto e no Person, Maria Julia Candeloro dos Santos
Formação: graduada em Educação Física, também como EducationalOccupationalCredential. Não há nome de instituição, ano nem registro profissional no código
Experiência: “há mais de 6 anos” e “mais de 500 alunas”, repetidos na home, em personal, consultoria e programas
Resultados: fotos de evolução, com legenda de que cada resultado tem contexto próprio e não representa só uma modalidade. Não há depoimento escrito, nome de aluna nem schema Review
Diferenciais do presencial: planejamento individual, orientação na execução, ajustes, respeito ao nível e acompanhamento próximo
Diferenciais da consultoria: treino individual, análise de vídeo, progressão, suporte e três durações (mensal, trimestral, semestral)
Diferenciais dos programas: planejamento por objetivo e nível, vídeos, séries, descanso, registro de carga e acesso vitalício no app
Aplicativo: Majunity GO, descrito como aplicativo próprio, com links para App Store e Google Play nas landings de consultoria e programas
E-E-A-T no código: autoria no meta author, Person com credencial, experiência e fotos, FAQ alinhado ao fluxo real, separação entre programa pronto e acompanhamento. Não há página de imprensa, citações externas nem avaliações estruturadas
6. Monitoramento e conversões
GA4. src/components/AnalyticsInit.tsx carrega gtag.js somente se existir VITE_GA_MEASUREMENT_ID e somente depois do aceite de cookies. Envia page_view a cada troca de rota. O .env.production do repositório define apenas VITE_SITE_URL. O HTML inicial publicado não contém o script, o que é compatível com essa carga tardia. Se o ID está na Vercel, isso não aparece neste repositório.

Search Console. Existe public/google7aa2cb8c73891c98.html, e essa URL responde 200 no ar. Não há meta tag google-site-verification no index.html. Não foi possível ver, daqui, se a propriedade foi confirmada no painel nem se o sitemap foi enviado.

Google Tag Manager. Não há container GTM-. O domínio googletagmanager.com aparece só como endereço da biblioteca do GA4. O HTML inicial publicado não contém GTM-.

Eventos no código, condicionados a tag carregada e ao consentimento:

WhatsApp: generate_lead no GA4, com lead_type (personal_presencial, consultoria_online, programa_pronto, contato_geral) e, nas landings, page e cta_position. No Pixel, evento Contact.
Cliques internos de consultoria, programas, personal, planos e avaliações do Google: select_content no GA4.
Pré-cadastro em /consultoria-online: o clique em https://apponfit.web.app/ dispara select_content com destino planos. Não há evento com nome de pré-cadastro. O mesmo link na home, no card e no modal não passa por essa função.
Página de programa: ViewContent no Pixel.
Checkout de programa e inscrição do wellness: InitiateCheckout no Pixel. Não há begin_checkout nem add_to_cart no GA4. O carrinho não dispara evento.
Compra aprovada em /success e /obrigado: Purchase no Pixel, com valor, moeda BRL e deduplicação por pagamento. Não há evento de compra no GA4.
Campanhas: src/lib/attribution.ts guarda na sessão utm_source, utm_medium, utm_campaign, utm_content, utm_term, gclid e fbclid, e repassa os UTMs aos eventos do Pixel. O fbclid vira cookie _fbc só depois do consentimento.
7. Arquitetura do SEO
Peça	Função
src/config/site.ts
Domínio, títulos padrão, títulos das três landings, caminhos, lista noindex, WhatsApp, redes e URL do Google
src/lib/seo.ts
Resolve título, description, canonical, robots, Open Graph e Twitter
src/components/SeoHead.tsx
Aplica isso no <head> depois da montagem da página
src/lib/schema.ts
JSON-LD do cliente
src/data/searchIntent.ts
Título, description e intenção de cada programa
src/lib/programSeo.ts
Une catálogo e intenção; escolhe programas relacionados
src/data/catalog.ts
Produtos, preços e HIDDEN_PRODUCT_IDS
src/components/PageBreadcrumb.tsx
Breadcrumb visível
src/components/NoIndexPageSeo.tsx
noindex, follow das páginas transacionais
scripts/generate-sitemap.mjs
Gera public/sitemap.xml e a linha do sitemap no robots
scripts/prerender-html.mjs
HTML estático e JSON-LD do primeiro response
src/entry-server.tsx
Renderiza a mesma árvore React no build
index.html
Shell: idioma, título padrão, OG, Twitter, preload e canonical da home
vercel.json
Headers de segurança e rewrites do SPA e da URL antiga do wellness
src/components/AnalyticsInit.tsx, src/lib/pixel.ts, src/lib/serviceLead.ts, src/lib/attribution.ts
Medição, não indexação
O build liga essas peças: sitemap, Vite, SSR e pré-render. O HTML que o Google recebe primeiro é o do pré-render. O SeoHead só altera o head depois do JavaScript.

8. Resumo consolidado
Situação conferida no código e, onde a coluna diz isso, também no domínio em 7 de dezembro de 2026.

Recurso	Situação	Evidência
Título e description por rota
Implementado
site.ts, searchIntent.ts, SeoHead, pré-render; títulos conferidos no ar
Canonical
Implementado
src/lib/seo.ts; URLs oficiais no HTML publicado
Pré-render do HTML
Implementado
scripts/prerender-html.mjs; H1 e data-hydrate no ar
Sitemap
Implementado
20 URLs em public/sitemap.xml e no domínio
Robots.txt
Implementado
public/robots.txt, igual no ar
Open Graph e Twitter
Parcialmente implementado
Tags presentes; imagem do HTML inicial é sempre a institucional
JSON-LD
Implementado
schema.ts e pré-render; tipos conferidos na home e no Start Inicial
Breadcrumbs
Parcialmente implementado
Visual e JSON-LD nas landings e produtos; ausente na home; /links perde o JSON-LD após o JavaScript
Meta robots indexável
Implementado
index, follow, max-image-preview:large no HTML publicado
noindex de compra e conta
Implementado
NOINDEX_PATHS, spa.html; /cart publicado está noindex
Página 404
Parcialmente implementado
Tela React só na navegação interna; URL direta responde 404 da plataforma
Redirecionamento de host
Depende de verificação externa
Fora do vercel.json; www e o host antigo respondem 308 no ar
SEO local de Marília
Parcialmente implementado
Person, Service e FAQ; sem LocalBusiness, rua, horário ou coordenada
Intenção individual dos programas
Implementado
Dez páginas no ar; nove intenções escritas permanecem ocultas
Imagens e lazy load
Parcialmente implementado
Preload, WebP e lazy em parte das imagens; sem métrica
Performance e Core Web Vitals
Depende de verificação externa
Há preparo técnico; não há medição no projeto
Responsividade
Implementado no código
Breakpoints nas páginas; sem verificação visual nesta análise
Acessibilidade semântica
Parcialmente implementado
Idioma, landmarks e alts; skip link em quatro páginas
GA4
Parcialmente implementado
Código pronto; ID ausente no .env.production; script fora do HTML inicial
Google Tag Manager
Não implementado
Nenhum container GTM-
Search Console
Depende de verificação externa
Arquivo de verificação responde 200; painel e envio do sitemap não foram vistos
Meta Pixel
Parcialmente implementado
Código pronto; ID ausente no .env.production
WhatsApp, pré-cadastro, carrinho e compra
Parcialmente implementado
Lead e clique no GA4; ViewContent, checkout e compra só no Pixel
UTMs, gclid e fbclid
Implementado
src/lib/attribution.ts
hreflang e meta keywords
Não implementado
Não há no código
Review e LocalBusiness
Não implementado
Excluídos de propósito em site.ts e ausentes no JSON-LD publicado