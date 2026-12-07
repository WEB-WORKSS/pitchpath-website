import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { AlertTriangle, ArrowLeft, Check, CheckCircle2, Lock, Play, Search, ShieldAlert, X } from 'lucide-react'
import { useDemo } from '../../lib/demoStore.jsx'
import { AGE_GROUPS, NEXT_MONTH, POSITIONS, SKILLS, drills } from '../../data/demo/players.js'
import { ageGroupMedians, drillScore, fmt, issues, monthsOf, plan, skillScores, squadSkills } from '../../lib/scoring.js'
import { Chip } from '../../components/ui/Chip.jsx'
import { DemoTitle } from './DemoLayout.jsx'

const mLabel = (m) => new Date(m + '-01T00:00:00Z').toLocaleString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })
const Score = ({ v, className = '' }) => (v == null ? <span className={`text-[12.5px] text-warn ${className}`}>unavailable</span> : <span className={`font-display font-semibold ${className}`}>{v}</span>)

export function DemoOverview() {
  const { players } = useDemo()
  const flagged = issues(players)
  return (
    <>
      <DemoTitle title="Squad overview">Average skill scores (0–100 against demo reference values) for each age group in the latest testing month, with the change since the previous month.</DemoTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {AGE_GROUPS.map((ag) => {
          const sk = squadSkills(players, ag)
          const n = players.filter((p) => p.ageGroup === ag).length
          return (
            <section key={ag} className="card p-5" aria-labelledby={`ag-${ag}`}>
              <div className="flex items-center justify-between">
                <h2 id={`ag-${ag}`} className="text-lg font-semibold">{ag} <span className="text-[13px] font-normal text-muted">· {n} players · {mLabel(sk[0].latest)}</span></h2>
                <Link to={`/demo/players?age=${ag}`} className="link text-[13px]">Players →</Link>
              </div>
              <ul className="mt-3 space-y-2">
                {sk.map((s) => (
                  <li key={s.skill} className="grid grid-cols-[100px_1fr_70px] items-center gap-3 text-[13.5px]">
                    <span className="text-ink-2">{s.skill}</span>
                    <span className="h-2.5 rounded-full bg-paper-2"><span className="block h-2.5 rounded-full bg-pitch" style={{ width: `${s.now ?? 0}%` }} /></span>
                    <span className="text-right font-mono text-[12.5px]">{s.now ?? '—'} {s.change != null && <span className={s.change < 0 ? 'text-err' : 'text-ok'}>{s.change > 0 ? '+' : ''}{s.change}</span>}</span>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <section className="card mt-6 p-5" aria-labelledby="needs">
        <h2 id="needs" className="text-lg font-semibold">Needs the coach ({flagged.length})</h2>
        <p className="text-[13.5px] text-muted">Low-confidence clips and drills that couldn’t be measured. These are left out of scores until resolved.</p>
        <ul className="mt-3 divide-y divide-line">
          {flagged.map((f) => (
            <li key={f.player.id + f.drill} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-[14px]">
              <span><Link className="link font-mono" to={`/demo/players/${f.player.id}`}>{f.player.id}</Link> · {f.player.name} · {drills[f.drill].name}</span>
              <Chip tone={f.r.status === 'flagged' ? 'warn' : 'err'}>{f.r.status === 'flagged' ? 'Check clip' : 'Re-record'}</Chip>
            </li>
          ))}
          {!flagged.length && <li className="py-3 text-ink-2">Nothing waiting. Every latest result is measured or confirmed.</li>}
        </ul>
      </section>
    </>
  )
}

export function DemoPlayers() {
  const { players } = useDemo()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || '', age = params.get('age') || '', pos = params.get('pos') || ''
  const upd = (k, v) => { const p = new URLSearchParams(params); v ? p.set(k, v) : p.delete(k); setParams(p, { replace: true }) }
  const rows = players.filter((p) => (!age || p.ageGroup === age) && (!pos || p.position === pos) && (!q || `${p.id} ${p.name}`.toLowerCase().includes(q.toLowerCase())))
  return (
    <>
      <DemoTitle title="Players">24 fictional players. Open a profile to see results, trends and the age-group comparison.</DemoTitle>
      <div className="card mb-4 grid gap-3 p-3 sm:grid-cols-3">
        <label className="relative"><span className="sr-only">Search players</span><Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" aria-hidden="true" /><input className="input !pl-9" placeholder="Search ID or name" value={q} onChange={(e) => upd('q', e.target.value)} /></label>
        <label><span className="sr-only">Age group</span><select className="input" value={age} onChange={(e) => upd('age', e.target.value)}><option value="">All age groups</option>{AGE_GROUPS.map((a) => <option key={a}>{a}</option>)}</select></label>
        <label><span className="sr-only">Position</span><select className="input" value={pos} onChange={(e) => upd('pos', e.target.value)}><option value="">All positions</option>{POSITIONS.map((a) => <option key={a}>{a}</option>)}</select></label>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[700px] text-[14px]">
          <thead><tr className="border-b border-line bg-paper-2/60 text-left text-[12.5px] text-muted"><th className="px-4 py-3 font-medium">Player</th><th className="px-4 py-3 font-medium">Group</th><th className="px-4 py-3 font-medium">Position</th>{SKILLS.map((s) => <th key={s} className="px-3 py-3 text-center font-medium">{s}</th>)}</tr></thead>
          <tbody>
            {rows.map((p) => {
              const m = monthsOf(p).at(-1)
              const sc = skillScores(p, m)
              return (
                <tr key={p.id} className="border-b border-line last:border-0 hover:bg-paper/60">
                  <td className="px-4 py-3"><Link to={`/demo/players/${p.id}`} className="font-mono font-medium text-pitch-2 hover:underline">{p.id}</Link><span className="block text-[12.5px] text-muted">{p.name}</span></td>
                  <td className="px-4 py-3">{p.ageGroup}</td>
                  <td className="px-4 py-3 text-ink-2">{p.position}</td>
                  {p.parentConsent ? SKILLS.map((s) => <td key={s} className="px-3 py-3 text-center"><Score v={sc[s]} /></td>) : <td colSpan={5} className="px-3 py-3 text-center text-[12.5px] text-muted"><Lock size={12} className="mr-1 inline" aria-hidden="true" />No parent consent recorded: no drills recorded</td>}
                </tr>
              )
            })}
          </tbody>
        </table>
        {!rows.length && <p className="p-8 text-center text-ink-2">No players match. <Link className="link" to="/demo/players">Clear filters</Link></p>}
      </div>
      <p className="mt-2 text-[12.5px] text-muted">Scores are only visible inside the academy. Pitchpath has no public rankings.</p>
    </>
  )
}

function Spark({ points }) {
  const vals = points.map((p) => p.v)
  const ok = vals.filter((v) => v != null)
  if (ok.length < 2) return <span className="text-[12px] text-muted">not enough results</span>
  const w = 120, h = 32
  const xs = (i) => (i / (points.length - 1)) * (w - 8) + 4
  const ys = (v) => h - 4 - (v / 100) * (h - 8)
  const segs = points.map((p, i) => (p.v == null ? null : `${xs(i)},${ys(p.v)}`)).filter(Boolean).join(' ')
  return (
    <svg width={w} height={h} role="img" aria-label={`Trend: ${vals.map((v) => v ?? 'unavailable').join(', ')}`}>
      <polyline points={segs} fill="none" stroke="var(--color-pitch)" strokeWidth="2" strokeLinejoin="round" />
      {points.map((p, i) => p.v != null && <circle key={i} cx={xs(i)} cy={ys(p.v)} r="2.5" fill="var(--color-pitch)" />)}
    </svg>
  )
}

function ResultInput({ p, month, dk, disabled }) {
  const { setResult } = useDemo()
  const r = p.tests[month][dk]
  const [v, setV] = useState(Number.isFinite(r.value) ? String(r.value) : '')
  useEffect(() => setV(Number.isFinite(r.value) ? String(r.value) : ''), [r.value])
  const commit = () => { if (v !== (Number.isFinite(r.value) ? String(r.value) : '')) setResult(p.id, month, dk, v.trim()) }
  return <input aria-label={`${drills[dk].name} result for ${mLabel(month)}`} className="input !w-24 !py-1 font-mono text-[13px]" inputMode="decimal" value={v} disabled={disabled} placeholder="unavailable" onChange={(e) => setV(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()} />
}

export function DemoPlayer() {
  const { id } = useParams()
  const { players, can, confirmFlag, notes, setNote, setConsent } = useDemo()
  const p = players.find((x) => x.id === id)
  if (!p) return <div className="card p-10 text-center"><h1 className="text-2xl font-semibold">Player not found</h1><p className="mt-2 text-ink-2">Sample players run from DEMO-P101 to DEMO-P124.</p><Link className="link mt-4 inline-block" to="/demo/players">All players</Link></div>
  const months = monthsOf(p)
  const latest = months.at(-1), prev = months.at(-2)
  const now = skillScores(p, latest), before = prev ? skillScores(p, prev) : {}
  const med = ageGroupMedians(players, p.ageGroup, latest)
  const showcaseOk = p.parentConsent && p.academyShare

  return (
    <>
      <Link to="/demo/players" className="mb-3 inline-flex items-center gap-1 text-[14px] text-ink-2 hover:text-ink"><ArrowLeft size={15} /> All players</Link>
      <DemoTitle title={`${p.id} · ${p.name}`} right={<Chip tone={p.parentConsent ? 'ok' : 'err'}>{p.parentConsent ? 'Parent consent recorded' : 'No parent consent'}</Chip>}>{p.ageGroup} · {p.position} · fictional player</DemoTitle>

      {!p.parentConsent && <p className="mb-4 flex items-center gap-2 rounded-xl border border-err/30 bg-err-soft/50 p-3 text-[14px]"><Lock size={15} aria-hidden="true" /> No drills can be recorded for this player until a parent or guardian’s consent is recorded. {can.consent ? 'You can record it below (simulated).' : 'An academy director can record it.'}</p>}

      <section className="card p-5" aria-labelledby="skills">
        <h2 id="skills" className="text-[15px] font-semibold">Skill scores · {mLabel(latest)}</h2>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {SKILLS.map((s) => {
            const ch = now[s] != null && before[s] != null ? now[s] - before[s] : null
            return (
              <div key={s} className="rounded-xl border border-line bg-white p-3">
                <p className="text-[12px] text-muted">{s}</p>
                <p className="mt-1 text-2xl"><Score v={now[s]} /> {ch != null && <span className={`text-[12px] ${ch < 0 ? 'text-err' : 'text-ok'}`}>{ch > 0 ? '+' : ''}{ch}</span>}</p>
                <p className="mt-1 text-[11.5px] text-muted">{p.ageGroup} median: {med[s] ?? '—'}{now[s] != null && med[s] != null ? (now[s] >= med[s] ? ' · at or above' : ' · below') : ''}</p>
              </div>
            )
          })}
        </div>
        <p className="mt-3 text-[11.5px] text-muted">0–100 against demo reference values for {p.ageGroup}, compared only within this academy’s {p.ageGroup} group. Not a talent rating.</p>
      </section>

      <section className="card mt-5 overflow-x-auto p-5" aria-labelledby="drills">
        <h2 id="drills" className="text-[15px] font-semibold">Drill results</h2>
        <table className="mt-3 w-full min-w-[720px] text-[13.5px]">
          <thead><tr className="text-left text-[12px] text-muted"><th className="pb-2 font-medium">Drill</th>{months.map((m) => <th key={m} className="pb-2 font-medium">{mLabel(m)}{m === latest ? ' (edit)' : ''}</th>)}<th className="pb-2 font-medium">Trend</th></tr></thead>
          <tbody>
            {Object.keys(drills).map((dk) => (
              <tr key={dk} className="border-t border-line align-top">
                <td className="py-2.5 pr-2"><p className="font-medium">{drills[dk].name}</p><p className="text-[11.5px] text-muted">{drills[dk].unit}{drills[dk].lowerBetter ? ' · lower is better' : ''}</p></td>
                {months.map((m) => {
                  const r = p.tests[m][dk]
                  return (
                    <td key={m} className="py-2.5 pr-3">
                      {m === latest && p.parentConsent ? <ResultInput p={p} month={m} dk={dk} disabled={!can.edit} /> : <span className={`font-mono ${Number.isFinite(r.value) ? '' : 'text-warn'}`}>{fmt(dk, r)}</span>}
                      {r.status === 'flagged' && (
                        <div className="mt-1 max-w-[220px] text-[11.5px] text-warn"><AlertTriangle size={11} className="mr-1 inline" aria-hidden="true" />Flagged: {r.reason} Not counted.
                          {can.edit && <button type="button" className="ml-1 font-medium text-pitch-2 underline" onClick={() => confirmFlag(p.id, m, dk)}>Confirm after review</button>}
                        </div>
                      )}
                      {r.status === 'unavailable' && <p className="mt-1 max-w-[220px] text-[11.5px] text-warn">{r.reason}</p>}
                      {r.corrected && <p className="mt-1 text-[11px] text-muted">corrected by coach</p>}
                    </td>
                  )
                })}
                <td className="py-2.5"><Spark points={months.map((m) => ({ v: drillScore(dk, p.ageGroup, p.tests[m][dk]) }))} /></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-2 text-[11.5px] text-muted">Leave a result empty to mark it unavailable. Pitchpath never estimates a missing result.</p>
      </section>

      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <section className="card p-5">
          <label htmlFor="note" className="text-[15px] font-semibold">Coach notes</label>
          <textarea id="note" rows={4} className="input mt-2 text-[14px]" disabled={!can.edit} placeholder="e.g. Working on weaker-foot first touch" value={notes[p.id] || ''} onChange={(e) => setNote(p.id, e.target.value)} maxLength={500} />
          <p className="mt-1 text-[11.5px] text-muted">Saved in this browser only.</p>
        </section>
        <section className="card p-5" aria-labelledby="showcase">
          <h2 id="showcase" className="text-[15px] font-semibold">Verified Showcase <Chip tone="neutral" className="ml-1">Roadmap</Chip></h2>
          <p className="mt-1 text-[13.5px] text-ink-2">A profile can only be shared when both of these are recorded:</p>
          <ul className="mt-3 space-y-2 text-[14px]">
            {[['parentConsent', 'Parent or guardian consent'], ['academyShare', 'Academy approval to share']].map(([k, l]) => (
              <li key={k} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">{p[k] ? <Check size={16} className="text-ok" /> : <X size={16} className="text-err" />}{l}</span>
                {can.consent && <button type="button" className="rounded-lg border border-line px-2 py-1 text-[12px] hover:border-ink/40" onClick={() => setConsent(p.id, k, !p[k])}>{p[k] ? 'Withdraw' : 'Record'} (simulated)</button>}
              </li>
            ))}
          </ul>
          <p className={`mt-4 flex items-start gap-2 rounded-lg p-3 text-[13px] ${showcaseOk ? 'bg-ok-soft text-ok' : 'bg-paper-2 text-ink-2'}`}>
            {showcaseOk ? <CheckCircle2 size={16} className="mt-0.5 shrink-0" /> : <ShieldAlert size={16} className="mt-0.5 shrink-0" />}
            {showcaseOk ? 'Sharing would be allowed: to one named club or scout, by a private link that expires. Link creation is not part of the demo.' : 'Sharing is blocked until both consents are recorded.'}
          </p>
          {!can.consent && <p className="mt-2 text-[11.5px] text-muted">Switch to Academy director to change consent.</p>}
        </section>
      </div>
    </>
  )
}

export function DemoTestingDay() {
  const { players, runTestingDay, can } = useDemo()
  const [ag, setAg] = useState('U13')
  const group = players.filter((p) => p.ageGroup === ag)
  const done = group.some((p) => p.tests[NEXT_MONTH])
  const [busy, setBusy] = useState(false)
  const run = () => { setBusy(true); setTimeout(() => { runTestingDay(ag); setBusy(false) }, 900) }
  return (
    <>
      <DemoTitle title="Testing day">Simulates a monthly testing day for one age group. Video measurement is simulated with pre-set sample results; no video is recorded or uploaded.</DemoTitle>
      <div className="card p-5">
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-[13.5px] font-medium">Age group<select className="input mt-1 !w-40" value={ag} onChange={(e) => setAg(e.target.value)}>{AGE_GROUPS.map((a) => <option key={a}>{a}</option>)}</select></label>
          <button type="button" disabled={done || busy || !can.edit} onClick={run} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-card disabled:opacity-50">
            <Play size={15} aria-hidden="true" /> {busy ? 'Measuring clips…' : done ? `${mLabel(NEXT_MONTH)} already recorded` : `Run ${mLabel(NEXT_MONTH)} testing day`}
          </button>
        </div>
        {!can.edit && <p className="mt-2 text-[13px] text-muted">Parents can’t run testing days. Switch role to Coach.</p>}
        <ol className="mt-5 grid gap-3 text-[14px] sm:grid-cols-3">
          <li className="rounded-xl border border-line bg-white p-3"><strong>1. Set up.</strong> 4 cones per the layout guide; phone on a tripod or water bottle.</li>
          <li className="rounded-xl border border-line bg-white p-3"><strong>2. Record.</strong> Tap a player, record each of the 6 drills.</li>
          <li className="rounded-xl border border-line bg-white p-3"><strong>3. Measure.</strong> Results appear; low-confidence clips are flagged for review.</li>
        </ol>
      </div>
      <div className="card mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-[13.5px]">
          <thead><tr className="border-b border-line bg-paper-2/60 text-left text-[12px] text-muted"><th className="px-4 py-3 font-medium">Player</th>{Object.values(drills).map((d) => <th key={d.name} className="px-3 py-3 font-medium">{d.name}</th>)}</tr></thead>
          <tbody>
            {group.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="px-4 py-2.5"><Link className="link font-mono" to={`/demo/players/${p.id}`}>{p.id}</Link></td>
                {Object.keys(drills).map((dk) => {
                  const r = p.tests[NEXT_MONTH]?.[dk]
                  return <td key={dk} className="px-3 py-2.5 font-mono">{!r ? <span className="text-muted">—</span> : <span className={r.status === 'flagged' ? 'text-warn' : r.status === 'no-consent' ? 'text-muted' : ''}>{fmt(dk, r)}{r.status === 'flagged' ? ' ⚑' : ''}</span>}</td>
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-[12.5px] text-muted">⚑ = flagged low confidence, not counted until the coach confirms it. Players without parent consent are not recorded.</p>
    </>
  )
}

export function DemoPlanner() {
  const { players, sessions, setSession, can } = useDemo()
  const [ag, setAg] = useState('U13')
  const items = plan(players, ag)
  const [editing, setEditing] = useState(null)
  const [text, setText] = useState('')
  return (
    <>
      <DemoTitle title="Session Planner" right={<label className="text-[13.5px]"><span className="sr-only">Age group</span><select className="input !w-36" value={ag} onChange={(e) => setAg(e.target.value)}>{AGE_GROUPS.map((a) => <option key={a}>{a}</option>)}</select></label>}>
        Demo planner · rules on sample data. Suggestions target the squad’s weakest measured skills and change when results change. In production, Pitchpath plans to draft these with a model on Amazon Bedrock, from measured scores only.
      </DemoTitle>
      <div className="space-y-4">
        {items.map((s) => {
          const st = sessions[s.key]
          return (
            <article key={s.key} className={`card p-5 ${st?.status === 'ignored' ? 'opacity-60' : ''}`}>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-coral">Priority {s.priority} · {s.skill}</p>
                  <h2 className="mt-1 text-xl font-semibold">{s.title}</h2>
                </div>
                {st && <Chip tone={st.status === 'accepted' ? 'ok' : st.status === 'edited' ? 'info' : 'neutral'}>{st.status}</Chip>}
              </div>
              <p className="mt-2 text-[14.5px]"><strong>Why:</strong> {s.why} <span className="text-muted">({s.based})</span></p>
              {editing === s.key ? (
                <div className="mt-3">
                  <label htmlFor={`e-${s.key}`} className="sr-only">Edit session</label>
                  <textarea id={`e-${s.key}`} rows={4} className="input text-[14px]" value={text} onChange={(e) => setText(e.target.value)} />
                  <div className="mt-2 flex gap-2"><button type="button" className="rounded-full bg-ink px-4 py-1.5 text-[13px] text-card" onClick={() => { setSession(s.key, 'edited', text); setEditing(null) }}>Save</button><button type="button" className="rounded-full border border-line px-4 py-1.5 text-[13px]" onClick={() => setEditing(null)}>Cancel</button></div>
                </div>
              ) : st?.status === 'edited' ? (
                <p className="mt-3 whitespace-pre-line rounded-xl bg-paper-2/60 p-3 text-[14px]">{st.text}</p>
              ) : (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-[14.5px] text-ink-2">{s.drills.map((d) => <li key={d}>{d}</li>)}</ul>
              )}
              {can.edit && editing !== s.key && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button type="button" className="rounded-full bg-pitch px-4 py-1.5 text-[13px] font-medium text-ink" onClick={() => setSession(s.key, 'accepted')}>Accept</button>
                  <button type="button" className="rounded-full border border-line px-4 py-1.5 text-[13px]" onClick={() => { setEditing(s.key); setText(st?.text || s.drills.join('\n')) }}>Edit</button>
                  <button type="button" className="rounded-full border border-line px-4 py-1.5 text-[13px]" onClick={() => setSession(s.key, 'ignored')}>Ignore</button>
                </div>
              )}
            </article>
          )
        })}
        {!items.length && <p className="card p-8 text-center text-ink-2">No measured results for {ag} yet, so there is nothing to plan from.</p>}
      </div>
    </>
  )
}

export function DemoActivity() {
  const { activity } = useDemo()
  return (
    <>
      <DemoTitle title="Activity log">Every correction, confirmation, consent change and plan decision you make, newest first. Stored only in this browser.</DemoTitle>
      <div className="card overflow-x-auto">
        {!activity.length ? <p className="p-8 text-center text-ink-2">No activity yet. <Link className="link" to="/demo/players/DEMO-P107">Review a flagged result</Link> to start.</p> : (
          <table className="w-full min-w-[600px] text-[13.5px]">
            <thead><tr className="border-b border-line bg-paper-2/60 text-left text-[12.5px] text-muted"><th className="px-4 py-3 font-medium">When</th><th className="px-4 py-3 font-medium">Who</th><th className="px-4 py-3 font-medium">Player / group</th><th className="px-4 py-3 font-medium">Detail</th></tr></thead>
            <tbody>{activity.map((a, i) => <tr key={i} className="border-b border-line last:border-0"><td className="px-4 py-2.5 font-mono text-[12px]">{new Date(a.at).toLocaleString('en-GB')}</td><td className="px-4 py-2.5">{a.user}</td><td className="px-4 py-2.5">{a.player?.startsWith('DEMO') ? <Link className="link font-mono" to={`/demo/players/${a.player}`}>{a.player}</Link> : a.player}</td><td className="px-4 py-2.5 text-ink-2">{a.detail}</td></tr>)}</tbody>
          </table>
        )}
      </div>
    </>
  )
}
