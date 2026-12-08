import type { ConfigSite } from '@/data/tipos';
import { linkTelefone } from './contato';

/**
 * JSON-LD LocalBusiness (ou subtipo) montado a partir de src/data/site.ts.
 * Só entram campos que também aparecem visíveis na página (doc 02, item 7).
 * Não incluímos aggregateRating/review: avaliações de terceiros não devem
 * ser marcadas pelo próprio negócio.
 */
export function schemaNegocio(cfg: ConfigSite, siteUrl: URL): Record<string, unknown> {
  const n = cfg.negocio;
  const url = new URL('/', siteUrl).href;
  const tel = linkTelefone(n.telefone)?.replace('tel:', '');

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': n.tipoSchema,
    '@id': `${url}#negocio`,
    name: n.nome,
    description: n.descricaoCurta,
    url,
    image: new URL(cfg.seo.imagemOg, siteUrl).href,
  };

  if (tel) schema.telephone = tel;
  if (n.email) schema.email = n.email;
  if (n.faixaPreco) schema.priceRange = n.faixaPreco;

  if (n.endereco) {
    schema.address = {
      '@type': 'PostalAddress',
      streetAddress: n.endereco.rua,
      addressLocality: n.endereco.cidade,
      addressRegion: n.endereco.uf,
      postalCode: n.endereco.cep,
      addressCountry: n.endereco.pais,
    };
  }
  if (n.geo) {
    schema.geo = { '@type': 'GeoCoordinates', latitude: n.geo.latitude, longitude: n.geo.longitude };
  }
  if (n.horarios.length) {
    schema.openingHoursSpecification = n.horarios.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.dias,
      opens: h.abre,
      closes: h.fecha,
    }));
  }
  if (n.areaAtendida.length) {
    schema.areaServed = n.areaAtendida.map((nome) => ({ '@type': 'Place', name: nome }));
  }
  if (n.perfisOficiais.length) schema.sameAs = n.perfisOficiais;

  return schema;
}

/** Serializa para <script type="application/ld+json"> sem permitir fechar a tag. */
export function jsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}
