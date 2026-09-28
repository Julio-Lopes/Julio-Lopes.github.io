// Dados públicos do GitHub com cache de 1h em localStorage (a API sem token permite 60 req/h).
const TTL = 60 * 60 * 1000
const DAYS = 90
const API = 'https://api.github.com'

export const daysSince = (iso) => Math.max(0, Math.floor((Date.now() - Date.parse(iso)) / 864e5))

async function get(path) {
  const res = await fetch(API + path, { headers: { Accept: 'application/vnd.github+json' } })
  if (!res.ok) throw new Error(`${res.status} ${path}`)
  return res.json()
}

function buildActivity(events) {
  const day = (d) => d.toISOString().slice(0, 10)
  const today = new Date()
  const counts = new Map()
  for (let i = DAYS - 1; i >= 0; i--) counts.set(day(new Date(today.getTime() - i * 864e5)), 0)
  for (const ev of events) {
    const key = (ev.created_at || '').slice(0, 10)
    if (!counts.has(key)) continue
    const n = ev.type === 'PushEvent' ? (ev.payload?.distinct_size ?? ev.payload?.size ?? 1) || 1 : 1
    counts.set(key, counts.get(key) + n)
  }
  return [...counts].map(([date, count]) => ({ date, count }))
}

async function fetchAll(user) {
  const [profile, repos] = await Promise.all([
    get(`/users/${user}`),
    get(`/users/${user}/repos?per_page=100&sort=pushed`),
  ])

  let activity = null
  try {
    const first = await get(`/users/${user}/events/public?per_page=100&page=1`)
    const rest = first.length === 100
      ? await Promise.all([2, 3].map((p) => get(`/users/${user}/events/public?per_page=100&page=${p}`).catch(() => [])))
      : []
    activity = buildActivity([first, ...rest].flat())
  } catch { /* sem atividade: a seção mostra “—” */ }

  const own = repos.filter((r) => !r.fork)
  const langCount = new Map()
  for (const r of own) if (r.language) langCount.set(r.language, (langCount.get(r.language) || 0) + 1)

  return {
    repos: profile.public_repos,
    followers: profile.followers,
    following: profile.following,
    activity,
    languages: [...langCount].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count),
    recent: own
      .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
      .slice(0, 5)
      .map((r) => ({ name: r.name, url: r.html_url, lang: r.language || '—', pushed: r.pushed_at })),
    fetchedAt: Date.now(),
  }
}

export async function loadGitHub(user, { force = false } = {}) {
  const key = `jl-gh-${user}`
  let cached = null
  try { cached = JSON.parse(localStorage.getItem(key)) } catch {}
  if (!force && cached && Date.now() - cached.fetchedAt < TTL) return { ...cached, source: 'cache' }

  try {
    const data = await fetchAll(user)
    try { localStorage.setItem(key, JSON.stringify(data)) } catch {}
    return { ...data, source: 'live' }
  } catch (err) {
    if (cached) return { ...cached, source: 'cache' } // melhor dado antigo do que nada
    throw err
  }
}
