import projetos from '../data/projetos.json' with { type: 'json' };
import faq from '../data/faq.json' with { type: 'json' };

/**
 * Fonte única de verdade dos metadados de SEO.
 *
 * Este arquivo é usado no navegador (atualização de <head> durante a navegação)
 * e em tempo de build (sitemap, robots e pré-renderização). Por isso ele não
 * pode importar APIs exclusivas do Node.
 */

export const SITE = {
  name: 'Mayckon Duarte',
  brand: 'MayckonDev',
  siteName: 'Mayckon Duarte',
  role: 'Desenvolvedor Full-Stack',
  locale: 'pt_BR',
  language: 'pt-BR',
  email: 'mayckonkennedy877@gmail.com',
  telephone: '+55-61-98409-2729',
  city: 'Brasília',
  region: 'DF',
  country: 'BR',
  themeColor: '#0d0d0d',
  defaultTitle: 'Mayckon Duarte | Desenvolvedor Full-Stack em Brasília',
  defaultDescription:
    'Portfólio de Mayckon Duarte, desenvolvedor Full-Stack em Brasília. Criação de sites, landing pages, sistemas web sob medida, APIs e automações com React, Python, FastAPI e PostgreSQL.',
  ogImage: '/og-image.png',
  ogImageAlt: 'Mayckon Duarte — Desenvolvedor Full-Stack',
  sameAs: [
    'https://github.com/duartexwz',
    'https://linkedin.com/in/mayckon-dev',
    'https://instagram.com/duarteexl._',
  ],
  services: [
    'Criação de sites e landing pages',
    'Sistemas web sob medida',
    'Desenvolvimento de APIs',
    'Automações em Python',
  ],
  knowsAbout: [
    'React',
    'JavaScript',
    'TypeScript',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'Docker',
    'Desenvolvimento Full-Stack',
    'Otimização de performance web',
    'SEO técnico',
  ],
};

/**
 * Navegação principal exposta ao Google como `SiteNavigationElement`.
 * As URLs correspondem às rotas e âncoras reais do projeto (Navbar/App.jsx).
 */
export const SITE_NAVIGATION = [
  {
    position: 1,
    name: 'Home',
    description: 'Portfólio de Mayckon Duarte, desenvolvedor Full-Stack em Brasília.',
    path: '/',
  },
  {
    position: 2,
    name: 'Projetos',
    description: 'Estudos de caso de sites, sistemas web, e-commerces e APIs.',
    path: '/projetos',
  },
  {
    position: 3,
    name: 'Feedbacks',
    description: 'Depoimentos de clientes sobre sites, sistemas e landing pages.',
    path: '/feedbacks',
  },
  {
    position: 4,
    name: 'Sobre',
    description: 'Conheça a trajetória e a experiência de Mayckon Duarte.',
    path: '/#sobre',
  },
  {
    position: 5,
    name: 'Serviços',
    description: 'Criação de sites, sistemas web sob medida, APIs e automações.',
    path: '/#services',
  },
  {
    position: 6,
    name: 'Contato',
    description: 'Fale com Mayckon Duarte e solicite um orçamento para seu projeto.',
    path: '/#feedback',
  },
];

export const DEFAULT_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
export const NOINDEX_ROBOTS = 'noindex, follow, max-image-preview:large';

/** Rotas estáticas da aplicação. `inSitemap: false` consolida o SEO na home. */
export const STATIC_ROUTES = [
  {
    path: '/',
    title: SITE.defaultTitle,
    description: SITE.defaultDescription,
    changefreq: 'weekly',
    priority: 1.0,
    inSitemap: true,
  },
  {
    path: '/projetos',
    title: 'Projetos de Desenvolvimento Web e Sistemas | Mayckon Duarte',
    description:
      'Estudos de caso de sites, e-commerces, sistemas de agendamento e plataformas web desenvolvidos por Mayckon Duarte com React, Python, FastAPI e PostgreSQL.',
    changefreq: 'weekly',
    priority: 0.9,
    inSitemap: true,
  },
  {
    path: '/feedbacks',
    title: 'Feedbacks de Clientes | Mayckon Duarte — Desenvolvedor Full-Stack',
    description:
      'Avaliações e depoimentos de clientes sobre os projetos de sites, lojas virtuais e sistemas web desenvolvidos por Mayckon Duarte.',
    changefreq: 'monthly',
    priority: 0.7,
    inSitemap: true,
  },
  {
    path: '/sobre',
    title: 'Sobre Mayckon Duarte | Desenvolvedor Full-Stack em Brasília',
    description:
      'Conheça Mayckon Duarte, desenvolvedor Full-Stack em Brasília especializado em sistemas web escaláveis, APIs, e-commerces e automações.',
    canonicalPath: '/',
    changefreq: 'monthly',
    priority: 0.5,
    inSitemap: false,
  },
  {
    path: '/servicos',
    title: 'Criação de Sites e Sistemas Web Sob Medida | Mayckon Duarte',
    description:
      'Sites, landing pages, sistemas web, APIs e automações em Python sob medida para empresas e profissionais. Conheça os serviços de Mayckon Duarte.',
    canonicalPath: '/',
    changefreq: 'monthly',
    priority: 0.5,
    inSitemap: false,
  },
  {
    path: '/tecnologias',
    title: 'Tecnologias: Python, FastAPI, React e PostgreSQL | Mayckon Duarte',
    description:
      'Stack de desenvolvimento de Mayckon Duarte: Python, FastAPI, React, JavaScript, TypeScript, PostgreSQL, Docker e integrações de pagamento.',
    canonicalPath: '/',
    changefreq: 'monthly',
    priority: 0.5,
    inSitemap: false,
  },
  {
    path: '/destaques',
    title: 'Projetos em Destaque | Mayckon Duarte',
    description:
      'Seleção dos principais projetos de desenvolvimento web de Mayckon Duarte: sistemas de agendamento, e-commerce de moda, landing pages e plataformas institucionais.',
    canonicalPath: '/',
    changefreq: 'monthly',
    priority: 0.5,
    inSitemap: false,
  },
  {
    path: '/contato',
    title: 'Contato e Orçamento | Mayckon Duarte — Desenvolvedor Full-Stack',
    description:
      'Fale com Mayckon Duarte para tirar dúvidas ou solicitar um orçamento de site, landing page, sistema web ou automação. Atendimento em todo o Brasil.',
    canonicalPath: '/',
    changefreq: 'monthly',
    priority: 0.5,
    inSitemap: false,
  },
  {
    path: '/politica-de-privacidade',
    title: 'Política de Privacidade | Mayckon Duarte',
    description:
      'Saiba como o portfólio de Mayckon Duarte trata dados pessoais, cookies e ferramentas de análise, em conformidade com a LGPD.',
    changefreq: 'yearly',
    priority: 0.3,
    inSitemap: true,
  },
  {
    path: '/termos-de-uso',
    title: 'Termos de Uso | Mayckon Duarte',
    description:
      'Consulte os termos de uso do portfólio de Mayckon Duarte, incluindo condições de uso, propriedade intelectual e responsabilidades.',
    changefreq: 'yearly',
    priority: 0.3,
    inSitemap: true,
  },
];

const normalizedProjects = projetos.filter((projeto) => projeto?.slug);

function trimText(text = '', max = 158) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const corte = clean.slice(0, max - 1);
  const ultimoEspaco = corte.lastIndexOf(' ');
  return `${(ultimoEspaco > 60 ? corte.slice(0, ultimoEspaco) : corte).trim()}…`;
}

function projectMeta(projeto) {
  return {
    path: `/projetos/${projeto.slug}`,
    canonicalPath: `/projetos/${projeto.slug}`,
    title: `${projeto.titulo} | Estudo de Caso — Mayckon Duarte`,
    description: trimText(projeto.resumo || projeto.subtitulo, 158),
    image: projeto.imagem,
    type: 'article',
    changefreq: 'monthly',
    priority: 0.8,
    inSitemap: true,
    projeto,
  };
}

export const PROJECT_ROUTES = normalizedProjects.map(projectMeta);

/**
 * Retorna os metadados de uma rota. `/home` é um alias da home e é consolidado
 * em `/`; slugs inválidos recebem metadados de 404 (noindex).
 */
export function getRouteMeta(pathname = '/') {
  const limpo = `/${String(pathname).split('?')[0].split('#')[0]}`.replace(/\/{2,}/g, '/');
  const caminho = limpo !== '/' ? limpo.replace(/\/+$/, '') : '/';

  if (caminho === '/' || caminho === '/home') {
    return { ...STATIC_ROUTES[0], path: '/', canonicalPath: '/' };
  }

  const estatica = STATIC_ROUTES.find((rota) => rota.path === caminho);
  if (estatica) return { ...estatica, canonicalPath: estatica.canonicalPath ?? estatica.path };

  const projeto = PROJECT_ROUTES.find((rota) => rota.path === caminho);
  if (projeto) return projeto;

  return {
    path: caminho,
    canonicalPath: null,
    title: 'Página não encontrada | Mayckon Duarte',
    description:
      'A página que você procura não existe ou foi movida. Volte para a home e conheça os projetos e serviços de Mayckon Duarte.',
    robots: NOINDEX_ROBOTS,
    notFound: true,
  };
}

/** Rotas que recebem HTML pré-renderizado em tempo de build. */
export function getPrerenderRoutes() {
  return [...STATIC_ROUTES.map((rota) => rota.path), ...PROJECT_ROUTES.map((rota) => rota.path)];
}

/** Entradas do sitemap (home, listagens e estudos de caso). */
export function getSitemapRoutes() {
  return [...STATIC_ROUTES, ...PROJECT_ROUTES].filter((rota) => rota.inSitemap !== false);
}

export const FAQ_ITEMS = faq;

/** Monta as tags do <head> para uma rota, com dados estruturados incluídos. */
export function renderHeadTags(meta, siteUrl) {
  const base = stripTrailingSlash(siteUrl);
  const canonical = meta.canonicalPath ? absoluteUrl(base, meta.canonicalPath) : null;
  const image = absoluteUrl(base, meta.image || SITE.ogImage);
  const robots = meta.robots || DEFAULT_ROBOTS;
  const jsonLd = JSON.stringify([...buildGlobalJsonLd(base), ...buildRouteJsonLd(meta, base)]);

  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="google-site-verification" content="u69ICOm6E7gQEiGQWUopP7bUiJXQ2lMoubzYE4_1Iro" />`,
    `<meta name="author" content="${escapeHtml(SITE.name)}" />`,
    `<meta name="robots" content="${escapeHtml(robots)}" />`,
    `<meta name="theme-color" content="${SITE.themeColor}" />`,
    `<meta name="application-name" content="${escapeHtml(SITE.brand)}" />`,
    `<meta name="geo.region" content="BR-DF" />`,
    `<meta name="geo.placename" content="${escapeHtml(SITE.city)}" />`,
    canonical ? `<link rel="canonical" href="${escapeHtml(canonical)}" />` : null,
    canonical
      ? `<link rel="alternate" hreflang="pt-BR" href="${escapeHtml(canonical)}" />`
      : null,
    canonical
      ? `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />`
      : null,
    ...SITE.sameAs.map((url) => `<link rel="me" href="${escapeHtml(url)}" />`),
    `<meta property="og:locale" content="${SITE.locale}" />`,
    `<meta property="og:type" content="${escapeHtml(meta.type || 'website')}" />`,
    `<meta property="og:site_name" content="${escapeHtml(SITE.siteName)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    canonical ? `<meta property="og:url" content="${escapeHtml(canonical)}" />` : null,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    meta.image ? null : `<meta property="og:image:width" content="1200" />`,
    meta.image ? null : `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(meta.image ? meta.title : SITE.ogImageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
    `<script type="application/ld+json" id="seo-jsonld">${jsonLd.replace(/</g, '\\u003c')}</script>`,
  ];

  return tags.filter(Boolean).join('\n    ');
}

export function buildGlobalJsonLd(siteUrl) {
  const base = stripTrailingSlash(siteUrl);
  const personId = `${base}/#person`;
  const websiteId = `${base}/#website`;
  const serviceId = `${base}/#servico`;

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      '@id': personId,
      name: SITE.name,
      givenName: 'Mayckon',
      familyName: 'Duarte',
      jobTitle: SITE.role,
      description: SITE.defaultDescription,
      url: `${base}/`,
      image: absoluteUrl(base, SITE.ogImage),
      email: `mailto:${SITE.email}`,
      telephone: SITE.telephone,
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
      },
      sameAs: SITE.sameAs,
      knowsAbout: SITE.knowsAbout,
      knowsLanguage: ['pt-BR', 'en'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': websiteId,
      url: `${base}/`,
      name: SITE.siteName,
      alternateName: [SITE.brand, 'mayckondev'],
      description: SITE.defaultDescription,
      inLanguage: SITE.language,
      publisher: { '@id': personId },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      '@id': serviceId,
      name: 'Mayckon Duarte — Desenvolvimento Web',
      description:
        'Desenvolvimento de sites, landing pages, sistemas web sob medida, APIs e automações para empresas e profissionais em todo o Brasil.',
      url: `${base}/`,
      image: absoluteUrl(base, SITE.ogImage),
      priceRange: '$$',
      telephone: SITE.telephone,
      email: `mailto:${SITE.email}`,
      founder: { '@id': personId },
      areaServed: [
        { '@type': 'Country', name: 'Brasil' },
        { '@type': 'City', name: SITE.city },
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
      },
      sameAs: SITE.sameAs,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Serviços de desenvolvimento web',
        itemListElement: SITE.services.map((servico) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: servico },
        })),
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${base}/#site-navigation`,
      name: 'Navegação principal do site',
      description: 'Principais seções e páginas do portfólio de Mayckon Duarte.',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: SITE_NAVIGATION.length,
      itemListElement: SITE_NAVIGATION.map((item) => ({
        '@type': 'SiteNavigationElement',
        position: item.position,
        name: item.name,
        description: item.description,
        url: absoluteUrl(base, item.path),
      })),
    },
  ];
}

export function buildRouteJsonLd(meta, siteUrl) {
  const base = stripTrailingSlash(siteUrl);
  const url = meta.canonicalPath ? absoluteUrl(base, meta.canonicalPath) : null;
  const graph = [];

  if (url) {
    graph.push({
      '@context': 'https://schema.org',
      '@type': meta.type === 'article' ? 'Article' : 'WebPage',
      '@id': `${url}#pagina`,
      url,
      name: meta.title,
      description: meta.description,
      inLanguage: SITE.language,
      isPartOf: { '@id': `${base}/#website` },
      author: { '@id': `${base}/#person` },
      ...(meta.image ? { image: absoluteUrl(base, meta.image) } : {}),
    });
  }

  if (meta.path === '/') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.pergunta,
        acceptedAnswer: { '@type': 'Answer', text: item.resposta },
      })),
    });
  }

  if (meta.path === '/projetos') {
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: meta.title,
      description: meta.description,
      url: absoluteUrl(base, '/projetos'),
      isPartOf: { '@id': `${base}/#website` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECT_ROUTES.map((projeto, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: projeto.projeto.titulo,
          url: absoluteUrl(base, projeto.path),
        })),
      },
    });
  }

  if (meta.projeto) {
    const projeto = meta.projeto;
    graph.push({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${url}#projeto`,
      name: projeto.titulo,
      description: projeto.resumo || meta.description,
      url,
      image: absoluteUrl(base, projeto.imagem),
      dateCreated: projeto.ano ? `${projeto.ano}-01-01` : undefined,
      inLanguage: SITE.language,
      creator: { '@id': `${base}/#person` },
      about: projeto.categoria,
      keywords: (projeto.tecnologias || []).join(', '),
      ...(projeto.links?.producao ? { sameAs: [projeto.links.producao] } : {}),
    });
  }

  if (meta.canonicalPath && meta.canonicalPath !== '/') {
    const partes = meta.canonicalPath.split('/').filter(Boolean);
    const itens = [
      { name: 'Início', item: absoluteUrl(base, '/') },
      ...partes.map((parte, index) => ({
        name:
          index === 0 && parte === 'projetos'
            ? 'Projetos'
            : meta.projeto && index === 1
              ? meta.projeto.titulo
              : parte,
        item: absoluteUrl(base, `/${partes.slice(0, index + 1).join('/')}`),
      })),
    ];

    graph.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: itens.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.item,
      })),
    });
  }

  return graph;
}

export function buildSitemap(siteUrl, lastmod = new Date().toISOString().slice(0, 10)) {
  const base = stripTrailingSlash(siteUrl);
  const urls = getSitemapRoutes()
    .map((rota) => {
      const imagem = rota.image
        ? `\n    <image:image>\n      <image:loc>${escapeXml(absoluteUrl(base, rota.image))}</image:loc>\n      <image:title>${escapeXml(rota.projeto?.titulo || rota.title)}</image:title>\n    </image:image>`
        : '';

      return `  <url>
    <loc>${escapeXml(absoluteUrl(base, rota.path))}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${rota.changefreq || 'monthly'}</changefreq>
    <priority>${Number(rota.priority ?? 0.5).toFixed(1)}</priority>${imagem}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

export function buildRobots(siteUrl) {
  const base = stripTrailingSlash(siteUrl);
  return `# robots.txt — ${SITE.defaultTitle}
User-agent: *
Allow: /

# Evita indexar variações de URL com parâmetros (UTMs, filtros e buscas)
Disallow: /*?

Sitemap: ${base}/sitemap.xml
`;
}

export function absoluteUrl(siteUrl, path = '/') {
  const base = stripTrailingSlash(siteUrl);
  if (/^https?:\/\//i.test(path)) return path;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

function stripTrailingSlash(value = '') {
  return String(value).replace(/\/+$/, '');
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeXml(value = '') {
  return escapeHtml(value).replace(/'/g, '&apos;');
}
