import { MP_BACKEND_URL } from '@/services/checkout';

/**
 * Consulta o status atual do pagamento na API do Mercado Pago via backend (token seguro no servidor).
 * O retorno na URL do checkout (pending/success) pode estar defasado em relação ao PIX — por isso este endpoint existe.
 * A resposta não traz o valor cobrado.
 *
 * Backend (VPS): GET /payment-status?payment_id=NUMERO
 * Resposta conhecida: { "status": "approved" | "pending" | "rejected", "source": "firestore" | "mercado_pago" }.
 * Não inclui valor nem moeda. Para o purchase usar o valor liquidado, o mesmo
 * endpoint precisaria devolver, para esse payment_id:
 * `transaction_amount` (reais) e `currency` ("BRL"), lidos de
 * `purchases/{paymentId}` ou de `transaction_amount` / `currency_id` do pagamento.
 * No servidor: fetch `https://api.mercadopago.com/v1/payments/${id}` com Bearer token; o CORS do backend precisa permitir https://majusantos.com.br.
 */
export interface PaymentStatusReport {
  status: string | null;
  source: 'firestore' | 'mercado_pago' | null;
  error: 'network' | 'http' | 'parse' | null;
}

export async function fetchPaymentStatusFromBackend(paymentId: string): Promise<PaymentStatusReport> {
  const id = paymentId.trim();
  if (!id) return { status: null, source: null, error: 'parse' };

  try {
    const url = `${MP_BACKEND_URL}/payment-status?payment_id=${encodeURIComponent(id)}`;
    const res = await fetch(url);
    if (!res.ok) return { status: null, source: null, error: 'http' };
    const data = (await res.json()) as { status?: string; source?: 'firestore' | 'mercado_pago' };
    if (typeof data.status === 'string') {
      return { status: data.status, source: data.source ?? null, error: null };
    }
    return { status: null, source: null, error: 'parse' };
  } catch {
    return { status: null, source: null, error: 'network' };
  }
}

const AWAITING_CAPTURE = new Set(['authorized', 'pending_capture']);

export function normalizePaymentStatus(status: string | null | undefined): string {
  return (status ?? '').trim().toLowerCase();
}

/**
 * Autorizado ou aguardando captura ainda não é pagamento efetivado.
 * A trava de compra precisa continuar livre até chegar `approved`.
 */
export function isAwaitingCaptureStatus(status: string | null, statusDetail?: string | null): boolean {
  return (
    AWAITING_CAPTURE.has(normalizePaymentStatus(status)) ||
    AWAITING_CAPTURE.has(normalizePaymentStatus(statusDetail))
  );
}

/**
 * Só `approved` conta como pagamento aprovado.
 * É o valor do campo `status` na API do Mercado Pago e o que BACK_URLS.md
 * descreve na query `status` da URL de sucesso.
 * `authorized` e `pending_capture` ficam de fora: a captura ainda não ocorreu.
 * `APRO` também fica de fora: no Mercado Pago é o nome do titular do cartão
 * de teste que gera um pagamento `approved`, não um status de retorno nem
 * da API. O contrato deste site (back_urls e GET /payment-status) não o usa.
 */
export function isApprovedMpStatus(status: string | null, statusDetail?: string | null): boolean {
  if (isAwaitingCaptureStatus(status, statusDetail)) return false;
  return normalizePaymentStatus(status) === 'approved';
}
