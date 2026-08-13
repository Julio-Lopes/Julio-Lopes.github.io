const contatos = [
  { label: 'github.com/Julio-Lopes',  href: 'https://github.com/Julio-Lopes',                                  icon: 'ti-brand-github'   },
  { label: 'linkedin.com/julio',      href: 'https://www.linkedin.com/in/julio-cesar-ribeiro-lopes/', icon: 'ti-brand-linkedin' },
  { label: 'juliocrlopes4@gmail.com', href: 'mailto:juliocrlopes4@gmail.com',                                   icon: 'ti-mail'           },
]

export function Contato() {
  return `
    <section id="contato" class="section reveal">
      <div class="section__head">
        <p class="section__kicker"><span class="section__num">08</span>contato</p>
        <h2 class="section__big">Contato</h2>
      </div>
      <div class="contato__wrap">
        <div class="code-topbar contato__bar">
          <div class="dot dot-red"></div>
          <div class="dot dot-yellow"></div>
          <div class="dot dot-green"></div>
          <span class="code-filename">contact.sh</span>
        </div>
        <div class="contato__body">
          <p class="term__cmd">
            <span class="term__user">guest@julio-lopes</span><span class="term__path">:~$</span>
            <span class="term__typed">whoami --contact</span>
          </p>
          <div class="contato__title">Vamos trabalhar juntos?</div>
          <p class="contato__sub">
            Estou aberto a novas oportunidades, projetos freelance<br>e colaborações interessantes.
          </p>
          <div class="contato__links">
            ${contatos.map(c => `
              <a class="contato__link" href="${c.href}" target="_blank" rel="noopener">
                <i class="ti ${c.icon}" aria-hidden="true"></i>${c.label}
              </a>
            `).join('')}
          </div>
          <p class="term__cmd term__cmd--end">
            <span class="term__user">guest@julio-lopes</span><span class="term__path">:~$</span>
            <span class="cursor-blink"></span>
          </p>
        </div>
      </div>
    </section>
  `
}