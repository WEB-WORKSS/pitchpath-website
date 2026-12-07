// Product-concept illustrations. They mirror screens of the /demo and use its sample data only.
import { AlertTriangle, BadgeCheck, Check, Link2, Lock, Video } from 'lucide-react'
import { SampleLabel } from '../ui/SampleLabel.jsx'
import { players } from '../../data/demo/players.js'
import { drillScore, plan, skillScores, squadSkills } from '../../lib/scoring.js'

function Frame({ title, children, label = 'Demo data', className = '' }) {
  return (
    <figure className={`card overflow-hidden ${className}`}>
      <div className="flex items-center justify-between gap-2 border-b border-line bg-paper-2/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex gap-1" aria-hidden="true">
            <i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" /><i className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="font-mono text-[12px] text-muted">{title}</span>
        </div>
        <SampleLabel>{label}</SampleLabel>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </figure>
  )
}

function Bars({ rows }) {
  return (
    <ul className="space-y-2">
      {rows.map((s) => (
        <li key={s.skill} className="grid grid-cols-[92px_1fr_56px] items-center gap-3 text-[13px]">
          <span className="text-ink-2">{s.skill}</span>
          <span className="h-2.5 rounded-full bg-paper-2"><span className="block h-2.5 rounded-full bg-pitch" style={{ width: `${s.now ?? 0}%` }} /></span>
          <span className="text-right font-mono text-[12px]">{s.now ?? '—'} {s.change != null && <span className={s.change < 0 ? 'text-err' : 'text-ok'}>{s.change > 0 ? '+' : ''}{s.change}</span>}</span>
        </li>
      ))}
    </ul>
  )
}

function Pitch() {
  return (
    <svg viewBox="0 0 320 150" className="w-full rounded-xl" role="img" aria-label="Illustration: a 30 m sprint drill with cones, filmed from the side">
      <rect width="320" height="150" fill="#1f8f4e" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={i * 40} width="20" height="150" fill="#22a559" />)}
      <line x1="30" y1="0" x2="30" y2="150" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      <line x1="290" y1="0" x2="290" y2="150" stroke="#fff" strokeOpacity=".6" strokeWidth="2" />
      {[30, 130, 290].map((x) => <path key={x} d={`M${x - 7} 118 L${x} 100 L${x + 7} 118 Z`} fill="#ff8a3d" />)}
      <circle cx="176" cy="84" r="9" fill="#0c1a13" /><rect x="168" y="94" width="16" height="22" rx="5" fill="#c8f04a" />
      <rect x="160" y="70" width="32" height="54" rx="4" fill="none" stroke="#c8f04a" strokeWidth="2" strokeDasharray="4 3" />
      <text x="196" y="68" fill="#fff" fontSize="11" fontFamily="JetBrains Mono, monospace">tracking · 0.96</text>
      <text x="30" y="138" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace">0 m</text>
      <text x="268" y="138" fill="#fff" fontSize="10" fontFamily="JetBrains Mono, monospace">30 m</text>
    </svg>
  )
}

export function HeroVisual() {
  const sk = squadSkills(players, 'U13')
  return (
    <div className="relative sm:mb-16">
      <Frame title="pitchpath / demo / squad · U13">
        <p className="text-[13px] text-muted">Northfield Youth Academy · U13 · {sk[0].latest}</p>
        <p className="font-display text-xl font-semibold">Average skill scores</p>
        <div className="mt-4"><Bars rows={sk} /></div>
        <p className="mt-4 flex items-center gap-2 rounded-lg bg-err-soft/60 px-3 py-2 text-[13px]"><AlertTriangle size={14} className="shrink-0 text-err" aria-hidden="true" /> First touch dropped since last month: it leads this week’s plan.</p>
      </Frame>
      <div className="card absolute -bottom-20 -left-4 hidden w-56 p-3 sm:block" aria-hidden="true">
        <p className="flex items-center gap-1.5 font-mono text-[11px] text-muted"><Video size={12} /> 30 m sprint · DEMO-P109</p>
        <p className="mt-1 font-display text-2xl font-semibold">{players[8].tests['2026-11'].sprint30.value} s</p>
        <p className="text-[11.5px] text-ok">Measured · linked to clip</p>
      </div>
    </div>
  )
}

export function CaptureVisual() {
  return (
    <Frame title="pitchpath / testing-day / record" label="Illustration">
      <Pitch />
      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-[12px]">
        <div className="rounded-lg border border-line bg-white p-2"><p className="text-muted">10 m</p><p className="font-mono font-medium">2.08 s</p></div>
        <div className="rounded-lg border border-line bg-white p-2"><p className="text-muted">30 m</p><p className="font-mono font-medium">5.12 s</p></div>
        <div className="rounded-lg border border-warn/40 bg-warn-soft/60 p-2"><p className="text-warn">Slalom</p><p className="font-mono font-medium text-warn">check clip</p></div>
      </div>
    </Frame>
  )
}

export function ProgressVisual() {
  const p = players.find((x) => x.id === 'DEMO-P108')
  const months = Object.keys(p.tests).sort()
  const rows = ['Speed', 'Passing', 'First touch'].map((s) => ({ s, v: months.map((m) => skillScores(p, m)[s]) }))
  return (
    <Frame title={`pitchpath / players / ${p.id}`}>
      <p className="font-semibold">{p.id} · {p.ageGroup} · {p.position}</p>
      <table className="mt-3 w-full text-[13px]">
        <thead><tr className="text-left text-[11.5px] text-muted"><th className="pb-1 font-medium">Skill</th>{months.map((m) => <th key={m} className="pb-1 text-right font-medium">{m}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r.s} className="border-t border-line"><td className="py-1.5">{r.s}</td>{r.v.map((v, i) => <td key={i} className="py-1.5 text-right font-mono">{v ?? '—'}</td>)}</tr>)}</tbody>
      </table>
      <p className="mt-3 text-[11.5px] text-muted">Compared only within the academy’s own {p.ageGroup} group.</p>
    </Frame>
  )
}

export function PlannerVisual() {
  const items = plan(players, 'U13')
  return (
    <Frame title="pitchpath / planner / U13">
      <ul className="space-y-2.5">
        {items.map((s) => (
          <li key={s.key} className="rounded-xl border border-line bg-white p-3">
            <p className="font-mono text-[10.5px] uppercase tracking-wider text-coral">Priority {s.priority} · {s.skill}</p>
            <p className="font-semibold">{s.title}</p>
            <p className="text-[12.5px] text-ink-2">{s.why}</p>
          </li>
        ))}
      </ul>
    </Frame>
  )
}

export function ShowcaseVisual() {
  return (
    <Frame title="pitchpath / showcase" label="Roadmap concept">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-forest"><BadgeCheck size={22} aria-hidden="true" /></span>
        <div><p className="font-semibold">Shared profile · DEMO-P101</p><p className="text-[12.5px] text-muted">To: one named club · expires in 14 days</p></div>
      </div>
      <ul className="mt-4 space-y-2 text-[13.5px]">
        <li className="flex items-center gap-2"><Check size={15} className="text-ok" aria-hidden="true" /> Parent or guardian consent</li>
        <li className="flex items-center gap-2"><Check size={15} className="text-ok" aria-hidden="true" /> Academy approval</li>
        <li className="flex items-center gap-2"><Link2 size={15} className="text-forest" aria-hidden="true" /> Each score links to its clip</li>
        <li className="flex items-center gap-2"><Lock size={15} className="text-muted" aria-hidden="true" /> No public listing or ranking</li>
      </ul>
    </Frame>
  )
}

export const featureVisuals = {
  'drill-capture': CaptureVisual,
  'player-progress': ProgressVisual,
  'session-planner': PlannerVisual,
  'verified-showcase': ShowcaseVisual,
}

export { drillScore }
