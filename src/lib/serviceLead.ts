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
  programa_pronto: 'Olá, Maju! Quero ajuda para escolher um programa de treino pronto.',
  contato_geral: 'Olá, Maju! Vim pelo site e quero falar com você.',
};

export function serviceWhatsAppUrl(leadType: ServiceLeadType): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGES[leadType])}`;
}

export function trackServiceLead(leadType: ServiceLeadType): void {
  try {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'generate_lead', {
        lead_type: leadType,
        method: 'whatsapp',
      });
    }
  } catch {
    // GA ainda não carregou
  }
  trackContact(leadType);
}
