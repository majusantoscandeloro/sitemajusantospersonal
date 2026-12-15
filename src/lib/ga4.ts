/**
 * Eventos do GA4. O gtag só existe depois do aceite em AnalyticsInit.
 * Recusar cookies, ou a tag ainda não ter carregado, faz o envio falhar
 * sem gravar trava — um aceite posterior ainda pode medir a mesma ação.
 * Nenhum parâmetro leva nome, e-mail, telefone ou resposta de saúde.
 */
import { getConsent } from '@/lib/consent';
import { centsToReais } from '@/lib/pixel';
import type { PendingPurchase } from '@/lib/pendingPurchase';

export const GA4_CURRENCY = 'BRL';

export const GA4_EVENTS = {
  preCadastroClick: 'consultoria_pre_cadastro_click',
  preCadastroConcluido: 'consultoria_pre_cadastro_concluido',
  addToCart: 'add_to_cart',
  beginCheckout: 'begin_checkout',
  purchase: 'purchase',
} as const;

const BEGIN_CHECKOUT_PREFIX = 'maju-begin-checkout:';

const BLOCKED_GA4_PARAMS = new Set([
  'email',
  'e-mail',
  'mail',
  'name',
  'nome',
  'full_name',
  'firstname',
  'lastname',
  'phone',
  'telefone',
  'whatsapp',
  'cpf',
  'health',
  'saude',
  'saúde',
]);

export interface MeasuredLine {
  itemId: string;
  itemName: string;
  priceCents: number;
  quantity: number;
}

export interface Ga4Item {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
}

export function roundBrl(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * 100) / 100;
}

export function sanitizeGa4Params(value: unknown): unknown {
  if (Array.isArray(value)) return value.map((entry) => sanitizeGa4Params(entry));
  if (!value || typeof value !== 'object') return value;

  const clean: Record<string, unknown> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (BLOCKED_GA4_PARAMS.has(key.toLowerCase())) continue;
    if (entry == null || entry === '') continue;
    clean[key] = sanitizeGa4Params(entry);
  }
  return clean;
}

/** Envia só com consentimento aceito e gtag já instalado. Não grava trava. */
export function sendGa4Event(eventName: string, params: Record<string, unknown>): boolean {
  try {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return false;
    if (getConsent() !== 'accepted') return false;
    const safe = sanitizeGa4Params(params);
    if (!safe || typeof safe !== 'object' || Array.isArray(safe)) return false;
    window.gtag('event', eventName, safe);
    return true;
  } catch {
    return false;
  }
}

export function toGa4Items(lines: MeasuredLine[]): Ga4Item[] {
  return lines.flatMap((line) => {
    const quantity = Number.isFinite(line.quantity) ? Math.round(line.quantity) : 0;
    const price = centsToReais(line.priceCents);
    if (!line.itemId || quantity <= 0 || price <= 0) return [];
    return [
      {
        item_id: line.itemId,
        item_name: line.itemName || line.itemId,
        price,
        quantity,
      },
    ];
  });
}

export function purchaseToGa4Items(purchase: PendingPurchase): Ga4Item[] {
  const stored = purchase.items?.map((item) => ({
    itemId: item.itemId,
    itemName: item.itemName,
    priceCents: item.priceCents,
    quantity: item.quantity,
  }));
  const fromStored = stored ? toGa4Items(stored) : [];
  if (fromStored.length > 0) return fromStored;

  const value = centsToReais(purchase.valueCents);
  if (value <= 0) return [];
  const itemId = purchase.contentIds.find((id) => Boolean(id)) || 'pedido';
  return [
    {
      item_id: itemId,
      item_name: purchase.contentName || itemId,
      price: value,
      quantity: 1,
    },
  ];
}

function lineValue(items: Ga4Item[]): number {
  return roundBrl(items.reduce((sum, item) => sum + item.price * item.quantity, 0));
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
    // sem storage a visita atual ainda pode enviar; a trava fica só na memória da chamada
  }
}

function lineSignature(lines: MeasuredLine[]): string {
  return lines
    .map((line) => `${line.itemId}:${Math.round(line.quantity)}:${Math.round(line.priceCents)}`)
    .sort()
    .join('|');
}

/** Inclusão efetiva de um programa. Quem já está sozinho no carrinho não dispara de novo. */
export function trackAddToCart(line: MeasuredLine): boolean {
  const items = toGa4Items([line]);
  if (items.length === 0) return false;
  return sendGa4Event(GA4_EVENTS.addToCart, {
    currency: GA4_CURRENCY,
    value: lineValue(items),
    items,
  });
}

/**
 * Uma vez por combinação de item, quantidade e preço na sessão.
 * Voltar à mesma tela de checkout não conta outra saída.
 * Sem consentimento a trava não é gravada.
 */
export function trackBeginCheckout(lines: MeasuredLine[]): boolean {
  const valid = lines.filter((line) => toGa4Items([line]).length > 0);
  if (valid.length === 0) return false;

  const key = `${BEGIN_CHECKOUT_PREFIX}${lineSignature(valid)}`;
  if (readFlag(key)) return false;

  const items = toGa4Items(valid);
  const sent = sendGa4Event(GA4_EVENTS.beginCheckout, {
    currency: GA4_CURRENCY,
    value: lineValue(items),
    items,
  });
  if (!sent) return false;
  writeFlag(key);
  return true;
}

/** Compra no GA4, separada do Pixel. Exige transaction_id estável. */
export function trackGa4Purchase(transactionId: string, purchase: PendingPurchase): boolean {
  const id = transactionId.trim();
  const value = centsToReais(purchase.valueCents);
  if (!id || value <= 0) return false;
  const items = purchaseToGa4Items(purchase);
  if (items.length === 0) return false;
  return sendGa4Event(GA4_EVENTS.purchase, {
    transaction_id: id,
    value,
    currency: GA4_CURRENCY,
    items,
  });
}
