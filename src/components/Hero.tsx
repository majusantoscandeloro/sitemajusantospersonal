import { ChevronDown } from 'lucide-react';
import { useSmoothScroll } from '@/hooks/use-smooth-scroll';

/** Mesmo arquivo de `public/hero.webp` (preload no index.html). */
const heroImage = '/hero.webp';

const Hero = () => {
  const { scrollTo } = useSmoothScroll();

  const handleScrollClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo('programas', 80);
  };

  return (
    <section
      id="inicio"
      className="
        relative isolate overflow-hidden bg-[#F5F0ED]
        pt-16
        md:min-h-[720px] md:pt-0
      "
    >
      {/*
        Mobile: faixa superior dedicada à foto — enquadra o rosto
        (pt-16 no section evita o header fixo cortar a cabeça).
        Desktop: foto só na metade direita.
      */}
      <div
        className="
          relative z-0 h-[min(42vh,320px)] w-full overflow-hidden
          md:absolute md:inset-y-0 md:left-auto md:right-0 md:h-auto md:w-[58%] lg:w-[55%]
        "
      >
        <img
          src={heroImage}
          alt="Maju Santos Personal Trainer"
          fetchPriority="high"
          decoding="async"
          width={1200}
          height={1600}
          className="
            absolute inset-0 h-full w-full object-cover
            object-[70%_0%]
            md:object-[62%_28%]
          "
        />

        {/* Fade inferior no mobile (liga foto → creme do texto) */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F5F0ED] to-transparent md:hidden"
          aria-hidden
        />

        {/* Fade na borda esquerda da foto (desktop) */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-28 bg-gradient-to-r from-[#F5F0ED] to-transparent md:block lg:w-36"
          aria-hidden
        />
      </div>

      {/* Conteúdo */}
      <div
        className="
          relative z-10
          mx-auto flex max-w-7xl
          flex-1 flex-col justify-start
          px-5 pb-6 pt-5
          sm:px-8
          md:absolute md:inset-0 md:min-h-[720px] md:justify-center md:px-10 md:py-16
          lg:px-10
        "
      >
        <div className="w-full max-w-[440px] pb-[env(safe-area-inset-bottom)] md:max-w-[460px]">
          <p
            className="
              mb-3
              text-[11px] font-semibold
              tracking-[0.16em]
              text-[#182033]/80
              sm:mb-4 sm:text-xs sm:tracking-[0.18em]
            "
          >
            Maju Santos · Personal Trainer
          </p>

          <h1
            className="
              font-display
              text-[2.125rem] font-bold
              leading-[1.05]
              tracking-[-0.025em]
              text-[#171717]
              sm:text-5xl
              md:text-[3.25rem]
              lg:text-[4rem] lg:leading-[0.98]
            "
          >
            <span className="md:block">Um treino </span>
            <span className="md:block">que cabe na </span>
            <span className="text-[#C15847] md:block">sua rotina.</span>
          </h1>

          <p
            className="
              mt-4 max-w-[28rem]
              text-[0.95rem] leading-[1.5]
              text-[#343131]
              sm:text-base sm:leading-[1.55]
              md:mt-5 md:text-lg
            "
          >
            Quer começar na musculação, ganhar força ou voltar a treinar? Eu te
            ajudo a encontrar um caminho que faça sentido para você.
          </p>
        </div>
      </div>

      <div className="absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 md:block">
        <a
          href="#programas"
          onClick={handleScrollClick}
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full
            text-[#171717]/40
            transition-all
            hover:bg-white/50
            hover:text-[#C15847]
          "
          aria-label="Rolar para programas"
        >
          <ChevronDown className="h-6 w-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
