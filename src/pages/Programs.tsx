import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Award, Check, MapPin, PlayCircle, Smartphone, Target } from 'lucide-react';
import aboutImage from '@/assets/fotos atuais maju/IMG_7212.webp';
import appMockup from '@/assets/imagens_site/app5_no_bg_clean.webp';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import SkipToContent from '@/components/SkipToContent';
import PageBreadcrumb, { homeCrumb } from '@/components/PageBreadcrumb';
import WhatsAppIcon from '@/components/icons/WhatsApp';
import { PROGRAMS_FAQ } from '@/data/programsFaq.mjs';
import {
  getProgramCatalogItems,
  type CatalogItem,
  type ProgramLevel,
} from '@/data/catalog';
import { PATHS, PROGRAMS_SEO_DESCRIPTION, PROGRAMS_SEO_TITLE } from '@/config/site';
import { titleWithBrand } from '@/lib/seo';
import { buildProgramsIndexJsonLd } from '@/lib/schema';
import { formatPrice } from '@/lib/products';
import { getCatalogItemPath } from '@/lib/slugs';
import { getConsent, subscribeConsent } from '@/lib/consent';
import {
  PROGRAMS_HELP_WHATSAPP_MESSAGE,
  serviceWhatsAppUrl,
  trackInternalCta,
  trackServiceLead,
  type CtaPlacement,
} from '@/lib/serviceLead';

const heroImage = '/hero.webp';
const PAGE = 'programas' as const;
const whatsappHref = serviceWhatsAppUrl('programa_pronto', PROGRAMS_HELP_WHATSAPP_MESSAGE);

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.majunitygo.app&pcampaignid=web_share';
const APP_STORE_URL = 'https://apps.apple.com/br/app/majunity-go/id6749276894';

const SHOWCASE_ORDER = [
  'hipertrofia_feminina',
  'hipertrofia_feminina_quadriceps',
  'hipertrofia_feminina_superiores',
  'hipertrofia_feminina_intermediario',
  'start_inicial',
  'lipedema',
  'lipedema_intermediario',
  'lipedema_avancado',
  'abdominal_slim',
  'definicao_feminina',
] as const;

type ObjectiveId = 'hipertrofia' | 'inferiores' | 'definicao' | 'inicio' | 'especiais';

const OBJECTIVES: ReadonlyArray<{
  id: ObjectiveId;
  label: string;
  text: string;
  productIds: readonly string[];
}> = [
  {
    id: 'hipertrofia',
    label: 'Hipertrofia feminina',
    text: 'Programas para ganho de massa, com focos e níveis diferentes.',
    productIds: [
      'hipertrofia_feminina',
      'hipertrofia_feminina_quadriceps',
      'hipertrofia_feminina_superiores',
      'hipertrofia_feminina_intermediario',
    ],
  },
  {
    id: 'inferiores',
    label: 'Desenvolvimento de glúteos e membros inferiores',
    text: 'Ênfase em glúteos ou quadríceps, dentro da hipertrofia feminina.',
    productIds: ['hipertrofia_feminina', 'hipertrofia_feminina_quadriceps'],
  },
  {
    id: 'definicao',
    label: 'Emagrecimento e definição muscular',
    text: 'Planejamento com força e cardio, publicado como definição feminina.',
    productIds: ['definicao_feminina'],
  },
  {
    id: 'inicio',
    label: 'Início e retomada dos treinos',
    text: 'Para construir base, técnica e constância.',
    productIds: ['start_inicial'],
  },
  {
    id: 'especiais',
    label: 'Programas especiais',
    text: 'Lipedema, com foco em movimento e força, e fortalecimento de core.',
    productIds: ['lipedema', 'lipedema_intermediario', 'lipedema_avancado', 'abdominal_slim'],
  },
];

const LEVELS: readonly ProgramLevel[] = ['Iniciante', 'Intermediário', 'Avançado'];

const LOCATION_ORDER = ['Academia', 'Academia ou casa', 'Casa'] as const;
const FREQUENCY_ORDER = [
  '3 a 4 treinos',
  '4 treinos',
  '4 a 5 treinos',
  '5 treinos',
  'Treinos diários',
] as const;

const benefits = [
  { icon: Award, label: 'Desenvolvidos por uma profissional de Educação Física.' },
  { icon: Target, label: 'Programas para diferentes objetivos e níveis.' },
  { icon: Smartphone, label: 'Aplicativo próprio de treinamento.' },
  { icon: PlayCircle, label: 'Vídeos demonstrativos dos exercícios.' },
  { icon: MapPin, label: 'Flexibilidade para treinar de onde estiver.' },
];

const phases = [
  {
    title: 'Iniciante',
    text: 'Para quem está começando ou retomando os treinos e deseja desenvolver uma base sólida, aprender os exercícios e criar constância.',
  },
  {
    title: 'Intermediário',
    text: 'Para quem já possui experiência com musculação e deseja seguir um treinamento mais estruturado.',
  },
  {
    title: 'Avançado',
    text: 'Para quem possui experiência consistente e busca estratégias de treinamento compatíveis com um nível mais elevado de prática.',
  },
];

const appFeatures = [
  {
    title: 'Vídeos demonstrativos',
    text: 'Visualize a execução dos exercícios sempre que necessário.',
  },
  {
    title: 'Treinos organizados',
    text: 'Acesse as sessões previstas no planejamento do programa.',
  },
  {
    title: 'Séries e repetições',
    text: 'Consulte todas as informações de cada exercício em um único lugar.',
  },
  {
    title: 'Intervalos de descanso',
    text: 'Acompanhe os tempos de recuperação definidos no treinamento.',
  },
  {
    title: 'Registro de cargas',
    text: 'Registre as cargas utilizadas e acompanhe seu desenvolvimento.',
  },
  {
    title: 'Acesso pelo celular',
    text: 'Tenha seu programa disponível de maneira prática durante os treinos.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Encontre seu programa',
    text: 'Escolha de acordo com seu objetivo e nível de experiência.',
  },
  {
    number: '02',
    title: 'Realize sua compra',
    text: 'Adquira seu programa através do site.',
  },
  {
    number: '03',
    title: 'Acesse o Majunity GO',
    text: 'Após a liberação, encontre seu treinamento organizado dentro do aplicativo.',
  },
  {
    number: '04',
    title: 'Comece sua evolução',
    text: 'Siga as sessões, consulte os vídeos e registre suas cargas durante o programa.',
  },
];

const differentials = [
  'Planejamento profissional.',
  'Seleção estratégica de exercícios.',
  'Organização das sessões.',
  'Treinamento estruturado por objetivo.',
  'Diferentes níveis de experiência.',
  'Tecnologia própria.',
  'Praticidade durante os treinos.',
];

const primaryBtn =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#B84F3E] px-6 py-3 text-center text-[0.95rem] font-semibold text-white shadow-[0_10px_30px_rgba(184,79,62,0.18)] transition-colors hover:bg-[#A64536] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

const secondaryBtn =
  'inline-flex min-h-12 items-center justify-center rounded-xl border border-[#171717]/15 bg-white px-6 py-3 text-center text-[0.95rem] font-medium text-[#171717] transition-colors hover:border-[#B84F3E]/40 hover:text-[#B84F3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

const secondaryOnNavy =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-[0.95rem] font-medium text-white transition-colors hover:border-[#C15847] hover:text-[#C15847] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#182033]';

function programName(item: CatalogItem): string {
  return item.subtitle ? `${item.title} — ${item.subtitle}` : item.title;
}

function levelsOf(item: CatalogItem): ProgramLevel[] {
  const category = item.category ?? '';
  const named = LEVELS.filter((level) => category.includes(level));
  return named.length > 0 ? [...named] : [item.level];
}

function sortPrograms(items: CatalogItem[]): CatalogItem[] {
  return [...items].sort((a, b) => {
    const ai = SHOWCASE_ORDER.indexOf(a.productId as (typeof SHOWCASE_ORDER)[number]);
    const bi = SHOWCASE_ORDER.indexOf(b.productId as (typeof SHOWCASE_ORDER)[number]);
    return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
  });
}

function matchesObjective(item: CatalogItem, objective: ObjectiveId): boolean {
  return OBJECTIVES.find((entry) => entry.id === objective)?.productIds.includes(item.productId) ?? false;
}

function trackWhatsApp(position: CtaPlacement) {
  trackServiceLead('programa_pronto', { page: PAGE, cta_position: position });
}

function WhatsAppLink({
  position,
  className,
  children,
}: {
  position: CtaPlacement;
  className: string;
  children: ReactNode;
}) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(position)}
      className={className}
    >
      {children}
    </a>
  );
}

function MobileCatalogLink() {
  const [bannerOpen, setBannerOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setBannerOpen(getConsent() === null);
    return subscribeConsent((choice) => setBannerOpen(choice === null));
  }, []);

  useEffect(() => {
    const title = document.getElementById('programas-page-title');
    const vitrine = document.getElementById('vitrine');
    const update = () => {
      if (!title) return;
      const titlePast = title.getBoundingClientRect().bottom < 80;
      const rect = vitrine?.getBoundingClientRect();
      const vitrineOnScreen = rect
        ? rect.top < window.innerHeight - 96 && rect.bottom > 180
        : false;
      setShow(titlePast && !vitrineOnScreen);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <a
      href="#vitrine"
      aria-hidden={!show || undefined}
      tabIndex={show ? undefined : -1}
      className={`fixed right-4 z-40 inline-flex min-h-12 items-center rounded-full bg-[#B84F3E] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(23,23,23,0.18)] transition-opacity md:hidden ${
        show ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${bannerOpen ? 'bottom-44' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'}`}
    >
      Encontrar meu programa
    </a>
  );
}

function ProgramShowcaseCard({ item }: { item: CatalogItem }) {
  const name = programName(item);
  const path = getCatalogItemPath(item);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#EBE3DE] bg-white">
      <Link to={path} className="flex h-full flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2">
        <img
          src={item.image}
          alt={`Capa do programa ${name}`}
          width={480}
          height={640}
          loading="lazy"
          decoding="async"
          className="aspect-[3/4] w-full object-cover"
        />
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-bold leading-tight text-[#171717]">{item.title}</h3>
          {item.subtitle ? (
            <p className="mt-1 text-sm text-[#6F6A68]">{item.subtitle}</p>
          ) : null}
          {item.objective ? (
            <p className="mt-3 text-sm leading-relaxed text-[#343131]">{item.objective}</p>
          ) : null}
          <dl className="mt-4 space-y-1 text-sm text-[#6F6A68]">
            <div>
              <dt className="sr-only">Nível</dt>
              <dd>{item.detailLevel ?? item.level}</dd>
            </div>
            <div>
              <dt className="sr-only">Duração</dt>
              <dd>{item.duration}</dd>
            </div>
            {item.location ? (
              <div>
                <dt className="sr-only">Local de treinamento</dt>
                <dd>{item.location}</dd>
              </div>
            ) : null}
          </dl>
          <p className="mt-4 font-display text-2xl font-bold text-[#171717]">{formatPrice(item.priceCents)}</p>
          {item.priceHint ? <p className="mt-0.5 text-xs text-[#6F6A68]">{item.priceHint}</p> : null}
          <span className={`${secondaryBtn} mt-5 w-full`}>Conhecer programa</span>
        </div>
      </Link>
    </article>
  );
}

const Programs = () => {
  const programs = useMemo(() => sortPrograms(getProgramCatalogItems()), []);
  const [objective, setObjective] = useState<ObjectiveId | 'todos'>('todos');
  const [level, setLevel] = useState<ProgramLevel | 'todos'>('todos');
  const [location, setLocation] = useState<string>('todos');
  const [frequency, setFrequency] = useState<string>('todos');
  const [guideObjective, setGuideObjective] = useState<ObjectiveId | ''>('');
  const [guideLevel, setGuideLevel] = useState<ProgramLevel | ''>('');

  const objectives = OBJECTIVES.filter((entry) =>
    programs.some((item) => entry.productIds.includes(item.productId)),
  );
  const locations = LOCATION_ORDER.filter((value) => programs.some((item) => item.location === value));
  const frequencies = FREQUENCY_ORDER.filter((value) =>
    programs.some((item) => item.workoutsPerWeek === value),
  );
  const availableLevels = LEVELS.filter((value) =>
    programs.some((item) => levelsOf(item).includes(value)),
  );

  const visiblePrograms = programs.filter((item) => {
    if (objective !== 'todos' && !matchesObjective(item, objective)) return false;
    if (level !== 'todos' && !levelsOf(item).includes(level)) return false;
    if (location !== 'todos' && item.location !== location) return false;
    if (frequency !== 'todos' && item.workoutsPerWeek !== frequency) return false;
    return true;
  });

  const filtersActive =
    objective !== 'todos' || level !== 'todos' || location !== 'todos' || frequency !== 'todos';
  const durations = [...new Set(programs.map((item) => item.duration))];
  const accessPeriods = [
    ...new Set(programs.map((item) => item.accessPeriod).filter((value): value is string => Boolean(value))),
  ];

  const guideMatches = programs.filter((item) => {
    if (guideObjective && !matchesObjective(item, guideObjective)) return false;
    if (guideLevel && !levelsOf(item).includes(guideLevel)) return false;
    return Boolean(guideObjective || guideLevel);
  });

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={titleWithBrand(PROGRAMS_SEO_TITLE)}
        description={PROGRAMS_SEO_DESCRIPTION}
        path={PATHS.programs}
        ogImageAlt="Maju Santos — programas de treinamento feminino"
        jsonLd={buildProgramsIndexJsonLd(programs)}
      />
      <SkipToContent />
      <Header />

      <main id="main-content">
        <section
          className="relative isolate min-h-[calc(100svh-64px)] overflow-hidden bg-[#F5F0ED] pt-16 md:min-h-[720px] md:pt-0"
          aria-labelledby="programas-page-title"
        >
          <div className="relative z-0 h-[min(42vh,320px)] w-full overflow-hidden md:absolute md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[58%] lg:w-[55%]">
            <img
              src={heroImage}
              alt="Maju Santos, personal trainer, em retrato profissional de estúdio"
              fetchPriority="high"
              decoding="async"
              width={1200}
              height={1600}
              className="absolute inset-0 h-full w-full object-cover object-[70%_0%] md:object-[62%_28%]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F5F0ED] to-transparent md:hidden"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#F5F0ED] to-transparent md:block lg:w-36"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-start px-5 pb-8 pt-5 sm:px-8 sm:pb-10 md:min-h-[720px] md:justify-center md:px-8 md:pb-16 md:pt-28 lg:px-10">
            <div className="w-full max-w-[480px] pb-[env(safe-area-inset-bottom)]">
              <PageBreadcrumb className="mb-4" items={[homeCrumb, { label: 'Programas' }]} />
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#182033]/80 sm:mb-4 sm:text-xs sm:tracking-[0.38em]">
                Majunity Programs | By Maju Santos
              </p>
              <h1
                id="programas-page-title"
                className="font-display text-[2.125rem] font-bold leading-[1.05] tracking-[-0.025em] text-[#171717] sm:text-5xl md:text-[3.15rem] md:leading-[1.02]"
              >
                Programas de treinamento feminino
              </h1>
              <p className="mt-4 font-display text-xl leading-snug text-[#171717] sm:mt-6 sm:text-2xl">
                Seu objetivo merece um treino com estratégia.
              </p>
              <div className="mt-4 max-w-[420px] space-y-3 text-[0.95rem] leading-relaxed text-[#343131] sm:text-base">
                <p>
                  Desenvolvi programas de treinamento para mulheres que desejam evoluir com mais
                  direção, autonomia e confiança.
                </p>
                <p>
                  Cada programa é estruturado de acordo com objetivos específicos e diferentes níveis
                  de experiência, reunindo minha metodologia e experiência profissional em um
                  planejamento organizado para você seguir pelo Majunity GO.
                </p>
                <p>
                  Escolha seu objetivo, encontre o programa que combina com o seu momento e comece a
                  construir sua evolução.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <a href="#vitrine" className={primaryBtn}>
                  Encontre seu programa
                </a>
                <a href="#app" className={secondaryBtn}>
                  Conheça o Majunity GO
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#EBE3DE] bg-white" aria-label="Benefícios dos programas">
          <ul className="mx-auto grid max-w-6xl gap-4 px-5 py-6 sm:grid-cols-2 sm:px-8 lg:grid-cols-5">
            {benefits.map((benefit) => (
              <li key={benefit.label} className="flex items-start gap-3">
                <benefit.icon className="mt-0.5 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
                <p className="text-sm leading-snug text-[#343131]">{benefit.label}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-16" aria-labelledby="objetivo-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="objetivo-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Qual é o seu objetivo?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#343131]">
              Estes programas são autorais e seguidos com autonomia. A personalização e o
              acompanhamento individual continuam na Consultoria VIP.
            </p>
            <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {objectives.map((entry) => (
                <li key={entry.id}>
                  <a
                    href="#vitrine"
                    onClick={() => setObjective(entry.id)}
                    className="flex h-full flex-col rounded-2xl border border-[#EBE3DE] bg-white p-5 transition-colors hover:border-[#C15847]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E]"
                  >
                    <span className="font-display text-lg font-bold text-[#171717]">{entry.label}</span>
                    <span className="mt-2 text-sm leading-relaxed text-[#343131]">{entry.text}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#6F6A68]">
              Os programas de lipedema são de movimento, força e qualidade de vida. Eles não prometem
              tratamento, cura ou redução de sintomas, e não substituem acompanhamento de saúde.
            </p>
          </div>
        </section>

        <section
          id="vitrine"
          className="scroll-mt-24 bg-white py-14 md:py-16"
          aria-labelledby="vitrine-title"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="vitrine-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Encontre o programa ideal para o seu momento
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#343131]">
              Compare objetivo, nível, duração e local. Os valores e as condições são os mesmos das
              páginas de cada programa.
            </p>

            <div className="mt-8 space-y-4">
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#743B38]">
                  Objetivo
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  <FilterChip pressed={objective === 'todos'} onClick={() => setObjective('todos')}>
                    Todos
                  </FilterChip>
                  {objectives.map((entry) => (
                    <FilterChip
                      key={entry.id}
                      pressed={objective === entry.id}
                      onClick={() => setObjective(entry.id)}
                    >
                      {entry.label}
                    </FilterChip>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#743B38]">
                  Nível de experiência
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  <FilterChip pressed={level === 'todos'} onClick={() => setLevel('todos')}>
                    Todos
                  </FilterChip>
                  {availableLevels.map((entry) => (
                    <FilterChip key={entry} pressed={level === entry} onClick={() => setLevel(entry)}>
                      {entry}
                    </FilterChip>
                  ))}
                </div>
              </fieldset>
              {locations.length > 1 ? (
                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#743B38]">
                    Local de treino
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <FilterChip pressed={location === 'todos'} onClick={() => setLocation('todos')}>
                      Todos
                    </FilterChip>
                    {locations.map((entry) => (
                      <FilterChip
                        key={entry}
                        pressed={location === entry}
                        onClick={() => setLocation(entry)}
                      >
                        {entry}
                      </FilterChip>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              {frequencies.length > 1 ? (
                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#743B38]">
                    Frequência semanal
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <FilterChip pressed={frequency === 'todos'} onClick={() => setFrequency('todos')}>
                      Todas
                    </FilterChip>
                    {frequencies.map((entry) => (
                      <FilterChip
                        key={entry}
                        pressed={frequency === entry}
                        onClick={() => setFrequency(entry)}
                      >
                        {entry}
                      </FilterChip>
                    ))}
                  </div>
                </fieldset>
              ) : null}
              {filtersActive ? (
                <button
                  type="button"
                  onClick={() => {
                    setObjective('todos');
                    setLevel('todos');
                    setLocation('todos');
                    setFrequency('todos');
                  }}
                  className="text-sm font-medium text-[#C15847] underline-offset-2 hover:underline"
                >
                  Limpar filtros
                </button>
              ) : null}
            </div>

            {visiblePrograms.length > 0 ? (
              <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {visiblePrograms.map((item) => (
                  <li key={item.id} className="h-full">
                    <ProgramShowcaseCard item={item} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-8 rounded-2xl border border-[#EBE3DE] bg-[#F5F0ED] px-5 py-6 text-sm leading-relaxed text-[#343131]">
                Nenhum programa publicado combina com esses filtros. Limpe a seleção para ver o
                catálogo completo.
              </p>
            )}
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-16" aria-labelledby="fases-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="fases-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Existe um programa para cada fase da sua evolução
            </h2>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {phases.map((phase) => (
                <li key={phase.title} className="rounded-2xl border border-[#EBE3DE] bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-[#171717]">{phase.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343131] md:text-base">{phase.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#6F6A68]">
              Os níveis organizam o catálogo. Eles não são um critério rígido de classificação nem
              uma avaliação da sua condição física.
            </p>
            <WhatsAppLink position="ajuda_escolha" className={`${primaryBtn} mt-6`}>
              <WhatsAppIcon size={18} />
              Preciso de ajuda para escolher
            </WhatsAppLink>

            <div className="mt-10 rounded-2xl border border-[#EBE3DE] bg-white p-5 md:p-6">
              <h3 className="font-display text-xl font-bold text-[#171717]">
                Veja os programas do catálogo
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#343131]">
                Escolha um objetivo e um nível para ver o que está publicado. Este seletor não é uma
                avaliação física nem uma prescrição individualizada.
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-[#171717]">
                  Objetivo
                  <select
                    value={guideObjective}
                    onChange={(event) => setGuideObjective(event.target.value as ObjectiveId | '')}
                    className="mt-2 w-full rounded-xl border border-[#EBE3DE] bg-[#F5F0ED] px-3 py-3 text-sm font-normal text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E]"
                  >
                    <option value="">Escolha um objetivo</option>
                    {objectives.map((entry) => (
                      <option key={entry.id} value={entry.id}>
                        {entry.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-medium text-[#171717]">
                  Nível de experiência
                  <select
                    value={guideLevel}
                    onChange={(event) => setGuideLevel(event.target.value as ProgramLevel | '')}
                    className="mt-2 w-full rounded-xl border border-[#EBE3DE] bg-[#F5F0ED] px-3 py-3 text-sm font-normal text-[#171717] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E]"
                  >
                    <option value="">Escolha um nível</option>
                    {availableLevels.map((entry) => (
                      <option key={entry} value={entry}>
                        {entry}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {guideObjective || guideLevel ? (
                guideMatches.length > 0 ? (
                  <ul className="mt-5 space-y-2">
                    {guideMatches.map((item) => (
                      <li key={`guia-${item.id}`}>
                        <Link
                          to={getCatalogItemPath(item)}
                          className="flex flex-col rounded-xl border border-[#EBE3DE] px-4 py-3 transition-colors hover:border-[#C15847]/40"
                        >
                          <span className="font-semibold text-[#171717]">{programName(item)}</span>
                          <span className="mt-1 text-sm text-[#6F6A68]">
                            {[item.detailLevel ?? item.level, item.objective].filter(Boolean).join(' · ')}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-5 text-sm leading-relaxed text-[#343131]">
                    Nenhum programa publicado combina com essa combinação. Ajuste a seleção ou fale
                    comigo para eu te orientar.
                  </p>
                )
              ) : null}
            </div>
          </div>
        </section>

        <section id="app" className="scroll-mt-24 bg-white py-14 md:py-16" aria-labelledby="app-title">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
            <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <img
                src={appMockup}
                alt="Dois celulares com o Majunity GO: vídeo de um exercício e a lista da rotina de treino"
                width={840}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">
                Tecnologia aplicada ao treinamento
              </p>
              <h2
                id="app-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Todo o seu treinamento na palma da mão
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>
                  Seus programas são disponibilizados diretamente no Majunity GO, nosso aplicativo
                  próprio de treinamento.
                </p>
                <p>
                  Desenvolvemos uma experiência para que você tenha todas as informações necessárias
                  para organizar suas sessões, acompanhar os exercícios e registrar sua evolução de
                  forma prática.
                </p>
                <p>O acesso ao programa no Majunity GO está incluso na compra.</p>
              </div>
              <ul className="mt-6 space-y-4">
                {appFeatures.map((feature) => (
                  <li key={feature.title} className="flex gap-3">
                    <Smartphone className="mt-1 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-[#343131] md:text-base">
                      <span className="font-semibold text-[#171717]">{feature.title}. </span>
                      {feature.text}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-[#6F6A68]">
                Baixe o Majunity GO na{' '}
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#171717] underline-offset-2 hover:text-[#C15847] hover:underline"
                >
                  App Store
                </a>{' '}
                ou na{' '}
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#171717] underline-offset-2 hover:text-[#C15847] hover:underline"
                >
                  Google Play
                </a>
                .
              </p>
              <a href="#vitrine" className={`${primaryBtn} mt-6`}>
                Encontre seu programa
              </a>
            </div>
          </div>
        </section>

        <section
          id="como-funciona"
          className="scroll-mt-24 bg-[#F5F0ED] py-14 md:py-16"
          aria-labelledby="como-funciona-title"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="como-funciona-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Do seu objetivo ao primeiro treino
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <li key={step.number} className="rounded-2xl border border-[#EBE3DE] bg-white p-5">
                  <p className="font-display text-2xl font-bold text-[#C15847]">{step.number}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#171717]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343131]">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-[#6F6A68]">
              Cada compra libera um programa, após a confirmação do pagamento, na conta do e-mail
              usado no pedido. A duração do treinamento
              {durations.length === 1 ? ` publicada neste catálogo é de ${durations[0]}.` : ' é a publicada em cada programa.'}{' '}
              {accessPeriods.length === 1
                ? `O acesso ao conteúdo no Majunity GO informado nos programas é ${accessPeriods[0].toLowerCase()}.`
                : 'O prazo de acesso ao Majunity GO é o informado em cada programa.'}{' '}
              Duração do treinamento e prazo de acesso são informações diferentes.
            </p>
          </div>
        </section>

        <section className="bg-white py-14 md:py-16" aria-labelledby="diferenciais-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="diferenciais-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Muito mais do que uma sequência de exercícios
            </h2>
            <div className="mt-4 max-w-2xl space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
              <p>Cada programa reúne uma estratégia de treinamento desenvolvida para um objetivo específico.</p>
              <p>
                Minha experiência acompanhando mulheres com diferentes rotinas e níveis de treinamento
                permitiu criar programas que organizam o processo e ajudam você a treinar com mais
                clareza e autonomia.
              </p>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {differentials.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#171717]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="sobre" className="scroll-mt-24 bg-[#F5F0ED] py-14 md:py-16" aria-labelledby="sobre-title">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={aboutImage}
                alt="Maju Santos, personal trainer graduada em Educação Física"
                width={800}
                height={1000}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div>
              <h2
                id="sobre-title"
                className="font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Conheça quem desenvolve seus treinos
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>Prazer, eu sou a Maju Santos!</p>
                <p>
                  Sou personal trainer graduada em Educação Física e, há mais de 6 anos, ajudo mulheres
                  a evoluírem através do treinamento.
                </p>
                <p>
                  Ao longo da minha trajetória, já acompanhei mais de 500 alunas com diferentes
                  objetivos, níveis de experiência e rotinas.
                </p>
                <p>
                  Foi a partir dessa experiência que desenvolvi os programas Majunity, com o propósito
                  de tornar o treinamento profissional mais acessível, organizado e prático para
                  mulheres de diferentes lugares do mundo.
                </p>
                <p>
                  Meu objetivo é ajudar você a treinar com estratégia e autonomia, respeitando seu
                  momento e construindo uma rotina sustentável.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 md:py-16" aria-labelledby="modalidades-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="modalidades-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Escolha a melhor forma de treinar comigo
            </h2>
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              <article className="flex flex-col rounded-2xl border border-[#C15847] bg-white p-6 shadow-[0_16px_40px_rgba(184,79,62,0.12)]">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15847]">
                  Nesta página
                </p>
                <h3 className="mt-3 font-display text-xl font-bold text-[#171717]">
                  Programas de Treinamento Majunity
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#343131] md:text-base">
                  Para quem busca autonomia, praticidade e um planejamento profissional estruturado
                  por objetivo e nível.
                </p>
                <a href="#vitrine" className={`${primaryBtn} mt-6`}>
                  Encontrar meu programa
                </a>
              </article>
              <article className="flex flex-col rounded-2xl border border-[#EBE3DE] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#171717]">Consultoria VIP</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#343131] md:text-base">
                  Para quem deseja um treinamento desenvolvido individualmente, com suporte
                  profissional e ajustes conforme sua evolução.
                </p>
                <Link
                  to={PATHS.consulting}
                  onClick={() => trackInternalCta('consultoria_online', 'outros_servicos', PAGE)}
                  className={`${secondaryBtn} mt-6`}
                >
                  Conhecer a consultoria
                </Link>
              </article>
              <article className="flex flex-col rounded-2xl border border-[#EBE3DE] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#171717]">
                  Personal Trainer presencial
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#343131] md:text-base">
                  Para quem deseja acompanhamento individual durante os treinos em Marília/SP.
                </p>
                <Link
                  to={PATHS.personal}
                  onClick={() => trackInternalCta('personal_presencial', 'outros_servicos', PAGE)}
                  className={`${secondaryBtn} mt-6`}
                >
                  Conhecer o atendimento presencial
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-24 border-t border-[#EBE3DE] bg-white py-14 md:py-16" aria-labelledby="duvidas-title">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Dúvidas</p>
            <h2
              id="duvidas-title"
              className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Perguntas frequentes
            </h2>
            <div className="mt-8 divide-y divide-[#EBE3DE] border-y border-[#EBE3DE]">
              {PROGRAMS_FAQ.map((item) => (
                <details key={item.q} className="group">
                  <summary className="cursor-pointer list-none py-4 marker:content-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start justify-between gap-4">
                      <h3 className="text-base font-semibold text-[#171717] md:text-lg">{item.q}</h3>
                      <span aria-hidden="true" className="text-xl leading-none text-[#C15847] group-open:rotate-45">
                        +
                      </span>
                    </span>
                  </summary>
                  <p className="pb-4 text-sm leading-relaxed text-[#343131] md:text-base">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#182033] py-14 text-white md:py-20" aria-labelledby="cta-final-title">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2
              id="cta-final-title"
              className="font-display text-[1.75rem] font-bold leading-tight md:text-4xl"
            >
              Encontre seu próximo passo
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-white/75 md:text-lg">
              <p>Não importa se você está começando, retomando os treinos ou buscando novos desafios.</p>
              <p>Existe um programa pensado para diferentes fases da sua evolução.</p>
              <p>Escolha seu objetivo e comece a treinar com estratégia, praticidade e autonomia.</p>
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#vitrine" className={primaryBtn}>
                Encontrar meu programa
              </a>
              <WhatsAppLink position="cta_final" className={secondaryOnNavy}>
                <WhatsAppIcon size={18} />
                Me ajude a escolher
              </WhatsAppLink>
            </div>
            <p className="mt-4 flex justify-center">
              <WhatsAppLink
                position="cta_final"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:text-[#C15847] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon size={22} />
                <span className="sr-only">WhatsApp</span>
              </WhatsAppLink>
            </p>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCatalogLink />
    </div>
  );
};

function FilterChip({
  pressed,
  onClick,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={onClick}
      className={`rounded-full border px-3 py-2 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] ${
        pressed
          ? 'border-[#C15847] bg-[#C15847] text-white'
          : 'border-[#EBE3DE] bg-[#F5F0ED] text-[#171717] hover:border-[#C15847]/40'
      }`}
    >
      {children}
    </button>
  );
}

export default Programs;
