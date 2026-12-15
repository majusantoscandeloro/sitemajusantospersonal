/**
 * Leads de WhatsApp por frente comercial.
 * O arquivo whatsapp.ts continua só no fluxo de acesso pós-compra.
 * Os eventos só saem se GA4 ou o Pixel já tiverem sido carregados (após o cookie).
 */
import {
  CONSULTORIA_PRECADASTRO_EXTERNAL_URL,
  PATHS,
  WHATSAPP_NUMBER,
} from '@/config/site';
import { GA4_EVENTS, sendGa4Event } from '@/lib/ga4';
import { trackContact } from '@/lib/pixel';

export type ServiceLeadType =
  | 'personal_presencial'
  | 'consultoria_online'
  | 'programa_pronto'
  | 'contato_geral';

const MESSAGES: Record<ServiceLeadType, string> = {
  personal_presencial:
    'Olá, Maju! Quero consultar a disponibilidade de personal trainer presencial em Marília.',
  consultoria_online: 'Olá, Maju! Quero conhecer a consultoria online personalizada.',
  programa_pronto: 'Olá, Maju! Quero ajuda para escolher um programa de treinamento.',
  contato_geral: 'Olá, Maju! Vim pelo site e quero falar com você.',
};

/** Mensagem da landing de captação presencial. Não substitui o atalho das outras páginas. */
export const PERSONAL_LANDING_WHATSAPP_MESSAGE =
  'Olá, Maju! Encontrei seu site e gostaria de saber mais sobre o acompanhamento presencial de personal trainer em Marília.';

/** Mensagem da landing da Consultoria VIP. Não substitui o atalho das outras páginas. */
export const CONSULTING_LANDING_WHATSAPP_MESSAGE =
  'Olá, Maju! Quero tirar dúvidas sobre a Consultoria VIP online.';

/** Mensagem da vitrine de programas. Não substitui o atalho das outras páginas. */
export const PROGRAMS_HELP_WHATSAPP_MESSAGE =
  'Olá, Maju! Gostaria de ajuda para escolher o programa de treinamento mais adequado para meu objetivo e nível de experiência.';

export type CtaPlacement =
  | 'hero'
  | 'metodologia'
  | 'prova_social'
  | 'cta_final'
  | 'consultoria_online'
  | 'programas_treinamento'
  | 'fixo_mobile'
  | 'apos_apresentacao'
  | 'planos'
  | 'exemplo_acompanhamento'
  | 'app'
  | 'outros_servicos'
  | 'ajuda_escolha'
  | 'escolha_treino';

export type LeadContext = {
  page?: 'personal_trainer_marilia' | 'consultoria_online' | 'programas';
  cta_position?: CtaPlacement;
};

export function serviceWhatsAppUrl(leadType: ServiceLeadType, message?: string): string {
  const text = message ?? MESSAGES[leadType];
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Intenção de contato no WhatsApp. Não representa venda nem contratação confirmada. */
export function trackServiceLead(leadType: ServiceLeadType, context?: LeadContext): void {
  const details: Record<string, unknown> = {};
  if (context?.page) details.page = context.page;
  if (context?.cta_position) details.cta_position = context.cta_position;

  try {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'generate_lead', {
        lead_type: leadType,
        method: 'whatsapp',
        ...details,
      });
    }
  } catch {
    // GA ainda não carregou
  }
  trackContact(leadType, details);
}

/**
 * Conclusão no formulário interno (`/consultoria-online/pre-cadastro`) dispara
 * `consultoria_pre_cadastro_concluido` após gravação no Firestore.
 * O AppOnFit (https://apponfit.web.app/) continua independente e sem callback para este site.
 */
export const PRE_CADASTRO_CONCLUSION_DEPENDENCY =
  'consultoria_pre_cadastro_concluido é disparado após gravação em pre_cadastros no formulário interno /consultoria-online/pre-cadastro. O AppOnFit (https://apponfit.web.app/) permanece como fluxo paralelo sem callback para este site.';

const PRE_CADASTRO_HOST = new URL(CONSULTORIA_PRECADASTRO_EXTERNAL_URL).hostname;

export type PreCadastroPosition = 'card' | 'modal' | 'planos' | 'biolink' | 'hero' | 'form';

export interface PreCadastroClick {
  page: string;
  cta_position: PreCadastroPosition;
  plan?: string;
  plan_name?: string;
}

export function isConsultoriaPreCadastroUrl(url: string): boolean {
  try {
    const parsed = new URL(url, 'https://majusantos.com.br');
    if (parsed.hostname === PRE_CADASTRO_HOST) return true;
    return (
      parsed.pathname === PATHS.consultingPreCadastro ||
      parsed.pathname.startsWith(`${PATHS.consultingPreCadastro}/`)
    );
  } catch {
    return false;
  }
}

export function preCadastroPageFromPathname(pathname: string): string {
  if (pathname === '/' || pathname === '') return 'home';
  if (pathname.startsWith('/consultoria-online')) return 'consultoria_online';
  if (pathname.startsWith('/links')) return 'links';
  const segment = pathname.replace(/^\//, '').split('/')[0];
  return segment || 'home';
}

/** Clique que abre o pré-cadastro (interno ou externo). Não marca conclusão. */
export function trackPreCadastroClick(input: PreCadastroClick): boolean {
  const params: Record<string, unknown> = {
    page: input.page,
    cta_position: input.cta_position,
  };
  if (input.plan) params.plan = input.plan;
  if (input.plan_name) params.plan_name = input.plan_name;
  return sendGa4Event(GA4_EVENTS.preCadastroClick, params);
}

/** Só após a gravação confirmada em `pre_cadastros`. Sem dados pessoais. */
export function trackPreCadastroConcluido(input: {
  page: string;
  plan?: string;
  plan_name?: string;
}): boolean {
  const params: Record<string, unknown> = { page: input.page };
  if (input.plan) params.plan = input.plan;
  if (input.plan_name) params.plan_name = input.plan_name;
  return sendGa4Event(GA4_EVENTS.preCadastroConcluido, params);
}

/** Clique interno ou outbound que não é contato no WhatsApp. */
export function trackInternalCta(
  destination:
    | 'consultoria_online'
    | 'programas_treinamento'
    | 'google_reviews'
    | 'personal_presencial'
    | 'planos',
  placement: CtaPlacement,
  page: 'home' | 'personal_trainer_marilia' | 'consultoria_online' | 'programas' = 'personal_trainer_marilia',
): void {
  try {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'select_content', {
        content_type: 'cta',
        page,
        cta_position: placement,
        destination,
      });
    }
  } catch {
    // GA ainda não carregou ou o consentimento não liberou a tag
  }
}
