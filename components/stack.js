const categorias = [
  {
    nome: 'frontend', icon: 'ti-device-desktop', cor: '#a78bfa',
    skills: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap'],
  },
  {
    nome: 'sfcc', icon: 'ti-shopping-cart', cor: '#c084fc',
    skills: ['SFRA', 'ISML', 'Page Designer', 'Business Manager', 'Cartridges'],
  },
  {
    nome: 'backend', icon: 'ti-server-2', cor: '#5dcaa5',
    skills: ['Node.js', 'NestJS', 'Java', 'Spring Boot', 'PHP (CodeIgniter)', 'APIs REST'],
  },
  {
    nome: 'banco de dados', icon: 'ti-database', cor: '#7c9fe0',
    skills: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
  {
    nome: 'cloud / devops', icon: 'ti-cloud', cor: '#e0a878',
    skills: ['Oracle Cloud (OCI)', 'Docker', 'Git'],
  },
  {
    nome: 'ferramentas', icon: 'ti-tools', cor: '#d4537e',
    skills: ['VS Code', 'Storybook', 'Figma'],
  },
]

export function Stack() {
  return `
    <section id="stack" class="section reveal">
      <div class="section__head">
        <p class="section__kicker"><span class="section__num">03</span>stack</p>
        <h2 class="section__big">Stack</h2>
      </div>
      <div class="stack__grid">
        ${categorias.map(cat => `
          <div class="stack__card-wrap">
            <article class="stack__card">
              <h3 class="stack__head" style="color:${cat.cor}">
                <i class="ti ${cat.icon}" aria-hidden="true"></i>${cat.nome}
              </h3>
              <div class="stack__pills">
                ${cat.skills.map(s => `<span class="stack__pill">${s}</span>`).join('')}
              </div>
            </article>
          </div>
        `).join('')}
      </div>
    </section>
  `
}