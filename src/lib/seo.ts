import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
} from '@/config/site';

export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${normalized}`;
}

export function absoluteAssetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  // Assets do Vite (import) viram URLs absolutas no browser; no SSR/prerender futuro usamos path.
  if (path.startsWith('/')) return `${SITE_URL}${path}`;
  return path;
}

export function defaultOgImageUrl(): string {
  return absoluteUrl(DEFAULT_OG_IMAGE_PATH);
}

/** Páginas indexáveis pedem prévia grande de imagem. O prerender usa a mesma frase. */
export const INDEXABLE_ROBOTS = 'index, follow, max-image-preview:large';

export type SeoRobots =
  | 'index, follow'
  | typeof INDEXABLE_ROBOTS
  | 'noindex, follow'
  | 'noindex, nofollow';

export type ResolvedRobots = Exclude<SeoRobots, 'index, follow'>;

export function resolveRobots(robots?: SeoRobots): ResolvedRobots {
  if (!robots || robots === 'index, follow') return INDEXABLE_ROBOTS;
  return robots;
}

export interface PageSeoInput {
  title?: string;
  description?: string;
  /** Path canônico relativo (ex.: /programas/definicao-total). */
  path: string;
  robots?: SeoRobots;
  ogType?: 'website' | 'product' | 'article';
  /** Path ou URL absoluta da imagem OG. */
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export interface ResolvedPageSeo {
  title: string;
  description: string;
  canonical: string;
  robots: ResolvedRobots;
  ogType: string;
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  ogImage: string;
  ogImageAlt: string;
  twitterCard: 'summary_large_image';
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

export function resolvePageSeo(input: PageSeoInput): ResolvedPageSeo {
  const title = input.title?.trim() || DEFAULT_TITLE;
  const description = input.description?.trim() || DEFAULT_DESCRIPTION;
  const canonical = absoluteUrl(input.path);
  const ogImage = input.ogImage
    ? absoluteAssetUrl(input.ogImage)
    : defaultOgImageUrl();

  return {
    title,
    description,
    canonical,
    robots: resolveRobots(input.robots),
    ogType: input.ogType ?? 'website',
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonical,
    ogImage,
    ogImageAlt: input.ogImageAlt ?? `${SITE_NAME} — ${DEFAULT_TITLE}`,
    twitterCard: 'summary_large_image',
    jsonLd: input.jsonLd,
  };
}

export function titleWithBrand(pageTitle: string): string {
  const trimmed = pageTitle.trim();
  if (!trimmed) return DEFAULT_TITLE;
  if (trimmed.includes(SITE_NAME)) return trimmed;
  return `${trimmed} | ${SITE_NAME}`;
}
