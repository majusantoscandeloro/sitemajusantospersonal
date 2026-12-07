import { Link } from 'react-router-dom';
import { PATHS } from '@/config/site';
import WhatsAppIcon from './icons/WhatsApp';
import { serviceWhatsAppUrl, trackServiceLead } from '@/lib/serviceLead';

const ServiceFronts = () => {
  return (
    <section
      id="atendimento"
      className="bg-[#F5F0ED] py-14 md:py-20"
      aria-labelledby="frentes-title"
    >
      <div className="container mx-auto px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">
          Atendimento
        </p>
        <h2
          id="frentes-title"
          className="mt-2 max-w-2xl font-display text-[1.75rem] font-bold leading-tight text-[#171717] md:text-4xl"
        >
          Três formas de treinar comigo
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#6F6A68] md:text-base">
          Personal trainer presencial em Marília, consultoria online para treinar de onde
          estiver e programas de treinamento no Majunity GO. Cada modalidade tem o seu formato.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <article className="flex flex-col rounded-2xl border border-[#EBE3DE] bg-white p-6 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15847]">
              Marília
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#171717]">
              Personal trainer presencial
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6F6A68]">
              Atendimento individual em Marília, com treino acompanhado de perto. Horários e
              condições a gente combina no WhatsApp.
            </p>
            <a
              href={serviceWhatsAppUrl('personal_presencial')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackServiceLead('personal_presencial')}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#B84F3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A64536]"
            >
              <WhatsAppIcon size={16} />
              Consultar disponibilidade
            </a>
            <Link
              to={PATHS.personal}
              className="mt-3 text-center text-sm font-medium text-[#C15847] underline-offset-2 hover:underline"
            >
              Personal trainer presencial em Marília
            </Link>
          </article>

          <article className="flex flex-col rounded-2xl border border-[#EBE3DE] bg-white p-6 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15847]">
              Individual
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#171717]">
              Consultoria online
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6F6A68]">
              Planejamento feito para a sua rotina, com suporte próximo e ajustes conforme a sua
              evolução.
            </p>
            <Link
              to={PATHS.consulting}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#B84F3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A64536]"
            >
              Consultoria online com personal trainer
            </Link>
            <a
              href={serviceWhatsAppUrl('consultoria_online')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackServiceLead('consultoria_online')}
              className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#C15847] underline-offset-2 hover:underline"
            >
              <WhatsAppIcon size={16} />
              Falar sobre a consultoria
            </a>
          </article>

          <article className="flex flex-col rounded-2xl border border-[#EBE3DE] bg-white p-6 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15847]">
              Majunity GO
            </p>
            <h3 className="mt-2 font-display text-xl font-bold text-[#171717]">
              Programas de treinamento
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#6F6A68]">
              Programas de treinamento desenvolvidos pela Maju, para seguir no seu ritmo pelo app.
              A modalidade é autônoma: sem o ajuste contínuo da consultoria e sem aula presencial.
            </p>
            <Link
              to={PATHS.programs}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#B84F3E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A64536]"
            >
              Ver os programas
            </Link>
            <a
              href={serviceWhatsAppUrl('programa_pronto')}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackServiceLead('programa_pronto')}
              className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-medium text-[#C15847] underline-offset-2 hover:underline"
            >
              <WhatsAppIcon size={16} />
              Ajuda para escolher
            </a>
          </article>
        </div>
      </div>
    </section>
  );
};

export default ServiceFronts;
