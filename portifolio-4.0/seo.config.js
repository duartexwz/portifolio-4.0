import process from 'node:process';

/**
 * Resolve a URL pública do site usada em canonical, Open Graph, Twitter Cards,
 * sitemap, robots e dados estruturados.
 *
 * O domínio oficial de produção é fixo para que previews e builds locais não
 * publiquem URLs diferentes no canonical. Use `VITE_SITE_URL` apenas se o site
 * mudar de domínio.
 */
const OFFICIAL_URL = 'https://mayckondev.vercel.app';

export function resolveSiteUrl(env = process.env) {
  const explicita = env.VITE_SITE_URL || env.SITE_URL;
  if (explicita) return normalize(explicita);

  return OFFICIAL_URL;
}

export const SITE_URL = resolveSiteUrl();

function normalize(url) {
  const comProtocolo = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  return comProtocolo.replace(/\/+$/, '');
}