// Runs the demo's scoring logic in Node against the sample data and checks
// that changing inputs changes the results. Usage: npm test
import assert from 'node:assert/strict'
import { players, drills, NEXT_MONTH } from '../src/data/demo/players.js'
import { drillScore, issues, plan, skillScores, squadSkills } from '../src/lib/scoring.js'

const clone = (x) => JSON.parse(JSON.stringify(x))
let passed = 0
const t = (name, fn) => { fn(); passed++; console.log('✓', name) }

t('24 fictional players with DEMO- ids, 3 without consent', () => {
  assert.equal(players.length, 24)
  assert.ok(players.every((p) => p.id.startsWith('DEMO-P')))
  assert.equal(players.filter((p) => !p.parentConsent).length, 3)
})

t('players without consent have no recorded results and no scores', () => {
  const p = players.find((x) => !x.parentConsent)
  assert.ok(Object.values(p.tests['2026-11']).every((r) => r.status === 'no-consent' && r.value == null))
  assert.ok(Object.values(skillScores(p, '2026-11')).every((v) => v == null))
})

t('drill scores: faster sprint scores higher; clamped to 0–100', () => {
  const a = drillScore('sprint10', 'U13', { value: 2.0, status: 'measured' })
  const b = drillScore('sprint10', 'U13', { value: 2.3, status: 'measured' })
  assert.ok(a > b)
  assert.equal(drillScore('sprint10', 'U13', { value: 1.0, status: 'measured' }), 100)
  assert.equal(drillScore('sprint10', 'U13', { value: 9, status: 'measured' }), 0)
})

t('flagged and unavailable results are never scored or estimated', () => {
  assert.equal(drillScore('sprint30', 'U11', { value: 5.5, status: 'flagged' }), null)
  const p = players.find((x) => x.id === 'DEMO-P107')
  assert.equal(skillScores(p, '2026-11').Speed, null)
  const q = players.find((x) => x.id === 'DEMO-P103')
  assert.equal(skillScores(q, '2026-11').Dribbling, null)
})

t('issues lists the 5 flagged/unavailable latest results', () => {
  assert.equal(issues(players).length, 5)
})

t('U13 plan leads with first touch because it dropped', () => {
  const s = plan(players, 'U13')
  assert.equal(s[0].skill, 'First touch')
  assert.match(s[0].why, /down \d+ from last month/)
})

t('confirming a flag restores the score', () => {
  const all = clone(players)
  const p = all.find((x) => x.id === 'DEMO-P107')
  p.tests['2026-11'].sprint30.status = 'measured'
  assert.notEqual(skillScores(p, '2026-11').Speed, null)
})

t('correcting results changes squad average', () => {
  const all = clone(players)
  const before = squadSkills(all, 'U15').find((s) => s.skill === 'Passing').now
  for (const p of all.filter((x) => x.ageGroup === 'U15' && x.parentConsent)) p.tests['2026-11'].passing = { value: 10, status: 'measured' }
  const after = squadSkills(all, 'U15').find((s) => s.skill === 'Passing').now
  assert.ok(after > before)
  assert.equal(after, 100)
})

t('simulated testing day adds a new month and the plan follows it', () => {
  const all = clone(players)
  for (const p of all.filter((x) => x.ageGroup === 'U13')) {
    p.tests[NEXT_MONTH] = {}
    for (const dk of Object.keys(drills)) p.tests[NEXT_MONTH][dk] = p.parentConsent ? p.preset[dk] : { value: null, status: 'no-consent' }
  }
  const s = plan(all, 'U13')
  assert.ok(s.length > 0)
  assert.ok(s.every((x) => x.key.endsWith(NEXT_MONTH)))
})

console.log(`\n${passed} tests passed`)
