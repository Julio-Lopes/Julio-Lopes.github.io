import { DOMAINS, PROJECTS, EXPERIENCE, CERTS } from './data.js'

// Grafo de skills derivado das tags de experiências, projetos e certificações:
// cada skill sabe onde foi usada (evidência) e com quais outras costuma aparecer.
export function buildSkillGraph() {
  const sources = [
    ...EXPERIENCE.map((e) => ({ kind: 'job', name: e.company, tags: e.tags })),
    ...PROJECTS.map((p) => ({ kind: 'project', name: p.name, tags: p.tags })),
    ...CERTS.map((c) => ({ kind: 'cert', name: c.title, tags: c.tags })),
  ]
  const skills = DOMAINS.flatMap((d) => d.skills.map((s) => ({ ...s, domain: d.id })))
  const matches = (s) => s.match || [typeof s.label === 'string' ? s.label : s.label.pt]

  const hits = new Map(skills.map((s) => {
    const m = matches(s)
    return [s.id, sources.filter((src) => Array.isArray(src.tags) && src.tags.some((t) => m.includes(t)))]
  }))

  const graph = {}
  for (const s of skills) {
    const mine = hits.get(s.id)
    const related = skills
      .filter((o) => o.id !== s.id)
      .map((o) => ({ id: o.id, n: hits.get(o.id).filter((src) => mine.includes(src)).length }))
      .filter((o) => o.n > 0)
      .sort((a, b) => b.n - a.n)
      .map((o) => o.id)
    graph[s.id] = {
      id: s.id,
      domain: s.domain,
      jobs: mine.filter((x) => x.kind === 'job').map((x) => x.name),
      projects: mine.filter((x) => x.kind === 'project').map((x) => x.name),
      certs: mine.filter((x) => x.kind === 'cert').map((x) => x.name),
      weight: mine.filter((x) => x.kind !== 'cert').length,
      related,
    }
  }
  return graph
}
