const links = [
  { label: 'resumo',      href: '#resumo' },
  { label: 'sobre',       href: '#sobre' },
  { label: 'stack',       href: '#stack' },
  { label: 'experiência', href: '#experiencia' },
  { label: 'formação',    href: '#formacao' },
  { label: 'projetos',    href: '#projetos' },
  { label: 'contato',     href: '#contato' },
]

export function Nav() {
  return `
    <nav class="nav">
      <span class="nav__logo">~/julio-lopes</span>
      <div class="nav__links">
        ${links.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
      </div>
      <button class="nav__hamburger" aria-label="Menu" aria-expanded="false">
        <span></span><span></span><span></span>
        <i class="burst"></i><i class="burst"></i><i class="burst"></i><i class="burst"></i>
      </button>
    </nav>
    <div class="nav__mobile">
      ${links.map(l => `<a href="${l.href}">${l.label}</a>`).join('')}
    </div>
  `
}