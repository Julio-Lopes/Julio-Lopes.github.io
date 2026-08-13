const experiencias = [
  {
    empresa: 'Backlgrs', atual: true,
    cargo:   'Desenvolvedor Frontend — Salesforce Commerce Cloud',
    periodo: 'Jan 2026 — Jun 2026',
    resumo:  'Contratação CLT para implantação de storefront SFCC/SFRA em ambiente multisite, do setup inicial à entrega do MVP.',
    bullets: [
      'Atuei na implantação de um storefront SFCC/SFRA desde a base, sem código legado, estruturando cartridges, Controllers e templates para um ambiente multisite.',
      'Traduzi protótipos do Figma em experiências de compra responsivas, criando páginas configuráveis em Page Designer que permitiram ao time de negócio criar e ajustar campanhas sem depender de demandas recorrentes de desenvolvimento.',
      'Integrei o checkout ao gateway de pagamento Mercado Pago, cobrindo o fluxo de compra ponta a ponta e o tratamento de retornos e status de transação.',
      'Implementei o cálculo de frete via integração com a API dos Correios, incluindo tratamento de indisponibilidade do serviço para garantir continuidade da jornada de compra.',
      'Atuei em time ágil com Git, Bitbucket e Jira, do refinamento à entrega.',
    ],
    tags: ['SFRA', 'HTML', 'SFCC', 'ISML', 'Page Designer', 'Business Manager', 'Cartridges', 'Controllers', 'Multisite', 'Figma', 'Mercado Pago', 'Correios API', 'Git', 'Bitbucket', 'Jira'],
  },
  {
    empresa: 'CloudQi', atual: false,
    cargo:   'Full Stack Developer',
    periodo: 'Mai 2025 — Dez 2025',
    resumo:  'Contrato PJ em alocação full-time, atuando como dev full stack no time de produto.',
    bullets: [
      'Corrigi o carregamento de telas de contratos que levavam minutos para abrir porque a API retornava toda a base e a paginação era feita no front-end; ao mover paginação, ordenação e filtros para o back-end, reduzi o tempo de abertura para segundos e estabilizei endpoints críticos, com cerca de 50 usuários simultâneos usando a aplicação.',
      'Desenvolvi e padronizei mais de 30 telas em React, cobrindo contratos, cadastro de equipamentos, agendamento de técnicos e atendimento, com componentes reutilizáveis e um padrão único de interface onde antes cada tela seguia o seu.',
      'Refatorei e evoluí APIs REST em PHP (CodeIgniter) e Node.js (NestJS) sobre sistema legado, introduzindo camadas de serviço com DTOs, tratamento de erros, controle de timeout e contratos padronizados entre sistemas integrados.',
      'Otimizei consultas em PostgreSQL e MySQL que causavam timeout em endpoints críticos da operação, integrando dados relacionais e MongoDB no mesmo fluxo de aplicação.',
      'Padronizei ambientes de desenvolvimento com Docker para uso local, enquanto pipelines de deploy automático em produção eram realizados via GitHub Actions.',
    ],
    tags: ['React', 'PHP', 'NestJS', 'PostgreSQL', 'MySQL', 'MongoDB', 'Docker', 'GitHub Actions'],
  },
  {
    empresa: 'Escritório de Contabilidade Julio Wilson', atual: false,
    cargo:   'Auxiliar de Escritório',
    periodo: 'Jan 2015 — Mar 2022',
    bullets: [
      'Atuei 7 anos em rotinas de Departamento Pessoal (admissão, demissão, férias, FGTS, INSS) e obrigações fiscais (DCTF, EFD-Contribuições), lidando diariamente com dados sensíveis e desenvolvendo rigor com conformidade e rastreabilidade.',
      'Desenvolvi rigor com conformidade, rastreabilidade e atenção a detalhes, experiência que hoje aplico na implementação de regras de negócio e integrações em sistemas de RH, folha, fiscal e financeiro.',
    ],
    tags: ['Departamento Pessoal', 'Fiscal', 'Administrativo'],
  },
]

export function Experiencia() {
  return `
    <section id="experiencia" class="section reveal">
      <div class="section__head">
        <p class="section__kicker"><span class="section__num">04</span>experiência</p>
        <h2 class="section__big">Experiência</h2>
      </div>
      <div class="exp__list">
        ${experiencias.map(exp => `
          <article class="exp__item ${exp.atual ? 'exp__item--current' : ''}">
            <div class="exp__top">
              <span class="exp__company">${exp.empresa}</span>
              ${exp.atual ? '<span class="exp__badge">atual</span>' : ''}
            </div>
            <p class="exp__role">${exp.cargo}</p>
            <p class="exp__date">${exp.periodo}</p>
            ${exp.resumo ? `<p class="exp__summary">${exp.resumo}</p>` : ''}
            <ul class="exp__bullets">
              ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
            <div class="exp__tags">
              ${exp.tags.map(t => `<span class="exp__tag">${t}</span>`).join('')}
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `
}