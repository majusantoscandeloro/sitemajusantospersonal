import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import PageBreadcrumb, { homeCrumb } from '@/components/PageBreadcrumb';
import ProgramCarousel from '@/components/ProgramCarousel';
import WhatsAppIcon from '@/components/icons/WhatsApp';
import { programCategories } from '@/data/programs';
import { getConsultingCatalogItems } from '@/data/catalog';
import { titleWithBrand } from '@/lib/seo';
import { buildConsultingServiceJsonLd } from '@/lib/schema';
import { serviceWhatsAppUrl, trackServiceLead } from '@/lib/serviceLead';
import { CONSULTING_SEO_DESCRIPTION, CONSULTING_SEO_TITLE, PATHS } from '@/config/site';

const consultingWhatsApp = serviceWhatsAppUrl('consultoria_online');

const Consulting = () => {
  const plans = getConsultingCatalogItems();

  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={titleWithBrand(CONSULTING_SEO_TITLE)}
        description={CONSULTING_SEO_DESCRIPTION}
        path={PATHS.consulting}
        ogImageAlt="Maju Santos — consultoria online personalizada"
        jsonLd={buildConsultingServiceJsonLd(plans)}
      />
      <Header />

      <main>
        <section
          className="theme-navy pb-16 pt-28 md:pb-20 md:pt-32"
          aria-labelledby="consultoria-page-title"
        >
          <div className="container mx-auto">
            <div className="mb-5 px-4 md:mb-8">
              <PageBreadcrumb
                className="mb-6 text-white/55 [&_a]:text-white/70 [&_a:hover]:text-[#C15847] [&_[aria-current=page]]:text-white"
                items={[homeCrumb, { label: 'Consultoria Online' }]}
              />
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C15847]">
                Consultoria VIP
              </p>
              <h1
                id="consultoria-page-title"
                className="mt-2 max-w-3xl font-display text-[1.75rem] font-bold leading-tight text-white md:text-4xl"
              >
                Consultoria online personalizada
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                Acompanhamento individual, online, para quem está em Marília e para quem está em
                qualquer lugar do Brasil. O treino é ajustado à sua rotina, com suporte e análise
                de execução.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={consultingWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackServiceLead('consultoria_online')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B84F3E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#A64536]"
                >
                  <WhatsAppIcon size={18} />
                  Falar sobre a consultoria
                </a>
                <Link
                  to={PATHS.personal}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#C15847] hover:text-[#C15847]"
                >
                  Personal trainer em Marília
                </Link>
              </div>
            </div>

            <ProgramCarousel
              title={programCategories.consulting.title}
              programs={programCategories.consulting.programs}
              hideTitle
            />
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-20">
          <div className="container mx-auto grid gap-6 px-4 md:grid-cols-3">
            <article className="rounded-2xl border border-[#EBE3DE] bg-white p-6">
              <h2 className="font-display text-xl font-bold text-[#171717]">
                Acompanhamento individual
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6F6A68] md:text-base">
                A consultoria é feita para você: rotina, objetivo e evolução entram no
                planejamento. O pré-cadastro dos planos continua nos cards acima. O pagamento da
                consultoria não passa pelo carrinho dos programas.
              </p>
            </article>
            <article className="rounded-2xl border border-[#EBE3DE] bg-white p-6">
              <h2 className="font-display text-xl font-bold text-[#171717]">
                Diferente do programa pronto
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6F6A68] md:text-base">
                O programa pronto é um treino estruturado para seguir no Majunity GO, no seu
                ritmo, sem ajustes contínuos. Na consultoria, eu acompanho a execução e ajusto o
                caminho.
              </p>
              <Link
                to={PATHS.programs}
                className="mt-4 inline-flex text-sm font-semibold text-[#C15847] underline-offset-2 hover:underline"
              >
                Ver programas prontos
              </Link>
            </article>
            <article className="rounded-2xl border border-[#EBE3DE] bg-white p-6">
              <h2 className="font-display text-xl font-bold text-[#171717]">
                Presencial só em Marília
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6F6A68] md:text-base">
                Se você está em Marília e quer treinar comigo de perto, o caminho é o personal
                presencial. A consultoria online segue disponível para a região e para o restante
                do Brasil.
              </p>
              <Link
                to={PATHS.personal}
                className="mt-4 inline-flex text-sm font-semibold text-[#C15847] underline-offset-2 hover:underline"
              >
                Personal trainer em Marília
              </Link>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Consulting;
