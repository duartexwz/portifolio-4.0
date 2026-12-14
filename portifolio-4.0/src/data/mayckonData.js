export const SEARCH_PARAMS = {
    keywords: [
      "desenvolvedor em brasilia",
      "desenvolvedor full stack",
      "desenvolvedor back end",
      "programador",
      "desenvolvedor python",
      "desenvolvedor react",
      "desenvolvedor python brasilia",
      "desenvolvedor full stack brasilia",
    ],
    description:
      "Busque por: desenvolvedor em brasilia, desenvolvedor full stack, desenvolvedor back end, programador e mais",
};

export const HERO_DATA = {
  brand: { name: "MAYCKON.", href: "#top" },
  navStatus: { label: "Disponível", detail: "Entre em contato" },
  navLinks: {
    left: [
      { label: "Serviços", href: "#servicos", active: true },
      { label: "Tecnologias", href: "#tecnologias", active: true },
      { label: "Sobre", href: "#sobre", active: true },
    ],
    right: [
      { label: "Projetos", href: "#projetos", active: true },
      { label: "Feedbacks", href: "#feedbacks", active: true },
      { label: "Contato", href: "#contato", active: true },
    ],
  },
  navCta: { label: "Contato", href: "#contato" },
  name: { first: "Mayckon", last: "Duarte" },
  intro: {
    roles: ["Engenheiro de Software", "Desenvolvedor Full Stack"],
    headline: ["Construindo sistemas web, ", "APIs e arquitetura escalável."],
    description:
      "Soluções sob medida com Python, FastAPI, React e PostgreSQL - do planejamento de banco de dados ao deploy em produção.",
  },
  portrait: {
    src: "/foto-portifolio.png",
    alt: "Retrato de Mayckon Duarte",
    width: 1072,
    height: 1336,
  },
  bookCard: { href: "#projetos", open: "Abrir", close: "Fechar e mostrar o próximo projeto", folio: "1" },
  books: [
    {
      label: "Case Institucional",
      title: "Reserva de Salas COFFITO",
      coverLines: ["Sistema", "COFFITO", "Agendamento"],
      topics: ["React", "Docker"],
      art: "lamp",
      colors: { cover: "#1e2b24", type: "#f6f4f0", spine: "#8fb59a" },
      chapter: "Infraestrutura & Deploy",
      chapterTitle: "Gestão de Espaços em Produção",
      text: "Aplicação institucional com FastAPI, PostgreSQL, React e FullCalendar, orquestrada com Docker Compose na AWS EC2.",
    },
    {
      label: "E-commerce Full Stack",
      title: "JpCroco Store",
      coverLines: ["JpCroco", "Store", "Online"],
      topics: ["Mercado Pago", "PostgreSQL"],
      art: "sunrise",
      colors: { cover: "#141923", type: "#f6f4f0", spine: "#3b82f6" },
      chapter: "Integrações & Pagamentos",
      chapterTitle: "Checkout e Logística Automatizada",
      text: "Loja virtual completa com cálculo dinâmico de frete via Correios, pagamentos integrados ao Mercado Pago e notificações Web Push.",
    },
  ],
  letter: {
    eyebrow: "Nota de engenharia",
    greeting: "Próximo deploy,",
    stamp: "Pronto",
    postmark: "BRASÍLIA",
    seal: "MD",
    sealing: "Compilando build de produção",
    counter: "Commit",
    messages: [
      "Código limpo, testes automatizados e zero gambiarra antes de subir para produção.",
      "Cada sistema é projetado para resolver problemas reais com performance e segurança.",
    ],
  },
  socialLinks: [
    { label: "GitHub", href: "https://github.com/duartexwz" },
    { label: "LinkedIn", href: "https://linkedin.com/in/mayckon-dev" },
    { label: "Portfólio", href: "https://mayckondev.vercel.app" },
  ],
  services: {
    eyebrow: "Serviços",
    title: "Soluções digitais que transformam ideias em resultados",
    description:
      "Do site institucional ao sistema sob medida: soluções que unem performance, design e conversão para o seu negócio.",
    items: [
      {
        number: "01",
        title: "Sites & Landing Pages",
        description:
          "Páginas rápidas, responsivas e otimizadas para conversão, vendas e captura de clientes.",
        href: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20saber%20mais%20sobre%20Sites%20%26%20Landing%20Pages.",
      },
      {
        number: "02",
        title: "Sistemas Web Sob Medida",
        description:
          "Plataformas completas com painéis administrativos, agendamentos, banco de dados e controle de acesso.",
        href: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20saber%20mais%20sobre%20Sistemas%20Web%20Sob%20Medida.",
      },
      {
        number: "03",
        title: "Desenvolvimento de APIs",
        description:
          "Back-ends seguros e integrações eficientes com bancos de dados, gateways de pagamento e sistemas externos.",
        href: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20saber%20mais%20sobre%20Desenvolvimento%20de%20APIs.",
      },
      {
        number: "04",
        title: "Automações em Python",
        description:
          "Scripts inteligentes, coleta de dados e rotinas automáticas para eliminar tarefas manuais e ganhar escala.",
        href: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20saber%20mais%20sobre%20Automa%C3%A7%C3%B5es%20em%20Python.",
      },
    ],
  },
  about: {
    eyebrow: "Sobre mim",
    title: "Sou Mayckon, Desenvolvedor Full-Stack focado em soluções reais e escaláveis",
    description:
      "Desenvolvedor Full-Stack especializado em criar sistemas web escaláveis com Python, PostgreSQL, JavaScript, React e TypeScript. Atuo de ponta a ponta — do banco de dados ao deploy — com experiência em e-commerces, agendamentos e reservas, sempre priorizando segurança, testes automatizados e alta disponibilidade.",
    image: {
      src: "/foto-portifolio.png",
      alt: "Mayckon Duarte, desenvolvedor Full-Stack em Brasília",
    },
    details: [
      { label: "Localização", value: "Brasília, Brasil" },
      { label: "Disponibilidade", value: "Aberto a novos projetos" },
      { label: "E-mail", value: "mayckonkennedy877@gmail.com", href: "mailto:mayckonkennedy877@gmail.com" },
      { label: "Idiomas", value: "Português" },
    ],
    cta: { label: "Vamos trabalhar juntos", href: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto." },
    cv: { label: "Baixar CV", href: "/Curriculo-Mayckon-Duarte.pdf" },
  },
  projects: {
    eyebrow: "Projetos",
    title: "Projetos em Destaque",
    description:
      "Uma seleção dos meus trabalhos mais recentes. Cada projeto foi pensado para resolver um problema real.",
    cta: { label: "Ver todos os projetos", href: "https://mayckondev.vercel.app/projetos" },
    items: [
      {
        id: 1,
        slug: "anaclara-nails",
        title: "Ana Clara Nail Design",
        subtitulo: "Sistema de Agendamento Online e Gestão de Horários",
        categoria: "Sistemas",
        imagem: "/ana-clara-nails/home-2.png",
        imagens: [
          "/projetos/anaclara-nails/home-2.png"
        ],
        resumo: "Plataforma web de agendamento para nail designer com catálogo de modelos, reserva de horários sem colisão, pagamento do sinal de 50% via Mercado Pago e painel administrativo completo.",
        cliente: "Ana Clara",
        ano: "2026",
        duracao: "2 meses",
        papel: "UI/UX & Desenvolvimento Full Stack",
        status: "Em produção",
        plataforma: "Web Responsivo (Mobile-First)",
        metodologia: "Levantamento de Requisitos & Entregas Iterativas",
        tecnologias: [
          "Python",
          "FastAPI",
          "React",
          "TanStack Start",
          "TypeScript",
          "Tailwind CSS",
          "PostgreSQL",
          "Cloudflare R2",
          "Mercado Pago",
          "Docker",
          "Nginx",
          "Vercel"
        ],
        problema: {
          descricao: "O agendamento manual via mensagens gerava conflitos de horário, perda de tempo no atendimento diário e dificuldade para organizar sinais de reserva e portfólio de procedimentos.",
          pontosDor: [
            "Atendimento manual demorado via WhatsApp",
            "Risco de choque de horários na agenda",
            "Falta de confirmação financeira antecipada",
            "Gestão descentralizada de serviços e preços"
          ]
        },
        solucao: {
          descricao: "Criei uma experiencia mobile-first onde as clientes escolhem o modelo, o dia e o horário, pagam o sinal de 50% por Pix ou cartão e acompanham seus agendamentos, enquanto a administradora gerencia tudo em um painel próprio.",
          entregas: [
            "Catálogo de modelos com fotos otimizadas e armazenadas no Cloudflare R2",
            "Reserva com grade semanal, bloqueios de datas e regra de nao colisao de horarios",
            "Pagamento do sinal via Mercado Pago (Checkout Bricks) com webhook validado por assinatura HMAC",
            "Painel administrativo com agenda, catálogo, clientes, mensagens e equipe",
            "Notificacoes Web Push, chat entre admin e cliente e recuperacao de senha por e-mail",
            "API com 243 testes automatizados e deploy em Vercel ou Docker"
          ]
        },
        links: {
          producao: "https://agendamento-nails-dev.vercel.app/",
          repositorio: "https://github.com/duartexwz/anaclara-nails",
          figma: ""
        },
        destaque: true,
        principal: false
      },
      {
        id: 2,
        slug: "sistema-agendamento-coffito",
        titulo: "Sistema de Reservas Institucionais — COFFITO",
        subtitulo: "Solicitação, Análise e Acompanhamento de Reservas de Espacos",
        categoria: "Sistemas",
        imagem: "/agendamento-coffito/calendario_page.png",
        imagens: [
          "/projetos/sistema-agendamento-coffito/capa.png"
        ],
        resumo: "Aplicacao para solicitacao, aprovacao e acompanhamento de reservas de espacos institucionais do COFFITO, com fluxo publico para solicitantes externos, painel interno e agenda em calendario.",
        cliente: "COFFITO",
        ano: "2026",
        duracao: "3 meses",
        papel: "Desenvolvimento Full Stack",
        status: "Em homologacao",
        plataforma: "Web Corporativo",
        metodologia: "Sprints Internas",
        tecnologias: [
          "Python",
          "FastAPI",
          "React",
          "JavaScript",
          "Vite",
          "Bootstrap",
          "Axios",
          "PostgreSQL",
          "FullCalendar",
          "Docker"
        ],
        problema: {
          descricao: "A solicitacao e a analise de reservas de espacos institucionais precisavam de um fluxo unico, com perfis de acesso, historico de decisoes e visibilidade da agenda para a equipe operacional.",
          pontosDor: [
            "Solicitacoes de profissionais externos sem canal estruturado",
            "Dificuldade para visualizar a ocupacao dos espacos",
            "Falta de historico e auditoria das decisoes sobre reservas",
            "Comunicacao manual do resultado ao solicitante"
          ]
        },
        solucao: {
          descricao: "Desenvolvi um sistema web que separa o fluxo publico (solicitacao sem login) do fluxo interno (painel, agenda e administracao), com API FastAPI, autenticacao segura por cookies e ambiente Docker para homologacao.",
          entregas: [
            "Formulario publico de solicitacao de reserva para profissionais externos",
            "Painel interno, agenda e administracao de usuarios, espacos e recursos",
            "Calendario publico sem sidebar, pensado para monitores da equipe de TI/operacao",
            "Aprovacao, reprovacao e pedido de ajuste com historico e e-mail de notificacao ao solicitante",
            "Autenticacao com JWT em cookies HttpOnly, refresh de sessao e protecao CSRF",
            "Ambiente Docker Compose com frontend, API, PostgreSQL e Mailpit"
          ]
        },
        links: {
          producao: "https://sistema-agendamento-coffito.vercel.app/",
          repositorio: "https://github.com/duartexwz/sistema-agendamento-coffito",
          figma: ""
        },
        destaque: true,
        principal: true
      },
      {
        id: 3,
        slug: "jpcroco-ecommerce",
        titulo: "JpCroco Store",
        subtitulo: "E-commerce Full Stack de Moda com Checkout, Frete e Rastreio",
        categoria: "Sistemas",
        imagem: "/jp-croco/page_catalogo.png",
        imagens: [
          "/projetos/jpcroco-ecommerce/capa.png"
        ],
        resumo: "Loja virtual completa de moda com variacoes de cor e tamanho, sacola por usuario, frete calculado por CEP, pagamento via Mercado Pago com Pix automatico, rastreio e painel admin com notificacoes push.",
        cliente: "JpCroco",
        ano: "2026",
        duracao: "2 meses",
        papel: "UI/UX & Desenvolvimento Full Stack",
        status: "Em producao",
        plataforma: "Web Responsivo",
        metodologia: "Desenvolvimento Iterativo",
        tecnologias: [
          "Python",
          "FastAPI",
          "React",
          "Vite",
          "JavaScript",
          "PostgreSQL",
          "Mercado Pago",
          "SuperFrete",
          "Melhor Envio",
          "Vercel",
          "Docker"
        ],
        problema: {
          descricao: "A marca precisava profissionalizar suas vendas online saindo do atendimento informal, exigindo controle preciso de estoque por variacao, calculo de envio para todo o Brasil e confirmacao automatica de pagamentos.",
          pontosDor: [
            "Gestao manual de estoque por cor e tamanho",
            "Calculo manual de frete para cada cliente",
            "Baixa escala nas vendas pelo atendimento direto",
            "Necessidade de baixa automatica após pagamento",
            "Emissao de etiqueta e rastreio feitos fora do sistema"
          ]
        },
        solucao: {
          descricao: "Construi uma loja virtual responsiva com FastAPI e React, integrada ao Mercado Pago (Payment Brick com Pix), ao SuperFrete e Melhor Envio, com confirmacao de pagamento por webhook e polling e um painel admin completo.",
          entregas: [
            "Catologo com variantes de cor x tamanho, galeria de imagens e sacola por usuario",
            "Calculo de frete por CEP com SuperFrete e fallback no Melhor Envio",
            "Pagamento com Pix e QR Code, confirmacao por webhook HMAC e baixa automatica de estoque",
            "Painel admin com gestao de produtos, pedidos, etiqueta de envio e rastreio",
            "Notificacoes push no aparelho do admin a cada novo pedido",
            "Area do cliente com historico de compras e rastreio em tempo real"
          ]
        },
        links: {
          producao: "https://jpcroco-portifolio.vercel.app/",
          repositorio: "https://github.com/duartexwz/JpCroco",
          figma: ""
        },
        destaque: true,
        principal: false
      },
      {
        id: 4,
        slug: "confirmacao-presenca",
        titulo: "Confirmação de Presença — Jantar de Noivado",
        subtitulo: "Plataforma de RSVP com Área Administrativa",
        categoria: "Sistemas",
        imagem: "/confirme-presenca/home.png",
        imagens: [
          "/projetos/confirmacao-presenca/capa.png"
        ],
        resumo: "Aplicacao full stack para gerenciar as confirmacoes de presencia de um evento, com formulário publico de RSVP e area administrativa protegida por JWT.",
        cliente: "Projeto Pessoal / Eventos",
        ano: "2026",
        duracao: "1 mês",
        papel: "UI/UX & Desenvolvimento Full Stack",
        status: "Em producao",
        plataforma: "Web",
        metodologia: "Desenvolvimento Ágil",
        tecnologias: [
          "Python",
          "FastAPI",
          "AsyncPG",
          "PostgreSQL",
          "React",
          "Vite",
          "JavaScript",
          "Docker",
          "Vercel"
        ],
        problema: {
          descricao: "Organizar a lista de convidados de um evento presencial costuma gerar planilhas desatualizadas e mensagens dispersas, dificultando saber quem realmente vai comparecer.",
          pontosDor: [
            "Dificuldade em consolidar confirmacoes de presença",
            "Mensagens e planilhas espalhadas entre os organizadores",
            "Falta de uma visão única e atualizada para os anfitriões"
          ]
        },
        solucao: {
          descricao: "Criei um convite digital conectado a uma API assíncrona em FastAPI e PostgreSQL que registra as confirmações em tempo real e oferece aos anfitriões um painel administrativo seguro.",
          entregas: [
            "Formulário de confirmação de presença (RSVP)",
            "Área administrativa com login JWT para visualizar confirmações e gerenciar administradores",
            "Persistência assíncrona de alta performance com AsyncPG",
            "Testes automatizados com pytest e deploy na Vercel ou via Docker"
          ]
        },
        links: {
          producao: "https://confirmepresenca.vercel.app",
          repositorio: "https://github.com/duartexwz/confirmacao-presenca",
          figma: ""
        },
        destaque: true,
        principal: false
      },
      {
        id: 5,
        slug: "portifolio-2-0",
        titulo: "Portfólio Profissional 2.0",
        subtitulo: "Plataforma Pessoal com Estudos de Caso e Animações",
        categoria: "Websites",
        imagem: "/landing-page/home.png",
        imagens: [
          "/projetos/portifolio-2-0/capa.png"
        ],
        resumo: "Site pessoal com seções de serviços, trajetória, tecnologias e portfólio interativo, com carrossel de imagens por projeto, animações de scroll e formulário de orçamento via WhatsApp.",
        cliente: "Mayckon Duarte",
        ano: "2026",
        duracao: "1 mês",
        papel: "UI/UX & Desenvolvimento Front-end",
        status: "Em producao",
        plataforma: "Web",
        metodologia: "Componentização em ES Modules",
        tecnologias: [
          "HTML5",
          "CSS3",
          "JavaScript",
          "GSAP",
          "particles.js",
          "Docker",
          "Nginx"
        ],
        problema: {
          descricao: "Era necessário centralizar projetos full stack, habilidades técnicas e estudos de caso em uma interface moderna, rápida e fácil de atualizar.",
          pontosDor: [
            "Falta de vitrine estruturada para estudos de caso",
            "Necessidade de identidade visual marcante e responsiva",
            "Dificuldade para captar pedidos de orçamento de forma direta"
          ]
        },
        solucao: {
          descricao: "Projetei e desenvolvi um portfólio estático em HTML, CSS e JavaScript modular, com tema escuro monocromático, dados dos projetos centralizados em um único arquivo e entrega via Nginx em Docker.",
          entregas: [
            "Cards de projetos com carrossel, badges de tecnologias e detalhes expansiveis (problema, solução, abordagem e resultado)",
            "Animações de scroll com GSAP e ScrollTrigger, partículas de fundo e barras de proficiência animadas",
            "Formulário de orçamento com envio da mensagem via WhatsApp",
            "Layout responsivo para desktop, tablet e mobile",
            "Containerização com Docker e Nginx"
          ]
        },
        links: {
          producao: "https://portifolio-2-dev.vercel.app/",
          repositorio: "https://github.com/duartexwz/portifolio-2.0",
          figma: ""
        },
        destaque: true,
        principal: false
      },
      {
        id: 6,
        slug: "agendamento-fisioterapia-coffito",
        titulo: "Agendamento Saúde Ocupacional — COFFITO",
        subtitulo: "Agendamento de Sessões com API Node.js e Persistência Serverless",
        categoria: "Sistemas",
        imagem: "/agendamento-fisioterapia-imgs/index-cliente.png",
        imagens: [
          "/projetos/agendamento-fisioterapia-coffito/capa.png"
        ],
        resumo: "Sistema de agendamento de sessões de fisioterapia e terapia ocupacional com front-end em JavaScript puro, calendário interativo, controle de vagas e API Node.js preparada para Docker e Vercel.",
        cliente: "COFFITO / Demo",
        ano: "2026",
        duracao: "1 mês",
        papel: "Desenvolvimento Full Stack & Deploy",
        status: "Em producao",
        plataforma: "Web / Serverless",
        metodologia: "Adaptação Cloud",
        tecnologias: [
          "Node.js",
          "Express",
          "JavaScript",
          "HTML & CSS",
          "FullCalendar",
          "Jest",
          "Docker",
          "Vercel"
        ],
        problema: {
          descricao: "O agendamento de sessões exigia controle de vagas por evento e uma versão leve do sistema para demonstrações, sem depender de infraestrutura corporativa ou de etapas de build no front-end.",
          pontosDor: [
            "Controle manual de vagas por sessão",
            "Dependência de servidor interno para demonstrações",
            "Persistência em arquivo incompatível com o ambiente serverless"
          ]
        },
        solucao: {
          descricao: "Desenvolvi uma API Express com persistência em JSON (local e Docker) que passa a usar Redis via Vercel KV em produção, e um front-end em HTML, CSS e JavaScript puro com página pública e painel administrativo.",
          entregas: [
            "Calendário com FullCalendar e página pública de agendamento",
            "Controle automático de vagas: decrementa ao confirmar, devolve ao remover e marca sessões como Lotado",
            "Painel administrativo com login para gerir profissionais, sessões e participantes",
            "API REST v1 com testes automatizados (Jest e Supertest)",
            "Persistência em volume Docker e em Vercel KV (Redis) para produção serverless"
          ]
        },
        links: {
          producao: "https://agendamento-fisioterapia-coffito.vercel.app/",
          repositorio: "https://github.com/duartexwz/agendamento-fisioterapia-coffito",
          figma: ""
        },
        destaque: true,
        principal: false
      },
      {
        id: 7,
        slug: "landing-page",
        titulo: "Landing Page de Alta Conversão",
        subtitulo: "Página Institucional Responsiva e Otimizada",
        categoria: "Landing Pages",
        imagem: "/landing-page-2/home.png",
        imagens: [
          "/projetos/landing-page/capa.png"
        ],
        resumo: "Landing page moderna focada em apresentação de serviços, performance de carregamento e captura de contatos.",
        cliente: "Projeto Comercial",
        ano: "2026",
        duracao: "2 semanas",
        papel: "UI/UX & Front-end",
        status: "Concluido",
        plataforma: "Web",
        metodologia: "Mobile-First",
        tecnologias: [
          "React",
          "Python",
          "PostgreSQL"
        ],
        problema: {
          descricao: "Negocios locais e prestadores de serviço precisam de presença digital rápida e objetiva para converter visitantes em leads sem distrações.",
          pontosDor: [
            "Baixa taxa de conversao em páginas genéricas",
            "Lentidão em conexoes moveis"
          ]
        },
        solucao: {
          descricao: "Desenvolvi uma interface leve em React.js, Python e PostgreSQL com hierarquia visual clara, chamadas para ação estratégicas e carregamento instantâneo.",
          entregas: [
            "Layout responsivo adaptado para mobile e desktop",
            "Codigo semantico otimizado para SEO e velocidade"
          ]
        },
        links: {
          producao: "https://landingpage-portifolio.vercel.app/",
          repositorio: "https://github.com/duartexwz/landing-page",
          figma: ""
        },
        destaque: true,
        principal: false
      }
    ],
  },
  testimonials: {
    eyebrow: "Depoimentos",
    title: "O que dizem sobre meu trabalho",
    description:
      "Avaliações reais de clientes sobre os sites, sistemas e landing pages que desenvolvi.",
    cta: { label: "Ver todos os feedbacks", href: "https://mayckondev.vercel.app/feedbacks" },
    items: [
      {
        quote:
          "O sistema de agendamento ficou rápido, bonito e muito fácil de usar. Meus clientes elogiaram demais a experiência.",
        name: "Cliente",
        role: "Projeto de agendamento",
      },
      {
        quote:
          "Profissional dedicado, entrega com qualidade e sempre preocupado com performance e detalhes do produto.",
        name: "Parceiro de projeto",
        role: "Desenvolvimento web",
      },
      {
        quote:
          "Do layout ao deploy, tudo foi conduzido com clareza e organização. O resultado superou minhas expectativas.",
        name: "Cliente",
        role: "Sistema web sob medida",
      },
    ],
  },
  faq: {
    eyebrow: "Perguntas frequentes",
    title: "Dúvidas sobre criar seu site ou sistema?",
    description:
      "Respostas rápidas sobre prazos, tecnologias, atendimento e como funciona o orçamento de um projeto.",
    items: [
      {
        question: "Quais serviços de desenvolvimento web você oferece?",
        answer:
          "Crio sites institucionais, landing pages de alta conversão, sistemas web sob medida, APIs, painéis administrativos e automações em Python. Atuo do planejamento e UI/UX até o deploy, com foco em performance, segurança e experiência do usuário.",
      },
      {
        question: "Quanto tempo leva para criar um site ou sistema web?",
        answer:
          "O prazo varia com o escopo. Uma landing page costuma ficar pronta em 1 a 2 semanas; um site institucional leva de 2 a 3 semanas; sistemas com agendamento, pagamentos ou painel administrativo costumam levar de 4 a 12 semanas. Após o briefing, envio um cronograma com etapas e datas de entrega.",
      },
      {
        question: "Quais tecnologias você utiliza no desenvolvimento?",
        answer:
          "Trabalho principalmente com Python, FastAPI, PostgreSQL e Docker no back-end, e React, JavaScript, TypeScript, HTML e CSS no front-end. Também integro Mercado Pago, Supabase, Cloudflare R2 e serviços de e-mail, sempre escolhendo a stack mais adequada para cada projeto.",
      },
      {
        question: "Você atende clientes de outras cidades ou apenas em Brasília?",
        answer:
          "Atendo clientes de todo o Brasil de forma remota. Moro em Brasília, mas o processo de briefing, alinhamentos, entregas e suporte acontece por videochamada, WhatsApp e e-mail, com acompanhamento transparente em cada etapa.",
      },
      {
        question: "Como funciona o orçamento e a contratação?",
        answer:
          "O primeiro contato é gratuito. Você explica a ideia, eu faço perguntas sobre objetivos e funcionalidades e envio uma proposta com escopo, prazo e valor. O projeto começa após a aprovação, com entregas incrementais e ambiente de testes para você acompanhar tudo antes de ir ao ar.",
      },
    ],
  },
  contact: {
    eyebrow: "Contato",
    title: "Vamos construir algo juntos?",
    description:
      "Conte sobre sua ideia e eu te ajudo a transformar em um produto digital rápido, seguro e bem acabado.",
    email: "mayckonkennedy877@gmail.com",
    whatsapp: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.",
    whatsappLabel: "Chamar no WhatsApp",
    emailLabel: "Enviar e-mail",
  },
  footer: {
    note: "Criando experiências digitais com design e tecnologia.",
    copyright: "© 2026 Mayckon Duarte. Todos os direitos reservados.",
    links: [
      { label: "Home", href: "#top" },
      { label: "Serviços", href: "#servicos" },
      { label: "Tecnologias", href: "#tecnologias" },
      { label: "Sobre", href: "#sobre" },
      { label: "Projetos", href: "#projetos" },
      { label: "Feedbacks", href: "#feedbacks" },
      { label: "Contato", href: "#contato" },
    ],
    legal: {
      privacyPolicy: "/politica-de-privacidade",
      termsOfUse: "/termos-de-uso",
    },
  },
};
