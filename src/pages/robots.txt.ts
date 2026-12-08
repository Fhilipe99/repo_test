import type { APIRoute } from 'astro';

/**
 * robots.txt gerado no build.
 * - PUBLIC_INDEXAVEL=true  → libera rastreamento e aponta o sitemap.
 * - qualquer outro valor   → bloqueia tudo (prévias/homologação).
 */
export const GET: APIRoute = ({ site }) => {
  const indexavel = import.meta.env.PUBLIC_INDEXAVEL === 'true';
  const corpo = indexavel
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site).href}\n`
    : `# Ambiente de teste: não indexar\nUser-agent: *\nDisallow: /\n`;
  return new Response(corpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
