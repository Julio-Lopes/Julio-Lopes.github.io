// Conteúdo do portfólio. Campos traduzíveis usam { pt, en }; localize(lang) resolve tudo.

export const GITHUB_USER = 'Julio-Lopes'
export const EMAIL = 'juliocrlopes4@gmail.com'

export const LINKS = [
  { id: 'github',   label: 'GitHub',   handle: 'github.com/Julio-Lopes',        href: 'https://github.com/Julio-Lopes' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/julio-cesar-ribeiro-lopes',  href: 'https://www.linkedin.com/in/julio-cesar-ribeiro-lopes/' },
  { id: 'email',    label: 'E-mail',   handle: EMAIL,                           href: `mailto:${EMAIL}` },
]

const T = {
  skip: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  role: 'Full Stack Developer',
  available: { pt: 'Aberto a oportunidades', en: 'Open to work' },
  heroLead: {
    pt: 'Desenvolvedor full stack com foco em front-end e e-commerce em Salesforce Commerce Cloud. Transformo layouts do Figma em interfaces acessíveis e construo as APIs que as sustentam.',
    en: 'Full stack developer focused on front-end and e-commerce on Salesforce Commerce Cloud. I turn Figma layouts into accessible interfaces and build the APIs behind them.',
  },
  cta: { pt: 'Ver projetos', en: 'See projects' },
  nav: {
    about:      { pt: 'Sobre', en: 'About' },
    stack:      'Stack',
    work:       { pt: 'Projetos', en: 'Work' },
    experience: { pt: 'Trajetória', en: 'Experience' },
    contact:    { pt: 'Contato', en: 'Contact' },
  },
  menu: 'Menu',
  close: { pt: 'Fechar', en: 'Close' },
  langSwitchLabel: { pt: 'Switch to English', en: 'Mudar para português' },
  themeNight: { pt: 'Ativar aquarela noturna', en: 'Switch to night watercolor' },
  themeDay: { pt: 'Ativar aquarela diurna', en: 'Switch to day watercolor' },
  palette: { pt: 'Paleta: {n} de 5 cores devolvidas', en: 'Palette: {n} of 5 colors returned' },

  aboutTitle: { pt: 'Sobre', en: 'About' },
  aboutNotes: { pt: 'Quatro anotações sobre o que faço e de onde vim.', en: 'Four notes on what I do and where I come from.' },
  about: {
    pt: [
      'Desenvolvedor full stack, com experiência em front-end (React, Next.js, TypeScript) e back-end (Node.js), incluindo vivência prática em soluções de e-commerce com Salesforce Commerce Cloud (SFCC).',
      'No front-end, construo interfaces modernas, responsivas e acessíveis, transformando layouts do Figma em aplicações funcionais, criando componentes reutilizáveis e integrando APIs REST.',
      'No back-end, desenvolvo APIs REST com Node.js e Java/Spring, modelagem e persistência de dados, autenticação e testes unitários, aplicando boas práticas de arquitetura e código limpo.',
      'Participei do desenvolvimento e evolução de plataformas de e-commerce, contribuindo para performance, usabilidade e manutenção, e venho me aprofundando em back-end para atuar de forma mais completa no ciclo full stack.',
    ],
    en: [
      'Full stack developer with experience in front-end (React, Next.js, TypeScript) and back-end (Node.js), including hands-on e-commerce work with Salesforce Commerce Cloud (SFCC).',
      'On the front-end, I build modern, responsive and accessible interfaces, turning Figma layouts into working applications, creating reusable components and integrating REST APIs.',
      'On the back-end, I build REST APIs with Node.js and Java/Spring, handling data modeling and persistence, authentication and unit tests, following sound architecture and clean-code practices.',
      'I have helped build and evolve e-commerce platforms, improving performance, usability and maintainability, and I keep going deeper into back-end to work across the whole full stack cycle.',
    ],
  },
  // Trechos destacados com pincelada nos parágrafos acima
  keywords: {
    pt: ['Salesforce Commerce Cloud (SFCC)', 'componentes reutilizáveis', 'APIs REST', 'Figma', 'acessíveis', 'e-commerce', 'Java/Spring', 'código limpo', 'full stack'],
    en: ['Salesforce Commerce Cloud (SFCC)', 'reusable components', 'REST APIs', 'Figma', 'accessible', 'e-commerce', 'Java/Spring', 'clean-code', 'full stack'],
  },

  stackTitle: 'Stack',
  stackHint: {
    pt: 'Passe o mouse ou foque numa tecnologia: o traço liga o que costuma andar junto, e a nota mostra onde usei. O número indica quantas experiências e projetos a usam.',
    en: 'Hover or focus a technology: the stroke links what usually goes together, and the note shows where I used it. The number counts the jobs and projects that use it.',
  },
  ctxJobs: { pt: 'Na prática', en: 'At work' },
  ctxProjects: { pt: 'Em projetos', en: 'In projects' },
  ctxCerts: { pt: 'Certificação', en: 'Certification' },
  related: { pt: 'Anda junto com', en: 'Goes with' },
  noEvidence: {
    pt: 'Ainda sem projeto público listado aqui — conhecimento de estudo, certificação ou uso pontual.',
    en: 'No public project listed here yet — knowledge from study, certification or occasional use.',
  },
  ctxCount: {
    pt: '{j} experiência(s) · {p} projeto(s)',
    en: '{j} job(s) · {p} project(s)',
  },

  workTitle: { pt: 'Projetos', en: 'Work' },
  open: { pt: 'Abrir estudo', en: 'Open case' },
  closeCase: { pt: 'Fechar estudo', en: 'Close case' },
  repo: { pt: 'Repositório', en: 'Repository' },
  demo: 'Demo',
  live: { pt: 'demo online', en: 'live demo' },
  problem: { pt: 'Problema', en: 'Problem' },
  solution: { pt: 'Solução', en: 'Solution' },
  features: { pt: 'Destaques', en: 'Highlights' },

  expTitle: { pt: 'Trajetória', en: 'Experience' },
  current: { pt: 'atual', en: 'current' },
  eduTitle: { pt: 'Formação', en: 'Education' },
  certTitle: { pt: 'Certificações', en: 'Certifications' },

  ghTitle: 'GitHub',
  ghRepos: { pt: 'repos públicos', en: 'public repos' },
  ghFollowers: { pt: 'seguidores', en: 'followers' },
  ghFollowing: { pt: 'seguindo', en: 'following' },
  ghActivity: { pt: 'Atividade pública · 90 dias', en: 'Public activity · 90 days' },
  ghNoActivity: { pt: 'sem eventos', en: 'no events' },
  ghLangs: { pt: 'Linguagens', en: 'Languages' },
  ghRecent: { pt: 'Atualizados recentemente', en: 'Recently pushed' },
  ghLoading: { pt: 'carregando…', en: 'loading…' },
  ghLive: { pt: 'ao vivo', en: 'live' },
  ghCached: { pt: 'em cache', en: 'cached' },
  ghError: {
    pt: 'Não foi possível falar com a API do GitHub agora (limite de requisições ou rede).',
    en: "Couldn't reach the GitHub API right now (rate limit or network).",
  },
  ghRetry: { pt: 'Tentar de novo', en: 'Retry' },
  ghProfile: { pt: 'Ver perfil', en: 'View profile' },

  contactKicker: { pt: 'Contato', en: 'Contact' },
  contactTitle: { pt: ['Vamos', 'trabalhar', 'juntos?'], en: ["Let's", 'work', 'together?'] },
  contactSub: {
    pt: 'Estou aberto a novas oportunidades, projetos freelance e colaborações interessantes. Respondo rápido por e-mail.',
    en: "I'm open to new opportunities, freelance projects and interesting collaborations. E-mail gets the quickest reply.",
  },
  copyEmail: { pt: 'Copiar', en: 'Copy' },
  copied: { pt: 'Copiado ✓', en: 'Copied ✓' },
  footer: { pt: 'Julio Cesar Ribeiro Lopes', en: 'Julio Cesar Ribeiro Lopes' },
  egg: { pt: 'Dica: clique numa mancha de tinta.', en: 'Tip: click an ink stain.' },
}

// Domínios da stack. `match` lista as tags (de experiências/projetos) que contam como evidência.
export const DOMAINS = [
  { id: 'frontend', label: 'Front-end', skills: [
    { id: 'js', label: 'JavaScript' },
    { id: 'ts', label: 'TypeScript' },
    { id: 'react', label: 'React' },
    { id: 'next', label: 'Next.js' },
    { id: 'html', label: 'HTML5', match: ['HTML'] },
    { id: 'css', label: 'CSS3 / SCSS', match: ['CSS', 'SCSS'] },
  ] },
  { id: 'sfcc', label: 'Commerce Cloud', skills: [
    { id: 'sfcc', label: 'SFCC' },
    { id: 'sfra', label: 'SFRA' },
    { id: 'isml', label: 'ISML' },
    { id: 'pd', label: 'Page Designer' },
    { id: 'bm', label: 'Business Manager' },
    { id: 'cart', label: 'Cartridges' },
  ] },
  { id: 'backend', label: 'Back-end', skills: [
    { id: 'node', label: 'Node.js' },
    { id: 'nest', label: 'NestJS' },
    { id: 'fastify', label: 'Fastify' },
    { id: 'java', label: 'Java' },
    { id: 'spring', label: 'Spring Boot' },
    { id: 'php', label: 'PHP', match: ['PHP'] },
    { id: 'rest', label: { pt: 'APIs REST', en: 'REST APIs' }, match: ['APIs REST'] },
    { id: 'python', label: 'Python' },
  ] },
  { id: 'data', label: { pt: 'Dados', en: 'Data' }, skills: [
    { id: 'pg', label: 'PostgreSQL' },
    { id: 'mysql', label: 'MySQL' },
    { id: 'mongo', label: 'MongoDB' },
    { id: 'redis', label: 'Redis' },
    { id: 'prisma', label: 'Prisma' },
    { id: 'drizzle', label: 'Drizzle' },
  ] },
  { id: 'devops', label: 'Cloud / DevOps', skills: [
    { id: 'docker', label: 'Docker' },
    { id: 'gha', label: 'GitHub Actions' },
    { id: 'oci', label: 'Oracle Cloud (OCI)', match: ['OCI'] },
    { id: 'turbo', label: 'Turborepo' },
  ] },
  { id: 'tools', label: { pt: 'Ferramentas', en: 'Tools' }, skills: [
    { id: 'git', label: 'Git' },
    { id: 'figma', label: 'Figma' },
    { id: 'bitbucket', label: 'Bitbucket' },
    { id: 'jira', label: 'Jira' },
    { id: 'clickup', label: 'ClickUp' },
    { id: 'storybook', label: 'Storybook' },
  ] },
]

export const PROJECTS = [
  {
    id: 'screenify',
    name: 'Screenify',
    demonstrates: { pt: 'Tempo real · WebRTC', en: 'Real-time · WebRTC' },
    image: 'assets/screenify.jpg',
    desc: {
      pt: 'Compartilhamento de tela em tempo real direto do navegador, com anotações colaborativas por cima da transmissão: crie uma sala, envie o link e quem entra assiste, desenha e aponta sobre a tela, com o cursor de cada pessoa visível para todos. Sem instalar nada e sem criar conta.',
      en: 'Real-time screen sharing straight from the browser, with collaborative annotations on top of the stream: create a room, send the link, and whoever joins can watch, draw and point on the screen, with everyone\'s cursor visible to all. No install, no account.',
    },
    problem: {
      pt: 'Em WebRTC ponto a ponto, quem transmite envia uma cópia da tela para cada espectador e a própria conexão vira gargalo a partir de três ou quatro pessoas; além disso, anotar sobre a tela precisa funcionar igual para quem assiste em resoluções diferentes.',
      en: 'With peer-to-peer WebRTC the presenter uploads one copy of the screen per viewer, so their connection becomes the bottleneck at three or four people; and annotations need to land in the same place for viewers watching at different resolutions.',
    },
    solution: {
      pt: 'SFU com mediasoup (quem transmite envia uma vez e o servidor replica sem decodificar), sinalização, desenhos e cursores via Socket.IO em Node.js/Express, coordenadas normalizadas de 0 a 1 e PostgreSQL para salas e histórico, com front em React.',
      en: 'A mediasoup SFU (the presenter sends once and the server forwards without decoding), signaling, drawings and cursors over Socket.IO on Node.js/Express, coordinates normalized from 0 to 1, and PostgreSQL for rooms and history, with a React front-end.',
    },
    features: {
      pt: ['Salas por link com senha opcional', 'Tela em até 1080p/60 FPS com simulcast por espectador', 'Anotações e cursores colaborativos em tempo real', 'Métricas ao vivo do WebRTC e reconexão automática'],
      en: ['Link-based rooms with optional password', 'Up to 1080p/60 FPS with per-viewer simulcast', 'Real-time collaborative annotations and cursors', 'Live WebRTC metrics and automatic reconnection'],
    },
    tags: ['TypeScript', 'React', 'Node.js', 'WebRTC', 'mediasoup', 'Socket.IO', 'Prisma', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/Julio-Lopes/screenify',
    demo: 'https://screenify.jcrldev.com',
  },
  {
    id: 'watchlist',
    name: 'Watchlist',
    demonstrates: { pt: 'Monorepo · produto', en: 'Monorepo · product' },
    image: 'assets/watchlist.png',
    desc: {
      pt: 'Plataforma para acompanhar e avaliar filmes, séries e animes (TMDB + API de animes): biblioteca pessoal, diário, coleções, avaliações, rankings, calendário de lançamentos, estatísticas, badges e um "Wrapped" anual, com perfis públicos, feed de atividade e jobs diários em processo separado.',
      en: 'A platform to track and rate movies, shows and anime (TMDB + an anime API): personal library, diary, collections, ratings, rankings, release calendar, stats, badges and a yearly "Wrapped", with public profiles, an activity feed and daily jobs in a separate process.',
    },
    problem: {
      pt: 'Filmes, séries e animes ficam espalhados em apps diferentes, sem um lugar único para registrar o que se assiste e ver a própria evolução.',
      en: 'Movies, shows and anime live in different apps, with no single place to log what you watch and see your own history.',
    },
    solution: {
      pt: 'Monorepo Turborepo com API Fastify + Drizzle/PostgreSQL, front em Next.js e um worker separado para jobs diários (lançamentos, estatísticas, Wrapped).',
      en: 'A Turborepo monorepo with a Fastify + Drizzle/PostgreSQL API, a Next.js front-end and a separate worker for daily jobs (releases, stats, Wrapped).',
    },
    features: {
      pt: ['Biblioteca, diário e coleções', 'Rankings, estatísticas e badges', 'Calendário de lançamentos', '"Wrapped" anual e perfis públicos'],
      en: ['Library, diary and collections', 'Rankings, stats and badges', 'Release calendar', 'Yearly "Wrapped" and public profiles'],
    },
    tags: ['TypeScript', 'Fastify', 'Next.js', 'Drizzle', 'PostgreSQL', 'Turborepo'],
    repo: 'https://github.com/Julio-Lopes/watchlist',
    demo: 'https://watchlist.jcrldev.com',
  },
  {
    id: 'ticketing', featured: true,
    name: 'Events-and-Ticketing-Platform',
    demonstrates: { pt: 'Full stack · pagamentos', en: 'Full stack · payments' },
    image: 'assets/event.jpg', imageSmall: false,
    desc: {
      pt: 'Plataforma de eventos e ingressos: organizador publica eventos a partir de catálogo externo (TMDb/Ticketmaster), cliente reserva assento marcado ou pista, paga de forma simulada e recebe ingresso com QR assinado por HMAC, validado na portaria.',
      en: 'Events and ticketing platform: organizers publish events from an external catalog (TMDb/Ticketmaster), customers book reserved seats or general admission, pay through a simulated checkout and get a ticket with an HMAC-signed QR code, validated at the door.',
    },
    problem: {
      pt: 'Vender ingressos exige reservar lugares sem conflito entre compradores e garantir que um ingresso não possa ser forjado ou reutilizado na entrada.',
      en: 'Selling tickets means reserving seats without buyers colliding, and making sure a ticket cannot be forged or reused at the door.',
    },
    solution: {
      pt: 'API em NestJS com Prisma/PostgreSQL controlando reservas e pagamentos, front em Next.js, e ingressos com QR assinado por HMAC verificado no check-in.',
      en: 'A NestJS API with Prisma/PostgreSQL handling bookings and payments, a Next.js front-end, and tickets with HMAC-signed QR codes verified at check-in.',
    },
    features: {
      pt: ['Importação de eventos de catálogos externos (TMDb/Ticketmaster)', 'Mapa de assento marcado ou pista', 'Pagamento simulado ponta a ponta', 'QR assinado por HMAC e validação na portaria'],
      en: ['Event import from external catalogs (TMDb/Ticketmaster)', 'Reserved-seat map or general admission', 'End-to-end simulated payment', 'HMAC-signed QR and door validation'],
    },
    tags: ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/Julio-Lopes/Events-and-Ticketing-Platform',
    demo: 'https://events-and-ticketing-platform.vercel.app',
  },
  {
    id: 'ecommerce',
    name: 'Ecommerce-Spring-Boot-React',
    demonstrates: { pt: 'E-commerce · Java', en: 'E-commerce · Java' },
    image: 'assets/ecommerce.jpg',
    desc: {
      pt: 'E-commerce fullstack com autenticação JWT, catálogo com busca e filtro, carrinho persistente, painel admin e e-mails transacionais.',
      en: 'Full stack e-commerce with JWT authentication, searchable and filterable catalog, persistent cart, admin panel and transactional e-mails.',
    },
    problem: {
      pt: 'Reproduzir o fluxo completo de uma loja — do catálogo ao pedido — com autenticação e área administrativa.',
      en: 'Reproduce the full flow of a store — from catalog to order — with authentication and an admin area.',
    },
    solution: {
      pt: 'API Spring Boot com JWT e PostgreSQL, front em React e ambiente em Docker.',
      en: 'A Spring Boot API with JWT and PostgreSQL, a React front-end and a Docker environment.',
    },
    features: {
      pt: ['Autenticação JWT', 'Catálogo com busca e filtros', 'Carrinho persistente', 'Painel admin e e-mails transacionais'],
      en: ['JWT authentication', 'Catalog with search and filters', 'Persistent cart', 'Admin panel and transactional e-mails'],
    },
    tags: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    repo: 'https://github.com/Julio-Lopes/Ecommerce-Spring-Boot-React',
  },
  {
    id: 'social-gaming',
    name: 'Social-Gaming-Spring-Boot-React',
    demonstrates: { pt: 'Tempo real · Java', en: 'Real-time · Java' },
    image: 'assets/nexusplay.jpg',
    desc: {
      pt: 'Rede social para gamers com feed, catálogo de jogos via RAWG, comunidades com chat em tempo real (WebSocket + Redis), recomendações por gênero, rankings e integração com Twitch.',
      en: 'A social network for gamers with a feed, game catalog via RAWG, communities with real-time chat (WebSocket + Redis), genre-based recommendations, rankings and Twitch integration.',
    },
    problem: {
      pt: 'Comunidades de jogos precisam de conversa em tempo real e descoberta de jogos no mesmo lugar.',
      en: 'Gaming communities need real-time conversation and game discovery in one place.',
    },
    solution: {
      pt: 'Spring Boot com WebSocket e Redis para o chat, PostgreSQL para o domínio e React + TypeScript no front.',
      en: 'Spring Boot with WebSocket and Redis for chat, PostgreSQL for the domain, and React + TypeScript on the front-end.',
    },
    features: {
      pt: ['Chat em tempo real com WebSocket + Redis', 'Catálogo de jogos via RAWG', 'Recomendações por gênero e rankings', 'Integração com Twitch'],
      en: ['Real-time chat with WebSocket + Redis', 'Game catalog via RAWG', 'Genre recommendations and rankings', 'Twitch integration'],
    },
    tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    repo: 'https://github.com/Julio-Lopes/social-gaming-spring-boot-react',
  },
  {
    id: 'pokedex',
    name: 'Pokedex',
    demonstrates: { pt: 'Front-end · API', en: 'Front-end · API' },
    image: 'assets/eevee.gif', imageSmall: true,
    desc: {
      pt: 'Pokédex interativa com React e TypeScript para consulta de informações de Pokémon em tempo real utilizando a PokéAPI.',
      en: 'An interactive Pokédex built with React and TypeScript to look up Pokémon data in real time using PokéAPI.',
    },
    problem: {
      pt: 'Consumir uma API pública grande e apresentar os dados de forma rápida e navegável.',
      en: 'Consume a large public API and present its data in a fast, browsable way.',
    },
    solution: {
      pt: 'SPA em React + TypeScript com tipagem das respostas da PokéAPI e busca em tempo real.',
      en: 'A React + TypeScript SPA with typed PokéAPI responses and real-time search.',
    },
    features: {
      pt: ['Busca em tempo real', 'Tipagem das respostas da API', 'Componentes reutilizáveis'],
      en: ['Real-time search', 'Typed API responses', 'Reusable components'],
    },
    tags: ['React', 'TypeScript', 'PokéAPI'],
    repo: 'https://github.com/Julio-Lopes/Pokedex-React',
  },
  {
    id: 'know-your-fan',
    name: 'Know-Your-Fan',
    demonstrates: { pt: 'Dados · IA', en: 'Data · AI' },
    desc: {
      pt: 'Plataforma de análise de fãs de eSports com integração à Twitch, IA (Gemini), OCR e dashboard de insights.',
      en: 'An eSports fan analysis platform with Twitch integration, AI (Gemini), OCR and an insights dashboard.',
    },
    problem: {
      pt: 'Organizações de eSports conhecem pouco sobre seus fãs além de números de audiência.',
      en: 'eSports organizations know little about their fans beyond audience numbers.',
    },
    solution: {
      pt: 'App em Python/Streamlit que cruza dados da Twitch, documentos lidos por OCR e análise com Gemini, persistidos em PostgreSQL.',
      en: 'A Python/Streamlit app combining Twitch data, OCR-read documents and Gemini analysis, stored in PostgreSQL.',
    },
    features: {
      pt: ['Integração com Twitch', 'OCR de documentos', 'Análise com IA (Gemini)', 'Dashboard de insights'],
      en: ['Twitch integration', 'Document OCR', 'AI analysis (Gemini)', 'Insights dashboard'],
    },
    tags: ['Python', 'Streamlit', 'Gemini', 'PostgreSQL'],
    repo: 'https://github.com/Julio-Lopes/Know-Your-Fan',
  },
]

export const EXPERIENCE = [
  {
    company: 'Backlgrs', current: true,
    role: { pt: 'Desenvolvedor Frontend — Salesforce Commerce Cloud', en: 'Frontend Developer — Salesforce Commerce Cloud' },
    period: { pt: 'Jan 2026 — Jun 2026', en: 'Jan 2026 — Jun 2026' },
    summary: {
      pt: 'Contratação CLT para implantação de storefront SFCC/SFRA em ambiente multisite, do setup inicial à entrega do MVP.',
      en: 'Full-time hire to implement an SFCC/SFRA storefront in a multisite environment, from initial setup to MVP delivery.',
    },
    bullets: {
      pt: [
        'Atuei na implantação de um storefront SFCC/SFRA desde a base, sem código legado, estruturando cartridges, Controllers e templates para um ambiente multisite.',
        'Traduzi protótipos do Figma em experiências de compra responsivas, criando páginas configuráveis em Page Designer que permitiram ao time de negócio criar e ajustar campanhas sem depender de demandas recorrentes de desenvolvimento.',
        'Integrei o checkout ao gateway de pagamento Mercado Pago, cobrindo o fluxo de compra ponta a ponta e o tratamento de retornos e status de transação.',
        'Implementei o cálculo de frete via integração com a API dos Correios, incluindo tratamento de indisponibilidade do serviço para garantir continuidade da jornada de compra.',
        'Atuei em time ágil com Git, Bitbucket e Jira, do refinamento à entrega.',
      ],
      en: [
        'Implemented an SFCC/SFRA storefront from scratch, with no legacy code, structuring cartridges, Controllers and templates for a multisite environment.',
        'Turned Figma prototypes into responsive shopping experiences, building configurable Page Designer pages that let the business team create and adjust campaigns without recurring development requests.',
        'Integrated checkout with the Mercado Pago payment gateway, covering the end-to-end purchase flow and handling of callbacks and transaction statuses.',
        'Implemented shipping calculation through the Correios API, including handling service outages to keep the shopping journey going.',
        'Worked in an agile team with Git, Bitbucket and Jira, from refinement to delivery.',
      ],
    },
    tags: ['SFCC', 'SFRA', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'ISML', 'Page Designer', 'Business Manager', 'Cartridges', 'Controllers', 'Multisite', 'Figma', 'Mercado Pago', 'Correios API', 'Git', 'Bitbucket', 'Jira'],
  },
  {
    company: 'CloudQi', current: false,
    role: 'Full Stack Developer',
    period: { pt: 'Mai 2025 — Dez 2025', en: 'May 2025 — Dec 2025' },
    summary: {
      pt: 'Contrato PJ em alocação full-time, atuando como dev full stack no time de produto.',
      en: 'Full-time contractor working as a full stack developer on the product team.',
    },
    bullets: {
      pt: [
        'Corrigi o carregamento de telas de contratos que levavam minutos para abrir porque a API retornava toda a base e a paginação era feita no front-end; ao mover paginação, ordenação e filtros para o back-end, reduzi o tempo de abertura para segundos e estabilizei endpoints críticos, com cerca de 50 usuários simultâneos usando a aplicação.',
        'Desenvolvi e padronizei mais de 30 telas em React, cobrindo contratos, cadastro de equipamentos, agendamento de técnicos e atendimento, com componentes reutilizáveis e um padrão único de interface onde antes cada tela seguia o seu.',
        'Refatorei e evoluí APIs REST em PHP (CodeIgniter) e Node.js (NestJS) sobre sistema legado, introduzindo camadas de serviço com DTOs, tratamento de erros, controle de timeout e contratos padronizados entre sistemas integrados.',
        'Otimizei consultas em PostgreSQL e MySQL que causavam timeout em endpoints críticos da operação, integrando dados relacionais e MongoDB no mesmo fluxo de aplicação.',
        'Padronizei ambientes de desenvolvimento com Docker para uso local, enquanto pipelines de deploy automático em produção eram realizados via GitHub Actions.',
      ],
      en: [
        'Fixed contract screens that took minutes to load because the API returned the whole database and pagination happened on the front-end; moving pagination, sorting and filtering to the back-end cut load time to seconds and stabilized critical endpoints, with around 50 concurrent users on the app.',
        'Built and standardized 30+ React screens covering contracts, equipment registration, technician scheduling and support, with reusable components and a single UI pattern where each screen used to follow its own.',
        'Refactored and evolved REST APIs in PHP (CodeIgniter) and Node.js (NestJS) on a legacy system, introducing service layers with DTOs, error handling, timeout control and standardized contracts between integrated systems.',
        'Optimized PostgreSQL and MySQL queries that caused timeouts on critical endpoints, bringing relational data and MongoDB into the same application flow.',
        'Standardized local development environments with Docker, while automatic production deploys ran through GitHub Actions.',
      ],
    },
    tags: ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'PHP', 'Node.js', 'NestJS', 'Python', 'APIs REST', 'PostgreSQL', 'MySQL', 'MongoDB', 'Docker', 'GitHub Actions', 'Git', 'Figma', 'ClickUp'],
  },
  {
    company: 'Escritório de Contabilidade Julio Wilson', current: false,
    role: { pt: 'Auxiliar de Escritório', en: 'Office Assistant' },
    period: { pt: 'Jan 2015 — Mar 2022', en: 'Jan 2015 — Mar 2022' },
    bullets: {
      pt: [
        'Atuei 7 anos em rotinas de Departamento Pessoal (admissão, demissão, férias, FGTS, INSS) e obrigações fiscais (DCTF, EFD-Contribuições), lidando diariamente com dados sensíveis.',
        'Desenvolvi rigor com conformidade, rastreabilidade e atenção a detalhes, experiência que hoje aplico na implementação de regras de negócio e integrações em sistemas de RH, folha, fiscal e financeiro.',
      ],
      en: [
        'Spent 7 years on HR routines (hiring, terminations, vacations, FGTS, INSS) and tax filings (DCTF, EFD-Contribuições), handling sensitive data daily.',
        'Built rigor around compliance, traceability and attention to detail, which I now apply to business rules and integrations in HR, payroll, tax and finance systems.',
      ],
    },
    tags: { pt: ['Departamento Pessoal', 'Fiscal', 'Administrativo'], en: ['HR', 'Tax', 'Administration'] },
  },
]

export const EDUCATION = [
  { end: '2026', course: { pt: 'Pós-graduação em Engenharia da Computação', en: 'Postgraduate in Computer Engineering' }, school: 'Uninter', period: { pt: 'Out 2025 — Abr 2026', en: 'Oct 2025 — Apr 2026' } },
  { end: '2025', course: { pt: 'MBA em Gestão da Tecnologia da Informação', en: 'MBA in IT Management' }, school: 'Uninter', period: { pt: 'Fev 2025 — Out 2025', en: 'Feb 2025 — Oct 2025' } },
  { end: '2024', course: { pt: 'Análise e Desenvolvimento de Sistemas', en: 'Systems Analysis and Development' }, school: 'Uninter', period: { pt: 'Jul 2022 — Nov 2024', en: 'Jul 2022 — Nov 2024' } },
]

export const CERTS = [
  { year: '2025', title: 'Oracle Cloud Infrastructure 2025 Certified Foundations Associate', issuer: 'Oracle', tags: ['OCI'] },
  { year: '2025', title: 'Oracle Fusion Cloud Applications ERP Certified Foundations Associate', issuer: 'Oracle', tags: [] },
]

// Resolve recursivamente objetos { pt, en } para o idioma pedido.
function pick(v, lang) {
  if (Array.isArray(v)) return v.map((x) => pick(x, lang))
  if (v && typeof v === 'object') {
    const keys = Object.keys(v)
    if (keys.length === 2 && 'pt' in v && 'en' in v) return pick(v[lang], lang)
    return Object.fromEntries(keys.map((k) => [k, pick(v[k], lang)]))
  }
  return v
}

export function localize(lang) {
  return {
    lang,
    t: pick(T, lang),
    domains: pick(DOMAINS, lang),
    projects: pick(PROJECTS, lang),
    experience: pick(EXPERIENCE, lang),
    education: pick(EDUCATION, lang),
    certs: pick(CERTS, lang),
  }
}
