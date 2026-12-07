import { describe, expect, it } from 'vitest';
import { resolvePageSeo } from '@/lib/seo';

describe('SEO da página', () => {
  it('mantém max-image-preview nas páginas indexáveis', () => {
    expect(resolvePageSeo({ path: '/' }).robots).toBe(
      'index, follow, max-image-preview:large',
    );
    expect(
      resolvePageSeo({ path: '/consultoria-online', robots: 'index, follow' }).robots,
    ).toBe('index, follow, max-image-preview:large');
  });

  it('mantém noindex no carrinho e no checkout', () => {
    expect(resolvePageSeo({ path: '/cart', robots: 'noindex, follow' }).robots).toBe(
      'noindex, follow',
    );
    expect(resolvePageSeo({ path: '/checkout', robots: 'noindex, follow' }).robots).toBe(
      'noindex, follow',
    );
  });

  it('publica a capa do programa como URL absoluta', () => {
    const gluteos = resolvePageSeo({
      path: '/programas/hipertrofia-feminina',
      ogType: 'product',
      ogImage: '/assets/gluteos-exemplo.webp',
    });
    const quadriceps = resolvePageSeo({
      path: '/programas/hipertrofia-feminina-quadriceps',
      ogType: 'product',
      ogImage: '/assets/quadriceps-exemplo.webp',
    });

    expect(gluteos.ogImage).toBe('https://majusantos.com.br/assets/gluteos-exemplo.webp');
    expect(quadriceps.ogImage).toBe(
      'https://majusantos.com.br/assets/quadriceps-exemplo.webp',
    );
    expect(gluteos.ogImage).not.toBe(quadriceps.ogImage);
  });

  it('mantém a imagem institucional quando a página não tem capa própria', () => {
    expect(resolvePageSeo({ path: '/consultoria-online' }).ogImage).toBe(
      'https://majusantos.com.br/og-image.jpg?v=2',
    );
  });
});
