import { company } from '../data/site.js'
import { players } from '../data/demo/players.js'

const OG_IMAGE = `${company.url}/assets/og-image.png`

export const routeMeta = {
  '/': {
    title: 'Pitchpath — Phone-video player development for youth football academies',
    description: 'Pitchpath helps African youth football academies measure drills with a phone camera, track each player’s progress and plan training from real results. Early access open.',
  },
  '/product': {
    title: 'Product — Drill Capture, Player Progress, Session Planner | Pitchpath',
    description: 'The Pitchpath platform in detail: Drill Capture, Player Progress, Session Planner and the planned Verified Showcase, with the true stage of each.',
  },
  '/how-it-works': {
    title: 'How it works — From a testing day to a training plan | Pitchpath',
    description: 'Set up cones, record six drills on a phone, get measured results, track progress and plan sessions, with a coach confirming every result.',
  },
  '/solutions': {
    title: 'Solutions — Academies, schools, leagues and scouts | Pitchpath',
    description: 'How Pitchpath serves youth football academies, school teams, grassroots leagues and, with consent, the clubs and scouts who look for talent.',
  },
  '/technology': {
    title: 'Technology — How we use Amazon Web Services | Pitchpath',
    description: 'Pitchpath’s proposed AWS architecture: API Gateway, S3, DynamoDB, Lambda, SageMaker AI, Bedrock, Cognito and CloudFront, and what is built versus planned.',
  },
  '/security': {
    title: 'Safety & security — Protecting young players’ data | Pitchpath',
    description: 'Parental consent, private-by-default profiles, no public rankings, and how video and AI are constrained in Pitchpath, written as design commitments.',
  },
  '/pricing': {
    title: 'Pricing — Squad, Academy and League plans | Pitchpath',
    description: 'Proposed Pitchpath pricing in USD: Squad $29/month, Academy $99/month, League custom. Excluding taxes; not yet confirmed.',
  },
  '/about': {
    title: 'About Pitchpath — Company, mission and team',
    description: 'Pitchpath was founded in 2026 to give youth football academies affordable, objective player development data. Meet the team behind Pitchpath.',
  },
  '/contact': {
    title: 'Request early access — Contact Pitchpath',
    description: 'Request early access or a pilot of Pitchpath for your academy. Contact the founder at hameedah@pitchpath.space.',
  },
  '/demo': {
    title: 'Live demo — Track youth player progress on sample data | Pitchpath',
    description: 'Try Pitchpath in your browser: 24 fictional players, drill results, flagged clips, a simulated testing day and a session planner. Sample data only; nothing is sent to a server.',
  },
  '/demo/players': {
    title: 'Demo players — Pitchpath live demo (sample data)',
    description: 'Browse, search and filter 24 fictional players and their skill scores in the Pitchpath demo.',
  },
  '/demo/testing-day': {
    title: 'Demo testing day — Pitchpath live demo (sample data)',
    description: 'Run a simulated monthly testing day for one age group and watch results, flags and plans update.',
  },
  '/demo/planner': {
    title: 'Demo Session Planner — Pitchpath live demo (sample data)',
    description: 'See training sessions suggested from the squad’s weakest measured skills, and accept, edit or ignore them.',
  },
  '/demo/activity': {
    title: 'Demo activity log — Pitchpath live demo (sample data)',
    description: 'Every correction, confirmation, consent change and plan decision you make in the Pitchpath demo, stored only in your browser.',
  },
  '/privacy': {
    title: 'Privacy Policy — Pitchpath',
    description: 'What information pitchpath.space collects, why, who processes it, how long it is kept and your rights.',
  },
  '/terms': {
    title: 'Terms of Service — Pitchpath',
    description: 'The terms that govern use of the pitchpath.space website, the live demo and Pitchpath early-access services.',
  },
  '/404': {
    title: 'Page not found — Pitchpath',
    description: 'The page you were looking for does not exist on pitchpath.space.',
    noindex: true,
  },
}

for (const p of players) {
  routeMeta[`/demo/players/${p.id}`] = {
    title: `${p.id} — Pitchpath live demo (sample data)`,
    description: `Results, trends and consent status for the fictional player ${p.id} in the Pitchpath demo.`,
    noindex: true,
  }
}

export function metaFor(pathname) {
  const key = pathname.replace(/\/+$/, '') || '/'
  const meta = routeMeta[key] || routeMeta['/404']
  return { ...meta, canonical: `${company.url}${key === '/' ? '/' : key}`, image: OG_IMAGE }
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headTags(pathname) {
  const m = metaFor(pathname)
  return [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.noindex ? 'noindex, follow' : 'index, follow'}" />`,
    m.noindex ? '' : `<link rel="canonical" href="${m.canonical}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${m.canonical}" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    const [, k, v] = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/)
    el.setAttribute(k, v)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export function applyMeta(pathname) {
  if (typeof document === 'undefined') return
  const m = metaFor(pathname)
  document.title = m.title
  setMeta('meta[name="description"]', 'content', m.description)
  setMeta('meta[name="robots"]', 'content', m.noindex ? 'noindex, follow' : 'index, follow')
  setMeta('link[rel="canonical"]', 'href', m.canonical)
  setMeta('meta[property="og:title"]', 'content', m.title)
  setMeta('meta[property="og:description"]', 'content', m.description)
  setMeta('meta[property="og:url"]', 'content', m.canonical)
  setMeta('meta[name="twitter:title"]', 'content', m.title)
  setMeta('meta[name="twitter:description"]', 'content', m.description)
}
