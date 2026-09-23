const projetos = [
  {
    emoji: `<img src="./assets/bilheteria.ico" alt="" style="width:56px;height:56px;object-fit:contain;border-radius:12px">`,
    badge: 'NestJS / Next', size: 'feature', wash: 'rgba(245,158,11,0.55)',
    thumb: 'linear-gradient(135deg,#080d28,rgba(245,158,11,0.22))',
    nome:  'Events-and-Ticketing-Platform',
    desc:  'Plataforma de eventos e ingressos: organizador publica eventos a partir de catálogo externo (TMDb/Ticketmaster), cliente reserva assento marcado ou pista, paga de forma simulada e recebe ingresso com QR assinado por HMAC, validado na portaria.',
    tags:  ['TypeScript', 'NestJS', 'Next.js', 'Prisma', 'PostgreSQL', 'Docker'],
    repo:  'https://github.com/Julio-Lopes/Events-and-Ticketing-Platform',
    demo:  'https://events-and-ticketing-platform.vercel.app',
  },
  {
    emoji: `<img src="./assets/icone_wl.jpg" alt="" style="width:600px;object-fit:contain;border-radius:12px">`,
    badge: 'Fastify / Next', size: 'feature', wash: 'rgba(139,92,246,0.55)',
    thumb: 'linear-gradient(135deg,#080d28,rgba(139,92,246,0.22))',
    nome:  'Watchlist',
    desc:  'Plataforma para acompanhar e avaliar filmes, séries e animes (TMDB + API de animes): biblioteca pessoal, diário, coleções, avaliações, rankings, calendário de lançamentos, estatísticas, badges e um "Wrapped" anual, com perfis públicos, feed de atividade e jobs diários em processo separado.',
    tags:  ['TypeScript', 'Fastify', 'Next.js', 'Drizzle', 'PostgreSQL', 'Turborepo'],
    repo:  'https://github.com/Julio-Lopes/watchlist',
    demo:  'https://watchlist.jcrldev.com',
  },
  {
    emoji: '☕', badge: 'Java', size: '', wash: 'rgba(176,114,25,0.55)',
    thumb: 'linear-gradient(135deg,#080d28,rgba(176,114,25,0.25))',
    nome:  'Ecommerce-Spring-Boot-React',
    desc:  'E-commerce fullstack com autenticação JWT, catálogo com busca e filtro, carrinho persistente, painel admin e e-mails transacionais.',
    tags:  ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'],
    repo:  'https://github.com/Julio-Lopes/Ecommerce-Spring-Boot-React',
    demo:  '',
  },
  {
    emoji: '🎮', badge: 'Java', size: '', wash: 'var(--pink)',
    thumb: 'linear-gradient(135deg,#080d28,rgba(185,139,255,0.25))',
    nome:  'Social-Gaming-Spring-Boot-React',
    desc:  'Rede social para gamers com feed, catálogo de jogos via RAWG, comunidades com chat em tempo real (WebSocket + Redis), recomendações por gênero, rankings e integração com Twitch.',
    tags:  ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker'],
    repo:  'https://github.com/Julio-Lopes/social-gaming-spring-boot-react',
    demo:  '',
  },
  {
    emoji: '', badge: 'React / TS', size: '', wash: 'var(--cyan)',
    thumb: "url('./assets/eevee.gif') center/contain no-repeat, linear-gradient(135deg,#080d28,rgba(49,120,198,0.25))",
    nome:  'Pokedex',
    desc:  'Pokédex interativa com React e TypeScript para consulta de informações de Pokémon em tempo real utilizando a PokéAPI.',
    tags:  ['React', 'TypeScript', 'PokéAPI'],
    repo:  'https://github.com/Julio-Lopes/Pokedex-React',
    demo:  '',
  },
  {
    emoji: '🐍', badge: 'Python', size: '', wash: 'rgba(53,114,165,0.6)',
    thumb: 'linear-gradient(135deg,#080d28,rgba(53,114,165,0.25))',
    nome:  'Know-Your-Fan',
    desc:  'Plataforma de análise de fãs de eSports com integração à Twitch, IA (Gemini), OCR e dashboard de insights.',
    tags:  ['Python', 'Streamlit', 'Gemini', 'PostgreSQL'],
    repo:  'https://github.com/Julio-Lopes/Know-Your-Fan',
    demo:  '',
  },
]
export function Projetos() {
  return `
    <section id="projetos" class="section reveal">
      <div class="section__head">
        <p class="section__kicker"><span class="section__num">06</span>projetos</p>
        <h2 class="section__big">Projetos</h2>
      </div>
      <div class="projetos__grid">
        ${projetos.map(p => `
          <article class="proj ${p.size ? `proj--${p.size}` : ''}">
            <div class="proj__thumb" style="background:${p.thumb};--wash:${p.wash}">
              ${p.emoji}
              <span class="proj__badge">${p.badge}</span>
            </div>
            <div class="proj__content">
              <div class="proj__title">${p.nome}</div>
              <p class="proj__desc">${p.desc}</p>
              <div class="proj__techs">
                ${p.tags.map(t => `<span class="proj__tech">${t}</span>`).join('')}
              </div>
              <div class="proj__links">
                <a class="proj__link" href="${p.repo}" target="_blank" rel="noopener">
                  <i class="ti ti-brand-github"></i>repositório
                </a>
                ${p.demo ? `<a class="proj__link" href="${p.demo}" target="_blank" rel="noopener"><i class="ti ti-external-link"></i>demo</a>` : ''}
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `
}
