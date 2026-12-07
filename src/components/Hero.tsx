import { Link } from 'react-router-dom';
import { PATHS } from '@/config/site';

/** Mesmo arquivo de `public/hero.webp` (preload no index.html). */
const heroImage = '/hero.webp';

const choiceButtonClass =
  'inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#B84F3E] px-5 text-[0.95rem] font-semibold text-white shadow-[0_10px_30px_rgba(184,79,62,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A64536] hover:shadow-[0_14px_34px_rgba(184,79,62,0.25)] focus:outline-none focus:ring-2 focus:ring-[#B84F3E] focus:ring-offset-2';

const Hero = () => {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-[#F5F0ED] pt-16 md:pt-0"
      aria-labelledby="home-hero-title"
    >
      <div className="mx-auto grid max-w-7xl md:min-h-[720px] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:items-stretch">
        <div className="relative hidden overflow-hidden md:order-2 md:block md:h-auto md:min-h-[720px]">
          <img
            src={heroImage}
            alt="Maju Santos Personal Trainer"
            fetchPriority="high"
            decoding="async"
            width={1200}
            height={1600}
            className="absolute inset-0 h-full w-full object-cover object-[70%_0%] md:object-[62%_28%]"
          />
          <div
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#F5F0ED] to-transparent md:block lg:w-36"
            aria-hidden
          />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-5 pb-6 pt-4 sm:px-8 sm:pb-10 md:order-1 md:px-10 md:py-16 lg:px-12">
          <div className="w-full max-w-xl">
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#182033]/80 sm:mb-4 sm:text-xs sm:tracking-[0.38em]">
                  Maju Santos
                </p>

                <h1
                  id="home-hero-title"
                  className="font-display text-[1.7rem] font-bold leading-[1.08] tracking-[-0.025em] text-[#171717] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.05]"
                >
                  Como você quer treinar com a Maju?
                </h1>
              </div>

              <img
                src={heroImage}
                alt=""
                aria-hidden
                width={120}
                height={160}
                className="mt-1 h-28 w-[5.25rem] shrink-0 rounded-2xl object-cover object-[22%_18%] shadow-[var(--shadow-card)] md:hidden"
              />
            </div>

            <p className="mt-3 max-w-lg text-[0.95rem] leading-snug text-[#343131] sm:mt-5 sm:text-base sm:leading-relaxed">
              Escolha o acompanhamento individual ou um programa pronto.
            </p>

            <div className="mt-4 grid gap-3 sm:mt-6">
              <article className="rounded-2xl border border-[#EBE3DE] bg-white p-3.5 shadow-[var(--shadow-card)] sm:p-5">
                <h2 className="font-display text-xl font-bold text-[#171717]">Consultoria online</h2>
                <p className="mt-1.5 text-sm leading-snug text-[#343131] sm:mt-2 sm:text-[0.95rem] sm:leading-relaxed">
                  Eu monto seu treino e ajusto o planejamento conforme você evolui.
                </p>
                <Link to={PATHS.consulting} className={`${choiceButtonClass} mt-3 sm:mt-4`}>
                  Conhecer a consultoria
                </Link>
              </article>

              <article className="rounded-2xl border border-[#EBE3DE] bg-white p-3.5 shadow-[var(--shadow-card)] sm:p-5">
                <h2 className="font-display text-xl font-bold text-[#171717]">Programas de treino</h2>
                <p className="mt-1.5 text-sm leading-snug text-[#343131] sm:mt-2 sm:text-[0.95rem] sm:leading-relaxed">
                  Escolha um programa pelo seu objetivo e siga os treinos no aplicativo Majunity GO.
                </p>
                <Link to={PATHS.programs} className={`${choiceButtonClass} mt-3 sm:mt-4`}>
                  Explorar os programas
                </Link>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
