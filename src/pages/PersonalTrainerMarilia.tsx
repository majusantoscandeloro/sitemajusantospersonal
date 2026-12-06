import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SeoHead from '@/components/SeoHead';
import PageBreadcrumb, { homeCrumb } from '@/components/PageBreadcrumb';
import WhatsAppIcon from '@/components/icons/WhatsApp';
import {
  PATHS,
  PERSONAL_SEO_DESCRIPTION,
  PERSONAL_SEO_TITLE,
  WHATSAPP_DISPLAY,
} from '@/config/site';
import { titleWithBrand } from '@/lib/seo';
import { buildPersonalTrainerJsonLd } from '@/lib/schema';
import { serviceWhatsAppUrl, trackServiceLead } from '@/lib/serviceLead';

const whatsappHref = serviceWhatsAppUrl('personal_presencial');

const PersonalTrainerMarilia = () => {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={titleWithBrand(PERSONAL_SEO_TITLE)}
        description={PERSONAL_SEO_DESCRIPTION}
        path={PATHS.personal}
        ogImageAlt="Maju Santos — personal trainer em Marília"
        jsonLd={buildPersonalTrainerJsonLd()}
      />
      <Header />

      <main>
        <section
          className="theme-navy pb-16 pt-28 md:pb-20 md:pt-32"
          aria-labelledby="personal-page-title"
        >
          <div className="container mx-auto px-4">
            <PageBreadcrumb
              className="mb-6 text-white/55 [&_a]:text-white/70 [&_a:hover]:text-[#C15847] [&_[aria-current=page]]:text-white"
              items={[homeCrumb, { label: 'Personal trainer em Marília' }]}
            />
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C15847]">
              Marília · SP
            </p>
            <h1
              id="personal-page-title"
              className="mt-2 max-w-3xl font-display text-[1.75rem] font-bold leading-tight text-white md:text-5xl"
            >
              Personal trainer em Marília
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-lg">
              Sou Maria Julia Candeloro dos Santos, personal trainer graduada em Educação Física.
              Em Marília, o atendimento presencial é individual, com treino pensado para a rotina
              de quem quer evoluir com acompanhamento de perto.
            </p>
            <p className="mt-3 text-sm text-white/55">
              WhatsApp:{' '}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackServiceLead('personal_presencial')}
                className="font-medium text-white underline-offset-2 hover:text-[#C15847] hover:underline"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackServiceLead('personal_presencial')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B84F3E] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#A64536]"
              >
                <WhatsAppIcon size={18} />
                Consultar disponibilidade
              </a>
              <Link
                to={PATHS.consulting}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-white/30 px-6 py-3 font-medium text-white transition-colors hover:border-[#C15847] hover:text-[#C15847]"
              >
                Conhecer a consultoria online
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[#F5F0ED] py-14 md:py-20">
          <div className="container mx-auto grid gap-10 px-4 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">
                Presencial
              </p>
              <h2
                id="para-quem-title"
                className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Para quem é o atendimento presencial
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6F6A68] md:text-lg">
                É para mulheres em Marília que querem treinar com acompanhamento de perto. O foco
                do meu trabalho é o treinamento feminino: força, constância e evolução dentro da
                rotina real — não um treino genérico igual para todo mundo.
              </p>
                <p className="mt-4 text-base leading-relaxed text-[#6F6A68]">
                  Um pouco da minha trajetória está na{' '}
                  <a
                    href="/#sobre"
                    className="font-medium text-[#C15847] underline-offset-2 hover:underline"
                  >
                    apresentação do site
                  </a>
                  .
                </p>
            </div>
            <div>
              <h2
                id="contato-title"
                className="font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
              >
                Como funciona o contato
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#6F6A68] md:text-lg">
                A disponibilidade do personal trainer presencial eu confirmo no WhatsApp. Nesta
                página não há grade de horários, valor de aula nem endereço de academia: isso só
                faz sentido depois que a gente conversa sobre o seu momento.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackServiceLead('personal_presencial')}
                className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#B84F3E] px-6 py-3 font-semibold text-white transition-colors hover:bg-[#A64536]"
              >
                <WhatsAppIcon size={18} />
                Consultar disponibilidade
              </a>
            </div>
          </div>
        </section>

        <section className="border-t border-[#EBE3DE] bg-background py-14 md:py-20">
          <div className="container mx-auto grid gap-6 px-4 md:grid-cols-2">
            <article className="rounded-2xl border border-[#EBE3DE] bg-[#F5F0ED] p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold text-[#171717]">
                Se você não está em Marília
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6F6A68]">
                A consultoria online personalizada atende clientes da região e de todo o Brasil.
                O planejamento é individual, com suporte à distância — não é o mesmo formato do
                treino presencial.
              </p>
              <Link
                to={PATHS.consulting}
                className="mt-5 inline-flex font-semibold text-[#C15847] underline-offset-2 hover:underline"
              >
                Conhecer a consultoria online
              </Link>
            </article>
            <article className="rounded-2xl border border-[#EBE3DE] bg-[#F5F0ED] p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold text-[#171717]">
                Se você prefere um programa pronto
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#6F6A68]">
                Os programas digitais são treinos estruturados para seguir no Majunity GO. Eles
                não incluem o acompanhamento individual da consultoria nem o atendimento presencial
                em Marília.
              </p>
              <Link
                to={PATHS.programs}
                className="mt-5 inline-flex font-semibold text-[#C15847] underline-offset-2 hover:underline"
              >
                Ver os programas de treino
              </Link>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PersonalTrainerMarilia;
