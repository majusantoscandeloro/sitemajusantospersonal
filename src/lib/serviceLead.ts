/**
 * Leads de WhatsApp por frente comercial.
 * O arquivo whatsapp.ts continua só no fluxo de acesso pós-compra.
 * Os eventos só saem se GA4 ou o Pixel já tiverem sido carregados (após o cookie).
 */
import { WHATSAPP_NUMBER } from '@/config/site';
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
  | 'planos'
  | 'app'
  | 'outros_servicos'
  | 'ajuda_escolha';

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

/** Clique interno ou outbound que não é contato no WhatsApp. */
export function trackInternalCta(
  destination:
    | 'consultoria_online'
    | 'programas_treinamento'
    | 'google_reviews'
    | 'personal_presencial'
    | 'planos',
  placement: CtaPlacement,
  page: 'personal_trainer_marilia' | 'consultoria_online' | 'programas' = 'personal_trainer_marilia',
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
