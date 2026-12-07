import Header from '@/components/Header';
import Hero from '@/components/Hero';
import HomeTrainingChoice from '@/components/HomeTrainingChoice';
import ProgramCarousel from '@/components/ProgramCarousel';
import AppAccessSection from '@/components/AppAccessSection';
import AboutSection from '@/components/AboutSection';
import RoutineSection from '@/components/RoutineSection';
import ContextSection from '@/components/ContextSection';
import ResultsSection from '@/components/ResultsSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import SkipToContent from '@/components/SkipToContent';
import SeoHead from '@/components/SeoHead';
import { programCategories } from '@/data/programs';
import { HOME_SEO_DESCRIPTION, HOME_SEO_TITLE, PATHS } from '@/config/site';
import { Link } from 'react-router-dom';
import { buildHomeJsonLd } from '@/lib/schema';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SeoHead
        title={HOME_SEO_TITLE}
        description={HOME_SEO_DESCRIPTION}
        path={PATHS.home}
        jsonLd={buildHomeJsonLd()}
      />
      <SkipToContent />
      <ScrollProgress />
      <Header />

      <main id="main-content">
        <Hero />
        <HomeTrainingChoice />

        {/* 1. Programas de treinamento */}
        <section id="programas" className="theme-navy py-12 md:py-20">
          <div className="container mx-auto">
            <div className="mb-5 px-4 md:mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C15847]">
                Catálogo
              </p>
              <h2 className="mt-2 font-display text-[1.75rem] font-bold leading-tight text-white md:text-4xl">
                {programCategories.popular.title}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                Escolha seu objetivo e encontre o programa ideal para o seu momento. Os treinos
                ficam organizados para você acompanhar pelo Majunity GO.
              </p>
            </div>

            <ProgramCarousel
              title={programCategories.popular.title}
              programs={programCategories.popular.programs}
              hideTitle
            />

            <ProgramCarousel
              title={programCategories.beginner.title}
              programs={programCategories.beginner.programs}
            />

            <ProgramCarousel
              title={programCategories.hypertrophy.title}
              programs={programCategories.hypertrophy.programs}
            />

            <ProgramCarousel
              title={programCategories.weightLoss.title}
              programs={programCategories.weightLoss.programs}
            />

            <ProgramCarousel
              title={programCategories.homeWorkout.title}
              programs={programCategories.homeWorkout.programs}
            />

            <ProgramCarousel
              title={programCategories.challenges.title}
              programs={programCategories.challenges.programs}
            />
          </div>
        </section>

        {/* 2. Majunity GO — logo após os programas */}
        <AppAccessSection />

        {/* 3. Resultados */}
        <ResultsSection />

        {/* 4. Método — Programas pensados para você evoluir */}
        <ContextSection />

        {/* 5. Sobre */}
        <AboutSection />

        {/* 6. Consultoria (story) + planos */}
        <RoutineSection />

        <section
          id="consultoria-planos"
          className="theme-navy border-t border-white/10 py-14 md:py-16"
          aria-labelledby="consultoria-planos-title"
        >
          <div className="container mx-auto">
            <div className="mb-2 px-4 md:mb-4">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#C15847]">
                Planos
              </p>
              <h2
                id="consultoria-planos-title"
                className="mt-2 font-display text-2xl font-bold text-white md:text-3xl"
              >
                Escolha o plano da Consultoria VIP
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                {programCategories.consulting.description}
              </p>
              <p className="mt-3 flex flex-col gap-2 text-sm sm:flex-row sm:gap-4">
                <Link
                  to={PATHS.consulting}
                  className="font-medium text-[#C15847] underline-offset-2 hover:underline"
                >
                  Consultoria online com personal trainer
                </Link>
                <Link
                  to={PATHS.personal}
                  className="font-medium text-white/80 underline-offset-2 hover:text-[#C15847] hover:underline"
                >
                  Personal trainer presencial em Marília
                </Link>
              </p>
            </div>

            <ProgramCarousel
              title={programCategories.consulting.title}
              programs={programCategories.consulting.programs}
              hideTitle
            />
          </div>
        </section>

        <FaqSection />

        {/* 7. CTA final */}
        <FinalCtaSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
