import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { CalendarCheck, ClipboardList, Info, LayoutDashboard, RotateCcw, ScrollText, Users, X } from 'lucide-react'
import { DemoProvider, useDemo } from '../../lib/demoStore.jsx'
import { academy } from '../../data/demo/players.js'

const links = [
  { to: '/demo', label: 'Squad overview', icon: LayoutDashboard, end: true },
  { to: '/demo/players', label: 'Players', icon: Users },
  { to: '/demo/testing-day', label: 'Testing day', icon: ClipboardList },
  { to: '/demo/planner', label: 'Session Planner', icon: CalendarCheck },
  { to: '/demo/activity', label: 'Activity log', icon: ScrollText },
]

function Shell() {
  const { role, setRole, reset, user } = useDemo()
  const [hint, setHint] = useState(false)
  const [confirm, setConfirm] = useState(false)
  useEffect(() => { try { if (!localStorage.getItem('pitchpath-demo-hint')) setHint(true) } catch { /* ignore */ } }, [])
  const closeHint = () => { setHint(false); try { localStorage.setItem('pitchpath-demo-hint', '1') } catch { /* ignore */ } }

  return (
    <div className="bg-paper-2/50">
      <div className="border-b border-lime/40 bg-ink text-[13.5px] text-card" role="note">
        <div className="container-x flex flex-wrap items-center justify-between gap-2 py-2">
          <p><strong className="text-lime">Live demo · Sample data · Runs in your browser — nothing is sent to a server.</strong> <span className="text-card/75">All players and results are fictional; video measurement is simulated.</span></p>
          <Link to="/contact" className="whitespace-nowrap text-card underline underline-offset-4">Request a pilot for your academy →</Link>
        </div>
      </div>
      <div className="container-x grid grid-cols-[minmax(0,1fr)] gap-6 py-6 lg:grid-cols-[230px_minmax(0,1fr)]">
        <aside className="min-w-0 lg:sticky lg:top-[84px] lg:self-start">
          <div className="card p-3">
            <p className="px-2 pb-1 text-[12px] text-muted">Academy</p>
            <p className="px-2 font-semibold leading-tight">{academy.name}</p>
            <p className="px-2 pb-3 font-mono text-[11px] text-muted">DEMO · fictional academy</p>
            <nav aria-label="Demo" className="flex gap-1 overflow-x-auto lg:flex-col">
              {links.map(({ to, label, icon: I, end }) => (
                <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex shrink-0 items-center gap-2.5 rounded-lg px-2.5 py-2 text-[14px] ${isActive ? 'bg-ink text-card' : 'text-ink-2 hover:bg-paper-2'}`}>
                  <I size={16} aria-hidden="true" /> {label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div className="card mt-3 p-4 text-[13.5px]">
            <label htmlFor="demo-role" className="font-medium">Acting as</label>
            <select id="demo-role" className="input mt-1.5 !py-1.5 text-[14px]" value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="coach">Coach: record and correct</option>
              <option value="director">Academy director: also consent</option>
              <option value="parent">Parent: view only</option>
            </select>
            <p className="mt-2 text-[12px] text-muted">{user.name}. Roles are simulated in the demo; production enforces them on the server.</p>
            <p className="mt-3 text-[12px] text-muted">Your changes are stored only in this browser.</p>
            {confirm ? (
              <div className="mt-2 flex gap-2">
                <button type="button" className="rounded-lg bg-err px-2.5 py-1.5 text-[12.5px] text-white" onClick={() => { reset(); setConfirm(false) }}>Yes, reset</button>
                <button type="button" className="rounded-lg border border-line px-2.5 py-1.5 text-[12.5px]" onClick={() => setConfirm(false)}>Cancel</button>
              </div>
            ) : (
              <button type="button" className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[12.5px] hover:border-ink/40" onClick={() => setConfirm(true)}>
                <RotateCcw size={13} aria-hidden="true" /> Reset demo data
              </button>
            )}
          </div>
        </aside>
        <div className="min-w-0">
          {hint && (
            <div className="mb-4 flex gap-3 rounded-2xl border border-info/30 bg-info-soft p-4 text-[14px]" role="status">
              <Info size={18} className="mt-0.5 shrink-0 text-info" aria-hidden="true" />
              <div className="flex-1">
                <p className="font-semibold">Try this in two minutes:</p>
                <ol className="mt-1 list-decimal space-y-0.5 pl-5 text-ink-2">
                  <li>Open <Link className="link" to="/demo/players/DEMO-P107">DEMO-P107</Link>, review the flagged 30 m sprint and change a result. Scores recalculate.</li>
                  <li>Open the <Link className="link" to="/demo/planner">Session Planner</Link>: U13 first touch dropped, so it leads the plan.</li>
                  <li>Run a <Link className="link" to="/demo/testing-day">testing day</Link> and watch profiles and the plan update.</li>
                </ol>
              </div>
              <button type="button" onClick={closeHint} aria-label="Dismiss tips" className="self-start rounded p-1 hover:bg-white/60"><X size={16} /></button>
            </div>
          )}
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default function DemoLayout() {
  return <DemoProvider><Shell /></DemoProvider>
}

export function DemoTitle({ title, children, right }) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-wider text-coral">Demo · Sample data</p>
        <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">{title}</h1>
        {children && <p className="mt-1 text-[14.5px] text-ink-2">{children}</p>}
      </div>
      {right}
    </div>
  )
}
