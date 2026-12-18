import projetosData from './projetos.json';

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
      { label: "Início", href: "#top", active: true },
      { label: "Sobre", href: "#sobre" },
      { label: "Serviços", href: "#servicos" },
    ],
    right: [
      { label: "Projetos", href: "#projetos-destaques" },
      { label: "Feedback", href: "#feedback" },
    ],
  },
  navCta: {
    label: "Contato",
    href: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20entrar%20em%20contato.%20Gostaria%20de%20saber%20mais%20sobre%20seus%20servi%C3%A7os%20e%20solicitar%20um%20or%C3%A7amento.",
  },
  name: { first: "Mayckon", last: "Duarte" },
  intro: {
    roles: ["Engenheiro de Software", "Desenvolvedor Full-Stack"],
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
    cta: { label: "Ver todos os projetos", href: "/projetos" },
    items: projetosData,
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
    whatsapp: "https://wa.me/5561984092729?text=Ol%C3%A1%20Mayckon%2C%20estava%20dando%20uma%20olhada%20no%20seu%20portif%C3%B3lio%20e%20gostaria%20de%20fazer%20um%20or%C3%A7amento",
    whatsappLabel: "Chamar no WhatsApp",
    emailLabel: "Enviar e-mail",
  },
  footer: {
    note: "Criando experiências digitais com design e tecnologia.",
    copyright: "© 2026 Mayckon Duarte. Todos os direitos reservados.",
    links: [
      { label: "Home", href: "#top" },
      { label: "Todos os Projetos", href: "/projetos" },
    ],
    legal: {
      privacyPolicy: "/politica-de-privacidade",
      termsOfUse: "/termos-de-uso",
    },
  },
};
