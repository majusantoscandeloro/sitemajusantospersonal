/**
 * Configuração central do site (SEO, domínio, marca).
 * URL oficial de produção: https://majusantos.com.br
 * O build usa VITE_SITE_URL (.env.production ou ambiente). DEFAULT_SITE_URL é o fallback.
 * O host antigo continua no ar até o redirecionamento permanente ser ativado.
 * Configuração pronta, ainda desligada: config/domain-redirects.pending.json
 */
export const DEFAULT_SITE_URL = 'https://majusantos.com.br';

export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || DEFAULT_SITE_URL
).replace(/\/$/, '');

export const SITE_NAME = 'Maju Santos';
export const SITE_TAGLINE = 'Personal Trainer em Marília, Consultoria e Programas';

/** Nome civil e registro profissional (CREF) exibidos no site. */
export const LEGAL_NAME = 'Maria Julia Candeloro dos Santos';
export const CREF_NUMBER = '185447-G/SP';
export const CREF_LINE = `${LEGAL_NAME} · CREF ${CREF_NUMBER}`;

export const DEFAULT_TITLE = `${SITE_NAME} | ${SITE_TAGLINE}`;
export const DEFAULT_DESCRIPTION =
  'Personal trainer presencial em Marília, consultoria online personalizada para todo o Brasil e programas de treino no Majunity GO.';

/** SEO exclusivo da home. O fallback DEFAULT_* continua nas demais rotas sem título próprio. */
export const HOME_SEO_TITLE =
  'Maju Santos | Consultoria online e programas de treino para mulheres';
export const HOME_SEO_DESCRIPTION =
  'Conheça a consultoria online da Maju Santos para ter um treino individual com acompanhamento ou escolha um programa pronto para seguir pelo Majunity GO.';

export const PERSONAL_SEO_TITLE = 'Personal Trainer em Marília para Mulheres';
export const PERSONAL_SEO_DESCRIPTION =
  'Personal trainer em Marília com foco no treinamento feminino. Treinos individualizados para emagrecimento, hipertrofia e força. Conheça a Maju Santos.';

export const CONSULTING_SEO_TITLE = 'Consultoria Online Personal Trainer Feminina';
export const CONSULTING_SEO_DESCRIPTION =
  'Consultoria online com personal trainer para mulheres. Treino personalizado, acompanhamento profissional e aplicativo próprio Majunity GO.';

export const PROGRAMS_SEO_TITLE = 'Programas de Treinamento Feminino';
export const PROGRAMS_SEO_DESCRIPTION =
  'Conheça os programas de treinamento feminino da Maju Santos. Treinos estruturados por objetivo e nível, com vídeos e acompanhamento dos seus registros no aplicativo Majunity GO.';

/** Imagem OG institucional (fallback). */
export const DEFAULT_OG_IMAGE_PATH = '/og-image.jpg?v=2';

export const WHATSAPP_NUMBER = '5514910117854';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_DISPLAY = '+55 14 91011-7854';

/** E-mail público de atendimento (programas, parcerias e dúvidas). */
export const CONTACT_EMAIL = 'majuscandeloro@outlook.com';
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;

export const INSTAGRAM_URL = 'https://www.instagram.com/majusantospersonal/';
export const TIKTOK_URL = 'https://www.tiktok.com/@majusantospersonal';

/**
 * URL do Perfil da Empresa no Google. Deixe vazio até existir.
 * Quando preenchida, entra no sameAs de Person.
 * LocalBusiness fica de fora até existir endereço comercial, horário e coordenadas confirmados.
 * No perfil, o site indicado deve ser https://majusantos.com.br/personal-trainer-marilia
 */
export const GOOGLE_BUSINESS_PROFILE_URL = 'https://maps.app.goo.gl/82HoKDh8PJatq6TA8';

/**
 * Pré-cadastro legado no Firebase Hosting (AppOnFit).
 * Continua no ar; o fluxo principal do site usa PATHS.consultingPreCadastro.
 */
export const CONSULTORIA_PRECADASTRO_EXTERNAL_URL = 'https://apponfit.web.app/';

/** @deprecated Use consultingPreCadastroPath() no site; biolink ainda pode apontar para o externo. */
export const CONSULTORIA_PRECADASTRO_URL = CONSULTORIA_PRECADASTRO_EXTERNAL_URL;

/** Rotas públicas canônicas (indexáveis ou não). */
export const PATHS = {
  home: '/',
  programs: '/programas',
  program: (slug: string) => `/programas/${slug}`,
  personal: '/personal-trainer-marilia',
  consulting: '/consultoria-online',
  consultingPreCadastro: '/consultoria-online/pre-cadastro',
  links: '/links',
  events: '/eventos',
  ugcCreator: '/ugc-creator',
  privacy: '/privacidade',
  terms: '/termos',
  wellness: '/eventos/wellness-experience',
  wellnessInscricao: '/eventos/wellness-experience/inscricao',
  cart: '/cart',
  checkout: '/checkout',
  success: '/success',
  obrigado: '/obrigado',
  pending: '/pending',
  failure: '/failure',
  account: '/minha-conta',
} as const;

/**
 * URL interna do formulário de pré-cadastro.
 * Sem plano (ou a_decidir): formulário com "Ainda quero decidir".
 * Com mensal|trimestral|semestral: plano já selecionado.
 */
export function consultingPreCadastroPath(
  plano?: 'mensal' | 'trimestral' | 'semestral' | 'a_decidir' | null,
): string {
  if (!plano || plano === 'a_decidir') return PATHS.consultingPreCadastro;
  return `${PATHS.consultingPreCadastro}?plano=${plano}`;
}

/** Páginas que não devem ser indexadas. */
export const NOINDEX_PATHS: readonly string[] = [
  PATHS.cart,
  PATHS.checkout,
  PATHS.success,
  PATHS.obrigado,
  PATHS.pending,
  PATHS.failure,
  PATHS.account,
  PATHS.wellnessInscricao,
  PATHS.consultingPreCadastro,
];
