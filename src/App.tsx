import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import { AppRouter } from "@/lib/appRouter";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { AnalyticsRoutes } from "@/components/AnalyticsInit";
import { CookieBanner } from "@/components/CookieBanner";
import {
  EVENTOS_PATH,
  WELLNESS_INSCRICAO_PATH,
  WELLNESS_PATH,
} from "@/data/wellnessExperience";
import { PATHS } from "@/config/site";
import ErrorBoundary from "./components/ErrorBoundary";

/**
 * Páginas indexáveis entram no bundle inicial para o HTML pré-renderizado
 * e a primeira pintura do React serem a mesma árvore (hidratação).
 * Rotas transacionais continuam em chunks separados.
 */
import Index from "./pages/Index";
import Programs from "./pages/Programs";
import ProgramPage from "./pages/ProgramPage";
import Consulting from "./pages/Consulting";
import ConsultingPreCadastro from "./pages/ConsultingPreCadastro";
import PersonalTrainerMarilia from "./pages/PersonalTrainerMarilia";
import Links from "./pages/Links";
import Eventos from "./pages/Eventos";
import UgcCreator from "./pages/UgcCreator";
import WellnessExperience from "./pages/WellnessExperience";
import { PrivacyPage, TermsPage } from "./pages/Legal";
import NotFound from "./pages/NotFound";

const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const Success = lazy(() => import("./pages/Success"));
const Pending = lazy(() => import("./pages/Pending"));
const Failure = lazy(() => import("./pages/Failure"));
const MyAccount = lazy(() => import("./pages/MyAccount"));
const LegacyWellnessRedirect = lazy(() => import("./pages/LegacyWellnessRedirect"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function RouteFallback() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center bg-background"
      role="status"
      aria-live="polite"
    >
      <span className="text-sm text-foreground/55">Carregando…</span>
    </div>
  );
}

const App = ({ ssrPath }: { ssrPath?: string }) => {
  try {
    return (
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <AuthProvider>
              <CartProvider>
                <Toaster />
                <Sonner />
                <AppRouter ssrPath={ssrPath}>
                  <AnalyticsRoutes />
                  <CookieBanner />
                  <Suspense fallback={<RouteFallback />}>
                    <Routes>
                      <Route path={PATHS.home} element={<Index />} />
                      <Route path={PATHS.programs} element={<Programs />} />
                      <Route path="/programas/:slug" element={<ProgramPage />} />
                      <Route path={PATHS.personal} element={<PersonalTrainerMarilia />} />
                      <Route path={PATHS.consulting} element={<Consulting />} />
                      <Route
                        path={PATHS.consultingPreCadastro}
                        element={<ConsultingPreCadastro />}
                      />
                      <Route path={PATHS.links} element={<Links />} />
                      <Route path={PATHS.cart} element={<Cart />} />
                      <Route path={PATHS.checkout} element={<Checkout />} />
                      <Route path={PATHS.success} element={<Success />} />
                      <Route path={PATHS.obrigado} element={<Success />} />
                      <Route path={PATHS.pending} element={<Pending />} />
                      <Route path={PATHS.failure} element={<Failure />} />
                      <Route path={PATHS.account} element={<MyAccount />} />
                      <Route path={EVENTOS_PATH} element={<Eventos />} />
                      <Route path={PATHS.ugcCreator} element={<UgcCreator />} />
                      <Route path={PATHS.privacy} element={<PrivacyPage />} />
                      <Route path={PATHS.terms} element={<TermsPage />} />
                      <Route path={WELLNESS_PATH} element={<WellnessExperience />} />
                      <Route path={WELLNESS_INSCRICAO_PATH} element={<WellnessExperience />} />
                      <Route path="/wellnessexperience" element={<LegacyWellnessRedirect />} />
                      <Route path="/wellnessexperience/*" element={<LegacyWellnessRedirect />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </AppRouter>
              </CartProvider>
            </AuthProvider>
          </TooltipProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    );
  } catch (error) {
    console.error("App error:", error);
    return (
      <div style={{ padding: "20px", color: "red" }}>
        Erro ao carregar aplicação. Verifique o console.
      </div>
    );
  }
};

export default App;
