# Maju Santos — plano de implementação de SEO e conversão

**Domínio:** majusantos.com.br  
**Ponto de partida:** auditoria do site de 7 de dezembro de 2026. As constatações de produção citadas abaixo são da auditoria. Posições no Google, vendas por página e desempenho em celular ainda precisam ser medidos.

## O que o site precisa resolver

Quem procura a Maju deve conseguir escolher entre duas experiências: receber um treino individual com acompanhamento na consultoria online ou comprar um programa pronto para seguir pelo Majunity GO. Quem pesquisa uma personal em Marília deve encontrar a profissional, conhecer seu trabalho na cidade e descobrir essas duas opções.

| Entrada | Pergunta da visitante | Próxima ação |
|---|---|---|
| Home | Qual forma de treinar combina comigo? | Conhecer a consultoria ou escolher um programa |
| /personal-trainer-marilia | Quem é a Maju e qual sua ligação com Marília? | Conhecer a profissional, ver avaliações e explorar o acompanhamento online |
| /consultoria-online | Quem monta e ajusta meu treino? Como começo? | Escolher um plano e iniciar o pré-cadastro |
| /programas | Qual treino cabe no meu nível, objetivo e rotina? | Comparar opções e abrir um produto |
| /programas/{slug} | Consigo seguir este programa? O que vou receber? | Ver uma prévia e comprar |

## Entrega 1 — medir os dois percursos de compra

**Começar aqui.** A auditoria identificou cliques de pré-cadastro medidos apenas em parte dos botões e compras aprovadas registradas no Pixel, sem evento de compra correspondente no GA4. Conferir primeiro a versão atual do código.

1. **Registrar a linha de base.** No Search Console do domínio oficial, verificar o sitemap e a indexação da home, das duas páginas comerciais, da página local e de um produto. Exportar consultas, páginas, impressões e cliques do período disponível. Anotar a data da migração e o intervalo observado. No GA4, confirmar o fluxo da Maju e verificar uma navegação de teste após aceitar cookies. A falta de ID no arquivo local, isoladamente, não identifica a configuração da Vercel.
2. **Mapear os pontos de entrada.** Localizar todos os links para o pré-cadastro externo, incluindo home, cards, modal e landing. Identificar também os caminhos reais de compra, inclusive compra direta, caso exista. Começar por AnalyticsInit.tsx, serviceLead.ts, pixel.ts e attribution.ts, reaproveitando as funções existentes.
3. **Aplicar o contrato de medição abaixo.** Os nomes personalizados são sugestões de implementação. Manter os eventos existentes usados pelos relatórios e evitar dupla contagem da mesma ação no mesmo indicador.
4. **Separar validação local e de produção.** Rodar os testes disponíveis e o build. Depois de publicar, confirmar os eventos em uma sessão de teste consentida no fluxo correto do GA4. Registrar quais itens dependem de acesso ao painel ou ao aplicativo externo.

| Ação | Evento GA4 proposto | Momento e dados mínimos |
|---|---|---|
| Abrir o pré-cadastro | consultoria_pre_cadastro_click | Clique real no link externo. Registrar página, posição do botão e plano quando selecionado. Abranger todas as origens. |
| Concluir o pré-cadastro | consultoria_pre_cadastro_concluido | Somente após confirmação do formulário no aplicativo de destino, se houver acesso. Validar atribuição entre os domínios antes de relacionar conclusões à origem. |
| Adicionar programa ao carrinho | add_to_cart | Após inclusão efetiva. Informar items, quantidade, valor e moeda BRL. |
| Iniciar checkout de programa | begin_checkout | Ao iniciar o checkout com itens e valor reais. Verificar retorno à tela para evitar disparos acidentais. |
| Comprar programa | purchase | Após confirmação de pagamento aprovado. Enviar transaction_id estável, value, currency e items. Reaproveitar a confirmação de pagamento existente e tratar retornos repetidos nas rotas de sucesso. |

**Critérios de aceite**

- [ ] Home, card, modal e landing abrem o destino correto e cada clique registra uma única saída com a origem correspondente.
- [ ] Em teste, recusar cookies respeita a configuração de consentimento existente. Aceitar permite validar os eventos sem enviar nome, e-mail, telefone ou respostas de saúde.
- [ ] Um pedido de teste aprovado registra valor e itens compatíveis com o pedido. Atualizar a página de sucesso não acrescenta outra compra. Pedidos pendentes ou recusados não geram compra.
- [ ] O relatório distingue clique de saída, cadastro confirmado e contratação. Se só o primeiro for observável, identificar a métrica como clique. Comparar compras observadas no GA4 com pagamentos aprovados considerando consentimento e retorno do comprador ao site.

## Entrega 2 — dar duas entradas comerciais à home

**Ponto de partida.** O título atual começa pela atuação em Marília, o H1 é “Seu corpo. Sua rotina. Seu treino.” e a home apresenta três modalidades com peso semelhante. Há duas seções com nomes próximos, “Programas mais procurados” e “Mais Procurados”.

**Texto inicial para implementação**

- **Título SEO sugerido:** Maju Santos | Consultoria online e programas de treino para mulheres
- **Descrição sugerida:** Treine com a Maju Santos. Conheça a consultoria online com acompanhamento individual ou escolha um programa de treino para seguir pelo aplicativo Majunity GO.
- **H1 sugerido:** Como você quer treinar com a Maju?
- **Texto:** Quer um treino que eu monte e ajuste para você? Conheça minha consultoria online. Se prefere treinar no seu ritmo, escolha um dos programas que preparei para seguir pelo Majunity GO.
- **Botões:** “Conhecer a consultoria online” → /consultoria-online e “Escolher meu programa” → /programas.

Manter Marília na apresentação da profissional, com link descritivo para a página local. Conferir o conteúdo dos dois blocos de mais procurados e consolidar os itens repetidos. Na sequência da home, dar a cada oferta uma demonstração curta: uma semana real de programa e um exemplo autorizado de ajuste de treino na consultoria. Publicar essas demonstrações quando houver material aprovado.

**Aceite.** Conferir o título e o H1 no HTML inicial e após a hidratação. Em celular, ler as duas propostas, tocar nos dois botões e voltar à home. Verificar que links, planos e produtos existentes seguem acessíveis e que a página local continua ligada à home.

## Entrega 3 — usar Marília como porta de descoberta

Manter a URL /personal-trainer-marilia, o título “Personal Trainer em Marília para Mulheres | Maju Santos”, o H1 e o acesso às avaliações no Google. Subir a entrada para a consultoria para logo após a apresentação da Maju. Revisar em conjunto os botões e as respostas do FAQ que hoje orientam a consultar horários e valores. O texto público deve apresentar a atuação local sem comentários sobre disponibilidade de agenda.

**Bloco sugerido:** “Prefere treinar no seu horário? Na minha consultoria online, monto seu treino para a academia onde você treina e acompanho sua evolução pelo Majunity GO.” Botão: **Conhecer a consultoria online**. Link secundário: **Ver programas prontos**.

**Aceite.** A visitante entende a atuação da Maju em Marília, encontra avaliações reais e alcança a consultoria antes do bloco final. Conferir que o FAQ visível e o FAQ em JSON-LD expressam as mesmas respostas. Usar somente dados profissionais e locais confirmados pela Maju.

## Entrega 4 — demonstrar a consultoria e facilitar a escolha do programa

**Consultoria.** Manter os três planos em /consultoria-online. Próximo à explicação de como funciona o acompanhamento, mostrar um caso curto com quatro informações: objetivo inicial, rotina disponível, ajuste feito pela Maju e motivo do ajuste. A Maju seleciona um exemplo real e autoriza o material antes da publicação. Fotografias de evolução devem identificar o contexto correto. Conferir também se o nome do destino e a ação do botão deixam claro que o próximo passo é um pré-cadastro.

**Programas.** Começar pelos quatro produtos de hipertrofia. Três nomes descrevem regiões do corpo e um descreve nível. Uma aluna intermediária com foco em glúteos precisa entender qual deles atende melhor à sua rotina. Consultar src/data/catalog.ts, src/data/searchIntent.ts, src/lib/programSeo.ts e a página compartilhada ProgramPage.tsx antes de definir campos adicionais.

| Produto visível | Pergunta que a descrição deve resolver |
|---|---|
| Hipertrofia Feminina — Foco em Glúteos | Qual é a ênfase da divisão semanal e para qual experiência ela foi planejada? |
| Hipertrofia Feminina — Foco em Quadríceps | Como a semana se distribui e o que muda em relação à opção com foco em glúteos? |
| Hipertrofia Feminina — Foco em Superiores | Que objetivo esse foco atende e como os demais treinos entram na semana? |
| Hipertrofia Feminina — Intermediário | Que experiência prévia é esperada e quando escolher esta divisão em vez de uma com foco muscular? |

Para cada produto, a Maju confirma **objetivo, nível, frequência semanal, local/equipamentos e exemplo de semana**. Usar os mesmos dados para montar o comparativo em /programas e preencher a página individual. Mostrar “Para quem é” e uma prévia perto da decisão de compra. Em telas estreitas, apresentar os mesmos campos em cartões legíveis. Depois do piloto, aplicar a lógica aos demais produtos visíveis. Para os três níveis de lipedema, a Maju deve revisar público, diferenças e limites de cada programa antes de publicar.

**Aceite.** Conferir os quatro itens na vitrine e nas respectivas URLs. Os nomes, dados de treino, preços e destinos devem coincidir com o catálogo. Cada produto deve explicar a quem serve, permitir a comparação e levar ao checkout correto. Manter os produtos ocultos fora da vitrine, das sugestões, do sitemap e do pré-render.

## Entrega 5 — alinhar as informações técnicas

| Ordem | Implementação | Como verificar |
|---|---|---|
| 1 | Em scripts/prerender-html.mjs e na geração de metadados e schema, usar a capa correta de cada produto no og:image e no campo image de Product. | Conferir o HTML inicial de dois produtos com capas diferentes. Abrir ambas as URLs de imagem e comparar com o head após hidratação. |
| 2 | Em SeoHead.tsx, preservar a diretiva max-image-preview:large prevista para páginas indexáveis. | Comparar robots antes e depois da hidratação em uma landing. Verificar separadamente o noindex do carrinho e do checkout. |
| 3 | Em scripts/generate-sitemap.mjs, usar data confiável de alteração significativa por página. Omitir lastmod quando a data for desconhecida. | Dois builds sem alteração de conteúdo devem produzir as mesmas datas. Conferir domínio e lista de URLs visíveis. |
| 4 | Em vercel.json, substituir o rewrite da rota antiga /wellnessexperience por redirecionamento permanente para /eventos/wellness-experience. | Conferir a resposta HTTP direta da antiga, um único salto, destino 200 e canonical do evento. Verificar também um caminho de produto no domínio antigo. |

## Leitura dos resultados

Anotar a data de publicação de cada entrega. Após quatro semanas, comparar com o período anterior de igual duração quando houver dados suficientes. A migração recente e a implantação dos eventos afetam a comparação. Uma métrica recém-criada começa a formar seu histórico na data em que foi validada.

- **Consultoria:** sessões que chegaram à landing, cliques para pré-cadastro e cadastros concluídos quando mensuráveis. Conferir contratações no sistema de origem.
- **Programas:** visitas às páginas individuais, início de checkout, pedidos aprovados e receita por programa.
- **Marília:** consultas e cliques orgânicos da página local, seguidos de navegação para consultoria ou programas. Avaliar essa contribuição separadamente dos contatos presenciais.
- **Celular:** percorrer cada jornada após a publicação. Registrar problemas observados e consultar dados de desempenho disponíveis antes de priorizar otimizações de velocidade.

## Prompt para iniciar no Cursor

> Leia este plano e a auditoria anexada. Comece pela Entrega 1. Localize no repositório atual todas as entradas do pré-cadastro e os caminhos de carrinho, checkout e confirmação de pagamento. Verifique o que já existe e implemente a medição faltante reaproveitando as funções de consentimento, analytics e confirmação de compra. Cubra home, cards, modal e landing. Preserve a deduplicação do Pixel e valide o envio ao GA4 separadamente. Use um identificador estável por transação. Se a conclusão do pré-cadastro depender de outro projeto, registre a dependência e implemente neste site a medição do clique de saída. Rode o build e os testes existentes. Ao terminar, apresente arquivos alterados, eventos e gatilhos, testes executados e verificações que dependem de acesso à Vercel, GA4, Search Console ou aplicativo externo. Deixe a revisão visual e editorial das páginas para a próxima entrega.
