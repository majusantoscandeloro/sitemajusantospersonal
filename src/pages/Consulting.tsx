import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Smartphone } from 'lucide-react';
import aboutImage from '@/assets/fotos atuais maju/IMG_7212.webp';
import appMockup from '@/assets/imagens_site/app5_no_bg_clean.webp';
import resultado from '@/assets/resultados/resultado.jpg';
import resultado1 from '@/assets/resultados/resultado1.jpg';
import resultado2 from '@/assets/resultados/resultado2.jpg';
import resultado3 from '@/assets/resultados/resultado3.jpg';
import resultado4 from '@/assets/resultados/resultado4.jpg';
import resultado5 from '@/assets/resultados/resultado5.jpg';
import resultado6 from '@/assets/resultados/resultado6.jpg';
import resultado7 from '@/assets/resultados/resultado7.jpg';
import resultado8 from '@/assets/resultados/resultado8.jpg';
import resultado9 from '@/assets/resultados/resultado9.jpg';
import resultado10 from '@/assets/resultados/resultado10.jpg';
import resultado11 from '@/assets/resultados/resultado11.jpg';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import SkipToContent from '@/components/SkipToContent';
import PageBreadcrumb, { homeCrumb } from '@/components/PageBreadcrumb';
import ProgramDetailsModal from '@/components/ProgramDetailsModal';
import WhatsAppIcon from '@/components/icons/WhatsApp';
import {
  CONSULTING_SEO_DESCRIPTION,
  CONSULTING_SEO_TITLE,
  CREF_NUMBER,
  PATHS,
  consultingPreCadastroPath,
} from '@/config/site';
import { getConsultingCatalogItems, type CatalogItem } from '@/data/catalog';
import { CONSULTING_FAQ } from '@/data/consultingFaq.mjs';
import { programDetails } from '@/data/programDetails';
import { preCadastroPlanFromProductId } from '@/lib/preCadastroPlan';
import { titleWithBrand } from '@/lib/seo';
import { buildConsultingServiceJsonLd } from '@/lib/schema';
import { formatPrice } from '@/lib/products';
import { getConsent, subscribeConsent } from '@/lib/consent';
import {
  CONSULTING_LANDING_WHATSAPP_MESSAGE,
  serviceWhatsAppUrl,
  trackInternalCta,
  trackPreCadastroClick,
  trackServiceLead,
  type CtaPlacement,
} from '@/lib/serviceLead';

const heroImage = '/hero.webp';
const PAGE = 'consultoria_online' as const;
const whatsappHref = serviceWhatsAppUrl('consultoria_online', CONSULTING_LANDING_WHATSAPP_MESSAGE);

/** Mesmas lojas já publicadas na área do aluno. */
const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.majunitygo.app&pcampaignid=web_share';
const APP_STORE_URL = 'https://apps.apple.com/br/app/majunity-go/id6749276894';

/**
 * Funcionalidades já descritas no site e visíveis no mockup público do Majunity GO.
 * A captura da área do aluno tem marcação e mostra menus como Avaliações, Progresso,
 * Mensagens e Histórico. Esses itens ficam de fora até haver confirmação de que
 * existem na Consultoria VIP e capturas limpas para publicar.
 */
const appFeatures = [
  {
    title: 'Treinamento individualizado',
    text: 'Acesse o planejamento organizado por sessões.',
  },
  {
    title: 'Vídeos demonstrativos',
    text: 'Consulte o vídeo do exercício quando precisar relembrar a execução.',
  },
  {
    title: 'Séries e repetições',
    text: 'Veja quantas séries e repetições estão previstas em cada exercício.',
  },
  {
    title: 'Intervalos de descanso',
    text: 'Os tempos de recuperação definidos no planejamento ficam no aplicativo.',
  },
  {
    title: 'Registro de cargas',
    text: 'Registre as cargas utilizadas para acompanhar a evolução.',
  },
  {
    title: 'Instruções do treino',
    text: 'As observações do planejamento aparecem junto dos exercícios.',
  },
] as const;

const situations = [
  'Já treina, mas sente que poderia evoluir mais.',
  'Tem dúvidas sobre quais exercícios fazer.',
  'Não sabe como organizar seu treinamento.',
  'Quer voltar a treinar, mas não sabe por onde começar.',
  'Tem dificuldade em manter a constância.',
  'Quer ter mais confiança durante os exercícios.',
  'Sente falta de um acompanhamento próximo.',
  'Busca um treino que respeite sua rotina e seus objetivos.',
];

const differentials = [
  {
    title: 'Treinamento personalizado',
    text: 'Planejamento elaborado de acordo com seus objetivos, necessidades e nível de experiência.',
  },
  {
    title: 'Acompanhamento individual',
    text: 'Orientação profissional para que você tenha mais clareza sobre o seu treinamento.',
  },
  {
    title: 'Análise da execução',
    text: 'Você pode enviar vídeos dos exercícios para receber orientação sobre a execução.',
  },
  {
    title: 'Progressão do treinamento',
    text: 'O treino é ajustado de acordo com o seu desenvolvimento.',
  },
  {
    title: 'Flexibilidade',
    text: 'Treine nos horários compatíveis com a sua rotina.',
  },
  {
    title: 'Suporte profissional',
    text: 'Acompanhamento à distância para esclarecer dúvidas relacionadas ao treinamento.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Escolha seu plano',
    text: 'Selecione a duração de acompanhamento que melhor se encaixa no seu momento.',
  },
  {
    number: '02',
    title: 'Vamos conhecer você',
    text: 'Conte sobre sua rotina, seus objetivos, seu histórico de treinamento e suas necessidades.',
  },
  {
    number: '03',
    title: 'Receba seu planejamento',
    text: 'Seu treinamento é desenvolvido individualmente, a partir das informações que você compartilha.',
  },
  {
    number: '04',
    title: 'Acesse o Majunity GO',
    text: 'Encontre exercícios, vídeos, séries, repetições e as demais orientações no aplicativo.',
  },
  {
    number: '05',
    title: 'Evolua com acompanhamento',
    text: 'Conte com orientação profissional e ajustes no treinamento conforme a sua evolução.',
  },
];

const goals = [
  'Emagrecimento.',
  'Hipertrofia feminina.',
  'Desenvolvimento de glúteos e membros inferiores.',
  'Definição muscular.',
  'Força e condicionamento.',
  'Início e retorno à musculação.',
  'Saúde, constância e qualidade de vida.',
];

const stories = [
  resultado,
  resultado1,
  resultado2,
  resultado3,
  resultado4,
  resultado5,
  resultado6,
  resultado7,
  resultado8,
  resultado9,
  resultado10,
  resultado11,
];

const primaryBtn =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#B84F3E] px-6 py-3 text-center text-[0.95rem] font-semibold text-white shadow-[0_10px_30px_rgba(184,79,62,0.18)] transition-colors hover:bg-[#A64536] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

const secondaryBtn =
  'inline-flex min-h-12 items-center justify-center rounded-xl border border-[#171717]/15 bg-white px-6 py-3 text-center text-[0.95rem] font-medium text-[#171717] transition-colors hover:border-[#B84F3E]/40 hover:text-[#B84F3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

const secondaryOnNavy =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-[0.95rem] font-medium text-white transition-colors hover:border-[#C15847] hover:text-[#C15847] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#182033]';

function planMonths(duration: string | undefined): number {
  if (!duration) return 1;
  const match = duration.match(/(\d+)/);
  return match ? Number(match[1]) : 1;
}

function trackWhatsApp(position: CtaPlacement) {
  trackServiceLead('consultoria_online', { page: PAGE, cta_position: position });
}

function trackPlan(position: CtaPlacement) {
  trackInternalCta('planos', position, PAGE);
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

function MobilePlansLink() {
  const [bannerOpen, setBannerOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setBannerOpen(getConsent() === null);
    return subscribeConsent((choice) => setBannerOpen(choice === null));
  }, []);

  useEffect(() => {
    const title = document.getElementById('consultoria-page-title');
    const update = () => {
      if (!title) return;
      setShow(title.getBoundingClientRect().bottom < 80);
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
      href="#planos"
      onClick={() => trackPlan('fixo_mobile')}
      aria-hidden={!show || undefined}
      tabIndex={show ? undefined : -1}
      className={`fixed right-4 z-40 inline-flex min-h-12 items-center rounded-full bg-[#B84F3E] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(23,23,23,0.18)] transition-opacity md:hidden ${
        show ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${bannerOpen ? 'bottom-44' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'}`}
    >
      Ver planos
    </a>
  );
}

function PlanCard({
  plan,
  featured,
  monthlyCents,
  onDetails,
}: {
  plan: CatalogItem;
  featured: boolean;
  monthlyCents: number;
  onDetails: () => void;
}) {
  const months = planMonths(plan.duration);
  const perMonth = months > 1 ? formatPrice(Math.round(plan.priceCents / months)) : null;
  const baseline = months > 1 ? monthlyCents * months : 0;
  const savings = baseline > plan.priceCents ? baseline - plan.priceCents : 0;
  const planName = plan.subtitle ? `${plan.title} ${plan.subtitle}` : plan.title;

  return (
    <article
      className={`flex h-full flex-col rounded-2xl border bg-white p-6 ${
        featured
          ? 'border-[#C15847] shadow-[0_16px_40px_rgba(184,79,62,0.12)]'
          : 'border-[#EBE3DE]'
      }`}
    >
      {featured ? (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15847]">
          Mais tempo de acompanhamento
        </p>
      ) : (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#743B38]">
          Consultoria VIP
        </p>
      )}
      <h3 className="mt-3 font-display text-2xl font-bold text-[#171717]">{plan.subtitle ?? plan.title}</h3>
      <p className="mt-1 text-sm text-[#6F6A68]">{plan.duration}</p>
      <p className="mt-5 font-display text-4xl font-bold text-[#171717]">{formatPrice(plan.priceCents)}</p>
      {plan.priceHint ? <p className="mt-1 text-sm text-[#6F6A68]">{plan.priceHint}</p> : null}
      {plan.cardPaymentLabel ? (
        <p className="mt-1 text-sm text-[#343131]">ou {plan.cardPaymentLabel}</p>
      ) : null}
      {perMonth && savings > 0 ? (
        <div className="mt-4 rounded-xl bg-[#F5F0ED] px-4 py-3">
          <p className="text-sm font-semibold text-[#171717]">
            Economia de {formatPrice(savings)} em relação a {months} meses no plano mensal.
          </p>
          <p className="mt-1 text-sm leading-relaxed text-[#343131]">
            Equivale a {perMonth} por mês no valor à vista publicado.
          </p>
        </div>
      ) : null}
      <ul className="mt-6 flex-1 space-y-3">
        {(plan.features ?? []).map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-[#343131]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 space-y-2">
        <Link
          to={consultingPreCadastroPath(preCadastroPlanFromProductId(plan.productId))}
          onClick={() => {
            trackPlan('planos');
            trackPreCadastroClick({
              page: PAGE,
              cta_position: 'planos',
              plan: plan.productId,
              plan_name: planName,
            });
          }}
          className={`${primaryBtn} w-full`}
          aria-label={`Fazer pré-cadastro na ${planName}`}
        >
          Fazer pré-cadastro
        </Link>
        <button type="button" onClick={onDetails} className={`${secondaryBtn} w-full`}>
          Ver condições do plano
        </button>
      </div>
    </article>
  );
}

const Consulting = () => {
  const plans = getConsultingCatalogItems();
  const featuredId = plans.reduce<CatalogItem | undefined>((longest, plan) => {
    if (!longest) return plan;
    return planMonths(plan.duration) > planMonths(longest.duration) ? plan : longest;
  }, undefined)?.id;
  const [openPlanId, setOpenPlanId] = useState<string | null>(null);
  const monthlyCents =
    plans.find((plan) => planMonths(plan.duration) === 1)?.priceCents ?? plans[0]?.priceCents ?? 0;

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={titleWithBrand(CONSULTING_SEO_TITLE)}
        description={CONSULTING_SEO_DESCRIPTION}
        path={PATHS.consulting}
        ogImageAlt="Maju Santos, personal trainer da consultoria online para mulheres"
        jsonLd={buildConsultingServiceJsonLd(plans)}
      />
      <SkipToContent />
      <Header />

      <main id="main-content">
        <section
          className="relative isolate min-h-[calc(100svh-64px)] overflow-hidden bg-[#F5F0ED] pt-16 md:min-h-[720px] md:pt-0"
          aria-labelledby="consultoria-page-title"
        >
          <div className="relative z-0 h-[min(42vh,320px)] w-full overflow-hidden md:absolute md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[58%] lg:w-[55%]">
            <img
              src={heroImage}
              alt="Maju Santos, personal trainer, no retrato da consultoria online para mulheres"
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
              <PageBreadcrumb className="mb-4" items={[homeCrumb, { label: 'Consultoria Online' }]} />
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#182033]/80 sm:mb-4 sm:text-xs sm:tracking-[0.38em]">
                Consultoria VIP | Maju Santos
              </p>
              <h1
                id="consultoria-page-title"
                className="font-display text-[2.125rem] font-bold leading-[1.05] tracking-[-0.025em] text-[#171717] sm:text-5xl md:text-[3.15rem] md:leading-[1.02]"
              >
                Consultoria online com personal trainer para mulheres
              </h1>
              <p className="mt-4 font-display text-xl leading-snug text-[#171717] sm:mt-6 sm:text-2xl">
                Seu treino. Sua rotina. Minha orientação.
              </p>
              <div className="mt-4 max-w-[420px] space-y-3 text-[0.95rem] leading-relaxed text-[#343131] sm:text-base">
                <p>Você não precisa treinar sozinha, sem saber se está no caminho certo.</p>
                <p>
                  Com a minha Consultoria VIP, você recebe um treinamento individualizado, planejado
                  de acordo com seus objetivos, sua rotina e seu nível de experiência, com
                  acompanhamento profissional para evoluir com estratégia e confiança.
                </p>
                <p>Tudo isso diretamente pelo meu aplicativo, independentemente de onde você esteja.</p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Link
                  to={PATHS.consultingPreCadastro}
                  onClick={() =>
                    trackPreCadastroClick({
                      page: PAGE,
                      cta_position: 'hero',
                    })
                  }
                  className={primaryBtn}
                >
                  Fazer meu pré-cadastro
                </Link>
                <a href="#planos" onClick={() => trackPlan('hero')} className={secondaryBtn}>
                  Ver planos e valores
                </a>
                <a href="#resultados" className={secondaryBtn}>
                  Ver resultados das alunas
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#EBE3DE] bg-white" aria-label="Experiência profissional">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-6 px-5 py-7 sm:px-8 md:grid-cols-4 md:py-8">
            <div>
              <dt className="font-display text-2xl font-bold text-[#C15847] md:text-3xl">+500</dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">
                alunas acompanhadas na trajetória profissional
              </dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-[#C15847] md:text-3xl">+6 anos</dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">de experiência</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-[#171717] md:text-[1.65rem]">
                Educação Física
              </dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">graduada</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-[#171717] md:text-[1.65rem]">
                Brasil e exterior
              </dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">atendimento online</dd>
            </div>
          </dl>
        </section>

        <section className="bg-white py-14 md:py-20" aria-labelledby="identificacao-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="identificacao-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Você se identifica com alguma dessas situações?
            </h2>
            <ul className="mt-8 grid gap-3 md:grid-cols-2">
              {situations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-[#EBE3DE] bg-[#F5F0ED] px-4 py-4 text-sm leading-relaxed text-[#343131] md:text-base"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-[#343131] md:text-lg">
              Você não precisa descobrir tudo sozinha. Com um planejamento adequado e acompanhamento
              profissional, é possível construir uma rotina de treino com mais direção, autonomia e
              confiança.
            </p>
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-20" aria-labelledby="solucao-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="solucao-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Muito mais do que receber um treino
            </h2>
            <div className="mt-4 max-w-2xl space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
              <p>Na Consultoria VIP, cada treinamento é pensado individualmente.</p>
              <p>
                Eu considero seus objetivos, sua experiência, sua disponibilidade, sua rotina e os
                recursos que você possui para desenvolver uma estratégia de treinamento que faça
                sentido para você.
              </p>
              <p>
                Durante o acompanhamento, acompanho sua evolução e realizo os ajustes necessários
                para que seu treino continue alinhado ao seu momento.
              </p>
            </div>
            <div className="mt-10 max-w-2xl rounded-2xl border border-[#EBE3DE] bg-white p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold leading-tight text-[#171717]">
                E se sua rotina de treino mudar?
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#343131] md:text-lg">
                Imagine que você treinava quatro vezes por semana e agora só consegue ir três. Na
                consultoria, eu revejo a divisão dos treinos com você: o que faz sentido manter, o
                que precisa mudar e como organizar esses três dias para continuar trabalhando seu
                objetivo.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#6F6A68]">
                Esta situação é ilustrativa. Ela mostra como o acompanhamento se adapta quando a
                rotina muda.
              </p>
              <a
                href="#planos"
                onClick={() => trackPlan('exemplo_acompanhamento')}
                className={`${primaryBtn} mt-6`}
              >
                Escolher a duração do plano
              </a>
              <p className="mt-3 text-sm leading-relaxed text-[#343131]">
                Os planos são mensal, trimestral e semestral. Em cada um, o próximo passo é o
                pré-cadastro.
              </p>
            </div>
            <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {differentials.map((item) => (
                <li key={item.title} className="rounded-2xl border border-[#EBE3DE] bg-white p-5">
                  <h3 className="font-display text-xl font-bold text-[#171717]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343131] md:text-base">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="app" className="scroll-mt-24 bg-white py-14 md:py-20" aria-labelledby="app-title">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-14">
            <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <img
                src={appMockup}
                alt="Aplicativo próprio Majunity GO em dois celulares, com o vídeo de um exercício e a lista do treino personalizado"
                width={840}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-auto w-full object-contain"
              />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">
                Tecnologia e acompanhamento
              </p>
              <h2
                id="app-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Toda a sua consultoria na palma da mão
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>
                  Para tornar sua experiência ainda mais completa, desenvolvemos o Majunity GO,
                  nosso aplicativo próprio de treinamento.
                </p>
                <p>
                  Nele, você encontra seu planejamento individualizado, acompanha suas sessões,
                  consulta vídeos demonstrativos, registra suas cargas e tem acesso às informações
                  necessárias para executar seus treinos com mais organização e confiança.
                </p>
                <p>
                  Sem depender de fichas de papel ou precisar procurar informações sobre o treino em
                  diferentes lugares.
                </p>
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
              <a href="#planos" onClick={() => trackPlan('app')} className={`${primaryBtn} mt-6`}>
                Quero ter acesso à Consultoria VIP
              </a>
            </div>
          </div>
        </section>

        <section
          id="como-funciona"
          className="scroll-mt-24 bg-[#F5F0ED] py-14 md:py-20"
          aria-labelledby="como-funciona-title"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="como-funciona-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Da contratação ao seu primeiro treino
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {steps.map((step) => (
                <li key={step.number} className="rounded-2xl border border-[#EBE3DE] bg-white p-5">
                  <p className="font-display text-2xl font-bold text-[#C15847]">{step.number}</p>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#171717]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343131]">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-14 md:py-20" aria-labelledby="objetivos-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="objetivos-title"
              className="max-w-3xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Um planejamento pensado para aquilo que você deseja conquistar
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#343131] md:text-lg">
              O treino respeita a sua individualidade, o seu nível de experiência e a realidade da
              sua rotina. Não existe prazo prometido para um resultado físico.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {goals.map((goal) => (
                <li key={goal} className="flex items-start gap-3 text-base text-[#171717]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="resultados"
          className="scroll-mt-24 bg-[#F5F0ED] py-14 md:py-20"
          aria-labelledby="resultados-title"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Alunas</p>
            <h2
              id="resultados-title"
              className="mt-2 max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Resultados reais de mulheres reais
            </h2>
            <div className="mt-4 max-w-2xl space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
              <p>Cada mulher tem sua história, seus objetivos e sua rotina.</p>
              <p>
                Essas evoluções representam mulheres que escolheram investir em si mesmas,
                construindo resultados por meio de um treinamento estruturado, acompanhamento e
                constância.
              </p>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {stories.map((src, index) => (
                <li key={src} className="overflow-hidden rounded-xl">
                  <img
                    src={src}
                    alt={`Registro de evolução de aluna acompanhada pela personal trainer Maju Santos, foto ${index + 1}`}
                    width={450}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] h-full w-full object-cover"
                  />
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#6F6A68]">
              Os resultados são individuais e variam conforme rotina, constância e ponto de partida.
              As fotos fazem parte da trajetória de alunas que acompanhei e não representam apenas a
              consultoria online.
            </p>
            <a
              href="#planos"
              onClick={() => trackPlan('prova_social')}
              className={`${primaryBtn} mt-8`}
            >
              Quero construir minha própria evolução
            </a>
          </div>
        </section>

        <section id="sobre" className="scroll-mt-24 bg-white py-14 md:py-20" aria-labelledby="sobre-title">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl lg:mx-0 lg:max-w-none">
                <img
                  src={aboutImage}
                  alt="Maju Santos, personal trainer graduada em Educação Física, responsável pela consultoria online"
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <h2
                id="sobre-title"
                className="font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Quem estará com você nessa jornada?
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>Prazer, eu sou a Maju Santos!</p>
                <p>
                  Sou Maria Julia Candeloro dos Santos, personal trainer graduada em Educação Física
                  (CREF {CREF_NUMBER}). Há mais de 6 anos, ajudo mulheres a construírem uma rotina de
                  treinamento com mais confiança, estratégia e propósito.
                </p>
                <p>
                  Ao longo da minha trajetória, acompanhei mais de 500 alunas com diferentes
                  objetivos, experiências e realidades.
                </p>
                <p>
                  Acredito que um bom treinamento precisa ir além da estética. Ele precisa respeitar
                  sua individualidade, fazer sentido para a sua rotina e contribuir para uma evolução
                  sustentável.
                </p>
                <p>
                  Foi com esse propósito que desenvolvi minha Consultoria VIP: para oferecer um
                  acompanhamento personalizado e próximo, independentemente de onde você esteja.
                </p>
                <p>
                  Hoje, através do Majunity GO, consigo levar minha metodologia e meu acompanhamento
                  a mulheres de diferentes cidades e países.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="planos" className="scroll-mt-24 border-t border-[#EBE3DE] bg-white py-14 md:py-20" aria-labelledby="planos-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="planos-title"
              className="max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Escolha o acompanhamento ideal para você
            </h2>
            <div className="mt-4 max-w-2xl space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
              <p>
                O primeiro passo para evoluir é escolher investir em você. Conheça os planos da
                Consultoria VIP e encontre a duração que melhor se encaixa na sua rotina.
              </p>
              <p>
                O planejamento individual, o suporte e a análise de execução fazem parte dos planos.
                A diferença entre eles está na duração e no investimento. A contratação começa pelo
                pré-cadastro e não passa pelo carrinho dos programas.
              </p>
            </div>
            <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">
              {plans.map((plan) => (
                <PlanCard
                  key={plan.id}
                  plan={plan}
                  featured={plan.id === featuredId}
                  monthlyCents={monthlyCents}
                  onDetails={() => setOpenPlanId(plan.id)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-[#EBE3DE] bg-white py-14 md:py-20" aria-labelledby="mundo-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-[1.4fr_0.8fr] md:items-center">
            <div>
              <h2
                id="mundo-title"
                className="font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Onde você estiver, podemos evoluir juntas
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>Minha consultoria não possui fronteiras.</p>
                <p>
                  Atendo mulheres de diferentes cidades do Brasil e também do exterior, oferecendo
                  treinamento individualizado e acompanhamento online através do Majunity GO.
                </p>
                <p>
                  Seja qual for sua cidade, sua rotina ou seu fuso horário, você pode ter acesso a um
                  planejamento profissional desenvolvido para suas necessidades.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <p className="rounded-2xl border border-[#EBE3DE] bg-[#F5F0ED] px-4 py-6 text-center font-display text-xl font-bold text-[#171717]">
                Brasil
              </p>
              <p className="rounded-2xl border border-[#EBE3DE] bg-[#F5F0ED] px-4 py-6 text-center font-display text-xl font-bold text-[#171717]">
                Exterior
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-20" aria-labelledby="outros-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2
              id="outros-title"
              className="font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Outras formas de treinar comigo
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-[#EBE3DE] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#171717]">
                  Personal trainer presencial em Marília
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#343131] md:text-base">
                  Para quem deseja contar com a minha orientação durante os treinos, também ofereço
                  acompanhamento presencial individualizado em Marília/SP. É diferente da consultoria:
                  no presencial, eu estou com você na sessão.
                </p>
                <Link
                  to={PATHS.personal}
                  onClick={() => trackInternalCta('personal_presencial', 'outros_servicos', PAGE)}
                  className={`${secondaryBtn} mt-5`}
                >
                  Conheça o atendimento presencial
                </Link>
              </article>
              <article className="rounded-2xl border border-[#EBE3DE] bg-white p-6">
                <h3 className="font-display text-xl font-bold text-[#171717]">
                  Programas de treinamento Majunity GO
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#343131] md:text-base">
                  Para mulheres que desejam mais autonomia, desenvolvi programas estruturados para
                  diferentes objetivos e níveis de experiência, disponíveis pelo Majunity GO. Essa
                  modalidade não inclui o acompanhamento individual da Consultoria VIP.
                </p>
                <Link
                  to={PATHS.programs}
                  onClick={() => trackInternalCta('programas_treinamento', 'outros_servicos', PAGE)}
                  className={`${secondaryBtn} mt-5`}
                >
                  Conheça os programas de treinamento
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-24 bg-white py-14 md:py-20" aria-labelledby="duvidas-title">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Dúvidas</p>
            <h2
              id="duvidas-title"
              className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Perguntas frequentes sobre consultoria online
            </h2>
            <div className="mt-8 border-t border-[#EBE3DE]">
              {CONSULTING_FAQ.map((item) => (
                <details key={item.q} className="group border-b border-[#EBE3DE]">
                  <summary className="cursor-pointer list-none py-4 marker:content-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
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
              Pronta para investir na sua evolução?
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-white/75 md:text-lg">
              <p>Não importa se você está começando, retomando os treinos ou buscando um novo nível de evolução.</p>
              <p>
                Quero ajudar você a construir uma rotina de treinamento que faça sentido para a sua
                vida, com planejamento, orientação e acompanhamento profissional.
              </p>
            </div>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#planos" onClick={() => trackPlan('cta_final')} className={primaryBtn}>
                Escolher meu plano VIP
              </a>
              <WhatsAppLink position="cta_final" className={secondaryOnNavy}>
                <WhatsAppIcon size={18} />
                Tirar minhas dúvidas com a Maju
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
      <ProgramDetailsModal
        program={openPlanId ? (programDetails[openPlanId] ?? null) : null}
        open={openPlanId !== null}
        onOpenChange={(open) => {
          if (!open) setOpenPlanId(null);
        }}
      />
      <MobilePlansLink />
    </div>
  );
};

export default Consulting;
