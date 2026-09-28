import { localize, LINKS, EMAIL, GITHUB_USER } from './data.js'
import { buildSkillGraph } from './skills.js'
import { loadGitHub, daysSince } from './github.js'

// Nível de cor por seção: a paleta volta aos poucos conforme a rolagem.
const LEVEL = { top: 0, about: 1, stack: 2, work: 3, experience: 4, github: 4, contact: 5 }
const COLORS_AT = [0, 2, 3, 4, 5, 5]
const NUM = { about: '01', stack: '02', work: '03', experience: '04', github: '05', contact: '06' }
const MENU = ['about', 'stack', 'work', 'experience', 'contact']
const INKS = ['indigo', 'violet', 'ochre', 'peach', 'teal']
const RADII = ['18px 9px 20px 11px', '10px 20px 12px 18px', '22px 12px 16px 9px', '12px 17px 9px 21px']
const ROT = ['-0.8deg', '0.7deg', '-0.5deg', '1deg', '-1.1deg', '0.5deg', '-0.7deg']
const NOTE_ROT = ['-0.6deg', '0.8deg', '0.4deg', '-0.9deg']
const TAPE = ['14%', '62%', '34%', '70%', '20%', '48%', '58%']
const MT = ['0px', '72px', '24px', '0px', '48px', '12px', '36px']
const PAPER = { day: '#f3efe6', night: '#121829' }

const root = document.documentElement
const $ = (s) => document.querySelector(s)
const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const fmt = (s, vars) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k])
const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const reducedMQ = matchMedia('(prefers-reduced-motion: reduce)')
const reduced = () => reducedMQ.matches
const store = {
  get(k) { try { return localStorage.getItem(k) } catch { return null } },
  set(k, v) { try { localStorage.setItem(k, v) } catch {} },
}

const graph = buildSkillGraph()
const state = {
  lang: store.get('jl-lang') === 'en' ? 'en' : 'pt',
  theme: root.dataset.theme === 'night' ? 'night' : 'day',
  active: 'top',
  menu: false,
  skill: 'react',
  open: null,
  gh: { status: 'loading' },
  copied: false,
}
let L = localize(state.lang)
let skillLabels = {}

// ─── Textos simples e controles ───────────────────────────────────────────────
function renderText() {
  const t = L.t
  document.querySelectorAll('[data-t]').forEach((el) => {
    const v = t[el.dataset.t]
    if (typeof v === 'string') el.textContent = v
  })
  const [c0, c1, c2] = t.contactTitle
  $('#h-contact').innerHTML = `${h(c0)} <em>${h(c1)}</em><br>${h(c2)}`
  $('#footer-copy').textContent = `© ${new Date().getFullYear()} ${t.footer}`
  root.lang = state.lang === 'en' ? 'en' : 'pt-BR'
}

function renderChrome() {
  const t = L.t, night = state.theme === 'night'
  const lang = $('#lang-btn')
  lang.innerHTML = ['pt', 'en'].map((l) => `<span class="${l === state.lang ? 'is-on' : ''}">${l.toUpperCase()}</span>`).join('<span aria-hidden="true">/</span>')
  lang.setAttribute('aria-label', t.langSwitchLabel)
  const theme = $('#theme-btn'), themeLabel = night ? t.themeDay : t.themeNight
  theme.setAttribute('aria-label', themeLabel)
  theme.setAttribute('aria-pressed', night)
  theme.title = themeLabel
  $('#menu-btn').textContent = state.menu ? t.close : t.menu
  const pal = $('#palette'), palLabel = fmt(t.palette, { n: COLORS_AT[level()] })
  pal.setAttribute('aria-label', palLabel)
  pal.title = palLabel
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function renderNav() {
  const items = MENU.map((id) => ({ id, label: L.t.nav[id] }))
  $('#nav-links').innerHTML = items.map((i) => `<li><a href="#${i.id}" data-id="${i.id}">${h(i.label)}</a></li>`).join('')
  $('#drawer-links').innerHTML = items.map((i) => `<li><a href="#${i.id}" data-id="${i.id}"><span>${NUM[i.id]}</span>${h(i.label)}</a></li>`).join('')
  updateCurrent()
}

function updateCurrent() {
  const group = state.active === 'github' ? 'experience' : state.active
  document.querySelectorAll('#nav-links a, #drawer-links a').forEach((a) => {
    if (a.dataset.id === group) a.setAttribute('aria-current', 'true')
    else a.removeAttribute('aria-current')
  })
}

function toggleMenu(v, { restoreFocus = true } = {}) {
  state.menu = typeof v === 'boolean' ? v : !state.menu
  const d = $('#drawer'), btn = $('#menu-btn')
  d.dataset.open = state.menu
  d.setAttribute('aria-hidden', !state.menu)
  d.inert = !state.menu
  btn.setAttribute('aria-expanded', state.menu)
  btn.textContent = state.menu ? L.t.close : L.t.menu
  if (state.menu) setTimeout(() => d.querySelector('a')?.focus(), 320)
  else if (restoreFocus) btn.focus()
}

// ─── Tema e tinta ─────────────────────────────────────────────────────────────
const level = () => LEVEL[state.active] ?? 0

function applyInk() {
  const l = level()
  ;[1, 2, 3, 4].forEach((n) => root.classList.toggle('i' + n, l >= n))
  renderChrome()
}

function setTheme(theme, persist = true) {
  state.theme = theme
  if (persist) store.set('jl-theme', theme)
  root.dataset.theme = theme
  $('meta[name="theme-color"]').setAttribute('content', PAPER[theme])
  dust.colorAt = 0
  renderChrome()
}

function setLang(lang) {
  state.lang = lang
  store.set('jl-lang', lang)
  L = localize(lang)
  renderAll()
  requestAnimationFrame(drawLines)
}

function observeSections() {
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting || state.active === e.target.dataset.nav) return
    state.active = e.target.dataset.nav
    applyInk()
    updateCurrent()
  }), { rootMargin: '-40% 0px -55% 0px' })
  document.querySelectorAll('[data-nav]').forEach((el) => spy.observe(el))
}

// ─── 01 Sobre ─────────────────────────────────────────────────────────────────
function renderAbout() {
  const kws = L.t.keywords, set = new Set(kws)
  const re = new RegExp(`(${kws.map(escRe).join('|')})`, 'g')
  $('#notes').innerHTML = L.t.about.map((p, i) => `
    <li class="note" style="--mt:${i % 2 ? '56px' : '0px'};--rot:${NOTE_ROT[i % 4]}">
      <span class="note__n" aria-hidden="true">${i + 1}.</span>
      <p>${p.split(re).filter(Boolean).map((seg) => (set.has(seg) ? `<span class="brush">${h(seg)}</span>` : h(seg))).join('')}</p>
    </li>`).join('')
}

// ─── 02 Stack ─────────────────────────────────────────────────────────────────
function renderStack() {
  skillLabels = Object.fromEntries(L.domains.flatMap((d) => d.skills.map((k) => [k.id, k.label])))
  $('#skill-map').innerHTML = `<svg class="stack__lines" aria-hidden="true"><g></g></svg>` +
    L.domains.map((d) => `
      <div class="domain" role="group" aria-label="${h(d.label)}">
        <p class="domain__label" aria-hidden="true">${h(d.label)}</p>
        <div class="domain__pills">
          ${d.skills.map((k, i) => `<button type="button" class="pill" data-skill="${k.id}" aria-pressed="false" aria-controls="skill-note" style="--r:${RADII[(i + d.id.length) % 4]}">${h(k.label)}<sup aria-hidden="true">${graph[k.id].weight || ''}</sup></button>`).join('')}
        </div>
      </div>`).join('')
  selectSkill(state.skill, true)
}

function selectSkill(id, force = false) {
  if (!graph[id] || (id === state.skill && !force)) return
  state.skill = id
  const rel = new Set(graph[id].related)
  document.querySelectorAll('#skill-map .pill').forEach((b) => {
    const k = b.dataset.skill
    b.classList.toggle('is-on', k === id)
    b.classList.toggle('is-rel', k !== id && rel.has(k))
    b.setAttribute('aria-pressed', k === id)
  })
  renderNote()
  drawLines()
}

function renderNote() {
  const t = L.t, g = graph[state.skill]
  const dom = L.domains.find((d) => d.id === g.domain)
  const block = (label, list) => (list.length
    ? `<div class="skill-note__ctx"><p class="label" style="margin-bottom:6px">${h(label)}</p><p>${h(list.join(', '))}</p></div>`
    : '')
  $('#skill-note').innerHTML = `
    <p class="label" style="margin:0">${h(dom ? dom.label : '')}</p>
    <h3>${h(skillLabels[g.id])}</h3>
    <p class="skill-note__count">${h(fmt(t.ctxCount, { j: g.jobs.length, p: g.projects.length }))}</p>
    ${g.weight === 0 ? `<p class="skill-note__empty">${h(t.noEvidence)}</p>` : ''}
    ${block(t.ctxJobs, g.jobs)}${block(t.ctxProjects, g.projects)}${block(t.ctxCerts, g.certs)}
    ${g.related.length ? `
      <p class="label" style="margin-bottom:10px">${h(t.related)}</p>
      <div class="rel">${g.related.slice(0, 8).map((r) => `<button type="button" data-rel="${r}">${h(skillLabels[r])}</button>`).join('')}</div>` : ''}`
}

// Traços curvos ligando a skill ativa às relacionadas.
function drawLines() {
  const map = $('#skill-map'), g = graph[state.skill], layer = map?.querySelector('.stack__lines g')
  if (!layer || !g) return
  const mr = map.getBoundingClientRect()
  const center = (id) => {
    const el = map.querySelector(`[data-skill="${id}"]`)
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { x: r.left - mr.left + r.width / 2, y: r.top - mr.top + r.height / 2 }
  }
  const a = center(g.id)
  if (!a) { layer.innerHTML = ''; return }
  layer.innerHTML = g.related.slice(0, 10).map((id, i) => {
    const b = center(id)
    if (!b) return ''
    const mx = (a.x + b.x) / 2 + (((i * 37) % 50) - 25), my = (a.y + b.y) / 2 - 30
    return `<path d="M${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}" pathLength="1"/>`
  }).join('')
}

// ─── 03 Projetos ──────────────────────────────────────────────────────────────
function caseHTML(p) {
  const t = L.t
  return `
    <div id="case-${p.id}" class="case">
      ${p.image ? `<div class="case__shot"><img src="${h(p.image)}" alt="" loading="lazy" class="${p.imageSmall ? 'is-small' : ''}"></div>` : ''}
      <div class="case__body">
        <dl>
          <div><dt>${h(t.problem)}</dt><dd>${h(p.problem)}</dd></div>
          <div><dt>${h(t.solution)}</dt><dd>${h(p.solution)}</dd></div>
        </dl>
        <div>
          <p class="label" style="margin-bottom:8px">${h(t.features)}</p>
          <ol>${p.features.map((f, j) => `<li><span aria-hidden="true">${j + 1}</span>${h(f)}</li>`).join('')}</ol>
        </div>
      </div>
    </div>`
}

function renderProjects() {
  const t = L.t
  $('#project-count').textContent = String(L.projects.length).padStart(2, '0')
  $('#projects').innerHTML = L.projects.map((p, i) => {
    const open = state.open === p.id
    const flex = open ? '1 1 100%' : p.featured ? '1.5 1 520px' : i % 2 ? '1 1 320px' : '0.8 1 280px'
    return `
      <article id="p-${p.id}" class="proj${open ? ' is-open' : ''}" aria-labelledby="h-${p.id}" style="--flex:${flex};--mt:${open ? '0px' : MT[i % 7]};--rot:${open ? '0deg' : ROT[i % 7]};--tape:${TAPE[i % 7]}">
        <span class="proj__tape" aria-hidden="true"></span>
        <p class="proj__meta"><span>${String(i + 1).padStart(2, '0')} — ${h(p.demonstrates)}</span><span>${p.demo ? h(t.live) : ''}</span></p>
        <h3 id="h-${p.id}">${h(p.name)}</h3>
        <p class="proj__desc">${h(p.desc)}</p>
        <p class="proj__tags">${h(p.tags.join(' · '))}</p>
        ${open ? caseHTML(p) : ''}
        <div class="proj__actions">
          <button type="button" class="btn-sm" data-toggle="${p.id}" aria-expanded="${open}"${open ? ` aria-controls="case-${p.id}"` : ''}>${h(open ? t.closeCase : t.open)}</button>
          <a href="${h(p.repo)}" target="_blank" rel="noopener">${h(t.repo)} ↗</a>
          ${p.demo ? `<a href="${h(p.demo)}" target="_blank" rel="noopener">${h(t.demo)} ↗</a>` : ''}
        </div>
      </article>`
  }).join('')
}

// Abrir um estudo: a folha se expande como tinta espalhando (View Transitions quando houver).
function toggleProject(id) {
  const next = state.open === id ? null : id
  const apply = () => {
    state.open = next
    renderProjects()
    document.querySelector(`[data-toggle="${id}"]`)?.focus({ preventScroll: true })
  }
  const settle = () => {
    const el = document.getElementById('p-' + id)
    if (!el) return
    const top = el.getBoundingClientRect().top
    if (top < 70) scrollBy({ top: top - 90, behavior: reduced() ? 'auto' : 'smooth' })
  }
  if (document.startViewTransition && !reduced()) {
    document.startViewTransition(apply).finished.then(settle, settle)
    return
  }
  apply()
  const el = next && document.getElementById('p-' + next)
  if (el && !reduced() && el.animate) {
    el.animate([{ clipPath: 'circle(6% at 18% 10%)' }, { clipPath: 'circle(150% at 18% 10%)' }], { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)' })
  }
  settle()
}

// ─── 04 Trajetória ────────────────────────────────────────────────────────────
function renderExperience() {
  const t = L.t
  $('#exps').innerHTML = L.experience.map((e) => `
    <li class="job">
      <span class="tl__node tl__node--fill" aria-hidden="true"></span>
      <p class="job__period"><span>${h(e.period)}</span>${e.current ? `<span class="job__now">${h(t.current)}</span>` : ''}</p>
      <h3>${h(e.company)}</h3>
      <p class="job__role">${h(e.role)}</p>
      ${e.summary ? `<p class="job__summary">${h(e.summary)}</p>` : ''}
      <ul>${e.bullets.map((b) => `<li>${h(b)}</li>`).join('')}</ul>
      <p class="job__tags">${h(e.tags.join(' · '))}</p>
    </li>`).join('')
  $('#edu').innerHTML = L.education.map((e) => `
    <li>
      <span class="rows__y">${h(e.end)}</span>
      <h4>${h(e.course)}</h4>
      <span class="rows__meta">${h(e.school)} · ${h(e.period)}</span>
    </li>`).join('')
  $('#certs').innerHTML = L.certs.map((c) => `
    <li>
      <span class="rows__y">${h(c.year)}</span>
      <h4>${h(c.title)}</h4>
      <span class="rows__meta">${h(c.issuer)}</span>
    </li>`).join('')
}

// ─── 05 GitHub ────────────────────────────────────────────────────────────────
function ago(days) {
  const rtf = new Intl.RelativeTimeFormat(state.lang === 'en' ? 'en' : 'pt-BR', { numeric: 'auto', style: 'short' })
  if (days < 30) return rtf.format(-days, 'day')
  if (days < 365) return rtf.format(-Math.floor(days / 30), 'month')
  return rtf.format(-Math.floor(days / 365), 'year')
}

function renderGithub() {
  const t = L.t, g = state.gh, ok = g.status === 'ok', loading = g.status === 'loading'
  $('#github').setAttribute('aria-busy', loading)
  $('#gh-error').hidden = g.status !== 'error'
  $('#gh-dot').style.background = ok ? 'var(--ink-teal)' : loading ? 'var(--rule)' : 'var(--graphite)'
  $('#gh-status').textContent = loading ? t.ghLoading : ok ? (g.source === 'cache' ? t.ghCached : t.ghLive) : 'offline'

  const val = (v) => (ok ? String(v ?? '—') : loading ? '···' : '—')
  const stats = $('#gh-stats')
  stats.classList.toggle('is-ok', ok)
  stats.innerHTML = [[t.ghRepos, g.repos], [t.ghFollowers, g.followers], [t.ghFollowing, g.following]]
    .map(([label, v]) => `<div><dt>${h(label)}</dt><dd>${h(val(v))}</dd></div>`).join('')

  const act = ok && g.activity ? g.activity : Array.from({ length: 90 }, () => ({ count: 0, date: '' }))
  const max = Math.max(1, ...act.map((a) => a.count)), total = act.reduce((s, a) => s + a.count, 0)
  const drops = $('#gh-drops')
  drops.setAttribute('aria-label', `${t.ghActivity}: ${ok && g.activity ? total : '—'}`)
  drops.innerHTML = act.map((a) => {
    const size = a.count ? `${Math.round(45 + 55 * (a.count / max))}%` : '22%'
    const color = a.count ? 'var(--ink-indigo)' : 'var(--rule)'
    return `<span${a.date ? ` title="${a.date} · ${a.count}"` : ''}><span style="--s:${size};--c:${color}"></span></span>`
  }).join('')
  $('#gh-note').textContent = ok ? (g.activity ? (total ? `· ${total}` : `· ${t.ghNoActivity}`) : '· —') : ''
  $('#gh-today').textContent = ok ? new Date(g.fetchedAt).toISOString().slice(0, 10) : ''

  $('#gh-langs').innerHTML = ok
    ? g.languages.slice(0, 6).map((l, i) => `<li><span aria-hidden="true" style="background:var(--ink-${INKS[i % 5]})"></span>${h(l.name)} <span>${l.count}</span></li>`).join('')
    : ''
  $('#gh-recent').innerHTML = ok
    ? g.recent.map((r) => `<li><a href="${h(r.url)}" target="_blank" rel="noopener">${h(r.name)}</a><span>${h(r.lang)} · ${h(ago(daysSince(r.pushed)))}</span></li>`).join('')
    : ''
}

async function loadGH(force = false) {
  state.gh = { status: 'loading' }
  renderGithub()
  try {
    const d = await loadGitHub(GITHUB_USER, { force })
    state.gh = { status: 'ok', ...d }
  } catch (e) {
    console.warn('[github]', e?.message)
    state.gh = { status: 'error' }
  }
  renderGithub()
}

// ─── 06 Contato ───────────────────────────────────────────────────────────────
function renderContact() {
  const t = L.t
  $('#contact-links').innerHTML = LINKS.map((l) => {
    const email = l.id === 'email'
    return `
      <li>
        <span>${h(l.label)}</span>
        <a href="${h(l.href)}"${email ? '' : ' target="_blank" rel="noopener"'}>${h(l.handle)}</a>
        ${email ? `<button type="button" id="copy-btn" aria-live="polite">${h(state.copied ? t.copied : t.copyEmail)}</button>` : ''}
      </li>`
  }).join('')
}

let copyTimer
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL)
    state.copied = true
    renderContact()
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => { state.copied = false; renderContact() }, 1800)
  } catch {}
}

// ─── Poeira no hero ───────────────────────────────────────────────────────────
// Canvas leve, pausado fora da viewport, em aba oculta e com reduced-motion.
const dust = { raf: 0, last: 0, visible: false, color: '#25272d', colorAt: 0, parts: [], ctx: null }

function sizeCanvas() {
  const c = $('#dust'), d = Math.min(2, devicePixelRatio || 1)
  c.width = c.clientWidth * d
  c.height = c.clientHeight * d
}

function initDust() {
  const c = $('#dust')
  dust.ctx = c.getContext('2d')
  sizeCanvas()
  dust.parts = Array.from({ length: 44 }, () => ({
    x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.7,
    vx: (Math.random() - 0.5) * 0.000012, vy: -(0.000006 + Math.random() * 0.000018),
    a: 0.15 + Math.random() * 0.45, ph: Math.random() * 6.28,
  }))
  new IntersectionObserver(([e]) => { dust.visible = e.isIntersecting; updateDust() }).observe($('#top'))
}

function updateDust() {
  const on = !reduced() && dust.visible && !document.hidden
  if (on && !dust.raf) { dust.last = performance.now(); dust.raf = requestAnimationFrame(tick) }
  if (!on && dust.raf) { cancelAnimationFrame(dust.raf); dust.raf = 0 }
  if (reduced() && dust.ctx) dust.ctx.clearRect(0, 0, dust.ctx.canvas.width, dust.ctx.canvas.height)
}

function tick(now) {
  const dt = Math.min(50, now - dust.last)
  dust.last = now
  const ctx = dust.ctx, W = ctx.canvas.width, H = ctx.canvas.height, d = W / (ctx.canvas.clientWidth || 1)
  if (!dust.colorAt || now - dust.colorAt > 1000) {
    dust.color = getComputedStyle(root).getPropertyValue('--graphite').trim() || '#25272d'
    dust.colorAt = now
  }
  ctx.clearRect(0, 0, W, H)
  ctx.fillStyle = dust.color
  for (const p of dust.parts) {
    p.x = (p.x + p.vx * dt + 1) % 1
    p.y = (p.y + p.vy * dt + 1) % 1
    ctx.globalAlpha = p.a * (0.55 + 0.45 * Math.sin(now * 0.0008 + p.ph))
    ctx.beginPath()
    ctx.arc(p.x * W, p.y * H, p.r * d, 0, 6.283)
    ctx.fill()
  }
  ctx.globalAlpha = 1
  dust.raf = requestAnimationFrame(tick)
}

// ─── Easter egg: clique numa mancha cria uma gota que se espalha ─────────────
function onMainClick(e) {
  if (e.target.closest('a,button,input,textarea,select,[contenteditable]')) return
  if (String(getSelection?.() ?? '').length) return
  const hit = document.elementsFromPoint(e.clientX, e.clientY).some((el) => el.hasAttribute?.('data-blob'))
  if (hit) spawnDrop(e.clientX, e.clientY)
}

function spawnDrop(x, y) {
  const s = 90 + Math.random() * 130, r = () => 38 + Math.round(Math.random() * 24)
  const el = document.createElement('span')
  Object.assign(el.style, {
    position: 'fixed', left: `${x - s / 2}px`, top: `${y - s / 2}px`, width: `${s}px`, height: `${s}px`,
    background: `var(--ink-${INKS[Math.floor(Math.random() * 5)]})`,
    borderRadius: `${r()}% ${r()}% ${r()}% ${r()}% / ${r()}% ${r()}% ${r()}% ${r()}%`,
    filter: 'url(#jl-bleed)', opacity: '0.7',
  })
  $('#drops').appendChild(el)
  if (reduced()) { setTimeout(() => el.remove(), 900); return }
  el.animate(
    [{ transform: 'scale(.05)', opacity: 0.9 }, { transform: 'scale(1)', opacity: 0.65, offset: 0.4 }, { transform: 'scale(1.15)', opacity: 0 }],
    { duration: 2400, easing: 'cubic-bezier(.2,.7,.2,1)' },
  ).onfinish = () => el.remove()
}

// ─── Boot ─────────────────────────────────────────────────────────────────────
function renderAll() {
  renderText()
  renderChrome()
  renderNav()
  renderAbout()
  renderStack()
  renderProjects()
  renderExperience()
  renderGithub()
  renderContact()
}

function bind() {
  $('#lang-btn').addEventListener('click', () => setLang(state.lang === 'en' ? 'pt' : 'en'))
  $('#theme-btn').addEventListener('click', () => setTheme(state.theme === 'night' ? 'day' : 'night'))
  $('#menu-btn').addEventListener('click', () => toggleMenu())
  $('#drawer').addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false, { restoreFocus: false }) })
  $('#gh-retry').addEventListener('click', () => loadGH(true))
  $('#main').addEventListener('click', onMainClick)

  const map = $('#skill-map')
  const pick = (e) => { const b = e.target.closest('.pill'); if (b) selectSkill(b.dataset.skill) }
  map.addEventListener('mouseover', pick)
  map.addEventListener('focusin', pick)
  map.addEventListener('click', pick)
  $('#skill-note').addEventListener('click', (e) => { const b = e.target.closest('[data-rel]'); if (b) selectSkill(b.dataset.rel) })

  $('#projects').addEventListener('click', (e) => { const b = e.target.closest('[data-toggle]'); if (b) toggleProject(b.dataset.toggle) })
  $('#contact-links').addEventListener('click', (e) => { if (e.target.closest('#copy-btn')) copyEmail() })

  addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.menu) toggleMenu(false) })
  let rz
  addEventListener('resize', () => {
    cancelAnimationFrame(rz)
    rz = requestAnimationFrame(() => {
      drawLines()
      sizeCanvas()
      if (innerWidth >= 900 && state.menu) toggleMenu(false, { restoreFocus: false })
    })
  }, { passive: true })
  document.addEventListener('visibilitychange', updateDust)
  reducedMQ.addEventListener('change', updateDust)
}

setTheme(state.theme, false)
renderAll()
applyInk()
bind()
observeSections()
initDust()
loadGH()
requestAnimationFrame(drawLines)
document.fonts?.ready.then(drawLines)
