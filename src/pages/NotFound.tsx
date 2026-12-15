import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import SeoHead from '@/components/SeoHead';
import { PATHS } from '@/config/site';
import { titleWithBrand } from '@/lib/seo';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F0ED] px-4">
      <SeoHead
        title={titleWithBrand('Página não encontrada')}
        description="A página que você procura não existe. Veja os programas de treino ou a consultoria online da Maju Santos."
        path={location.pathname || '/404'}
        robots="noindex, follow"
      />
      <div className="mx-auto max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#743B38]">404</p>
        <h1 className="mt-3 font-display text-3xl font-bold text-[#171717] md:text-4xl">
          Não encontramos essa página
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#6F6A68]">
          O endereço pode ter mudado ou não existe. Escolha um caminho abaixo para continuar.
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            to={PATHS.programs}
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#B84F3E] px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#A64536]"
          >
            Ver programas de treino
          </Link>
          <Link
            to={PATHS.consulting}
            className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-[#743B38]/25 bg-white px-6 py-3 text-center text-sm font-semibold text-[#171717] transition-colors hover:border-[#C15847] hover:text-[#C15847]"
          >
            Conhecer a consultoria
          </Link>
        </div>
        <p className="mt-6">
          <Link to={PATHS.home} className="text-sm font-medium text-[#C15847] underline-offset-2 hover:underline">
            Voltar para o início
          </Link>
        </p>
      </div>
    </div>
  );
};

export default NotFound;
