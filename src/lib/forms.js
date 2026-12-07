import { company } from '../data/site.js'

export const ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT || '').trim()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FREE = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com', 'aol.com', 'proton.me', 'protonmail.com', 'live.com', 'ymail.com']

export const MESSAGE_MAX = 1000

export function validateLead(v) {
  const e = {}
  if (!v.fullName.trim() || v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.company.trim()) e.company = 'Please enter your organisation.'
  if (!v.role.trim()) e.role = 'Please enter your role.'
  if (!v.volume) e.volume = 'Please choose how many players you would track.'
  if (!v.useCase) e.useCase = 'Please choose a primary use case.'
  if (v.message.length > MESSAGE_MAX) e.message = `Please keep your message under ${MESSAGE_MAX} characters.`
  if (!v.consent) e.consent = 'Please confirm we may contact you about this request.'
  return e
}

export const isFreeEmail = (email) => FREE.includes((email.split('@')[1] || '').toLowerCase())

export function mailtoHref(v) {
  const body = [
    `Name: ${v.fullName}`, `Work email: ${v.email}`, `Organisation: ${v.company}`, `Role: ${v.role}`,
    `Players: ${v.volume}`, `Primary use case: ${v.useCase}`, `Plan: ${v.plan || 'not chosen'}`, '', v.message,
  ].join('\n')
  return `mailto:${company.email}?subject=${encodeURIComponent(`Pitchpath early access: ${v.company}`)}&body=${encodeURIComponent(body)}`
}

export async function submitLead(v) {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ ...v, page: typeof location !== 'undefined' ? location.pathname + location.search : '', submittedAt: new Date().toISOString() }),
  })
  let data = null
  try { data = await res.json() } catch { /* non-JSON */ }
  if (!res.ok || !data || data.ok !== true) throw new Error((data && data.error) || `Request failed (${res.status})`)
  return data
}
