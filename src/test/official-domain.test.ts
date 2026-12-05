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

  it('não ativa redirecionamento no vercel.json', () => {
    const vercel = readFileSync(join(root, 'vercel.json'), 'utf8');
    expect(vercel).not.toContain('"redirects"');
    expect(vercel).not.toContain('majusantospersonal.vercel.app');
    const pending = readFileSync(join(root, 'config/domain-redirects.pending.json'), 'utf8');
    expect(pending).toContain('"status": "pending"');
    expect(pending).toContain('majusantospersonal.vercel.app');
    expect(pending).toContain('www.majusantos.com.br');
  });
});
