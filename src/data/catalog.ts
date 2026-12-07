/**
 * Fonte única de verdade do catálogo do site.
 *
 * Preço, título, subtítulo, duração, nível, disponibilidade, imagem e
 * detalhes do modal vivem aqui. `products.ts`, `programs.ts` e
 * `programDetails.ts` apenas derivam views a partir deste arquivo.
 */
import quadricepsNovo from '@/assets/novo preset/quadriceps.webp';
import gluteosNovo from '@/assets/novo preset/gluteos.webp';
import superioresNovo from '@/assets/novo preset/superiores-triceps.webp';
import casaSemEquipamento from '@/assets/novo preset/treino_em_casa_sem_equipamento.webp';
import casaCompleto from '@/assets/novo preset/treino_casa_completo.webp';
import hiitEmCasa from '@/assets/novo preset/Hiit_em_casa.webp';
import consultoriaMensalImg from '@/assets/novo preset/online.webp';
import defImg from '@/assets/novo preset/superiores-biceps.webp';
import desafiosImg from '@/assets/novo preset/desafios.webp';
import resetDesafioImg from '@/assets/novo preset/reset2-0.png';
import inicialNovo from '@/assets/novo preset/superiore-ombro.webp';
import lipedemaImg from '@/assets/novo preset/posteriores.webp';
import abdominalNovo from '@/assets/novo preset/abdominal.webp';
import defFemNovo from '@/assets/novo preset/superiores-biceps2.webp';
import inferioresImg from '@/assets/novo preset/inferiores.png';

export type ProductType = 'programa' | 'consultoria';
export type ProgramLevel = 'Iniciante' | 'Intermediário' | 'Avançado';

export interface CatalogItem {
  id: string;
  productId: string;
  title: string;
  subtitle?: string;
  /** Descrição curta (carrinho / checkout). */
  shortDescription: string;
  /** Descrição longa (modal de detalhes). */
  description: string;
  /** Preço em centavos (ex.: 6990 = R$ 69,90). No card = Pix/à vista. */
  priceCents: number;
  /**
   * Preço no cartão para o modal (consultoria).
   * Ex.: "1x de R$ 187,90" | "3x de R$ 164,89"
   */
  cardPaymentLabel?: string;
  /** Legenda curta sob o preço do card (ex.: "no Pix"). */
  priceHint?: string;
  image: string;
  type: ProductType;
  level: ProgramLevel;
  duration: string;
  /** Badge / níveis exibidos no card. */
  category?: string;
  accessPeriod?: string;
  objective?: string;
  /** Nível legível no modal (pode ser mais rico que `level`). */
  detailLevel?: string;
  workoutsPerWeek?: string;
  location?: string;
  features?: string[];
  /**
   * Público já descrito no próprio produto.
   * Omitir quando o catálogo não diz para quem o programa foi feito.
   */
  forWhom?: string;
  /**
   * Ênfase muscular já descrita no catálogo.
   * Não é a divisão dos dias. Essa só entra em `weekOutline`.
   */
  emphasis?: string;
  /** Divisão real da semana, somente quando cada treino estiver documentado. */
  weekOutline?: ReadonlyArray<{ label: string; focus: string }>;
}

/**
 * `productId`s já liberados no app (compráveis no site).
 * Consultorias têm fluxo próprio via WhatsApp e não dependem desta lista.
 */
export const AVAILABLE_PRODUCT_IDS: ReadonlySet<string> = new Set<string>([
  'start_inicial',
  'lipedema',
  'lipedema_intermediario',
  'lipedema_avancado',
  'hipertrofia_feminina',
  'hipertrofia_feminina_quadriceps',
  'hipertrofia_feminina_superiores',
  'hipertrofia_feminina_intermediario',
  'abdominal_slim',
  'definicao_feminina',
]);

/**
 * Programas ocultos no site (carrosséis, listagens e páginas públicas).
 */
export const HIDDEN_PRODUCT_IDS: ReadonlySet<string> = new Set<string>([
  'definicao_total',
  // Desafios pausados no site. Para voltar, tire estes ids daqui e
  // recoloque os compráveis em AVAILABLE_PRODUCT_IDS.
  'desafio_21_dias',
  'desafio_15_dias',
  'treino_em_casa_express',
  'em_casa_sem_equipamento',
  'casa_completo',
  'treino_de_20_minutos',
  'hiit_sem_equipamento',
  'alongamento_e_flexibilidade',
]);

export function isCatalogItemVisible(itemOrProductId: CatalogItem | string): boolean {
  const productId =
    typeof itemOrProductId === 'string' ? itemOrProductId : itemOrProductId.productId;
  return !HIDDEN_PRODUCT_IDS.has(productId);
}

export const catalogItems: CatalogItem[] = [
  {
    id: '1',
    productId: 'definicao_total',
    title: 'Definição Total',
    shortDescription:
      'Programa completo de 8 a 12 semanas para definição muscular. Acesso vitalício.',
    description:
      'Programa completo de 8 a 12 semanas focado em definição muscular e perda de gordura. Treinos estruturados que combinam força e cardio para resultados visíveis e sustentáveis.',
    priceCents: 12000,
    image: defImg,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Top #1',
    accessPeriod: 'Vitalício',
    objective: 'Definição muscular e perda de gordura',
    detailLevel: 'Intermediário',
    workoutsPerWeek: '4 a 5 treinos',
    location: 'Academia',
    features: [
      'Treinos estruturados combinando força e cardio',
      'Exercícios para definição muscular',
      'Orientações de execução',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '2',
    productId: 'hipertrofia_feminina_quadriceps',
    title: 'Hipertrofia Feminina',
    subtitle: 'Foco em Quadríceps',
    shortDescription:
      'Programa avançado de 8 a 12 semanas para ganho de massa, foco em quadríceps. Acesso vitalício.',
    description:
      'Programa avançado de 8 a 12 semanas para mulheres que buscam ganho de massa muscular de forma saudável e feminina, com ênfase em quadríceps.',
    priceCents: 6990,
    image: quadricepsNovo,
    type: 'programa',
    level: 'Avançado',
    duration: '8 a 12 semanas',
    category: 'Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Hipertrofia com foco em quadríceps',
    detailLevel: 'Avançado',
    workoutsPerWeek: '4 a 5 treinos',
    location: 'Academia',
    forWhom:
      'Mulheres em nível avançado que buscam ganho de massa muscular, com ênfase em quadríceps.',
    emphasis: 'Quadríceps, glúteos, superiores e cardio',
    features: [
      'Estrutura: quadríceps, glúteos, superiores e cardio',
      'Progressão pensada para hipertrofia feminina',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '3',
    productId: 'hipertrofia_feminina',
    title: 'Hipertrofia Feminina',
    subtitle: 'foco em glúteos',
    shortDescription:
      'Programa avançado de 8 a 12 semanas para ganho de massa, foco em glúteos. Acesso vitalício.',
    description:
      'Programa avançado de 8 a 12 semanas para mulheres que buscam ganho de massa muscular de forma saudável e feminina, com ênfase em glúteos.',
    priceCents: 6990,
    image: gluteosNovo,
    type: 'programa',
    level: 'Avançado',
    duration: '8 a 12 semanas',
    category: 'Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Hipertrofia com foco em glúteos',
    detailLevel: 'Avançado',
    workoutsPerWeek: '4 a 5 treinos',
    location: 'Academia',
    forWhom:
      'Mulheres em nível avançado que buscam ganho de massa muscular, com ênfase em glúteos.',
    emphasis: 'Glúteos, quadríceps, superiores e cardio',
    features: [
      'Estrutura: glúteos, quadríceps, superiores e cardio',
      'Progressão pensada para hipertrofia feminina',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '4',
    productId: 'treino_em_casa_express',
    title: 'Treino em Casa Express',
    shortDescription: 'Treino de 8 a 12 semanas para fazer em casa. Acesso vitalício.',
    description:
      'Programa prático de 8 a 12 semanas para fazer em casa, sem necessidade de equipamentos. Treinos rápidos e eficientes que cabem na sua rotina.',
    priceCents: 5990,
    image: casaSemEquipamento,
    type: 'programa',
    level: 'Iniciante',
    duration: '8 a 12 semanas',
    accessPeriod: 'Vitalício',
    objective: 'Condicionamento e consistência em casa',
    detailLevel: 'Iniciante / Intermediário',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Casa',
    features: [
      'Treinos em casa, sem equipamentos',
      'Sessões rápidas e práticas',
      'Fácil de encaixar na rotina',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '6',
    productId: 'start_inicial',
    title: 'Start Inicial',
    shortDescription: 'Desenvolva força desde o início - 8 a 12 semanas. Acesso vitalício.',
    description:
      'Programa de 8 a 12 semanas focado em desenvolver força e resistência desde o início. Ideal para quem quer construir uma base sólida.',
    priceCents: 5990,
    image: inicialNovo,
    type: 'programa',
    level: 'Iniciante',
    duration: '8 a 12 semanas',
    accessPeriod: 'Vitalício',
    objective: 'Construir base de força e técnica',
    detailLevel: 'Iniciante',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Academia',
    features: [
      'Progressão gradual para iniciantes',
      'Foco em técnica correta',
      'Construção de base sólida de força',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '7',
    productId: 'lipedema',
    title: 'Lipedema Inicial',
    subtitle: 'Movimento & Força',
    shortDescription:
      'Programa de força e movimento de baixo impacto para mulheres com lipedema. Acesso vitalício.',
    description:
      'O programa começa com esforço moderado e sem buscar a falha muscular. Nos dias de maior dor ou sensação de peso, a sessão pode ser reduzida ou adaptada.\n\nUm programa de treinamento pensado para mulheres com lipedema que desejam desenvolver força, melhorar a mobilidade e construir uma rotina ativa.\n\nCombinando musculação progressiva e exercícios aeróbicos de baixo impacto, o programa prioriza movimentos controlados, fortalecimento muscular e respeito aos limites individuais.\n\nMais força, movimento e qualidade de vida.\n\nIndicado para mulheres com diagnóstico previamente avaliado e condições de praticar atividade física. Não substitui acompanhamento médico ou fisioterapêutico quando necessário.',
    priceCents: 6990,
    image: lipedemaImg,
    type: 'programa',
    level: 'Iniciante',
    duration: '8 a 12 semanas',
    category: 'Iniciante',
    accessPeriod: 'Vitalício',
    objective: 'Mais força, movimento e qualidade de vida',
    detailLevel: 'Iniciante',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Academia ou casa',
    features: [
      'Musculação progressiva',
      'Exercícios aeróbicos de baixo impacto',
      'Movimentos controlados, sem buscar a falha muscular',
      'Sessão adaptável nos dias de mais dor ou sensação de peso',
      'Não substitui acompanhamento médico ou fisioterapêutico',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '26',
    productId: 'lipedema_intermediario',
    title: 'Lipedema Intermediário',
    subtitle: 'Movimento & Força',
    shortDescription:
      '4 treinos de força por semana, com aeróbico de baixo impacto, para mulheres com lipedema que já treinam. Acesso vitalício.',
    description:
      'Um programa para mulheres com lipedema que já possuem experiência com musculação e querem continuar evoluindo com segurança e consistência.\n\nSão 4 treinos de fortalecimento por semana, combinados com atividades aeróbicas de baixo impacto, trabalhando pernas, glúteos, superiores e abdômen.\n\nO foco é desenvolver força, melhorar o condicionamento e favorecer a qualidade de vida, respeitando a resposta individual aos exercícios.\n\nEvolua no seu ritmo. Mais força, mobilidade e confiança a cada treino!\n\nPrograma de atividade física que não substitui o acompanhamento de saúde indicado para cada caso.',
    priceCents: 6990,
    image: lipedemaImg,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Intermediário',
    accessPeriod: 'Vitalício',
    objective: 'Mais força, mobilidade e confiança',
    detailLevel: 'Intermediário',
    workoutsPerWeek: '4 treinos',
    location: 'Academia ou casa',
    features: [
      '4 treinos de fortalecimento por semana',
      'Atividades aeróbicas de baixo impacto',
      'Pernas, glúteos, superiores e abdômen',
      'Progressão respeitando a resposta individual',
      'Não substitui o acompanhamento de saúde indicado para cada caso',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '27',
    productId: 'lipedema_avancado',
    title: 'Lipedema Avançado',
    subtitle: 'Força & Estética',
    shortDescription:
      '5 treinos por semana para hipertrofia e estética, com aeróbico de baixo impacto, para mulheres com lipedema que já treinam força. Acesso vitalício.',
    description:
      'Você já construiu sua base na musculação. Agora é hora de continuar evoluindo!\n\nEste programa foi desenvolvido para mulheres com lipedema que já possuem experiência com treinamento de força e desejam dar mais atenção à hipertrofia muscular e à estética corporal.\n\nSão 5 treinos semanais, com foco no desenvolvimento de glúteos, pernas, costas e ombros, combinados com atividades aeróbicas de baixo impacto.\n\nAqui, o objetivo é evoluir suas cargas, desenvolver musculatura e buscar seus objetivos estéticos, sempre respeitando os sinais e a recuperação do seu corpo.\n\nSeu diagnóstico não define seus objetivos. Sua evolução respeita sua individualidade.\n\nPrograma de atividade física que não substitui acompanhamento clínico quando necessário.',
    priceCents: 6990,
    image: lipedemaImg,
    type: 'programa',
    level: 'Avançado',
    duration: '8 a 12 semanas',
    category: 'Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Hipertrofia, estética e evolução de cargas',
    detailLevel: 'Avançado',
    workoutsPerWeek: '5 treinos',
    location: 'Academia',
    features: [
      '5 treinos por semana',
      'Foco em glúteos, pernas, costas e ombros',
      'Atividades aeróbicas de baixo impacto',
      'Progressão de cargas e hipertrofia',
      'Respeito aos sinais e à recuperação do corpo',
      'Não substitui acompanhamento clínico quando necessário',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '8',
    productId: 'em_casa_sem_equipamento',
    title: 'Em Casa Sem Equipamento',
    shortDescription:
      'Treino completo em casa só com o peso do corpo — 8 a 12 semanas. Acesso vitalício.',
    description:
      'Programa completo de 8 a 12 semanas para treinar em casa usando apenas o peso do corpo. Indicado para iniciantes e para quem prefere treinos sem equipamentos. Em caso de gestação ou condição de saúde específica, busque liberação e orientação do seu médico ou profissional de saúde antes de começar — este programa não inclui avaliação individual.',
    priceCents: 4990,
    image: casaSemEquipamento,
    type: 'programa',
    level: 'Iniciante',
    duration: '8 a 12 semanas',
    category: 'Iniciante, Intermediário',
    accessPeriod: 'Vitalício',
    objective: 'Treinar em casa com segurança e consistência',
    detailLevel: 'Iniciante / Intermediário',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Casa',
    features: [
      'Apenas peso do corpo — sem equipamentos',
      'Adequado para iniciantes',
      'Fácil de encaixar na rotina de casa',
      'Em gestação ou condições específicas: inicie com liberação profissional',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '11',
    productId: 'abdominal_slim',
    title: 'Abdominal Slim',
    shortDescription:
      'Programa de 8 a 12 semanas para fortalecer o core e melhorar a postura. Acesso vitalício.',
    description:
      'Programa de 8 a 12 semanas focado em fortalecimento do abdômen e do core, com atenção à postura e à estabilidade. Treinos objetivos para quem quer ganhar consciência corporal e força na região central.',
    priceCents: 2990,
    image: abdominalNovo,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Iniciante, Intermediário, Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Fortalecimento do core e da postura',
    detailLevel: 'Todos os níveis',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Academia ou casa',
    features: [
      'Foco em abdômen e core',
      'Fortalecimento de postura',
      'Estabilidade e consciência corporal',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '12',
    productId: 'definicao_feminina',
    title: 'Definição Feminina',
    shortDescription: 'Foco em definição e tonificação - 8 a 12 semanas. Acesso vitalício.',
    description:
      'Programa de 8 a 12 semanas focado em definição e emagrecimento para mulheres. Combina treinos de força e cardio para um corpo definido e feminino.',
    priceCents: 6990,
    image: defFemNovo,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Intermediário, Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Definição e emagrecimento feminino',
    detailLevel: 'Intermediário / Avançado',
    workoutsPerWeek: '4 a 5 treinos',
    location: 'Academia',
    features: [
      'Combinação de força e cardio',
      'Foco em definição feminina',
      'Resultados visíveis e sustentáveis',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '14',
    productId: 'hipertrofia_feminina_superiores',
    title: 'Hipertrofia Feminina',
    subtitle: 'Foco em Superiores',
    shortDescription:
      'Programa avançado de 8 a 12 semanas para ganho de massa, foco em superiores. Acesso vitalício.',
    description:
      'Programa avançado de 8 a 12 semanas para mulheres que buscam ganho de massa muscular de forma saudável e feminina, com ênfase em superiores.',
    priceCents: 6990,
    image: superioresNovo,
    type: 'programa',
    level: 'Avançado',
    duration: '8 a 12 semanas',
    category: 'Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Hipertrofia com foco em superiores',
    detailLevel: 'Avançado',
    workoutsPerWeek: '4 a 5 treinos',
    location: 'Academia',
    forWhom:
      'Mulheres em nível avançado que buscam ganho de massa muscular, com ênfase em superiores.',
    emphasis: 'Superiores, glúteos, quadríceps e cardio',
    features: [
      'Estrutura: superiores, glúteos, quadríceps e cardio',
      'Progressão pensada para hipertrofia feminina',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '28',
    productId: 'hipertrofia_feminina_intermediario',
    title: 'Hipertrofia Feminina',
    subtitle: 'Intermediário',
    shortDescription:
      '4 treinos por semana para ganhar força, massa e definição, para quem já tem base na musculação. Acesso vitalício.',
    description:
      'Você já deu os primeiros passos na musculação. Agora é hora de continuar evoluindo!\n\nEste programa foi desenvolvido para mulheres que já possuem uma base de treinamento e querem aumentar a força, desenvolver massa muscular e conquistar mais definição corporal.\n\nSão 4 treinos por semana, com estímulos equilibrados para glúteos, quadríceps, posteriores, costas, ombros e braços.\n\nCom exercícios estratégicos e progressão gradual de cargas, você continuará construindo sua evolução para alcançar novos objetivos.\n\nO próximo nível começa com consistência, dedicação e evolução a cada treino!',
    priceCents: 6990,
    image: inferioresImg,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Intermediário',
    accessPeriod: 'Vitalício',
    objective: 'Força, massa muscular e definição',
    detailLevel: 'Intermediário',
    workoutsPerWeek: '4 treinos',
    location: 'Academia',
    forWhom:
      'Mulheres que já possuem uma base de treinamento e querem aumentar a força, desenvolver massa muscular e conquistar mais definição corporal.',
    emphasis:
      'Estímulos equilibrados para glúteos, quadríceps, posteriores, costas, ombros e braços',
    features: [
      '4 treinos por semana',
      'Glúteos, quadríceps, posteriores, costas, ombros e braços',
      'Exercícios estratégicos',
      'Progressão gradual de cargas',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '17',
    productId: 'casa_completo',
    title: 'Casa Completo',
    shortDescription: 'Treino completo para fazer em casa - 8 a 12 semanas. Acesso vitalício.',
    description:
      'Programa completo de 8 a 12 semanas para treinar em casa. Treinos variados e eficientes que trabalham todo o corpo sem necessidade de equipamentos.',
    priceCents: 5990,
    image: casaCompleto,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Iniciante, Intermediário',
    accessPeriod: 'Vitalício',
    objective: 'Condicionamento completo em casa',
    detailLevel: 'Iniciante / Intermediário',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Casa',
    features: [
      'Trabalho de todo o corpo',
      'Sem necessidade de equipamentos',
      'Treinos variados e eficientes',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '18',
    productId: 'treino_de_20_minutos',
    title: 'Treino de 20 Minutos',
    shortDescription: 'Treinos rápidos de 20 minutos - 8 a 12 semanas. Acesso vitalício.',
    description:
      'Programa prático de 8 a 12 semanas com treinos rápidos de apenas 20 minutos. Perfeito para quem tem pouco tempo, mas quer resultados.',
    priceCents: 5990,
    image: casaSemEquipamento,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    accessPeriod: 'Vitalício',
    objective: 'Resultados com pouco tempo disponível',
    detailLevel: 'Todos os níveis',
    workoutsPerWeek: '4 a 5 treinos',
    location: 'Casa',
    features: [
      'Treinos de apenas 20 minutos',
      'Ideal para rotina apertada',
      'Sessões eficientes e objetivas',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '19',
    productId: 'hiit_sem_equipamento',
    title: 'HIIT Sem Equipamento',
    subtitle: 'Foco em condicionamento e gasto energético',
    shortDescription:
      'Treinos HIIT sem equipamentos, com foco em condicionamento e gasto energético — 8 a 12 semanas. Iniciante, intermediário e avançado. Acesso vitalício.',
    description:
      'Programa de 8 a 12 semanas com treinos HIIT usando apenas o peso do corpo, com foco em condicionamento e gasto energético. Versões para iniciante, intermediário e avançado.',
    priceCents: 5990,
    image: hiitEmCasa,
    type: 'programa',
    level: 'Intermediário',
    duration: '8 a 12 semanas',
    category: 'Iniciante, Intermediário, Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Condicionamento e gasto energético com HIIT em casa',
    detailLevel: 'Todos os níveis',
    workoutsPerWeek: '3 a 4 treinos',
    location: 'Casa',
    features: [
      'Treinos HIIT estruturados',
      'Apenas peso do corpo',
      'Versões para iniciante, intermediário e avançado',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '20',
    productId: 'alongamento_e_flexibilidade',
    title: 'Alongamento e Flexibilidade',
    shortDescription: 'Alongamento e flexibilidade - 8 a 12 semanas. Acesso vitalício.',
    description:
      'Programa de 8 a 12 semanas focado em alongamento e flexibilidade. Exercícios para melhorar amplitude de movimento, relaxamento muscular e bem-estar.',
    priceCents: 5990,
    image: casaSemEquipamento,
    type: 'programa',
    level: 'Iniciante',
    duration: '8 a 12 semanas',
    accessPeriod: 'Vitalício',
    objective: 'Melhorar flexibilidade e bem-estar',
    detailLevel: 'Todos os níveis',
    workoutsPerWeek: '3 a 4 sessões',
    location: 'Casa',
    features: [
      'Alongamento e flexibilidade',
      'Melhora da amplitude de movimento',
      'Relaxamento muscular e prevenção de lesões',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '23',
    productId: 'desafio_21_dias',
    title: 'Desafio 21 dias',
    shortDescription: 'Desafio de 21 dias para criar o hábito de treinar',
    description:
      'Desafio de 21 dias para construir o hábito de treinar com consistência. Treinos diários estruturados para quem quer começar — ou retomar — a rotina com clareza e progresso gradual.',
    priceCents: 5990,
    image: desafiosImg,
    type: 'programa',
    level: 'Iniciante',
    duration: '21 dias',
    category: 'Iniciante, Intermediário, Avançado',
    accessPeriod: 'Vitalício',
    objective: 'Criar o hábito de treinar com consistência',
    detailLevel: 'Todos os níveis',
    workoutsPerWeek: 'Treinos diários',
    location: 'Academia ou casa',
    features: [
      'Programa estruturado de 21 dias',
      'Treinos diários para criar o hábito',
      'Foco em consistência e progressão gradual',
      'Acesso vitalício ao conteúdo',
    ],
  },
  {
    id: '24',
    productId: 'desafio_15_dias',
    title: 'Desafio 15 dias',
    shortDescription: 'Desafio de 15 dias para manter constância, disciplina e evolução diária',
    description:
      'Desafio de 15 dias com treinos objetivos e progressivos para fortalecer o condicionamento e consolidar a disciplina na rotina. Ideal para quem quer treinar com constância e sentir evolução já nas primeiras semanas.',
    priceCents: 3990,
    priceHint: 'no Pix',
    cardPaymentLabel: 'confira parcelamento no cartão',
    image: resetDesafioImg,
    type: 'programa',
    level: 'Intermediário',
    duration: '15 dias',
    category: 'Iniciante, Intermediário, Avançado',
    objective: 'Condicionamento e consistência em 15 dias',
    detailLevel: 'Todos os níveis',
    location: 'Academia',
    features: [
      'Programa estruturado de 15 dias',
      'Foco em condicionamento e consistência',
      'Progressão ao longo das duas semanas',
    ],
  },
  {
    id: '21',
    productId: 'consultoria_mensal',
    title: 'Consultoria VIP',
    subtitle: 'Mensal',
    shortDescription: 'Consultoria VIP com acompanhamento mensal individual',
    description:
      'Planejamento individual e acompanhamento mais próximo diretamente comigo. Treinos ajustados à sua rotina, objetivos e evolução, com análise de vídeos e suporte contínuo.',
    priceCents: 18000,
    priceHint: 'no Pix',
    cardPaymentLabel: '1x de R$ 187,90',
    image: consultoriaMensalImg,
    type: 'consultoria',
    level: 'Iniciante',
    duration: 'Mensal',
    category: 'Iniciante, Intermediário, Avançado',
    features: [
      'Planejamento individual feito para você',
      'Suporte diário durante todo o plano',
      'Envio de vídeos para correção de exercícios',
      'Treinos ajustados à sua rotina e objetivos',
      'Análise dos vídeos de execução',
      'Adaptações conforme sua evolução',
    ],
  },
  {
    id: '22',
    productId: 'consultoria_trimestral',
    title: 'Consultoria VIP',
    subtitle: 'Trimestral',
    shortDescription: 'Consultoria VIP com acompanhamento trimestral (3 meses)',
    description:
      'Acompanhamento individual por 3 meses, com troca de treino mensal, ajustes conforme sua evolução e análise dos vídeos de execução. Mais tempo juntas, mais progressão — e mais vantagem no investimento.',
    priceCents: 46000,
    priceHint: 'à vista',
    cardPaymentLabel: '3x de R$ 164,89',
    image: consultoriaMensalImg,
    type: 'consultoria',
    level: 'Iniciante',
    duration: '3 meses',
    category: 'Iniciante, Intermediário, Avançado',
    features: [
      'Planejamento individual feito para você',
      'Suporte diário durante todo o plano',
      'Troca de treino mensal por 3 meses',
      'Envio de vídeos para correção de exercícios',
      'Ajustes conforme sua evolução',
      'Mais vantagem no investimento',
    ],
  },
  {
    id: '25',
    productId: 'consultoria_semestral',
    title: 'Consultoria VIP',
    subtitle: 'Semestral',
    shortDescription: 'Consultoria VIP com acompanhamento semestral (6 meses)',
    description:
      'Acompanhamento individual por 6 meses, com trocas de treino, ajustes conforme sua evolução e análise dos vídeos de execução. Mais tempo juntas e mais vantagem no investimento.',
    priceCents: 84000,
    priceHint: 'à vista',
    cardPaymentLabel: '6x de R$ 154,99',
    image: consultoriaMensalImg,
    type: 'consultoria',
    level: 'Iniciante',
    duration: '6 meses',
    category: 'Iniciante, Intermediário, Avançado',
    features: [
      'Planejamento individual feito para você',
      'Suporte diário durante todo o plano',
      'Trocas de treino ao longo dos 6 meses',
      'Envio de vídeos para correção de exercícios',
      'Ajustes conforme sua evolução',
      'Mais vantagem no investimento',
    ],
  },
];

export const catalogById: ReadonlyMap<string, CatalogItem> = new Map(
  catalogItems.map((item) => [item.id, item]),
);

export function getCatalogItemById(id: string): CatalogItem | undefined {
  return catalogById.get(id);
}

export function getCatalogItemByProductId(productId: string): CatalogItem | undefined {
  return catalogItems.find((item) => item.productId === productId);
}

/** Itens do tipo programa (páginas em `/programas/:slug`). */
export function getProgramCatalogItems(): CatalogItem[] {
  return catalogItems.filter(
    (item) => item.type === 'programa' && isCatalogItemVisible(item),
  );
}

/** Planos de consultoria (agrupados em `/consultoria-online`). */
export function getConsultingCatalogItems(): CatalogItem[] {
  return catalogItems.filter((item) => item.type === 'consultoria');
}

/**
 * Busca programa pelo slug de URL (derivado de `productId`).
 * Consultorias não usam esta rota — vão para `/consultoria-online`.
 */
export function getCatalogItemBySlug(slug: string): CatalogItem | undefined {
  const normalized = slug.trim().toLowerCase();
  return getProgramCatalogItems().find(
    (item) => item.productId.replace(/_/g, '-').toLowerCase() === normalized,
  );
}

/** Ordem e agrupamento dos carrosséis na home. */
export const catalogCategoryDefs = {
  popular: {
    title: 'Programas mais procurados',
    ids: ['1', '2', '3'] as const,
  },
  challenges: {
    title: 'Desafios',
    ids: ['23', '24'] as const,
  },
  beginner: {
    title: 'Programas especiais',
    ids: ['6', '7', '26', '27'] as const,
  },
  weightLoss: {
    title: 'Emagrecimento',
    ids: ['11', '12'] as const,
  },
  hypertrophy: {
    title: 'Hipertrofia',
    ids: ['2', '3', '14', '28'] as const,
  },
  homeWorkout: {
    title: 'Treinos em Casa',
    ids: ['8', '17', '19'] as const,
  },
  consulting: {
    title: 'Consultoria VIP',
    description:
      'Acompanhamento individual e online, de Marília ou de onde você estiver — inclusive fora do Brasil. O planejamento segue a sua rotina, com suporte e ajustes.',
    ids: ['21', '22', '25'] as const,
  },
} as const;
