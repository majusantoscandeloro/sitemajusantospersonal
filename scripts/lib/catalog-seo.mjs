/**
 * Parser compartilhado do catálogo (texto de catalog.ts) para scripts Node
 * sem precisar resolver imports de imagens do Vite.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
export const ROOT = join(__dirname, '../..');

const OFFICIAL_SITE_URL = 'https://majusantos.com.br';

function loadSiteUrl() {
  const fromProcess = process.env.VITE_SITE_URL?.trim();
  if (fromProcess) return fromProcess;
  try {
    const text = readFileSync(join(ROOT, '.env.production'), 'utf8');
    const match = text.match(/^\s*VITE_SITE_URL\s*=\s*(.+)\s*$/m);
    if (match) return match[1].trim().replace(/^['"]|['"]$/g, '');
  } catch {
    // .env.production é opcional; o fallback oficial cobre o build.
  }
  return OFFICIAL_SITE_URL;
}

export const SITE_URL = loadSiteUrl().replace(/\/$/, '');

export const SITE_NAME = 'Maju Santos';
export const DEFAULT_TITLE = `${SITE_NAME} | Programas de Treino e Consultoria Personalizada`;
export const DEFAULT_DESCRIPTION =
  'Programas de treino para diferentes objetivos, níveis e rotinas, com acesso pelo Majunity GO. Para quem busca algo individual, consultoria personalizada com a Maju.';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg?v=2`;

function loadIdSet(source, exportName) {
  const match = source.match(
    new RegExp(
      `export const ${exportName}[\\s\\S]*?=\\s*new Set<string>\\(\\[([\\s\\S]*?)\\]\\)`,
    ),
  );
  const ids = new Set();
  if (!match) return ids;
  for (const id of match[1].matchAll(/'([^']+)'/g)) {
    ids.add(id[1]);
  }
  return ids;
}

function loadAvailableProductIds(source) {
  return loadIdSet(source, 'AVAILABLE_PRODUCT_IDS');
}

function loadHiddenProductIds(source) {
  return loadIdSet(source, 'HIDDEN_PRODUCT_IDS');
}

function strField(block, name) {
  const re = new RegExp(`${name}:\\s*'((?:\\\\'|[^'])*)'`);
  const m = block.match(re);
  return m ? m[1].replace(/\\'/g, "'") : undefined;
}

function numField(block, name) {
  const m = block.match(new RegExp(`${name}:\\s*(\\d+)`));
  return m ? Number(m[1]) : undefined;
}

export function loadCatalogItems() {
  const source = readFileSync(join(ROOT, 'src/data/catalog.ts'), 'utf8');
  const AVAILABLE_PRODUCT_IDS = loadAvailableProductIds(source);
  const HIDDEN_PRODUCT_IDS = loadHiddenProductIds(source);
  const items = [];
  const blockRe =
    /\{\s*id:\s*'([^']+)',\s*productId:\s*'([^']+)',([\s\S]*?)type:\s*'(programa|consultoria)'/g;
  let match;
  while ((match = blockRe.exec(source)) !== null) {
    const id = match[1];
    const productId = match[2];
    const body = match[3];
    const type = match[4];
    const title = strField(body, 'title') || productId;
    const subtitle = strField(body, 'subtitle');
    const shortDescription = strField(body, 'shortDescription') || '';
    const description = strField(body, 'description') || shortDescription;
    const priceCents = numField(body, 'priceCents') ?? 0;
    items.push({
      id,
      productId,
      slug: productId.replace(/_/g, '-'),
      type,
      title,
      subtitle,
      shortDescription,
      description,
      priceCents,
      fullTitle: subtitle ? `${title} — ${subtitle}` : title,
      path: type === 'consultoria' ? '/consultoria-online' : `/programas/${productId.replace(/_/g, '-')}`,
      available: type === 'consultoria' || AVAILABLE_PRODUCT_IDS.has(productId),
      hidden: HIDDEN_PRODUCT_IDS.has(productId),
    });
  }
  return items;
}

/**
 * Lê seoTitle/seoDescription de src/data/searchIntent.ts (mesmo arquivo do app).
 */
export function loadProgramSearchIntent() {
  const source = readFileSync(join(ROOT, 'src/data/searchIntent.ts'), 'utf8');
  const map = {};
  const blockRe =
    /(\w+):\s*\{[\s\S]*?productId:\s*'([^']+)'[\s\S]*?seoTitle:\s*'((?:\\'|[^'])*)'[\s\S]*?seoDescription:\s*'((?:\\'|[^'])*)'/g;
  let match;
  while ((match = blockRe.exec(source)) !== null) {
    const productId = match[2];
    map[productId] = {
      seoTitle: match[3].replace(/\\'/g, "'"),
      seoDescription: match[4].replace(/\\'/g, "'"),
    };
  }
  return map;
}

export function absoluteUrl(path = '/') {
  if (path === '/') return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function titleWithBrand(pageTitle) {
  if (!pageTitle) return DEFAULT_TITLE;
  if (pageTitle.includes(SITE_NAME)) return pageTitle;
  return `${pageTitle} | ${SITE_NAME}`;
}
