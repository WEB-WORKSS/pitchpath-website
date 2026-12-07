// FICTIONAL SAMPLE DATA for the /demo page. No real academy, child or result.
// "Video measurement" is simulated: results are pre-set sample values.

export const academy = { name: 'Northfield Youth Academy', city: 'Lagos (fictional)' }
export const MONTHS = ['2026-09', '2026-10', '2026-11']
export const NEXT_MONTH = '2026-12'
export const AGE_GROUPS = ['U11', 'U13', 'U15', 'U17']
export const POSITIONS = ['Goalkeeper', 'Defender', 'Midfielder', 'Winger', 'Striker']

// Demo reference values per age group: [score 0 at, score 100 at]. Not official standards.
export const drills = {
  sprint10: { name: '10 m sprint', unit: 's', lowerBetter: true, skill: 'Speed', ref: { U11: [2.6, 2.1], U13: [2.4, 1.95], U15: [2.2, 1.85], U17: [2.1, 1.75] }, step: 0.01 },
  sprint30: { name: '30 m sprint', unit: 's', lowerBetter: true, skill: 'Speed', ref: { U11: [6.4, 5.2], U13: [5.9, 4.8], U15: [5.4, 4.5], U17: [5.1, 4.2] }, step: 0.01 },
  slalom: { name: 'Slalom dribble', unit: 's', lowerBetter: true, skill: 'Dribbling', ref: { U11: [16, 11], U13: [14.5, 10], U15: [13, 9], U17: [12, 8.5] }, step: 0.1 },
  passing: { name: 'Passing at a target', unit: '/10 on target', lowerBetter: false, skill: 'Passing', ref: { U11: [2, 9], U13: [2, 9], U15: [2, 9], U17: [2, 9] }, step: 1, max: 10 },
  juggling: { name: 'Juggling', unit: 'touches', lowerBetter: false, skill: 'Ball control', ref: { U11: [5, 40], U13: [8, 60], U15: [10, 80], U17: [15, 100] }, step: 1 },
  firstTouch: { name: 'First touch', unit: '/10 controlled', lowerBetter: false, skill: 'First touch', ref: { U11: [3, 9], U13: [3, 9], U15: [3, 9], U17: [3, 9] }, step: 1, max: 10 },
}
export const SKILLS = ['Speed', 'Dribbling', 'Passing', 'Ball control', 'First touch']

const names = ['Tobi A.', 'Chinedu O.', 'Ayo B.', 'Musa K.', 'Emeka N.', 'Femi L.', 'Kunle S.', 'Ifeanyi U.', 'Sani D.', 'Bayo T.', 'Uche M.', 'Dayo R.',
  'Yusuf G.', 'Obinna E.', 'Seun F.', 'Ahmed I.', 'Kelechi P.', 'Wale J.', 'Nnamdi C.', 'Ibrahim H.', 'Tunde W.', 'Chidi V.', 'Gbenga Y.', 'Ola Z.']

// Small seeded PRNG so the dataset is identical on every load.
function rng(seed) {
  let s = seed
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646
}

function value(drillKey, ag, level, monthIdx, r, tweak = 0) {
  const d = drills[drillKey]
  const [zero, hundred] = d.ref[ag]
  const score = Math.min(98, Math.max(5, level + monthIdx * 3 + (r() - 0.5) * 14 + tweak))
  let v = zero + ((hundred - zero) * score) / 100
  if (d.step >= 1) v = Math.round(v)
  else v = Math.round(v / d.step) * d.step
  if (d.max) v = Math.min(d.max, Math.max(0, v))
  return Number(v.toFixed(2))
}

function build() {
  const r = rng(20261130)
  const players = []
  names.forEach((name, i) => {
    const ag = AGE_GROUPS[Math.floor(i / 6)]
    const id = `DEMO-P${101 + i}`
    const position = POSITIONS[(i * 3) % POSITIONS.length]
    const level = 30 + Math.round(r() * 40)
    const parentConsent = ![4, 13, 22].includes(i)
    const tests = {}
    for (const [mi, m] of MONTHS.entries()) {
      tests[m] = {}
      for (const dk of Object.keys(drills)) {
        if (!parentConsent) { tests[m][dk] = { value: null, status: 'no-consent' }; continue }
        // U13 first touch dips in November so the planner has something real to react to.
        const tweak = ag === 'U13' && dk === 'firstTouch' ? (mi === 2 ? -22 : 4) : 0
        tests[m][dk] = { value: value(dk, ag, level, mi, r, tweak), status: 'measured' }
      }
    }
    players.push({ id, name, ageGroup: ag, position, parentConsent, academyShare: false, tests, preset: {} })
  })
  // A few honest gaps and low-confidence clips in the latest month.
  const set = (id, dk, patch) => Object.assign(players.find((p) => p.id === id).tests['2026-11'][dk], patch)
  set('DEMO-P103', 'slalom', { value: null, status: 'unavailable', reason: 'Player left the frame mid-drill; re-record needed.' })
  set('DEMO-P107', 'sprint30', { status: 'flagged', reason: 'Finish line partly hidden; confidence low.' })
  set('DEMO-P110', 'juggling', { status: 'flagged', reason: 'Ball briefly out of frame; touch count uncertain.' })
  set('DEMO-P116', 'passing', { value: null, status: 'unavailable', reason: 'Clip too dark to measure; re-record needed.' })
  set('DEMO-P121', 'firstTouch', { status: 'flagged', reason: 'Two players in frame; confirm the right player was tracked.' })

  // Pre-set "measurement" results for the simulated December testing day.
  const r2 = rng(777)
  for (const p of players) {
    if (!p.parentConsent) continue
    const lvl = 40 + Math.round(r2() * 35)
    for (const dk of Object.keys(drills)) p.preset[dk] = { value: value(dk, p.ageGroup, lvl, 3, r2, p.ageGroup === 'U13' && dk === 'firstTouch' ? 6 : 0), status: r2() < 0.06 ? 'flagged' : 'measured' }
  }
  return players
}

export const players = build()

export const sessionLibrary = {
  Speed: [
    { title: 'Acceleration ladder', drills: ['5 × 10 m starts from a lying position', 'Wall-drive knee lifts, 3 × 20 s', '4 × 20 m flying sprints'] },
    { title: 'Reaction sprints', drills: ['Coach-call starts, 6 reps', 'Mirror sprints in pairs', 'Relay races over 30 m'] },
  ],
  Dribbling: [
    { title: 'Close-control gates', drills: ['Cone gates, both feet, 3 × 1 min', 'Slalom with inside/outside touches', '1v1 to end-zone, 5 min rounds'] },
    { title: 'Change of direction', drills: ['Drag-back and go, 10 reps each foot', 'Figure-of-eight dribble', 'Shadow dribbling in pairs'] },
  ],
  Passing: [
    { title: 'Target passing circuit', drills: ['Passing through two-cone gates at 10 m', 'One-touch triangles', 'Rondo 4v1, 3 × 3 min'] },
    { title: 'Weight and accuracy', drills: ['Pass to a moving target', 'Long-short combination passing', 'Small-sided game: 2-touch limit'] },
  ],
  'Ball control': [
    { title: 'Touch volume', drills: ['Juggling ladder: feet, thighs, head', 'Wall volleys, 3 × 1 min', 'Keep-up challenges in pairs'] },
    { title: 'Aerial control', drills: ['Throw-and-cushion with the thigh', 'Chest control to pass', 'Volley return in pairs'] },
  ],
  'First touch': [
    { title: 'Receive and turn', drills: ['Receive on the half-turn, 10 reps each side', 'Pressure first touch: defender from behind', 'Two-touch passing square'] },
    { title: 'Directional first touch', drills: ['First touch away from a cone defender', 'Bounce passes off a rebounder', 'Rondo with “touch into space” rule'] },
  ],
}

export const demoUsers = {
  coach: { name: 'Demo Coach (Bisi)', role: 'coach' },
  director: { name: 'Demo Director (Kayode)', role: 'director' },
  parent: { name: 'Demo Parent (view only)', role: 'parent' },
}
