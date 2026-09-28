# Portfolio — Julio Cesar Ribeiro Lopes

> Site pessoal com estética de aquarela sobre papel: a página começa em tons de cinza e as cinco tintas (índigo, violeta, ocre, pêssego e turquesa) voltam a ter cor conforme você rola. Tipografia editorial (Cormorant Garamond + Karla), manchas de tinta com bordas "sangradas" via filtros SVG, textura de papel, folhas de caderno com fita adesiva e traços desenhados à mão.

🔗 **[Ver online](https://julio-lopes.github.io/)**

---

## ✨ Funcionalidades

- **Paleta progressiva** — as cores voltam seção a seção (indicador de paleta na nav)
- **Tema dia/noite** (aquarela diurna e noturna), salvo no navegador e respeitando `prefers-color-scheme`
- **PT / EN** — todo o conteúdo é bilíngue, com troca instantânea
- Hero com nome "pintado" letra a letra, foto com borda rasgada (colore no hover) e poeira em canvas
- **Sobre** em quatro anotações de caderno com destaques em pincelada
- **Stack interativa** — ao passar o mouse/focar numa tecnologia, traços ligam as que costumam andar juntas e uma nota mostra onde ela foi usada (derivado automaticamente das tags de experiências, projetos e certificações)
- **Projetos** como folhas soltas; "Abrir estudo" expande com problema, solução, destaques e imagem (View Transitions)
- **Trajetória** em linha do tempo com experiência, formação e certificações
- **GitHub ao vivo** — repos, seguidores, atividade dos últimos 90 dias, linguagens e repos recentes (cache de 1h no `localStorage`)
- **Contato** com botão de copiar e-mail
- Menu mobile em tela cheia, animações ligadas à rolagem (`animation-timeline`), `prefers-reduced-motion` respeitado
- Easter egg: clique numa mancha de tinta 🎨
- Zero dependências e zero build — HTML, CSS e JS puros com ES Modules

---

## 🗂️ Estrutura do projeto

```
├── index.html      # Estrutura das seções, filtros SVG e manchas
├── style.css       # Tokens (tintas, tema), layout e animações
├── js/
│   ├── data.js     # TODO o conteúdo (PT/EN)       ← edite aqui
│   ├── skills.js   # Monta o grafo da stack a partir das tags
│   ├── github.js   # Busca e cache dos dados do GitHub
│   └── main.js     # Renderização e interações
└── assets/         # Foto e imagens dos projetos
```

---

## 🚀 Rodando localmente

Por usar ES Modules, precisa de um servidor HTTP:

```bash
npx serve .
# ou
python -m http.server 8080
```

---

## ⚙️ Onde mexer (tudo em `js/data.js`)

| O que alterar | Onde |
|---|---|
| Textos da interface, hero, sobre, contato | objeto `T` (campos `{ pt, en }`) |
| Palavras destacadas no "Sobre" | `T.keywords` |
| Tecnologias da stack | `DOMAINS` (`match` define quais tags contam como evidência) |
| Projetos | `PROJECTS` |
| Experiências | `EXPERIENCE` |
| Formação / certificações | `EDUCATION` / `CERTS` |
| Links de contato | `LINKS` |
| Cores das tintas e do tema | `style.css` — topo do arquivo |

### ➕ Adicionar um projeto

```js
{
  id: 'meu-projeto',                 // único, sem espaços
  featured: false,                   // true = card mais largo
  name: 'Meu-Projeto',
  demonstrates: { pt: 'Front-end · API', en: 'Front-end · API' },
  image: 'assets/meu-projeto.png',   // opcional, aparece no estudo aberto
  imageSmall: false,                 // true para ícones/gifs pequenos
  desc:     { pt: '...', en: '...' },
  problem:  { pt: '...', en: '...' },
  solution: { pt: '...', en: '...' },
  features: { pt: ['...'], en: ['...'] },
  tags: ['React', 'TypeScript'],     // alimentam o mapa da stack
  repo: 'https://github.com/Julio-Lopes/meu-projeto',
  demo: '',                          // opcional
},
```

---

## 🌐 Deploy no GitHub Pages

Faça push na `main` e, em **Settings → Pages**, use **main / (root)**.

---

## 🛠️ Tecnologias

HTML5, CSS3 (`@property`, `color-mix`, container queries, scroll-driven animations, View Transitions), JavaScript ES2022, Canvas API, filtros SVG e a [GitHub REST API](https://docs.github.com/en/rest).

---

## 📄 Licença

MIT — sinta-se livre para usar como base para o seu próprio portfolio.
