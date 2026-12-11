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
      {
        label: "Experiências Profissionais",
        href: "#experiencia",
        active: true,
      },
    ],
  },
  navCta: { label: "Contato", href:"#contato"},
  name: { first: "Mayckon", last: "Duarte" },
  intro: {
    roles: [ "Engenheiro de Software", "Desenvolvedor Full Stack"],
    headline: ["Construindo sistemas web, ", "APIs e arquitetura escalável."],
    description: "Soluções sob medida com Python, FastAPI, React e PostgreSQL — do planejamento de banco de dados ao deploy em produção."
  },
  portrait: {
    src: "../../public/foto-portifolio.png",
    alt: "Retrato de Mayckon Duarte",
    width: 1072,
    height: 1336
  },
  projectCard: { href: "#projetos", open: "Abrir", close: "Fechar e mostrar o próximo projeto", folio: "1"},
  projects: [
    {
      label: 'Case Institucional',
      title: 'Reserva de Salas COFFITO',
      coverLines: ['Sistema', 'COFFITO', 'Agendamento'],
      topics: ['React', 'Docker'],
      art: 'lamp',
      colors: { cover: '#1e2b24', type: '#f6f4f0', spine: '#8fb59a' },
      chapter: 'Infraestrutura & Deploy',
      chapterTitle: 'Gestão de Espaços em Produção',
      text: 'Aplicação institucional desenvolvida com FastAPI, PostgreSQL, React e FullCalendar, orquestrada com Docker Compose na AWS EC2.'
    },
    {
      label: 'E-commerce Full Stack',
      title: 'JpCroco Store',
      coverLines: ['JpCroco', 'Store', 'Online'],
      topics: ['Mercado Pago', 'PostgreSQL'],
      art: 'sunrise',
      colors: { cover: '#141923', type: '#f6f4f0', spine: '#3b82f6' },
      chapter: 'Integrações & Pagamentos',
      chapterTitle: 'Checkout e Logística Automatizada',
      text: 'Loja virtual completa com cálculo dinâmico de frete via Correios, pagamentos integrados ao Mercado Pago e notificações Web Push.'
    }
  ],
  letter: {
    eyebrow: 'Nota de engenharia',
    greeting: 'Próximo deploy,',
    stamp: 'Pronto',
    postmark: 'BRASÍLIA',
    seal: 'MD',
    sealing: 'Compilando build de produção',
    counter: 'Commit',
    messages: [
      '"Código limpo, testes automatizados e zero gambiarra antes de cada deploy."testes automatizados e zero gambiarra antes de subir para produção.',
      'Cada sistema é projetado para resolver problemas reais com performance e segurança.'
    ]
  },
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/duartexwz' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Portfólio', href: 'https://mayckondev.vercel.app' }
  ]
};
