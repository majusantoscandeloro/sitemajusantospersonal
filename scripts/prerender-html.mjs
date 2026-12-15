/**
 * Gera HTML estático por rota indexável a partir do dist/index.html do Vite.
 *
 * Estratégia (sem Puppeteer / sem migração de framework):
 * - Copia o shell SPA
 * - Injeta title, description, canonical, OG, robots e JSON-LD por rota
 * - Renderiza a árvore real do React em #root (mesma marcação que o cliente hidrata)
 *
 * Uso: após `vite build` → node scripts/prerender-html.mjs
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  ROOT,
  SITE_URL,
  SITE_NAME,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  loadCatalogItems,
  loadProgramSearchIntent,
  absoluteUrl,
  escapeHtml,
  titleWithBrand,
} from './lib/catalog-seo.mjs';
import { PERSONAL_TRAINER_FAQ } from '../src/data/personalTrainerFaq.mjs';
import { CONSULTING_FAQ } from '../src/data/consultingFaq.mjs';
import { PROGRAMS_FAQ } from '../src/data/programsFaq.mjs';
import { SITE_FAQ } from '../src/data/siteFaq.mjs';

const distDir = join(ROOT, 'dist');
const templatePath = join(distDir, 'index.html');

function setMetaByName(html, name, content) {
  const re = new RegExp(`(<meta\\s+name="${name}"\\s+content=")[^"]*(")`, 'i');
  if (re.test(html)) return html.replace(re, `$1${escapeHtml(content)}$2`);
  return html.replace(
    '</head>',
    `    <meta name="${name}" content="${escapeHtml(content)}" />\n  </head>`,
  );
}

function setMetaByProperty(html, property, content) {
  const re = new RegExp(`(<meta\\s+property="${property}"\\s+content=")[^"]*(")`, 'i');
  if (re.test(html)) return html.replace(re, `$1${escapeHtml(content)}$2`);
  return html.replace(
    '</head>',
    `    <meta property="${property}" content="${escapeHtml(content)}" />\n  </head>`,
  );
}

function setTitle(html, title) {
  return html.replace(/<title>[^<]*<\/title>/i, `<title>${escapeHtml(title)}</title>`);
}

function removeMetaByProperty(html, property) {
  return html.replace(
    new RegExp(`\\s*<meta\\s+property="${property}"\\s+content="[^"]*"\\s*/>`, 'gi'),
    '',
  );
}

function imageMime(url) {
  const clean = url.split('?')[0].toLowerCase();
  if (clean.endsWith('.webp')) return 'image/webp';
  if (clean.endsWith('.png')) return 'image/png';
  if (clean.endsWith('.jpg') || clean.endsWith('.jpeg')) return 'image/jpeg';
  return 'image/jpeg';
}

function absoluteAsset(src) {
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith('//')) return `https:${src}`;
  if (src.startsWith('/')) return `${SITE_URL}${src}`;
  return `${SITE_URL}/${src}`;
}

function extractCoverSrc(html) {
  const tag = html.match(/<img\b[^>]*\balt="Capa do programa[^"]*"[^>]*>/i);
  if (!tag) return '';
  const src = tag[0].match(/\bsrc="([^"]+)"/i);
  return src?.[1] ?? '';
}

function withProductImage(jsonLd, image) {
  if (!jsonLd || !image) return jsonLd;
  const clone = structuredClone(jsonLd);
  const graph = Array.isArray(clone['@graph']) ? clone['@graph'] : [];
  const product = graph.find((node) => node && node['@type'] === 'Product');
  if (!product) return null;
  product.image = image;
  return clone;
}

function resolveRobots(robots) {
  if (!robots || robots === 'index, follow') return 'index, follow, max-image-preview:large';
  return robots;
}

function setCanonical(html, href) {
  const re = /(<link\s+rel="canonical"\s+href=")[^"]*(")/i;
  if (re.test(html)) return html.replace(re, `$1${href}$2`);
  return html.replace('</head>', `    <link rel="canonical" href="${href}" />\n  </head>`);
}

function setJsonLd(html, data) {
  const tag = `    <script type="application/ld+json" id="seo-json-ld">${JSON.stringify(data)}</script>\n`;
  html = html.replace(/<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
  return html.replace('</head>', `${tag}  </head>`);
}

function setRootContent(html, inner, hydrate) {
  const open = hydrate ? '<div id="root" data-hydrate="true">' : '<div id="root">';
  return html.replace(/<div id="root"><\/div>/i, () => `${open}${inner}</div>`);
}

function applySeo(html, { title, description, path, robots, ogType, ogImage, ogImageAlt, jsonLd, rootHtml, hydrate }) {
  const canonical = absoluteUrl(path);
  const image = ogImage || DEFAULT_OG_IMAGE;
  let out = html;
  out = setTitle(out, title);
  out = setMetaByName(out, 'title', title);
  out = setMetaByName(out, 'description', description);
  out = setMetaByName(out, 'robots', resolveRobots(robots));
  out = setCanonical(out, canonical);
  out = setMetaByProperty(out, 'og:type', ogType || 'website');
  out = setMetaByProperty(out, 'og:title', title);
  out = setMetaByProperty(out, 'og:description', description);
  out = setMetaByProperty(out, 'og:url', canonical);
  out = setMetaByProperty(out, 'og:image', image);
  out = setMetaByProperty(out, 'og:image:secure_url', image);
  out = setMetaByName(out, 'twitter:title', title);
  out = setMetaByName(out, 'twitter:description', description);
  out = setMetaByName(out, 'twitter:url', canonical);
  out = setMetaByName(out, 'twitter:image', image);
  if (image !== DEFAULT_OG_IMAGE) {
    out = setMetaByProperty(out, 'og:image:type', imageMime(image));
    out = removeMetaByProperty(out, 'og:image:width');
    out = removeMetaByProperty(out, 'og:image:height');
  }
  if (ogImageAlt) {
    out = setMetaByProperty(out, 'og:image:alt', ogImageAlt);
    out = setMetaByName(out, 'twitter:image:alt', ogImageAlt);
  }
  if (jsonLd) out = setJsonLd(out, jsonLd);
  if (rootHtml) out = setRootContent(out, rootHtml, hydrate !== false);
  return out;
}

function writePage(routePath, html) {
  const filePath =
    routePath === '/'
      ? join(distDir, 'index.html')
      : join(distDir, routePath.replace(/^\//, ''), 'index.html');
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, html, 'utf8');
  return filePath;
}

function loadGoogleBusinessUrl() {
  try {
    const source = readFileSync(join(ROOT, 'src/config/site.ts'), 'utf8');
    const match = source.match(/GOOGLE_BUSINESS_PROFILE_URL\s*=\s*'([^']*)'/);
    return match?.[1]?.trim() || '';
  } catch {
    return '';
  }
}

function personNode() {
  const sameAs = [
    'https://wa.me/5514910117854',
    'https://www.instagram.com/majusantospersonal/',
    'https://www.tiktok.com/@majusantospersonal',
  ];
  const businessUrl = loadGoogleBusinessUrl();
  if (businessUrl) sameAs.push(businessUrl);
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: 'Maria Julia Candeloro dos Santos',
    jobTitle: 'Personal Trainer',
    description:
      'Personal trainer graduada em Educação Física, com atendimento presencial em Marília e consultoria online para mulheres.',
    url: absoluteUrl('/'),
    image: DEFAULT_OG_IMAGE,
    telephone: '+55 14 91011-7854',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Marília',
      addressRegion: 'SP',
      addressCountry: 'BR',
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'Graduação em Educação Física',
      },
      {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'Professional License',
        name: 'CREF 185447-G/SP',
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
    sameAs,
  };
}

function breadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

function buildPages(catalog, intentMap) {
  const programs = catalog.filter((i) => i.type === 'programa' && !i.hidden);
  const consulting = catalog.filter((i) => i.type === 'consultoria');
  const pages = [];

  const homeTitle = 'Maju Santos | Consultoria online e programas de treino para mulheres';
  const homeDescription =
    'Conheça a consultoria online da Maju Santos para ter um treino individual com acompanhamento ou escolha um programa pronto para seguir pelo Majunity GO.';

  pages.push({
    path: '/',
    title: homeTitle,
    description: homeDescription,
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <h1>${escapeHtml(SITE_NAME)}</h1>
        <p>${escapeHtml(homeDescription)}</p>
        <p><a href="/programas">Programas de treino</a> · <a href="/personal-trainer-marilia">Personal trainer em Marília</a> · <a href="/consultoria-online">Consultoria online com personal trainer</a> · <a href="/links">Links</a> · <a href="/ugc-creator">UGC Creator</a> · <a href="/eventos">Eventos</a></p>
        <h2>Dúvidas frequentes</h2>
        ${SITE_FAQ.map((item) => `<h3>${escapeHtml(item.q)}</h3><p>${escapeHtml(item.a)}</p>`).join('\n        ')}
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: absoluteUrl('/'),
          description: homeDescription,
          inLanguage: 'pt-BR',
        },
        personNode(),
        {
          '@type': 'FAQPage',
          mainEntity: SITE_FAQ.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
        {
          '@type': 'ProfessionalService',
          name: SITE_NAME,
          description: homeDescription,
          url: absoluteUrl('/'),
          image: DEFAULT_OG_IMAGE,
          areaServed: 'BR',
          telephone: '+55 14 91011-7854',
          priceRange: '$$',
          provider: { '@type': 'Person', name: SITE_NAME },
        },
      ],
    },
  });

  const programsDescription =
    'Conheça os programas de treinamento feminino da Maju Santos. Treinos estruturados por objetivo e nível, com vídeos e acompanhamento dos seus registros no aplicativo Majunity GO.';
  const programsUrl = absoluteUrl('/programas');

  pages.push({
    path: '/programas',
    title: titleWithBrand('Programas de Treinamento Feminino'),
    description: programsDescription,
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <h1>Programas de treinamento feminino</h1>
        <p>Programas de treinamento desenvolvidos pela Maju Santos, para seguir com autonomia no Majunity GO.</p>
        <ul>
          ${programs
            .map(
              (p) =>
                `<li><a href="${p.path}">${escapeHtml(p.fullTitle)}</a> — ${escapeHtml(p.shortDescription)}</li>`,
            )
            .join('\n          ')}
        </ul>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${programsUrl}#webpage`,
          name: titleWithBrand('Programas de Treinamento Feminino'),
          description: programsDescription,
          url: programsUrl,
          inLanguage: 'pt-BR',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: programs.length,
            itemListElement: programs.map((p, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              url: absoluteUrl(p.path),
              name: p.fullTitle,
            })),
          },
        },
        {
          ...breadcrumb([
            { name: 'Início', path: '/' },
            { name: 'Programas', path: '/programas' },
          ]),
          '@id': `${programsUrl}#breadcrumb`,
        },
        {
          '@type': 'FAQPage',
          '@id': `${programsUrl}#faq`,
          mainEntity: PROGRAMS_FAQ.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ],
    },
  });

  for (const p of programs) {
    const intent = intentMap[p.productId];
    const desc =
      intent?.seoDescription ||
      p.shortDescription ||
      (p.description.length > 155 ? `${p.description.slice(0, 155)}…` : p.description);
    pages.push({
      path: p.path,
      title: titleWithBrand(intent?.seoTitle || p.fullTitle),
      description: desc,
      ogType: 'product',
      ogImageAlt: p.fullTitle,
      rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <nav><a href="/">Início</a> › <a href="/programas">Programas</a> › ${escapeHtml(p.title)}</nav>
        <h1>${escapeHtml(p.fullTitle)}</h1>
        <p>${escapeHtml(p.description)}</p>
        <p><strong>Preço:</strong> R$ ${(p.priceCents / 100).toFixed(2).replace('.', ',')}</p>
        <p><a href="/consultoria-online">Consultoria online com personal trainer</a> · <a href="/personal-trainer-marilia">Personal trainer em Marília</a> · <a href="/programas">Todos os programas</a></p>
      </main>`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Product',
            name: p.fullTitle,
            description: p.description,
            sku: p.productId,
            brand: { '@type': 'Brand', name: SITE_NAME },
            offers: {
              '@type': 'Offer',
              url: absoluteUrl(p.path),
              priceCurrency: 'BRL',
              price: (p.priceCents / 100).toFixed(2),
              availability: p.available
                ? 'https://schema.org/InStock'
                : 'https://schema.org/PreOrder',
              hasMerchantReturnPolicy: {
                '@type': 'MerchantReturnPolicy',
                applicableCountry: 'BR',
                returnPolicyCategory:
                  'https://schema.org/MerchantReturnFiniteReturnWindow',
                merchantReturnDays: 7,
                returnFees: 'https://schema.org/FreeReturn',
                refundType: 'https://schema.org/FullRefund',
                merchantReturnLink: absoluteUrl('/termos#cancelamento'),
              },
            },
          },
          breadcrumb([
            { name: 'Início', path: '/' },
            { name: 'Programas', path: '/programas' },
            { name: p.title, path: p.path },
          ]),
        ],
      },
    });
  }

  const personalDescription =
    'Personal trainer em Marília com foco no treinamento feminino. Treinos individualizados para emagrecimento, hipertrofia e força. Conheça a Maju Santos.';
  const personalUrl = absoluteUrl('/personal-trainer-marilia');
  const personId = `${SITE_URL}/#person`;

  pages.push({
    path: '/personal-trainer-marilia',
    title: titleWithBrand('Personal Trainer em Marília para Mulheres'),
    description: personalDescription,
    ogImageAlt: 'Maju Santos, personal trainer em Marília para mulheres',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <nav><a href="/">Início</a> › Personal trainer em Marília</nav>
        <h1>Personal Trainer em Marília para mulheres</h1>
        <p>${escapeHtml(personalDescription)}</p>
        <p><a href="/consultoria-online">Consultoria online com personal trainer</a> · <a href="/programas">Programas de treinamento</a></p>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${personalUrl}#webpage`,
          url: personalUrl,
          name: titleWithBrand('Personal Trainer em Marília para Mulheres'),
          description: personalDescription,
          inLanguage: 'pt-BR',
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/') },
          about: { '@id': personId },
          mainEntity: { '@id': `${personalUrl}#service` },
          breadcrumb: { '@id': `${personalUrl}#breadcrumb` },
        },
        personNode(),
        {
          '@type': 'Service',
          '@id': `${personalUrl}#service`,
          name: 'Personal trainer presencial em Marília',
          serviceType: 'Personal trainer para mulheres',
          description: personalDescription,
          url: personalUrl,
          provider: { '@id': personId },
          areaServed: {
            '@type': 'City',
            name: 'Marília',
            containedInPlace: { '@type': 'State', name: 'São Paulo' },
          },
          audience: { '@type': 'PeopleAudience', audienceType: 'Mulheres' },
        },
        {
          ...breadcrumb([
            { name: 'Início', path: '/' },
            { name: 'Personal trainer em Marília', path: '/personal-trainer-marilia' },
          ]),
          '@id': `${personalUrl}#breadcrumb`,
        },
        {
          '@type': 'FAQPage',
          '@id': `${personalUrl}#faq`,
          mainEntity: PERSONAL_TRAINER_FAQ.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ],
    },
  });

  const consultingDescription =
    'Consultoria online com personal trainer para mulheres. Treino personalizado, acompanhamento profissional e aplicativo próprio Majunity GO.';
  const consultingUrl = absoluteUrl('/consultoria-online');

  pages.push({
    path: '/consultoria-online',
    title: titleWithBrand('Consultoria Online Personal Trainer Feminina'),
    description: consultingDescription,
    ogImageAlt: 'Maju Santos, personal trainer da consultoria online para mulheres',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <nav><a href="/">Início</a> › Consultoria Online</nav>
        <h1>Consultoria online com personal trainer para mulheres</h1>
        <p>${escapeHtml(consultingDescription)}</p>
        <ul>
          ${consulting
            .map(
              (c) =>
                `<li><strong>${escapeHtml(c.fullTitle)}</strong> — R$ ${(c.priceCents / 100).toFixed(2).replace('.', ',')} — ${escapeHtml(c.shortDescription)}</li>`,
            )
            .join('\n          ')}
        </ul>
        <p><a href="/personal-trainer-marilia">Personal trainer presencial em Marília</a> · <a href="/programas">Programas de treinamento</a></p>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${consultingUrl}#webpage`,
          url: consultingUrl,
          name: titleWithBrand('Consultoria Online Personal Trainer Feminina'),
          description: consultingDescription,
          inLanguage: 'pt-BR',
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/') },
          about: { '@id': personId },
          mainEntity: { '@id': `${consultingUrl}#service` },
          breadcrumb: { '@id': `${consultingUrl}#breadcrumb` },
        },
        personNode(),
        {
          '@type': 'Service',
          '@id': `${consultingUrl}#service`,
          name: 'Consultoria online com personal trainer para mulheres',
          alternateName: 'Consultoria Online Personal Trainer Feminina',
          serviceType: 'Consultoria online de personal trainer',
          description: consultingDescription,
          url: consultingUrl,
          provider: { '@id': personId },
          areaServed: [
            { '@type': 'Country', name: 'Brasil' },
            { '@type': 'Place', name: 'Exterior' },
          ],
          audience: { '@type': 'PeopleAudience', audienceType: 'Mulheres' },
          offers: consulting.map((c) => ({
            '@type': 'Offer',
            name: c.fullTitle,
            description: c.shortDescription,
            priceCurrency: 'BRL',
            price: (c.priceCents / 100).toFixed(2),
            url: consultingUrl,
            availability: 'https://schema.org/InStock',
          })),
        },
        {
          ...breadcrumb([
            { name: 'Início', path: '/' },
            { name: 'Consultoria Online', path: '/consultoria-online' },
          ]),
          '@id': `${consultingUrl}#breadcrumb`,
        },
        {
          '@type': 'FAQPage',
          '@id': `${consultingUrl}#faq`,
          mainEntity: CONSULTING_FAQ.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
      ],
    },
  });

  pages.push({
    path: '/links',
    title: titleWithBrand('Links'),
    description:
      'Todos os links da Maju Santos em um só lugar: consultoria, marcas, achadinhos e redes.',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <h1>Links</h1>
        <p>Todos os links da Maju Santos em um só lugar: consultoria, marcas, achadinhos e redes.</p>
        <ul>
          <li><a href="https://apponfit.web.app/">Consultoria Online</a></li>
          <li><a href="https://destrave-clube.netlify.app/">Destrave Clube</a></li>
          <li><a href="https://mycollection.shop/casaentredois">Coleção Shopee</a></li>
          <li><a href="https://www.inovenutrition.com.br/">Inove Nutrition</a></li>
          <li><a href="https://www.caffeinearmy.com.br/pages/vitrine-sc">SuperCoffee</a></li>
        </ul>
        <p>
          <a href="https://instagram.com/majusantospersonal">Instagram</a> ·
          <a href="https://www.tiktok.com/@majusantospersonal">TikTok</a> ·
          <a href="https://www.youtube.com/@majusantospersonal">YouTube</a>
        </p>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          name: 'Links',
          url: absoluteUrl('/links'),
          description:
            'Todos os links da Maju Santos em um só lugar: consultoria, marcas, achadinhos e redes.',
          isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absoluteUrl('/') },
        },
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'Links', path: '/links' },
        ]),
      ],
    },
  });

  pages.push({
    path: '/eventos',
    title: titleWithBrand('Eventos'),
    description:
      'Encontros presenciais da Team Maju para movimento, conexão e bem-estar. Conheça o Wellness Experience e próximos eventos.',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <nav><a href="/">Início</a> › Eventos</nav>
        <h1>Eventos</h1>
        <p>Encontros presenciais da Team Maju para movimento, conexão e bem-estar.</p>
        <p><a href="/eventos/wellness-experience">Wellness Experience</a></p>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'Eventos', path: '/eventos' },
        ]),
      ],
    },
  });

  pages.push({
    path: '/ugc-creator',
    title: titleWithBrand('UGC Creator'),
    description:
      'Portfólio de UGC da Maju Santos: conteúdos autênticos em fitness, beauty e lifestyle para marcas que buscam conexão real.',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <nav><a href="/">Início</a> › UGC Creator</nav>
        <h1>Maju Santos — UGC Creator</h1>
        <p>Portfólio de conteúdos UGC em fitness, beauty e lifestyle.</p>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfilePage',
          name: 'Maju Santos — UGC Creator',
          url: absoluteUrl('/ugc-creator'),
          description:
            'Criadora de conteúdo UGC em fitness, beauty e lifestyle.',
        },
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'UGC Creator', path: '/ugc-creator' },
        ]),
      ],
    },
  });

  pages.push({
    path: '/eventos/wellness-experience',
    title: titleWithBrand('Wellness Experience'),
    description:
      'Uma manhã completa para cuidar do corpo, da mente e das suas conexões. Domingo, 26/07/2026 às 08h no Vixe Club, Av. das Esmeraldas, 2681 — Marília.',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <nav><a href="/">Início</a> › <a href="/eventos">Eventos</a> › Wellness Experience</nav>
        <h1>Wellness Experience</h1>
        <p>Uma manhã completa para cuidar do corpo, da mente e das suas conexões.</p>
        <p>Domingo, 26 de julho de 2026 às 08h — Vixe Club, Av. das Esmeraldas, 2681 — Marília.</p>
      </main>`,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Event',
          name: 'Wellness Experience',
          description:
            'Uma manhã completa para cuidar do corpo, da mente e das suas conexões.',
          startDate: '2026-07-26T08:00:00-03:00',
          eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
          eventStatus: 'https://schema.org/EventScheduled',
          location: {
            '@type': 'Place',
            name: 'Vixe Club',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Av. das Esmeraldas, 2681',
              addressLocality: 'Marília',
              addressRegion: 'SP',
              addressCountry: 'BR',
            },
          },
          organizer: { '@type': 'Person', name: SITE_NAME, url: absoluteUrl('/') },
          offers: {
            '@type': 'Offer',
            price: '40.00',
            priceCurrency: 'BRL',
            url: absoluteUrl('/eventos/wellness-experience'),
            availability: 'https://schema.org/SoldOut',
          },
        },
        breadcrumb([
          { name: 'Início', path: '/' },
          { name: 'Eventos', path: '/eventos' },
          { name: 'Wellness Experience', path: '/eventos/wellness-experience' },
        ]),
      ],
    },
  });

  pages.push({
    path: '/privacidade',
    title: titleWithBrand('Política de privacidade'),
    description:
      'Como a Maju Santos trata nome, e-mail, WhatsApp e dados de navegação na compra de programas e na consultoria.',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <h1>Política de privacidade</h1>
        <p>A Maju Santos coleta nome, e-mail e WhatsApp para liberar o programa no Majunity GO e confirmar o pedido. O pagamento é processado pelo Mercado Pago. Cookies de medição (Meta Pixel e Google Analytics) só carregam depois do aceite.</p>
        <p><a href="/termos">Termos de uso</a></p>
      </main>`,
  });

  pages.push({
    path: '/termos',
    title: titleWithBrand('Termos de uso'),
    description: 'Condições de compra dos programas de treino, da consultoria e dos eventos da Maju Santos.',
    rootHtml: `
      <main style="padding:24px;font-family:system-ui,sans-serif;max-width:720px;margin:0 auto;line-height:1.5">
        <h1>Termos de uso</h1>
        <p>Cada pagamento no Mercado Pago libera um programa no Majunity GO, na conta do e-mail informado. A consultoria VIP é um serviço individual, separado dos programas de treinamento. O treino não substitui orientação médica.</p>
        <h2 id="cancelamento">Cancelamento de programas digitais</h2>
        <p>Se você comprou um programa de treino pelo site, pode desistir da compra em até 7 dias corridos, contados da contratação ou do recebimento do programa, conforme o caso. Dentro desse prazo, você tem direito à devolução integral do valor pago, sem precisar justificar a decisão. Para comunicar sua desistência, use Entrar em contato pelo site, ou o e-mail ou WhatsApp oficiais.</p>
        <p><a href="/privacidade">Política de privacidade</a></p>
      </main>`,
  });

  return pages;
}

if (!existsSync(templatePath)) {
  console.error('dist/index.html não encontrado. Rode `vite build` antes.');
  process.exit(1);
}

const template = readFileSync(templatePath, 'utf8');
const catalog = loadCatalogItems();
const intentMap = loadProgramSearchIntent();
const pages = buildPages(catalog, intentMap);

const serverEntry = pathToFileURL(join(ROOT, 'dist-ssr/entry-server.js')).href;
const { render } = await import(serverEntry);

// Shell vazio para rotas transacionais. Sem data-hydrate: o cliente monta com createRoot.
const spaShell = applySeo(template, {
  title: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  path: '/',
  robots: 'noindex, follow',
});
writeFileSync(join(distDir, 'spa.html'), spaShell, 'utf8');

let count = 0;
for (const page of pages) {
  const rootHtml = render(page.path);
  let ogImage = page.ogImage;
  let jsonLd = page.jsonLd;
  if (page.ogType === 'product') {
    const cover = absoluteAsset(extractCoverSrc(rootHtml));
    if (!cover.startsWith(`${SITE_URL}/assets/`)) {
      console.error(`Capa do produto ausente ou inválida em ${page.path}: ${cover || '(vazia)'}`);
      process.exit(1);
    }
    ogImage = cover;
    jsonLd = withProductImage(jsonLd, cover);
    if (!jsonLd) {
      console.error(`JSON-LD Product ausente em ${page.path}`);
      process.exit(1);
    }
  }
  const html = applySeo(template, { ...page, ogImage, jsonLd, rootHtml, hydrate: true });
  const out = writePage(page.path, html);
  count += 1;
  console.log(`prerender: ${page.path} → ${out.replace(ROOT + '\\', '').replace(ROOT + '/', '')}`);
}

// 404.html: na Vercel, este arquivo é servido com HTTP 404 para rotas inexistentes.
const notFoundRoot = render('/rota-inexistente-prerender-404');
const notFoundHtml = applySeo(template, {
  title: titleWithBrand('Página não encontrada'),
  description:
    'A página que você procura não existe. Veja os programas de treino ou a consultoria online da Maju Santos.',
  path: '/404',
  robots: 'noindex, follow',
  rootHtml: notFoundRoot,
  hydrate: true,
});
writeFileSync(join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(`Prerender concluído: ${count} páginas + spa.html + 404.html`);
console.log(`SITE_URL=${SITE_URL}`);
