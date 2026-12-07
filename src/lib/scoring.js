// Demo scoring: converts drill results into 0–100 skill scores against demo reference
// values per age group. A missing or unconfirmed result is "unavailable", never estimated.
import { MONTHS, SKILLS, drills, sessionLibrary } from '../data/demo/players.js'

export const usable = (r) => r && r.status === 'measured' && Number.isFinite(r.value)

export function drillScore(dk, ageGroup, r) {
  if (!usable(r)) return null
  const [zero, hundred] = drills[dk].ref[ageGroup]
  const s = ((r.value - zero) / (hundred - zero)) * 100
  return Math.round(Math.min(100, Math.max(0, s)))
}

export const monthsOf = (p) => Object.keys(p.tests).sort()

export function skillScores(p, month) {
  const t = p.tests[month] || {}
  const out = {}
  for (const sk of SKILLS) {
    const keys = Object.keys(drills).filter((k) => drills[k].skill === sk)
    const vals = keys.map((k) => drillScore(k, p.ageGroup, t[k]))
    // All drills in the skill must be usable; otherwise the skill score is unavailable.
    out[sk] = vals.every((v) => v != null) ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null
  }
  return out
}

const median = (arr) => {
  const a = arr.filter((v) => v != null).sort((x, y) => x - y)
  if (!a.length) return null
  const m = Math.floor(a.length / 2)
  return a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2)
}
const mean = (arr) => {
  const a = arr.filter((v) => v != null)
  return a.length ? Math.round(a.reduce((x, y) => x + y, 0) / a.length) : null
}

export const latestMonth = (players) => [...new Set(players.flatMap(monthsOf))].sort().at(-1)

export function ageGroupMedians(players, ageGroup, month) {
  const group = players.filter((p) => p.ageGroup === ageGroup)
  return Object.fromEntries(SKILLS.map((sk) => [sk, median(group.map((p) => skillScores(p, month)[sk]))]))
}

export function squadSkills(players, ageGroup) {
  const group = players.filter((p) => !ageGroup || p.ageGroup === ageGroup)
  const months = [...new Set(group.flatMap(monthsOf))].sort()
  const latest = months.at(-1)
  const prev = months.at(-2)
  return SKILLS.map((sk) => {
    const now = mean(group.map((p) => skillScores(p, latest)[sk]))
    const before = prev ? mean(group.map((p) => skillScores(p, prev)[sk])) : null
    const measured = group.filter((p) => skillScores(p, latest)[sk] != null).length
    return { skill: sk, now, before, change: now != null && before != null ? now - before : null, measured, of: group.length, latest, prev }
  })
}

// Weakest skills first: low average, and a drop since last month counts against it.
export function plan(players, ageGroup) {
  const skills = squadSkills(players, ageGroup).filter((s) => s.now != null)
  const ranked = [...skills].sort((a, b) => a.now + Math.min(0, a.change ?? 0) - (b.now + Math.min(0, b.change ?? 0)))
  return ranked.slice(0, 3).map((s, i) => {
    const lib = sessionLibrary[s.skill]
    const session = lib[(s.change ?? 0) < 0 ? 1 % lib.length : 0]
    const why =
      s.change != null && s.change < 0
        ? `${ageGroup || 'Squad'} ${s.skill.toLowerCase()} averages ${s.now}, down ${Math.abs(s.change)} from last month.`
        : `${ageGroup || 'Squad'} ${s.skill.toLowerCase()} averages ${s.now}, one of the squad’s lowest measured skills.`
    return { key: `${ageGroup}-${s.skill}-${s.latest}`, priority: i + 1, skill: s.skill, why, based: `${s.measured} of ${s.of} players measured in ${s.latest}`, ...session }
  })
}

export function issues(players) {
  const out = []
  for (const p of players) {
    const m = monthsOf(p).at(-1)
    for (const [dk, r] of Object.entries(p.tests[m] || {})) {
      if (r.status === 'flagged' || r.status === 'unavailable') out.push({ player: p, month: m, drill: dk, r })
    }
  }
  return out
}

export const fmt = (dk, r) => {
  if (!r) return 'unavailable'
  if (r.status === 'no-consent') return 'not recorded'
  if (!Number.isFinite(r.value)) return 'unavailable'
  return `${r.value}${drills[dk].unit === 's' ? ' s' : ''}`
}

export { MONTHS }
