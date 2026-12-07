// Fetches every route and every internal link found in the HTML; reports status codes.
// Usage: node scripts/check-links.js [baseUrl]
const base = process.argv[2] || 'https://www.pitchpath.space'
const start = ['/', '/product', '/how-it-works', '/solutions', '/technology', '/security', '/pricing', '/about', '/contact', '/privacy', '/terms',
  '/demo', '/demo/players', '/demo/testing-day', '/demo/planner', '/demo/activity', '/demo/players/DEMO-P107',
  '/robots.txt', '/sitemap.xml', '/favicon.svg', '/assets/og-image.png', '/site.webmanifest', '/apple-touch-icon.png']
const seen = new Map()
const queue = [...start]
while (queue.length) {
  const p = queue.shift()
  if (seen.has(p)) continue
  const r = await fetch(base + p, { redirect: 'manual' })
  seen.set(p, r.status)
  if ((r.headers.get('content-type') || '').includes('text/html')) {
    const html = await r.text()
    for (const m of html.matchAll(/href="(\/[^"#?]*)/g)) if (!seen.has(m[1]) && !m[1].startsWith('/assets/')) queue.push(m[1])
  }
}
const bad = [...seen].filter(([, s]) => s !== 200)
const nf = await fetch(base + '/this-page-does-not-exist')
console.log(`${seen.size} URLs checked, ${bad.length} not 200`, bad)
console.log('Unknown path →', nf.status, (await nf.text()).includes('This page isn’t on file') ? '(branded 404)' : '')
