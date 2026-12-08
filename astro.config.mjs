// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

/**
 * Variáveis lidas no momento do build (ver .env.example).
 * PUBLIC_SITE_URL   → domínio final, usado em canonical, Open Graph, sitemap e JSON-LD.
 * PUBLIC_INDEXAVEL  → "true" somente em produção. Qualquer outro valor gera
 *                     <meta name="robots" content="noindex"> e robots.txt bloqueando tudo.
 */
const env = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), '');
const site = env.PUBLIC_SITE_URL || 'http://localhost:4321';
const indexavel = env.PUBLIC_INDEXAVEL === 'true';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'ignore',
  // Mantém espaços entre elementos inline, como no comportamento clássico.
  compressHTML: true,
  build: {
    // CSS sempre em arquivo externo: permite CSP "style-src 'self'" sem 'unsafe-inline'.
    inlineStylesheets: 'never',
    format: 'directory',
  },
  // Página de privacidade e 404 não entram no sitemap.
  integrations: indexavel
    ? [sitemap({ filter: (page) => !page.includes('/404') })]
    : [],
});
