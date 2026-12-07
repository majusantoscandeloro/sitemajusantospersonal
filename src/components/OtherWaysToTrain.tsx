import { Link } from 'react-router-dom';
import { PATHS } from '@/config/site';

type OtherWaysToTrainProps = {
  tone?: 'light' | 'onNavy';
};

/**
 * Bloco curto depois do conteúdo de compra.
 * Não repete a página de cada serviço.
 */
const OtherWaysToTrain = ({ tone = 'light' }: OtherWaysToTrainProps) => {
  const onNavy = tone === 'onNavy';

  return (
    <section
      className={onNavy ? 'mt-14 border-t border-white/10 px-4 pt-10 md:px-0' : 'mt-16 border-t border-border/60 pt-12'}
      aria-labelledby="outras-formas-title"
    >
      <h2
        id="outras-formas-title"
        className={`font-display text-xl font-bold md:text-2xl ${onNavy ? 'text-white' : 'text-foreground'}`}
      >
        Outras formas de treinar com a Maju
      </h2>
      <p className={`mt-2 max-w-2xl text-sm leading-relaxed ${onNavy ? 'text-white/65' : 'text-foreground/65'}`}>
        O que está nesta página é um programa de treinamento para seguir com autonomia no
        Majunity GO. Se você quer acompanhamento individual, a consultoria online atende Marília,
        outras cidades e também quem mora fora do Brasil. Em Marília, o atendimento presencial é
        com personal trainer.
      </p>
      <p className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:gap-4">
        <Link
          to={PATHS.consulting}
          className="font-medium text-[#C15847] underline-offset-2 hover:underline"
        >
          Consultoria online com personal trainer
        </Link>
        <Link
          to={PATHS.personal}
          className="font-medium text-[#C15847] underline-offset-2 hover:underline"
        >
          Personal trainer presencial em Marília
        </Link>
      </p>
    </section>
  );
};

export default OtherWaysToTrain;
