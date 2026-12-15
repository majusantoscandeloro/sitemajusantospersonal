import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { shouldMeasureAddToCart } from '@/lib/cartItems';
import { clearConsent, setConsent } from '@/lib/consent';
import {
  GA4_EVENTS,
  sanitizeGa4Params,
  sendGa4Event,
  trackAddToCart,
  trackBeginCheckout,
  trackGa4Purchase,
} from '@/lib/ga4';
import {
  pendingPurchaseFromLine,
  readPendingPurchase,
  savePendingPurchase,
  type PendingPurchase,
} from '@/lib/pendingPurchase';
import { confirmReturnedPurchase, recordApprovedPurchase } from '@/lib/purchaseTracking';
import type { PaymentStatusReport } from '@/services/paymentStatus';
import {
  PRE_CADASTRO_CONCLUSION_DEPENDENCY,
  isConsultoriaPreCadastroUrl,
  preCadastroPageFromPathname,
  trackInternalCta,
  trackPreCadastroClick,
} from '@/lib/serviceLead';

const gaCalls: unknown[][] = [];
const pixelCalls: unknown[][] = [];

function installTags() {
  window.gtag = (...args: unknown[]) => {
    gaCalls.push(args);
  };
  window.fbq = ((...args: unknown[]) => {
    pixelCalls.push(args);
  }) as Window['fbq'];
}

function gaEvents(name: string): Record<string, unknown>[] {
  return gaCalls
    .filter((call) => call[0] === 'event' && call[1] === name)
    .map((call) => call[2] as Record<string, unknown>);
}

const program = pendingPurchaseFromLine({
  itemId: 'hipertrofia_feminina',
  itemName: 'Hipertrofia Feminina',
  priceCents: 6990,
  quantity: 1,
});

beforeEach(() => {
  gaCalls.length = 0;
  pixelCalls.length = 0;
  clearConsent();
  sessionStorage.clear();
  localStorage.clear();
  delete window.gtag;
  delete window.fbq;
});

afterEach(() => {
  clearConsent();
  sessionStorage.clear();
  localStorage.clear();
});

describe('pré-cadastro', () => {
  it('clique não dispara conclusão; conclusão só após gravação no formulário interno', () => {
    expect(PRE_CADASTRO_CONCLUSION_DEPENDENCY).toContain('pre_cadastros');
    expect(PRE_CADASTRO_CONCLUSION_DEPENDENCY).toContain('/consultoria-online/pre-cadastro');
    expect(PRE_CADASTRO_CONCLUSION_DEPENDENCY).toContain('AppOnFit');
    setConsent('accepted');
    installTags();

    expect(
      trackPreCadastroClick({
        page: 'home',
        cta_position: 'card',
        plan: 'consultoria_mensal',
        plan_name: 'Consultoria VIP — Mensal',
      }),
    ).toBe(true);

    expect(gaEvents(GA4_EVENTS.preCadastroConcluido)).toHaveLength(0);
    expect(gaEvents(GA4_EVENTS.preCadastroClick)).toEqual([
      {
        page: 'home',
        cta_position: 'card',
        plan: 'consultoria_mensal',
        plan_name: 'Consultoria VIP — Mensal',
      },
    ]);
  });

  it('cada clique gera uma saída, sem dados da pessoa', () => {
    setConsent('accepted');
    installTags();
    trackPreCadastroClick({
      page: 'consultoria_online',
      cta_position: 'planos',
      plan: 'consultoria_trimestral',
      plan_name: 'Consultoria VIP Trimestral',
    });
    trackPreCadastroClick({
      page: 'consultoria_online',
      cta_position: 'modal',
      plan: 'consultoria_trimestral',
      plan_name: 'Consultoria VIP Trimestral',
    });

    expect(gaEvents(GA4_EVENTS.preCadastroClick)).toHaveLength(2);
    const payload = JSON.stringify(gaCalls);
    expect(payload).not.toContain('email');
    expect(payload).not.toContain('whatsapp');
    expect(payload).not.toContain('@');
  });

  it('mantém o select_content da landing e soma o clique de saída', () => {
    setConsent('accepted');
    installTags();
    trackInternalCta('planos', 'planos', 'consultoria_online');
    trackPreCadastroClick({
      page: 'consultoria_online',
      cta_position: 'planos',
      plan: 'consultoria_semestral',
    });

    expect(gaEvents('select_content')).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.preCadastroClick)).toHaveLength(1);
  });

  it('reconhece destino interno, externo e a página do clique', () => {
    expect(isConsultoriaPreCadastroUrl('https://apponfit.web.app/')).toBe(true);
    expect(isConsultoriaPreCadastroUrl('https://apponfit.web.app/inicio?plano=mensal')).toBe(true);
    expect(isConsultoriaPreCadastroUrl('https://apponfit.web.app.evil.com/')).toBe(false);
    expect(isConsultoriaPreCadastroUrl('/consultoria-online/pre-cadastro')).toBe(true);
    expect(isConsultoriaPreCadastroUrl('https://majusantos.com.br/consultoria-online')).toBe(false);
    expect(preCadastroPageFromPathname('/')).toBe('home');
    expect(preCadastroPageFromPathname('/consultoria-online')).toBe('consultoria_online');
    expect(preCadastroPageFromPathname('/consultoria-online/pre-cadastro')).toBe(
      'consultoria_online',
    );
    expect(preCadastroPageFromPathname('/links')).toBe('links');
  });

  it('não envia o clique quando os cookies foram recusados', () => {
    setConsent('rejected');
    installTags();
    expect(
      trackPreCadastroClick({ page: 'home', cta_position: 'card', plan: 'consultoria_mensal' }),
    ).toBe(false);
    expect(gaCalls).toHaveLength(0);
  });
});

describe('carrinho e checkout', () => {
  const line = {
    itemId: 'hipertrofia_feminina',
    itemName: 'Hipertrofia Feminina',
    priceCents: 6990,
    quantity: 1,
  };

  it('não mede de novo a mesma linha sozinha no carrinho', () => {
    expect(shouldMeasureAddToCart([], '21')).toBe(true);
    expect(shouldMeasureAddToCart(['21'], '21')).toBe(false);
    expect(shouldMeasureAddToCart(['21'], '22')).toBe(true);
  });

  it('envia add_to_cart em BRL com valor e item', () => {
    setConsent('accepted');
    installTags();
    expect(trackAddToCart(line)).toBe(true);
    expect(gaEvents(GA4_EVENTS.addToCart)).toEqual([
      {
        currency: 'BRL',
        value: 69.9,
        items: [
          {
            item_id: 'hipertrofia_feminina',
            item_name: 'Hipertrofia Feminina',
            price: 69.9,
            quantity: 1,
          },
        ],
      },
    ]);
  });

  it('dispara begin_checkout uma vez e ignora o retorno da mesma tela', () => {
    setConsent('accepted');
    installTags();
    expect(trackBeginCheckout([line])).toBe(true);
    expect(trackBeginCheckout([line])).toBe(false);
    expect(gaEvents(GA4_EVENTS.beginCheckout)).toHaveLength(1);

    expect(
      trackBeginCheckout([
        { ...line, itemId: 'start_inicial', itemName: 'Start Inicial', priceCents: 4000 },
      ]),
    ).toBe(true);
    expect(gaEvents(GA4_EVENTS.beginCheckout)).toHaveLength(2);
  });

  it('não trava o checkout se o cookie ainda foi recusado', () => {
    setConsent('rejected');
    installTags();
    expect(trackBeginCheckout([line])).toBe(false);
    expect(gaCalls).toHaveLength(0);

    setConsent('accepted');
    expect(trackBeginCheckout([line])).toBe(true);
    expect(gaEvents(GA4_EVENTS.beginCheckout)).toHaveLength(1);
  });

  it('não envia inclusão com preço zero', () => {
    setConsent('accepted');
    installTags();
    expect(trackAddToCart({ ...line, priceCents: 0 })).toBe(false);
    expect(gaCalls).toHaveLength(0);
  });
});

describe('compra aprovada', () => {
  it('guarda item e total para a confirmação', () => {
    const pending = pendingPurchaseFromLine({
      itemId: 'start_inicial',
      itemName: 'Start Inicial',
      priceCents: 4000,
      quantity: 1,
    });
    savePendingPurchase(pending);
    expect(readPendingPurchase()).toEqual(pending);
  });

  it('envia Pixel e GA4 separados, com transaction_id estável', () => {
    setConsent('accepted');
    installTags();

    const first = recordApprovedPurchase({
      status: 'approved',
      paymentId: 'pay-99',
      purchase: program,
    });
    expect(first).toEqual({ pixelSent: true, ga4Sent: true });

    expect(pixelCalls).toEqual([
      [
        'track',
        'Purchase',
        expect.objectContaining({
          value: 69.9,
          currency: 'BRL',
          order_id: 'pay-99',
          content_ids: ['hipertrofia_feminina'],
        }),
      ],
    ]);
    expect(gaEvents(GA4_EVENTS.purchase)).toEqual([
      {
        transaction_id: 'pay-99',
        value: 69.9,
        currency: 'BRL',
        items: [
          {
            item_id: 'hipertrofia_feminina',
            item_name: 'Hipertrofia Feminina',
            price: 69.9,
            quantity: 1,
          },
        ],
      },
    ]);

    const second = recordApprovedPurchase({
      status: 'approved',
      paymentId: 'pay-99',
      purchase: program,
    });
    expect(second).toEqual({ pixelSent: false, ga4Sent: false });
    expect(pixelCalls).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(1);
  });

  it('não gera compra pendente, recusada ou sem valor', () => {
    setConsent('accepted');
    installTags();
    for (const status of ['pending', 'rejected', 'in_process', '']) {
      expect(
        recordApprovedPurchase({ status, paymentId: 'pay-1', purchase: program }),
      ).toEqual({ pixelSent: false, ga4Sent: false });
    }
    expect(
      recordApprovedPurchase({
        status: 'approved',
        paymentId: 'pay-1',
        purchase: { ...program, valueCents: 0 },
      }),
    ).toEqual({ pixelSent: false, ga4Sent: false });
    expect(pixelCalls).toHaveLength(0);
    expect(gaCalls).toHaveLength(0);
    expect(sessionStorage.getItem('maju-purchase-tracked:pay-1')).toBeNull();
    expect(sessionStorage.getItem('maju-ga4-purchase:pay-1')).toBeNull();
  });

  it('não envia GA4 sem identificador estável e ainda deduplica o Pixel', () => {
    setConsent('accepted');
    installTags();
    const first = recordApprovedPurchase({
      status: 'approved',
      paymentId: '  ',
      purchase: program,
    });
    expect(first.pixelSent).toBe(true);
    expect(first.ga4Sent).toBe(false);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(0);
    expect(sessionStorage.getItem('maju-purchase-tracked:sem-id')).toBe('1');

    const second = recordApprovedPurchase({
      status: 'approved',
      paymentId: '',
      purchase: program,
    });
    expect(second).toEqual({ pixelSent: false, ga4Sent: false });
    expect(pixelCalls).toHaveLength(1);
  });

  it('mede o GA4 depois do aceite, sem repetir o Pixel', () => {
    installTags();
    setConsent('rejected');
    const blocked = recordApprovedPurchase({
      status: 'approved',
      paymentId: 'pay-7',
      purchase: program,
    });
    expect(blocked.ga4Sent).toBe(false);
    expect(gaCalls).toHaveLength(0);

    setConsent('accepted');
    const allowed = recordApprovedPurchase({
      status: 'approved',
      paymentId: 'pay-7',
      purchase: program,
    });
    expect(allowed.pixelSent).toBe(false);
    expect(allowed.ga4Sent).toBe(true);
    expect(pixelCalls).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(1);
  });

  it('envia o GA4 mesmo se o Pixel já tinha sido travado', () => {
    setConsent('accepted');
    installTags();
    sessionStorage.setItem('maju-purchase-tracked:pay-3', '1');
    const result = recordApprovedPurchase({
      status: 'approved',
      paymentId: 'pay-3',
      purchase: program,
    });
    expect(result).toEqual({ pixelSent: false, ga4Sent: true });
  });

  it('espera a captura e conta uma única compra depois da aprovação', () => {
    setConsent('accepted');
    installTags();
    const paymentId = 'pay-capture';

    for (const status of ['authorized', 'pending_capture']) {
      expect(
        recordApprovedPurchase({ status, paymentId, purchase: program }),
      ).toEqual({ pixelSent: false, ga4Sent: false });
    }
    expect(
      recordApprovedPurchase({
        status: 'approved',
        statusDetail: 'pending_capture',
        paymentId,
        purchase: program,
      }),
    ).toEqual({ pixelSent: false, ga4Sent: false });
    expect(recordApprovedPurchase({ status: 'APRO', paymentId, purchase: program })).toEqual({
      pixelSent: false,
      ga4Sent: false,
    });

    expect(sessionStorage.getItem(`maju-purchase-tracked:${paymentId}`)).toBeNull();
    expect(sessionStorage.getItem(`maju-ga4-purchase:${paymentId}`)).toBeNull();
    expect(pixelCalls).toHaveLength(0);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(0);

    const approved = recordApprovedPurchase({
      status: 'approved',
      paymentId,
      purchase: program,
    });
    expect(approved).toEqual({ pixelSent: true, ga4Sent: true });

    const reload = recordApprovedPurchase({
      status: 'approved',
      paymentId,
      purchase: program,
    });
    expect(reload).toEqual({ pixelSent: false, ga4Sent: false });
    expect(pixelCalls).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)[0]).toMatchObject({
      transaction_id: paymentId,
      value: 69.9,
      currency: 'BRL',
    });
  });

  it('reconstrói o item de uma confirmação antiga sem a lista nova', () => {
    setConsent('accepted');
    installTags();
    const legacy: PendingPurchase = {
      valueCents: 4000,
      contentIds: ['start_inicial'],
      contentName: 'Start Inicial',
    };
    expect(trackGa4Purchase('pay-legacy', legacy)).toBe(true);
    expect(gaEvents(GA4_EVENTS.purchase)[0]).toMatchObject({
      transaction_id: 'pay-legacy',
      value: 40,
      currency: 'BRL',
      items: [{ item_id: 'start_inicial', item_name: 'Start Inicial', price: 40, quantity: 1 }],
    });
  });

  it('remove nome, e-mail, telefone e saúde do payload', () => {
    setConsent('accepted');
    installTags();
    sendGa4Event('purchase', {
      transaction_id: 'pay-1',
      value: 40,
      currency: 'BRL',
      email: 'aluna@example.com',
      name: 'Maria',
      whatsapp: '14999999999',
      phone: '14999999999',
      saude: 'lesão no joelho',
      items: [
        {
          item_id: 'start_inicial',
          item_name: 'Start Inicial',
          price: 40,
          quantity: 1,
          email: 'aluna@example.com',
        },
      ],
    });

    const payload = gaEvents('purchase')[0];
    expect(payload.email).toBeUndefined();
    expect(payload.name).toBeUndefined();
    expect(payload.whatsapp).toBeUndefined();
    expect(payload.phone).toBeUndefined();
    expect(payload.saude).toBeUndefined();
    expect(payload.items).toEqual([
      {
        item_id: 'start_inicial',
        item_name: 'Start Inicial',
        price: 40,
        quantity: 1,
      },
    ]);
    expect(JSON.stringify(payload)).not.toContain('aluna@');
    expect(JSON.stringify(payload)).not.toContain('joelho');
  });
});

describe('confirmação pelo backend', () => {
  function report(
    status: string | null,
    error: PaymentStatusReport['error'] = null,
  ): PaymentStatusReport {
    return { status, source: status ? 'mercado_pago' : null, error };
  }

  function locks(paymentId: string) {
    return {
      pixel: sessionStorage.getItem(`maju-purchase-tracked:${paymentId}`),
      ga4: sessionStorage.getItem(`maju-ga4-purchase:${paymentId}`),
    };
  }

  it('não conta compra quando a URL está aprovada e o backend ainda está pendente', async () => {
    setConsent('accepted');
    installTags();
    const paymentId = 'pay-diverge-pending';
    const seen: string[] = [];

    const decision = await confirmReturnedPurchase(
      { urlStatus: 'approved', paymentId, purchase: program, preferenceId: 'pref-1' },
      async (id) => {
        seen.push(id);
        return report('pending');
      },
    );

    expect(seen).toEqual([paymentId]);
    expect(decision).toMatchObject({
      action: 'follow',
      paymentId,
      urlDiverged: true,
      backendStatus: 'pending',
    });
    if (decision.action === 'follow') {
      const path = new URL(decision.path, 'https://majusantos.com.br');
      expect(path.pathname).toBe('/pending');
      expect(path.searchParams.get('payment_id')).toBe(paymentId);
      expect(path.searchParams.get('status')).toBe('pending');
      expect(path.searchParams.get('preference_id')).toBe('pref-1');
    }
    expect(pixelCalls).toHaveLength(0);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(0);
    expect(locks(paymentId)).toEqual({ pixel: null, ga4: null });
  });

  it('conta uma compra por canal quando a URL está pendente e o backend aprovou', async () => {
    setConsent('accepted');
    installTags();
    const paymentId = 'pay-diverge-approved';

    const first = await confirmReturnedPurchase(
      { urlStatus: 'pending', paymentId, purchase: program },
      async () => report('approved'),
    );
    expect(first).toMatchObject({
      action: 'confirmed',
      urlDiverged: true,
      pixelSent: true,
      ga4Sent: true,
    });

    const reload = await confirmReturnedPurchase(
      { urlStatus: 'pending', paymentId, purchase: program },
      async () => report('approved'),
    );
    expect(reload).toMatchObject({ pixelSent: false, ga4Sent: false });
    expect(pixelCalls).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)[0]).toMatchObject({
      transaction_id: paymentId,
      currency: 'BRL',
    });
  });

  it('deixa as travas livres se a consulta falhar e conta uma vez depois da aprovação', async () => {
    setConsent('accepted');
    installTags();
    const paymentId = 'pay-retry';
    let calls = 0;

    const failed = await confirmReturnedPurchase(
      { urlStatus: 'approved', paymentId, purchase: program },
      async () => {
        calls += 1;
        return report(null, 'network');
      },
    );
    expect(failed).toEqual({ action: 'retry', paymentId });
    expect(pixelCalls).toHaveLength(0);
    expect(gaCalls).toHaveLength(0);
    expect(locks(paymentId)).toEqual({ pixel: null, ga4: null });

    const approved = await confirmReturnedPurchase(
      { urlStatus: 'approved', paymentId, purchase: program },
      async () => {
        calls += 1;
        return report('approved');
      },
    );
    expect(approved).toMatchObject({ action: 'confirmed', pixelSent: true, ga4Sent: true });

    const reload = await confirmReturnedPurchase(
      { urlStatus: 'approved', paymentId, purchase: program },
      async () => report('approved'),
    );
    expect(reload).toMatchObject({ pixelSent: false, ga4Sent: false });
    expect(calls).toBe(2);
    expect(pixelCalls).toHaveLength(1);
    expect(gaEvents(GA4_EVENTS.purchase)).toHaveLength(1);
  });
});

describe('sanitização', () => {
  it('mantém o nome do plano e do item', () => {
    expect(
      sanitizeGa4Params({
        plan_name: 'Consultoria VIP — Mensal',
        items: [{ item_name: 'Start Inicial' }],
        nome: 'não pode',
      }),
    ).toEqual({
      plan_name: 'Consultoria VIP — Mensal',
      items: [{ item_name: 'Start Inicial' }],
    });
  });
});
