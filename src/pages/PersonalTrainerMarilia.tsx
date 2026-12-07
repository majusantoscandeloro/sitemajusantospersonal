import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Check,
  Dumbbell,
  Heart,
  Scale,
  Sprout,
} from 'lucide-react';
import aboutImage from '@/assets/fotos atuais maju/IMG_7212.webp';
import resultado1 from '@/assets/resultados/resultado1.jpg';
import resultado2 from '@/assets/resultados/resultado2.jpg';
import resultado3 from '@/assets/resultados/resultado3.jpg';
import resultado4 from '@/assets/resultados/resultado4.jpg';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import SkipToContent from '@/components/SkipToContent';
import PageBreadcrumb, { homeCrumb } from '@/components/PageBreadcrumb';
import WhatsAppIcon from '@/components/icons/WhatsApp';
import {
  GOOGLE_BUSINESS_PROFILE_URL,
  PATHS,
  PERSONAL_SEO_DESCRIPTION,
  PERSONAL_SEO_TITLE,
} from '@/config/site';
import { PERSONAL_TRAINER_FAQ } from '@/data/personalTrainerFaq.mjs';
import { titleWithBrand } from '@/lib/seo';
import { buildPersonalTrainerJsonLd } from '@/lib/schema';
import { getConsent, subscribeConsent } from '@/lib/consent';
import {
  PERSONAL_LANDING_WHATSAPP_MESSAGE,
  serviceWhatsAppUrl,
  trackInternalCta,
  trackServiceLead,
  type CtaPlacement,
} from '@/lib/serviceLead';

const heroImage = '/hero.webp';
const PAGE = 'personal_trainer_marilia' as const;
const whatsappHref = serviceWhatsAppUrl('personal_presencial', PERSONAL_LANDING_WHATSAPP_MESSAGE);

const goals = [
  {
    title: 'Emagrecimento',
    text: 'Treinos planejados para auxiliar na melhora da composição corporal, desenvolver força e construir uma rotina mais ativa e saudável.',
    icon: Scale,
  },
  {
    title: 'Hipertrofia e definição muscular',
    text: 'Estratégias de treinamento voltadas ao desenvolvimento muscular, respeitando seus objetivos e sua evolução.',
    icon: Dumbbell,
  },
  {
    title: 'Força e condicionamento físico',
    text: 'Melhore seu desempenho, desenvolva força e tenha mais disposição para as atividades do dia a dia.',
    icon: Activity,
  },
  {
    title: 'Início ou retorno à musculação',
    text: 'Comece ou retome seus treinos com orientação profissional, respeitando seu ritmo e desenvolvendo confiança na execução dos exercícios.',
    icon: Sprout,
  },
  {
    title: 'Constância e qualidade de vida',
    text: 'Construa uma rotina de treinamento sustentável, que faça sentido para você e não dependa apenas da motivação.',
    icon: Heart,
  },
] as const;

const differentials = [
  'Planejamento individualizado.',
  'Orientação durante a execução dos exercícios.',
  'Ajustes de acordo com a evolução.',
  'Respeito ao nível de experiência e à individualidade.',
  'Organização e progressão do treinamento.',
  'Acompanhamento próximo.',
  'Foco na construção de resultados sustentáveis.',
];

const steps = [
  {
    number: '01',
    title: 'Conhecendo você',
    text: 'Conversamos sobre sua rotina, seus objetivos, sua experiência com exercícios e suas necessidades.',
  },
  {
    number: '02',
    title: 'Planejamento do treinamento',
    text: 'Definimos uma estratégia de treino compatível com seu momento e com aquilo que você deseja conquistar.',
  },
  {
    number: '03',
    title: 'Acompanhamento presencial',
    text: 'Durante os treinos, você conta com minha orientação para executar os exercícios e evoluir com mais confiança.',
  },
  {
    number: '04',
    title: 'Evolução contínua',
    text: 'O treinamento é acompanhado e ajustado conforme seu desenvolvimento, respeitando seu ritmo e seus objetivos.',
  },
];

const stories = [
  { src: resultado1, alt: 'Evolução de aluna acompanhada pela Maju Santos, foto 1' },
  { src: resultado2, alt: 'Evolução de aluna acompanhada pela Maju Santos, foto 2' },
  { src: resultado3, alt: 'Evolução de aluna acompanhada pela Maju Santos, foto 3' },
  { src: resultado4, alt: 'Evolução de aluna acompanhada pela Maju Santos, foto 4' },
];

const consultingBenefits = [
  'Treinamento individualizado.',
  'Flexibilidade de horários e locais.',
  'Suporte profissional à distância.',
  'Ajustes conforme sua evolução.',
];

const programBenefits = [
  'Programas desenvolvidos pela Maju Santos.',
  'Diferentes objetivos e níveis de treinamento.',
  'Vídeos demonstrativos dos exercícios.',
  'Organização completa das sessões.',
  'Acompanhamento dos registros de carga pelo aplicativo.',
  'Flexibilidade e autonomia.',
];

const primaryBtn =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#B84F3E] px-6 py-3 text-[0.95rem] font-semibold text-white shadow-[0_10px_30px_rgba(184,79,62,0.18)] transition-colors hover:bg-[#A64536] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

const secondaryBtn =
  'inline-flex min-h-12 items-center justify-center rounded-xl border border-[#171717]/15 bg-white px-6 py-3 text-[0.95rem] font-medium text-[#171717] transition-colors hover:border-[#B84F3E]/40 hover:text-[#B84F3E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E] focus-visible:ring-offset-2';

function trackWhatsApp(position: CtaPlacement) {
  trackServiceLead('personal_presencial', { page: PAGE, cta_position: position });
}

function WhatsAppLink({
  position,
  className,
  children,
  hidden = false,
}: {
  position: CtaPlacement;
  className: string;
  children: ReactNode;
  hidden?: boolean;
}) {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsApp(position)}
      className={className}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      {children}
    </a>
  );
}

function BenefitList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#343131] md:text-base">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C15847]" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function MobileWhatsApp() {
  const [bannerOpen, setBannerOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    setBannerOpen(getConsent() === null);
    return subscribeConsent((choice) => setBannerOpen(choice === null));
  }, []);

  useEffect(() => {
    const title = document.getElementById('personal-page-title');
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
    <WhatsAppLink
      position="fixo_mobile"
      hidden={!show}
      className={`fixed right-4 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#B84F3E] px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(23,23,23,0.18)] transition-opacity md:hidden ${
        show ? 'opacity-100' : 'pointer-events-none opacity-0'
      } ${bannerOpen ? 'bottom-44' : 'bottom-[max(1rem,env(safe-area-inset-bottom))]'}`}
    >
      <WhatsAppIcon size={16} />
      <span className="sr-only">WhatsApp: </span>
      Quero treinar
    </WhatsAppLink>
  );
}

const PersonalTrainerMarilia = () => {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={titleWithBrand(PERSONAL_SEO_TITLE)}
        description={PERSONAL_SEO_DESCRIPTION}
        path={PATHS.personal}
        ogImageAlt="Maju Santos, personal trainer em Marília para mulheres"
        jsonLd={buildPersonalTrainerJsonLd()}
      />
      <SkipToContent />
      <Header />

      <main id="main-content">
        <section
          className="relative isolate overflow-hidden bg-[#F5F0ED] pt-16 min-h-[calc(100svh-64px)] md:min-h-[720px] md:pt-0"
          aria-labelledby="personal-page-title"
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

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col justify-start px-5 pb-8 pt-5 sm:px-8 sm:pb-10 md:absolute md:inset-0 md:min-h-[720px] md:justify-center md:py-24 lg:px-10">
            <div className="w-full max-w-[480px] pb-[env(safe-area-inset-bottom)]">
              <PageBreadcrumb
                className="mb-4"
                items={[homeCrumb, { label: 'Personal trainer em Marília' }]}
              />
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#182033]/80 sm:mb-4 sm:text-xs sm:tracking-[0.38em]">
                Treinamento feminino • Marília/SP
              </p>
              <h1
                id="personal-page-title"
                className="font-display text-[2.125rem] font-bold leading-[1.05] tracking-[-0.025em] text-[#171717] sm:text-5xl md:text-[3.25rem] md:leading-[1.02]"
              >
                Personal Trainer em Marília para mulheres
              </h1>
              <p className="mt-4 font-display text-xl leading-snug text-[#171717] sm:mt-6 sm:text-2xl">
                Seu treino precisa fazer sentido para você.
              </p>
              <div className="mt-4 max-w-[420px] space-y-3 text-[0.95rem] leading-relaxed text-[#343131] sm:text-base">
                <p>
                  Com acompanhamento presencial e individualizado, ajudo mulheres a conquistarem mais
                  força, confiança e evolução por meio de treinos planejados de acordo com seus
                  objetivos, sua rotina e seu momento de vida.
                </p>
                <p>
                  Seja para emagrecer, ganhar massa muscular, melhorar o condicionamento ou
                  simplesmente voltar a treinar, você terá orientação profissional para evoluir com
                  estratégia e consistência.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap">
                <WhatsAppLink position="hero" className={primaryBtn}>
                  <WhatsAppIcon size={18} />
                  Quero treinar com a Maju
                </WhatsAppLink>
                <a href="#como-funciona" className={secondaryBtn}>
                  Conheça meu acompanhamento
                </a>
              </div>
              <p className="mt-4">
                <WhatsAppLink
                  position="hero"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#171717] transition-colors hover:text-[#C15847] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B84F3E]"
                >
                  <WhatsAppIcon size={22} />
                  <span className="sr-only">WhatsApp</span>
                </WhatsAppLink>
              </p>
            </div>
          </div>
        </section>

        <section className="border-y border-[#EBE3DE] bg-white" aria-label="Experiência profissional">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-6 px-5 py-7 sm:px-8 md:grid-cols-4 md:py-8">
            <div>
              <dt className="font-display text-2xl font-bold text-[#C15847] md:text-3xl">+6 anos</dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">de experiência</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-[#C15847] md:text-3xl">+500</dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">alunas acompanhadas</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-[#171717] md:text-[1.65rem]">
                Educação Física
              </dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">graduada</dd>
            </div>
            <div>
              <dt className="font-display text-2xl font-bold text-[#171717] md:text-[1.65rem]">
                Feminino
              </dt>
              <dd className="mt-1 text-sm leading-snug text-[#6F6A68]">foco em treinamento feminino</dd>
            </div>
          </dl>
        </section>

        <section id="sobre" className="scroll-mt-24 bg-[#F5F0ED] py-14 md:py-20" aria-labelledby="sobre-title">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-2xl shadow-[var(--shadow-card)] lg:mx-0 lg:max-w-none">
                <img
                  src={aboutImage}
                  alt="Retrato profissional de Maju Santos, personal trainer em Marília"
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-[center_18%]"
                />
              </div>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Sobre mim</p>
              <h2
                id="sobre-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Conheça sua personal trainer em Marília
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>Prazer, eu sou a Maju Santos!</p>
                <p>
                  Sou Maria Julia Candeloro dos Santos, personal trainer graduada em Educação Física.
                  Há mais de 6 anos, ajudo mulheres a construírem uma relação mais positiva com o
                  treino e a evoluírem com confiança, constância e propósito.
                </p>
                <p>
                  Ao longo da minha trajetória, já acompanhei mais de 500 alunas, com diferentes
                  objetivos, níveis de experiência e estilos de vida.
                </p>
                <p>
                  Acredito que cada mulher tem sua própria história, sua rotina e suas necessidades.
                  Por isso, meu trabalho vai além de simplesmente prescrever exercícios: busco oferecer
                  um acompanhamento que respeite sua individualidade e ajude você a construir
                  resultados sustentáveis.
                </p>
                <p>
                  Meu propósito é fazer com que você se sinta mais forte, confiante e preparada para
                  evoluir, dentro e fora da academia.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="objetivos" className="scroll-mt-24 bg-white py-14 md:py-20" aria-labelledby="objetivos-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Para quem é</p>
            <h2
              id="objetivos-title"
              className="mt-2 max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Um acompanhamento pensado para os seus objetivos
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#343131] md:text-lg">
              Independentemente de onde você esteja na sua jornada, o treinamento deve respeitar seu
              nível de experiência, suas necessidades e aquilo que você deseja conquistar.
            </p>
            <ul className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
              {goals.map((goal) => {
                const Icon = goal.icon;
                return (
                  <li key={goal.title} className="flex gap-4 border-t border-[#EBE3DE] pt-6">
                    <Icon className="mt-1 h-5 w-5 shrink-0 text-[#C15847]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#171717]">{goal.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#343131] md:text-base">{goal.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-20" aria-labelledby="diferenciais-title">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Diferenciais</p>
              <h2
                id="diferenciais-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Mais do que um treino, um acompanhamento de verdade
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#343131] md:text-lg">
                Ter uma personal trainer ao seu lado é contar com alguém que entende seus objetivos,
                acompanha sua evolução e orienta cada etapa do processo.
              </p>
            </div>
            <BenefitList items={differentials} />
          </div>
        </section>

        <section
          id="como-funciona"
          className="scroll-mt-24 bg-white py-14 md:py-20"
          aria-labelledby="como-funciona-title"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Metodologia</p>
            <h2
              id="como-funciona-title"
              className="mt-2 max-w-3xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Como funciona o acompanhamento presencial em Marília
            </h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <li key={step.number}>
                  <p className="font-display text-3xl font-bold text-[#C15847]">{step.number}</p>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#171717]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#343131] md:text-base">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 max-w-2xl border-t border-[#EBE3DE] pt-8">
              <p className="text-base leading-relaxed text-[#343131] md:text-lg">
                Vamos conversar sobre seus objetivos e encontrar a melhor possibilidade de
                acompanhamento para sua rotina. Entre em contato comigo para conhecer as condições do
                atendimento presencial e consultar os horários disponíveis em Marília.
              </p>
              <WhatsAppLink position="metodologia" className={`${primaryBtn} mt-6`}>
                <WhatsAppIcon size={18} />
                Consultar horários disponíveis
              </WhatsAppLink>
            </div>
          </div>
        </section>

        <section
          id="resultados"
          className="scroll-mt-24 bg-[#F5F0ED] py-14 md:py-20"
          aria-labelledby="resultados-title"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Confiança</p>
            <h2
              id="resultados-title"
              className="mt-2 max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Mulheres reais, histórias de evolução
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#343131] md:text-lg">
              Cada mulher tem uma trajetória diferente. Mais do que mudanças físicas, meu trabalho é
              ajudar minhas alunas a desenvolverem confiança, força e constância nos treinos.
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6F6A68]">
              As fotos abaixo fazem parte da trajetória de alunas que acompanhei. Elas não representam
              apenas o atendimento presencial: cada evolução tem o seu próprio contexto.
            </p>
            <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {stories.map((story) => (
                <li key={story.src} className="relative aspect-[3/4] overflow-hidden rounded-xl">
                  <img
                    src={story.src}
                    alt={story.alt}
                    width={450}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </li>
              ))}
            </ul>
            {GOOGLE_BUSINESS_PROFILE_URL ? (
              <a
                href={GOOGLE_BUSINESS_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackInternalCta('google_reviews', 'prova_social')}
                className={`${secondaryBtn} mt-8`}
              >
                Confira minhas avaliações no Google
              </a>
            ) : null}
          </div>
        </section>

        <section className="theme-navy py-16 md:py-20" aria-labelledby="comecar-title">
          <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
            <h2
              id="comecar-title"
              className="font-display text-[1.75rem] font-bold leading-tight text-white md:text-4xl"
            >
              O próximo passo da sua evolução começa aqui
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
              Você não precisa esperar pelo momento perfeito para começar.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              Se você está buscando uma personal trainer em Marília para ajudar você a treinar com
              mais estratégia, confiança e acompanhamento, quero conhecer sua história e entender como
              posso ajudar.
            </p>
            <WhatsAppLink position="cta_final" className={`${primaryBtn} mt-8`}>
              <WhatsAppIcon size={18} />
              Quero começar meu acompanhamento
            </WhatsAppLink>
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-20" aria-labelledby="consultoria-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">
                Outra forma de treinar
              </p>
              <h2
                id="consultoria-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Consultoria online personalizada: treine de onde estiver
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>A distância não precisa ser uma barreira para a sua evolução.</p>
                <p>
                  Com a minha consultoria online, você recebe um planejamento de treinamento
                  individualizado, desenvolvido de acordo com seus objetivos, nível de experiência e
                  rotina, com suporte e ajustes conforme sua evolução.
                </p>
                <p>
                  A consultoria atende alunas de Marília, de outras cidades do Brasil e também do
                  exterior, permitindo que você tenha acompanhamento profissional independentemente de
                  onde esteja.
                </p>
                <p>
                  É uma opção para mulheres que desejam autonomia para treinar, sem abrir mão de um
                  planejamento individual e de um suporte mais próximo.
                </p>
              </div>
            </div>
            <div>
              <BenefitList items={consultingBenefits} />
              <Link
                to={PATHS.consulting}
                onClick={() => trackInternalCta('consultoria_online', 'consultoria_online')}
                className={`${primaryBtn} mt-8`}
              >
                Conheça minha consultoria online
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-white py-14 md:py-20" aria-labelledby="programas-title">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">
                Treino com autonomia
              </p>
              <h2
                id="programas-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Programas de treinamento desenvolvidos para a sua evolução
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#343131] md:text-lg">
                <p>Quer treinar com mais autonomia, praticidade e direção?</p>
                <p>
                  Desenvolvi programas de treinamento estruturados para diferentes objetivos, níveis
                  de experiência e momentos da sua jornada, reunindo minha experiência profissional em
                  uma metodologia organizada e acessível.
                </p>
                <p>
                  Pelo aplicativo Majunity GO, você encontra seus exercícios, vídeos demonstrativos,
                  séries, repetições e intervalos de descanso, além da possibilidade de registrar suas
                  cargas e acompanhar sua evolução.
                </p>
                <p>
                  Escolha o programa que mais combina com seu objetivo e treine no seu ritmo, com a
                  orientação de um planejamento profissional. Essa modalidade é autônoma: não inclui o
                  acompanhamento individual do presencial nem da consultoria online.
                </p>
              </div>
            </div>
            <div>
              <BenefitList items={programBenefits} />
              <Link
                to={PATHS.programs}
                onClick={() => trackInternalCta('programas_treinamento', 'programas_treinamento')}
                className={`${primaryBtn} mt-8`}
              >
                Encontre seu programa de treinamento
              </Link>
            </div>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-24 border-t border-[#EBE3DE] bg-[#F5F0ED] py-14 md:py-20" aria-labelledby="duvidas-title">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">Dúvidas</p>
            <h2
              id="duvidas-title"
              className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
            >
              Perguntas frequentes sobre personal trainer em Marília
            </h2>
            <div className="mt-8 border-t border-[#EBE3DE]">
              {PERSONAL_TRAINER_FAQ.map((item) => (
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
      </main>

      <Footer />
      <MobileWhatsApp />
    </div>
  );
};

export default PersonalTrainerMarilia;
