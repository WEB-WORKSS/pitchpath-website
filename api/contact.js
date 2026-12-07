// Vercel serverless function: validates a contact/early-access request and
// forwards it to CONTACT_FORWARD_URL (e.g. https://formsubmit.co/ajax/<email>).
// Returns { ok: true } only when the forward succeeded. Never fakes success.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MAX = { fullName: 120, email: 200, company: 160, role: 120, volume: 60, useCase: 120, plan: 30, message: 1000, page: 200 }

function clean(v, max) {
  return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, max) : ''
}

export default async function handler(req, res) {
  const allowed = (process.env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean)
  const origin = req.headers.origin || ''
  if (origin && allowed.length && allowed.includes(origin)) res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Cache-Control', 'no-store')
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return res.status(204).end()
  }
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  if (origin && allowed.length && !allowed.includes(origin)) return res.status(403).json({ ok: false, error: 'Origin not allowed' })

  let body = req.body
  if (typeof body === 'string') {
    try { body = JSON.parse(body) } catch { return res.status(400).json({ ok: false, error: 'Invalid JSON' }) }
  }
  body = body || {}

  // Honeypot: bots fill the hidden "website" field. Accept silently, send nothing.
  if (body.website) return res.status(200).json({ ok: true })

  const d = Object.fromEntries(Object.entries(MAX).map(([k, m]) => [k, clean(body[k], m)]))
  const errors = []
  if (d.fullName.length < 2) errors.push('full name')
  if (!EMAIL_RE.test(d.email)) errors.push('valid email')
  if (!d.company) errors.push('company')
  if (!d.role) errors.push('role')
  if (!d.volume) errors.push('player count')
  if (!d.useCase) errors.push('use case')
  if (body.consent !== true) errors.push('consent')
  if (typeof body.message === 'string' && body.message.length > MAX.message) errors.push('shorter message')
  if (errors.length) return res.status(400).json({ ok: false, error: `Please provide: ${errors.join(', ')}` })

  const target = process.env.CONTACT_FORWARD_URL
  if (!target) return res.status(503).json({ ok: false, error: 'The form is not configured yet' })

  try {
    const r = await fetch(target, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: 'https://www.pitchpath.space', Referer: 'https://www.pitchpath.space/contact' },
      body: JSON.stringify({
        _subject: `Pitchpath early access: ${d.company}`,
        _replyto: d.email,
        _template: 'table',
        _captcha: 'false',
        name: d.fullName,
        email: d.email,
        company: d.company,
        role: d.role,
        players: d.volume,
        use_case: d.useCase,
        plan: d.plan || 'not chosen',
        message: d.message || '(none)',
        page: d.page,
        consent: 'yes',
        submitted_at: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10000),
    })
    let data = null
    try { data = await r.json() } catch { /* ignore */ }
    const success = r.ok && (data == null || data.success === undefined || data.success === true || data.success === 'true')
    if (!success) {
      console.error('Forward failed', r.status, data)
      return res.status(502).json({ ok: false, error: 'We could not deliver your request right now' })
    }
    return res.status(200).json({ ok: true })
  } catch (e) {
    console.error('Forward error', e)
    return res.status(502).json({ ok: false, error: 'We could not deliver your request right now' })
  }
}
