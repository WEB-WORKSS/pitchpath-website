import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { NEXT_MONTH, demoUsers, drills, players as seed } from '../data/demo/players.js'

// Everything the visitor changes is kept in this browser only (localStorage).
const KEY = 'pitchpath-demo-v1'
const Ctx = createContext(null)
const clone = (x) => JSON.parse(JSON.stringify(x))
const fresh = () => ({ players: clone(seed), notes: {}, sessions: {}, activity: [], role: 'coach' })

export function DemoProvider({ children }) {
  const [state, setState] = useState(fresh)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null')
      if (s && Array.isArray(s.players)) setState({ ...fresh(), ...s })
    } catch { /* ignore */ }
    setLoaded(true)
  }, [])
  useEffect(() => {
    if (!loaded) return
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
  }, [state, loaded])

  const can = useMemo(() => ({ edit: state.role !== 'parent', consent: state.role === 'director' }), [state.role])
  const log = (s, detail, player) => [{ at: new Date().toISOString(), user: demoUsers[s.role].name, player, detail }, ...s.activity].slice(0, 300)

  const mutate = useCallback((fn) => setState((s) => {
    const next = { ...s, players: clone(s.players) }
    const res = fn(next)
    return res === false ? s : next
  }), [])

  const setResult = useCallback((id, month, dk, raw) => mutate((s) => {
    if (s.role === 'parent') return false
    const p = s.players.find((x) => x.id === id)
    if (!p?.parentConsent) return false
    const r = p.tests[month][dk]
    const before = r.value
    if (raw === '' || raw == null) Object.assign(r, { value: null, status: 'unavailable', reason: 'Result cleared by coach; re-record needed.' })
    else {
      const v = Number(raw)
      if (!Number.isFinite(v) || v < 0 || (drills[dk].max && v > drills[dk].max)) return false
      Object.assign(r, { value: v, status: 'measured', reason: undefined, corrected: true })
    }
    s.activity = log(s, `${drills[dk].name} (${month}): ${before ?? 'unavailable'} → ${r.value ?? 'unavailable'}`, id)
  }), [mutate])

  const confirmFlag = useCallback((id, month, dk) => mutate((s) => {
    if (s.role === 'parent') return false
    const r = s.players.find((x) => x.id === id).tests[month][dk]
    if (r.status !== 'flagged') return false
    Object.assign(r, { status: 'measured', reason: undefined, confirmed: true })
    s.activity = log(s, `Confirmed flagged ${drills[dk].name} result (${month}) after reviewing the clip`, id)
  }), [mutate])

  const runTestingDay = useCallback((ageGroup) => mutate((s) => {
    if (s.role === 'parent') return false
    let n = 0
    for (const p of s.players) {
      if (p.ageGroup !== ageGroup || p.tests[NEXT_MONTH]) continue
      p.tests[NEXT_MONTH] = {}
      for (const dk of Object.keys(drills)) {
        p.tests[NEXT_MONTH][dk] = p.parentConsent
          ? { ...p.preset[dk], ...(p.preset[dk].status === 'flagged' ? { reason: 'Low confidence in simulated measurement; check the clip.' } : {}) }
          : { value: null, status: 'no-consent' }
      }
      n++
    }
    if (!n) return false
    s.activity = log(s, `Ran simulated ${ageGroup} testing day for ${NEXT_MONTH} (${n} players, pre-set sample results)`, ageGroup)
  }), [mutate])

  const setConsent = useCallback((id, field, value) => mutate((s) => {
    if (s.role !== 'director') return false
    const p = s.players.find((x) => x.id === id)
    p[field] = value
    s.activity = log(s, `${field === 'parentConsent' ? 'Parent consent' : 'Academy sharing approval'} set to ${value ? 'yes' : 'no'} (simulated)`, id)
  }), [mutate])

  const setSession = useCallback((key, status, text) => setState((s) => ({
    ...s,
    sessions: { ...s.sessions, [key]: { status, text } },
    activity: log(s, `Session plan ${key}: ${status}`, key.split('-')[0]),
  })), [])

  const setNote = useCallback((id, text) => setState((s) => ({ ...s, notes: { ...s.notes, [id]: text } })), [])
  const setRole = useCallback((role) => setState((s) => ({ ...s, role })), [])
  const reset = useCallback(() => { try { localStorage.removeItem(KEY) } catch { /* ignore */ } setState(fresh()) }, [])

  const value = { ...state, user: demoUsers[state.role], can, loaded, setResult, confirmFlag, runTestingDay, setConsent, setSession, setNote, setRole, reset }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useDemo = () => useContext(Ctx)
