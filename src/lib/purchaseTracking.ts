/**
 * Confirmação de pagamento em /success e /obrigado.
 * A compra só dispara depois que GET /payment-status devolve `approved`
 * para o payment_id (ou collection_id) do checkout. A query da URL não
 * substitui essa resposta: se divergir, vale o backend.
 * Consulta com falha não grava trava, para a próxima tentativa poder medir.
 * `authorized` e `pending_capture` seguem para /pending com o mesmo id.
 *
 * Travas independentes: o Pixel usa `maju-purchase-tracked:{id}`;
 * o GA4 usa `maju-ga4-purchase:{id}` e só a grava depois do gtag aceitar.
 *
 * A medição no navegador depende de a pessoa voltar a estas rotas.
 * O GA4 e o Pixel só carregam depois do aceite dos cookies. Quem não volta,
 * ou recusa a medição, não gera purchase aqui.
 *
 * O valor continua o do checkout salvo no navegador. GET /payment-status
 * não devolve transaction_amount nem currency.
 */
import { trackGa4Purchase } from '@/lib/ga4';
import type { PendingPurchase } from '@/lib/pendingPurchase';
import { trackPurchase } from '@/lib/pixel';
import { PATHS } from '@/config/site';
import {
  isApprovedMpStatus,
  normalizePaymentStatus,
  type PaymentStatusReport,
} from '@/services/paymentStatus';

const PIXEL_PURCHASE_PREFIX = 'maju-purchase-tracked:';
const GA4_PURCHASE_PREFIX = 'maju-ga4-purchase:';

const FOLLOW_UP_STATUSES = new Set([
  'pending',
  'in_process',
  'inprocess',
  'authorized',
  'pending_capture',
]);

export interface ApprovedPurchaseInput {
  status: string | null;
  /** `status_detail` da URL de retorno, quando o Mercado Pago envia. */
  statusDetail?: string | null;
  paymentId: string;
  purchase: PendingPurchase | null;
}

export interface ReturnedPurchaseInput {
  /** Status da URL de retorno. Não autoriza a compra sozinho. */
  urlStatus?: string | null;
  urlStatusDetail?: string | null;
  paymentId: string;
  purchase: PendingPurchase | null;
  preferenceId?: string | null;
  email?: string | null;
}

export type ReturnedPurchaseDecision =
  | {
      action: 'confirmed';
      paymentId: string;
      pixelSent: boolean;
      ga4Sent: boolean;
      urlDiverged: boolean;
    }
  | { action: 'follow'; paymentId: string; path: string; backendStatus: string; urlDiverged: boolean }
  | { action: 'retry'; paymentId: string }
  | { action: 'declined'; paymentId: string; backendStatus: string; urlDiverged: boolean };

export interface ApprovedPurchaseResult {
  pixelSent: boolean;
  ga4Sent: boolean;
}

function readFlag(key: string): boolean {
  try {
    return sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function writeFlag(key: string): void {
  try {
    sessionStorage.setItem(key, '1');
  } catch {
    // a chamada atual segue; sem storage não há trava entre recargas
  }
}

export function recordApprovedPurchase(input: ApprovedPurchaseInput): ApprovedPurchaseResult {
  const result: ApprovedPurchaseResult = { pixelSent: false, ga4Sent: false };
  if (!isApprovedMpStatus(input.status, input.statusDetail)) return result;

  const purchase = input.purchase;
  if (!purchase || purchase.valueCents <= 0) return result;

  const paymentId = input.paymentId.trim();
  const pixelKey = `${PIXEL_PURCHASE_PREFIX}${paymentId || 'sem-id'}`;

  if (!readFlag(pixelKey)) {
    writeFlag(pixelKey);
    try {
      result.pixelSent = trackPurchase(
        purchase.valueCents,
        paymentId || undefined,
        purchase.contentIds,
        purchase.contentName,
      );
    } catch {
      result.pixelSent = false;
    }
  }

  if (!paymentId) return result;

  const ga4Key = `${GA4_PURCHASE_PREFIX}${paymentId}`;
  if (readFlag(ga4Key)) return result;

  const sent = trackGa4Purchase(paymentId, purchase);
  if (!sent) return result;

  writeFlag(ga4Key);
  result.ga4Sent = true;
  return result;
}

/** /pending com o id do checkout e status pendente, para não voltar direto ao sucesso. */
export function paymentFollowUpPath(
  paymentId: string,
  extra?: { preferenceId?: string | null; email?: string | null },
): string {
  const params = new URLSearchParams();
  params.set('payment_id', paymentId.trim());
  params.set('status', 'pending');
  const preferenceId = extra?.preferenceId?.trim();
  const email = extra?.email?.trim();
  if (preferenceId) params.set('preference_id', preferenceId);
  if (email) params.set('email', email);
  return `${PATHS.pending}?${params.toString()}`;
}

function followsUp(status: string | null): boolean {
  return FOLLOW_UP_STATUSES.has(normalizePaymentStatus(status));
}

function urlDiverges(urlStatus: string | null | undefined, backendStatus: string): boolean {
  const url = normalizePaymentStatus(urlStatus);
  if (!url) return false;
  return url !== normalizePaymentStatus(backendStatus);
}

/**
 * Consulta o backend antes de medir. A URL entra só para registrar a
 * divergência no chamador; a decisão usa o status devolvido.
 */
export async function confirmReturnedPurchase(
  input: ReturnedPurchaseInput,
  fetchStatus: (paymentId: string) => Promise<PaymentStatusReport>,
): Promise<ReturnedPurchaseDecision> {
  const paymentId = input.paymentId.trim();
  if (!paymentId) return { action: 'retry', paymentId: '' };

  let report: PaymentStatusReport;
  try {
    report = await fetchStatus(paymentId);
  } catch {
    return { action: 'retry', paymentId };
  }

  if (report.error || !report.status) return { action: 'retry', paymentId };

  const urlDiverged = urlDiverges(input.urlStatus, report.status);

  if (isApprovedMpStatus(report.status)) {
    const recorded = recordApprovedPurchase({
      status: report.status,
      paymentId,
      purchase: input.purchase,
    });
    return {
      action: 'confirmed',
      paymentId,
      pixelSent: recorded.pixelSent,
      ga4Sent: recorded.ga4Sent,
      urlDiverged,
    };
  }

  if (followsUp(report.status)) {
    return {
      action: 'follow',
      paymentId,
      backendStatus: report.status,
      urlDiverged,
      path: paymentFollowUpPath(paymentId, {
        preferenceId: input.preferenceId,
        email: input.email,
      }),
    };
  }

  return { action: 'declined', paymentId, backendStatus: report.status, urlDiverged };
}
