import { Link } from 'react-router-dom';
import { PATHS } from '@/config/site';
import { trackInternalCta } from '@/lib/serviceLead';

const choiceButtonClass =
  'inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#B84F3E] px-5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-[#A64536] focus:outline-none focus:ring-2 focus:ring-[#B84F3E] focus:ring-offset-2';

const HomeTrainingChoice = () => {
  return (
    <section
      aria-labelledby="escolha-treino-title"
      className="border-b border-[#EBE3DE] bg-[#F5F0ED] py-8 md:py-12"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-5xl">
          <h2
            id="escolha-treino-title"
            className="font-display text-2xl font-bold leading-tight text-[#171717] md:text-4xl"
          >
            Como você quer treinar com a Maju?
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#343131] md:text-base">
            Escolha o acompanhamento individual ou um programa pronto.
          </p>

          <div className="mt-5 grid gap-3 md:mt-6 md:grid-cols-2 md:gap-4">
            <article className="rounded-2xl border border-[#EBE3DE] bg-white p-4 shadow-[var(--shadow-card)] md:p-5">
              <h3 className="font-display text-xl font-bold text-[#171717]">Consultoria online</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#343131]">
                Eu monto seu treino e ajusto o planejamento conforme você evolui.
              </p>
              <Link
                to={PATHS.consulting}
                onClick={() => trackInternalCta('consultoria_online', 'escolha_treino', 'home')}
                className={`${choiceButtonClass} mt-4`}
              >
                Conhecer a consultoria
              </Link>
            </article>

            <article className="rounded-2xl border border-[#EBE3DE] bg-white p-4 shadow-[var(--shadow-card)] md:p-5">
              <h3 className="font-display text-xl font-bold text-[#171717]">Programas de treino</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#343131]">
                Escolha um programa pelo seu objetivo e siga os treinos no aplicativo Majunity GO.
              </p>
              <Link
                to={PATHS.programs}
                onClick={() => trackInternalCta('programas_treinamento', 'escolha_treino', 'home')}
                className={`${choiceButtonClass} mt-4`}
              >
                Explorar os programas
              </Link>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeTrainingChoice;
