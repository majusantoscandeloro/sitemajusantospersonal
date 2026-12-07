import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, Home, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthModal from '@/components/AuthModal';
import { useAuth } from '@/context/AuthContext';
import { getConsent, subscribeConsent, type ConsentChoice } from '@/lib/consent';
import { readPendingPurchase } from '@/lib/pendingPurchase';
import { confirmReturnedPurchase } from '@/lib/purchaseTracking';
import { fetchPaymentStatusFromBackend } from '@/services/paymentStatus';
import { WELLNESS_INSCRICAO_PATH, WELLNESS_PENDING_CHECKOUT_KEY } from '@/data/wellnessExperience';
import NoIndexPageSeo from '@/components/NoIndexPageSeo';
import { PATHS } from '@/config/site';

const PLAY_STORE_URL = import.meta.env.VITE_PLAY_STORE_URL as string | undefined;
const APP_STORE_URL = import.meta.env.VITE_APP_STORE_URL as string | undefined;
const SUPPORT_PHONE = '5514910117854';
const PENDING_CHECKOUT_KEY = 'maju-santos-pending-checkout';
const WHATSAPP_APP_HELP =
  `https://wa.me/${SUPPORT_PHONE}?text=` +
  encodeURIComponent('Olá! Acabei de comprar e preciso do link do aplicativo / ajuda para acessar.');

/**
 * Subset dos dados salvos pelo Checkout em `localStorage` para que a página
 * de sucesso possa pré-preencher o cadastro do cliente (nome, e-mail,
 * WhatsApp) — evitando que ele precise digitar tudo de novo só pra criar a
 * conta após pagar.
 */
interface StoredCheckout {
  formData?: {
    name?: string;
    email?: string;
    countryCode?: string;
    whatsapp?: string;
    companionName?: string;
  };
  event?: string;
  ticketType?: 'individual' | 'dupla';
}

const Success = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [stored, setStored] = useState<StoredCheckout | null>(null);
  const [wellnessStored, setWellnessStored] = useState<StoredCheckout | null>(null);
  const [consent, setConsentChoice] = useState<ConsentChoice | null>(() => getConsent());
  const [confirmation, setConfirmation] = useState<'checking' | 'approved' | 'retry' | 'declined'>('checking');
  const [attempt, setAttempt] = useState(0);

  // /success e /obrigado. O purchase espera GET /payment-status com o id do
  // checkout. A query da URL não confirma a compra. O valor medido é o do
  // checkout no navegador: o endpoint não devolve valor nem moeda.
  // Sem retorno a esta página, ou sem aceite dos cookies, não há purchase.
  const status = searchParams.get('status') || searchParams.get('collection_status') || '';
  const statusDetail = searchParams.get('status_detail') || '';
  const paymentId = searchParams.get('payment_id') || searchParams.get('collection_id') || '';
  const preferenceId = searchParams.get('preference_id') || '';
  const emailFromUrl = searchParams.get('email') || '';

  const isApproved = confirmation === 'approved';
  const isChecking = confirmation === 'checking';
  const canRetry = confirmation === 'retry';

  useEffect(() => subscribeConsent(setConsentChoice), []);

  useEffect(() => {
    let cancelled = false;
    setConfirmation('checking');

    void confirmReturnedPurchase(
      {
        urlStatus: status,
        urlStatusDetail: statusDetail,
        paymentId,
        preferenceId,
        email: emailFromUrl,
        purchase: readPendingPurchase(),
      },
      fetchPaymentStatusFromBackend,
    ).then((decision) => {
      if (cancelled) return;
      if (decision.action === 'follow') {
        navigate(decision.path, { replace: true });
        return;
      }
      if (decision.action === 'confirmed') {
        setConfirmation('approved');
        return;
      }
      if (decision.action === 'retry') {
        setConfirmation('retry');
        return;
      }
      setConfirmation('declined');
    });

    return () => {
      cancelled = true;
    };
  }, [status, statusDetail, paymentId, preferenceId, emailFromUrl, consent, attempt, navigate]);

  // Carrega dados do último checkout (nome, e-mail, WhatsApp) para
  // pré-preencher o cadastro pós-pagamento.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PENDING_CHECKOUT_KEY);
      if (raw) setStored(JSON.parse(raw) as StoredCheckout);
      const wellnessRaw = localStorage.getItem(WELLNESS_PENDING_CHECKOUT_KEY);
      if (wellnessRaw) setWellnessStored(JSON.parse(wellnessRaw) as StoredCheckout);
    } catch {
      // ignorar dados corrompidos
    }
  }, []);

  const isWellnessEvent = wellnessStored?.event === 'wellness_experience';
  const checkoutData = isWellnessEvent ? wellnessStored : stored;

  const initialEmail = emailFromUrl || checkoutData?.formData?.email || '';
  const initialName = checkoutData?.formData?.name || '';
  const initialWhatsapp = checkoutData?.formData?.whatsapp || '';

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <NoIndexPageSeo
        title={
          isApproved
            ? 'Pedido confirmado'
            : isChecking
              ? 'Confirmando pagamento'
              : canRetry
                ? 'Não foi possível confirmar o pagamento'
                : 'Pagamento não confirmado'
        }
        path={PATHS.success}
      />
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-8">
            <div className="relative inline-block mb-6">
              {isApproved ? (
                <CheckCircle2 className="w-24 h-24 mx-auto text-primary" />
              ) : (
                <Clock className="w-24 h-24 mx-auto text-primary" />
              )}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
              {isApproved
                ? isWellnessEvent
                  ? 'Inscrição confirmada!'
                  : 'Pagamento confirmado!'
                : isChecking
                  ? 'Confirmando pagamento'
                  : canRetry
                    ? 'Não foi possível confirmar o pagamento'
                    : 'Pagamento não confirmado'}
            </h1>
          </div>

          <div className="bg-card border border-primary/20 rounded-lg p-6 md:p-8 mb-6">
            <p className="text-muted-foreground">
              {isApproved && isWellnessEvent ? (
                <>
                  Sua inscrição no <strong className="text-foreground">Wellness Experience</strong> foi
                  processada com sucesso. Em breve você receberá a confirmação e os detalhes do evento no seu{' '}
                  <strong className="text-foreground">WhatsApp</strong>.
                  {wellnessStored?.formData?.companionName && (
                    <>
                      {' '}
                      Acompanhante:{' '}
                      <strong className="text-foreground">
                        {wellnessStored.formData.companionName}
                      </strong>
                      .
                    </>
                  )}
                </>
              ) : isApproved ? (
                <>
                  Seu pagamento foi processado com sucesso. Em alguns minutos você receberá a
                  confirmação e os próximos passos no seu{' '}
                  <strong className="text-foreground">WhatsApp</strong>.
                </>
              ) : isChecking ? (
                <>
                  Estamos confirmando este pagamento com o servidor. A compra só é registrada se o
                  retorno for aprovado.
                </>
              ) : canRetry ? (
                <>
                  Não foi possível consultar o pagamento agora. Nada foi registrado. Você pode tentar de
                  novo sem gerar uma compra duplicada.
                </>
              ) : (
                <>
                  Esta página não recebeu uma confirmação de pagamento aprovado. Se você já pagou, aguarde
                  a mensagem no WhatsApp ou fale com a Maju antes de tentar de novo.
                </>
              )}
            </p>
            {isApproved && !isWellnessEvent && (
              <p className="text-sm text-muted-foreground mt-3">
                O conteúdo fica no <strong className="text-foreground">aplicativo Majunity GO</strong>. Use o
                mesmo e-mail da compra ao criar a conta abaixo para o acesso ser liberado.
              </p>
            )}
            {paymentId && (
              <p className="text-xs text-muted-foreground mt-3">
                ID da transação: {paymentId}
              </p>
            )}
          </div>

          {/* CTA: Criar conta para acessar o app (apenas se aprovado e não logado) */}
          {isApproved && !isWellnessEvent && !isAuthenticated && !user && (
            <div className="bg-muted/50 border border-border rounded-lg p-6 mb-6 text-left">
              <h2 className="font-display text-lg font-semibold mb-2 flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Acesse o app com sua conta
              </h2>
              <ol className="text-sm text-muted-foreground mb-4 list-decimal list-inside space-y-2">
                <li>Crie sua conta com o <strong className="text-foreground">mesmo e-mail da compra</strong>.</li>
                <li>Baixe o app nos links abaixo (ou peça o link pelo WhatsApp se precisar).</li>
              </ol>
              <div className="flex flex-col gap-2 mb-4">
                {PLAY_STORE_URL ? (
                  <Button variant="outline" className="w-full justify-between min-h-[48px]" asChild>
                    <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
                      Abrir na Google Play
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  </Button>
                ) : null}
                {APP_STORE_URL ? (
                  <Button variant="outline" className="w-full justify-between min-h-[48px]" asChild>
                    <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer">
                      Abrir na App Store
                      <ExternalLink className="w-4 h-4 shrink-0" />
                    </a>
                  </Button>
                ) : null}
                {!PLAY_STORE_URL && !APP_STORE_URL ? (
                  <p className="text-sm text-muted-foreground">
                    Use o WhatsApp abaixo para receber o link oficial do aplicativo na sua loja (Android ou
                    iPhone).
                  </p>
                ) : null}
                <Button variant="secondary" className="w-full min-h-[48px]" asChild>
                  <a href={WHATSAPP_APP_HELP} target="_blank" rel="noopener noreferrer">
                    WhatsApp — link do app / dúvidas
                  </a>
                </Button>
              </div>
              <Button
                size="lg"
                className="w-full min-h-[48px]"
                onClick={() => setShowAuthModal(true)}
              >
                Criar conta para acessar o app
              </Button>
            </div>
          )}

          {canRetry ? (
            <Button
              onClick={() => setAttempt((current) => current + 1)}
              size="lg"
              className="mb-3 w-full sm:w-auto min-h-[48px]"
            >
              Tentar confirmar de novo
            </Button>
          ) : null}
          <Button
            onClick={() => navigate(isWellnessEvent && isApproved ? WELLNESS_INSCRICAO_PATH : '/')}
            size="lg"
            className="w-full sm:w-auto min-h-[48px]"
            variant={canRetry ? 'outline' : 'default'}
          >
            <Home className="w-4 h-4 mr-2" />
            {isWellnessEvent && isApproved ? 'Voltar ao evento' : 'Voltar para a Home'}
          </Button>
        </div>
      </main>
      <Footer />

      <AuthModal
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        initialEmail={initialEmail}
        initialName={initialName}
        initialWhatsapp={initialWhatsapp}
        defaultTab="signup"
      />
    </div>
  );
};

export default Success;
