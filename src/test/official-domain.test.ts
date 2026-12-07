import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from '@/config/site';

const OFFICIAL = 'https://majusantos.com.br';
const root = process.cwd();

describe('domínio oficial', () => {
  it('usa majusantos.com.br como URL canônica', () => {
    expect(SITE_URL).toBe(OFFICIAL);
  });

  it('mantém env, scripts, HTML, robots e sitemap no mesmo host', () => {
    const files = [
      '.env.production',
      'scripts/lib/catalog-seo.mjs',
      'index.html',
      'public/robots.txt',
      'public/sitemap.xml',
    ];
    for (const file of files) {
      const text = readFileSync(join(root, file), 'utf8');
      expect(text, file).toContain('majusantos.com.br');
      expect(text, file).not.toContain('majusantospersonal.vercel.app');
    }
  });

  it('não ativa o redirecionamento dos hosts antigos', () => {
    const vercel = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8')) as {
      redirects?: Array<{ source: string; destination: string; permanent?: boolean }>;
      rewrites?: Array<{ source: string; destination: string }>;
    };
    const raw = JSON.stringify(vercel);
    expect(raw).not.toContain('majusantospersonal.vercel.app');
    expect(raw).not.toContain('www.majusantos.com.br');
    expect(vercel.redirects).toEqual([
      {
        source: '/wellnessexperience',
        destination: '/eventos/wellness-experience',
        permanent: true,
      },
      {
        source: '/wellnessexperience/:path*',
        destination: '/eventos/wellness-experience',
        permanent: true,
      },
    ]);
    expect(vercel.rewrites?.some((rule) => rule.source.startsWith('/wellnessexperience'))).toBe(
      false,
    );
    expect(
      vercel.rewrites?.some(
        (rule) =>
          rule.source === '/eventos/wellness-experience/inscricao' &&
          rule.destination === '/spa.html',
      ),
    ).toBe(true);
    const pending = readFileSync(join(root, 'config/domain-redirects.pending.json'), 'utf8');
    expect(pending).toContain('"status": "pending"');
    expect(pending).toContain('majusantospersonal.vercel.app');
    expect(pending).toContain('www.majusantos.com.br');
  });
});
