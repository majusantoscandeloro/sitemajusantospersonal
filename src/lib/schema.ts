import type { CatalogItem } from '@/data/catalog';
import { AVAILABLE_PRODUCT_IDS } from '@/data/catalog';
import {
  CONSULTING_SEO_DESCRIPTION,
  CONSULTING_SEO_TITLE,
  HOME_SEO_DESCRIPTION,
  DEFAULT_OG_IMAGE_PATH,
  GOOGLE_BUSINESS_PROFILE_URL,
  INSTAGRAM_URL,
  PATHS,
  PERSONAL_SEO_DESCRIPTION,
  PERSONAL_SEO_TITLE,
  PROGRAMS_SEO_DESCRIPTION,
  PROGRAMS_SEO_TITLE,
  CREF_NUMBER,
  LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from '@/config/site';
import { absoluteUrl, titleWithBrand } from '@/lib/seo';
import { getCatalogItemPath, getCatalogItemSlug } from '@/lib/slugs';
import { WELLNESS_EVENT, WELLNESS_PRICE } from '@/data/wellnessExperience';
import { PERSONAL_TRAINER_FAQ } from '@/data/personalTrainerFaq.mjs';
import { CONSULTING_FAQ } from '@/data/consultingFaq.mjs';
import { SITE_FAQ } from '@/data/siteFaq.mjs';
import { PROGRAMS_FAQ } from '@/data/programsFaq.mjs';

function assetUrl(pathOrUrl: string | undefined): string {
  if (!pathOrUrl) return absoluteUrl(DEFAULT_OG_IMAGE_PATH);
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  if (pathOrUrl.startsWith('/')) return `${SITE_URL}${pathOrUrl}`;
  // Import Vite em runtime já costuma ser path absoluto (/assets/...)
  return pathOrUrl;
}

const MARILIA_ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Marília',
  addressRegion: 'SP',
  addressCountry: 'BR',
} as const;

/** Perfis públicos já usados no site. O Perfil da Empresa entra só quando a URL existe. */
export function publicSameAs(): string[] {
  const links = [WHATSAPP_URL, INSTAGRAM_URL, TIKTOK_URL];
  const businessUrl = GOOGLE_BUSINESS_PROFILE_URL.trim();
  if (businessUrl) links.push(businessUrl);
  return links;
}

export const PERSON_ID = `${SITE_URL}/#person`;

export function buildPersonJsonLd(): Record<string, unknown> {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_NAME,
    alternateName: LEGAL_NAME,
    jobTitle: 'Personal Trainer',
    description:
      'Personal trainer graduada em Educação Física, com atendimento presencial em Marília e consultoria online para mulheres.',
    url: absoluteUrl(PATHS.home),
    image: absoluteUrl(DEFAULT_OG_IMAGE_PATH),
    telephone: WHATSAPP_DISPLAY,
    address: MARILIA_ADDRESS,
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Graduação em Educação Física',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Professional License',
        name: `CREF ${CREF_NUMBER}`,
        recognizedBy: {
          '@type': 'Organization',
          name: 'Conselho Regional de Educação Física — São Paulo',
        },
      },
    ],
    knowsAbout: [
      'Treinamento feminino',
      'Personal trainer',
      'Consultoria online',
      'Musculação',
    ],
    sameAs: publicSameAs(),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
  id?: string,
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    ...(id ? { '@id': id } : {}),
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: absoluteUrl(PATHS.home),
        description: HOME_SEO_DESCRIPTION,
        inLanguage: 'pt-BR',
      },
      buildPersonJsonLd(),
      {
        '@type': 'ProfessionalService',
        name: SITE_NAME,
        description: HOME_SEO_DESCRIPTION,
        url: absoluteUrl(PATHS.home),
        image: absoluteUrl(DEFAULT_OG_IMAGE_PATH),
        areaServed: 'BR',
        telephone: '+55 14 91011-7854',
        priceRange: '$$',
        provider: {
          '@type': 'Person',
          name: SITE_NAME,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: SITE_FAQ.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

/**
 * Product/Offer para páginas de programa.
 * Sem shippingDetails (produto digital). Sem review/aggregateRating até haver
 * avaliações reais daquele programa na página. hasMerchantReturnPolicy espelha
 * /termos#cancelamento (7 dias, devolução integral, só programas digitais).
 */
export function buildProgramProductJsonLd(item: CatalogItem): Record<string, unknown> {
  const slug = getCatalogItemSlug(item);
  const path = getCatalogItemPath(item);
  const name = item.subtitle ? `${item.title} — ${item.subtitle}` : item.title;
  const isBuyable = AVAILABLE_PRODUCT_IDS.has(item.productId);

  const offer: Record<string, unknown> = {
    '@type': 'Offer',
    url: absoluteUrl(path),
    priceCurrency: 'BRL',
    price: (item.priceCents / 100).toFixed(2),
    availability: isBuyable
      ? 'https://schema.org/InStock'
      : 'https://schema.org/PreOrder',
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'BR',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 7,
      returnFees: 'https://schema.org/FreeReturn',
      refundType: 'https://schema.org/FullRefund',
      merchantReturnLink: absoluteUrl(`${PATHS.terms}#cancelamento`),
    },
  };

  const product: Record<string, unknown> = {
    '@type': 'Product',
    name,
    description: item.description,
    image: assetUrl(item.image),
    sku: item.productId,
    brand: {
      '@type': 'Brand',
      name: SITE_NAME,
    },
    offers: offer,
  };

  if (item.category) {
    product.category = item.category;
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      product,
      buildBreadcrumbJsonLd([
        { name: 'Início', path: PATHS.home },
        { name: 'Programas', path: PATHS.programs },
        { name: item.title, path: PATHS.program(slug) },
      ]),
    ],
  };
}

export function buildConsultingServiceJsonLd(
  plans: CatalogItem[],
): Record<string, unknown> {
  const pageUrl = absoluteUrl(PATHS.consulting);
  const webPageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const offers = plans.map((plan) => ({
    '@type': 'Offer',
    name: plan.subtitle ? `${plan.title} — ${plan.subtitle}` : plan.title,
    description: plan.shortDescription || plan.description,
    priceCurrency: 'BRL',
    price: (plan.priceCents / 100).toFixed(2),
    url: pageUrl,
    availability: 'https://schema.org/InStock',
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': webPageId,
        url: pageUrl,
        name: titleWithBrand(CONSULTING_SEO_TITLE),
        description: CONSULTING_SEO_DESCRIPTION,
        inLanguage: 'pt-BR',
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: absoluteUrl(PATHS.home),
        },
        about: { '@id': PERSON_ID },
        mainEntity: { '@id': serviceId },
        breadcrumb: { '@id': breadcrumbId },
      },
      buildPersonJsonLd(),
      {
        '@type': 'Service',
        '@id': serviceId,
        name: 'Consultoria online com personal trainer para mulheres',
        alternateName: 'Consultoria Online Personal Trainer Feminina',
        serviceType: 'Consultoria online de personal trainer',
        description: CONSULTING_SEO_DESCRIPTION,
        url: pageUrl,
        provider: { '@id': PERSON_ID },
        areaServed: [
          { '@type': 'Country', name: 'Brasil' },
          { '@type': 'Place', name: 'Exterior' },
        ],
        audience: {
          '@type': 'PeopleAudience',
          audienceType: 'Mulheres',
        },
        offers,
      },
      buildBreadcrumbJsonLd(
        [
          { name: 'Início', path: PATHS.home },
          { name: 'Consultoria Online', path: PATHS.consulting },
        ],
        breadcrumbId,
      ),
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: CONSULTING_FAQ.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildProgramsIndexJsonLd(
  programs: CatalogItem[],
): Record<string, unknown> {
  const pageUrl = absoluteUrl(PATHS.programs);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        name: titleWithBrand(PROGRAMS_SEO_TITLE),
        description: PROGRAMS_SEO_DESCRIPTION,
        url: pageUrl,
        inLanguage: 'pt-BR',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: programs.length,
          itemListElement: programs.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            url: absoluteUrl(getCatalogItemPath(item)),
            name: item.subtitle ? `${item.title} — ${item.subtitle}` : item.title,
          })),
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: 'Início', path: PATHS.home },
          { name: 'Programas', path: PATHS.programs },
        ],
        `${pageUrl}#breadcrumb`,
      ),
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: PROGRAMS_FAQ.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

export function buildPersonalTrainerJsonLd(): Record<string, unknown> {
  const pageUrl = absoluteUrl(PATHS.personal);
  const webPageId = `${pageUrl}#webpage`;
  const serviceId = `${pageUrl}#service`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': webPageId,
        url: pageUrl,
        name: titleWithBrand(PERSONAL_SEO_TITLE),
        description: PERSONAL_SEO_DESCRIPTION,
        inLanguage: 'pt-BR',
        isPartOf: {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: absoluteUrl(PATHS.home),
        },
        about: { '@id': PERSON_ID },
        mainEntity: { '@id': serviceId },
        breadcrumb: { '@id': breadcrumbId },
      },
      buildPersonJsonLd(),
      {
        '@type': 'Service',
        '@id': serviceId,
        name: 'Personal trainer presencial em Marília',
        serviceType: 'Personal trainer para mulheres',
        description: PERSONAL_SEO_DESCRIPTION,
        url: pageUrl,
        provider: { '@id': PERSON_ID },
        areaServed: {
          '@type': 'City',
          name: 'Marília',
          containedInPlace: {
            '@type': 'State',
            name: 'São Paulo',
          },
        },
        audience: {
          '@type': 'PeopleAudience',
          audienceType: 'Mulheres',
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: 'Início', path: PATHS.home },
          { name: 'Personal trainer em Marília', path: PATHS.personal },
        ],
        breadcrumbId,
      ),
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: PERSONAL_TRAINER_FAQ.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };
}

/** startDate ISO derivado dos dados reais do evento (26/07/2026 08:00 America/Sao_Paulo). */
const WELLNESS_START_ISO = '2026-07-26T08:00:00-03:00';

export function buildWellnessEventJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Event',
        name: WELLNESS_EVENT.title,
        description:
          'Uma manhã completa para cuidar do corpo, da mente e das suas conexões.',
        startDate: WELLNESS_START_ISO,
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: {
          '@type': 'Place',
          name: WELLNESS_EVENT.location,
          address: {
            '@type': 'PostalAddress',
            streetAddress: WELLNESS_EVENT.address,
            addressLocality: 'Marília',
            addressRegion: 'SP',
            addressCountry: 'BR',
          },
        },
        organizer: {
          '@type': 'Person',
          name: SITE_NAME,
          url: absoluteUrl(PATHS.home),
        },
        offers: {
          '@type': 'Offer',
          price: (WELLNESS_PRICE / 100).toFixed(2),
          priceCurrency: 'BRL',
          url: absoluteUrl(PATHS.wellness),
          availability: 'https://schema.org/SoldOut',
        },
      },
      buildBreadcrumbJsonLd([
        { name: 'Início', path: PATHS.home },
        { name: 'Eventos', path: PATHS.events },
        { name: WELLNESS_EVENT.title, path: PATHS.wellness },
      ]),
    ],
  };
}
