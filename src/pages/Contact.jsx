import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AlertCircle, CheckCircle2, Loader2, Mail } from 'lucide-react'
import { company, pricing } from '../data/site.js'
import { ENDPOINT, MESSAGE_MAX, isFreeEmail, mailtoHref, submitLead, validateLead } from '../lib/forms.js'
import { PageHero } from '../components/sections/Sections.jsx'
import { Button } from '../components/ui/Button.jsx'

const volumes = ['Under 25', '25–60', '60–150', 'Over 150', 'League or event: several academies']
const useCases = ['Pilot for our academy', 'Testing days for a school team', 'Testing at a league or tournament', 'Scouting or club interest', 'Partnership or advisory', 'Something else']

const empty = { fullName: '', email: '', company: '', role: '', volume: '', useCase: '', message: '', consent: false, plan: '', website: '' }

function Field({ id, label, error, hint, children, required = true }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] font-medium">
        {label} {required ? <span className="text-stamp" aria-hidden="true">*</span> : <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1 text-[13px] text-muted">{hint}</p>}
      {error && <p id={`${id}-err`} className="mt-1 flex items-center gap-1 text-[13px] text-err"><AlertCircle size={13} aria-hidden="true" />{error}</p>}
    </div>
  )
}

export default function Contact() {
  const [params] = useSearchParams()
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | error
  const [errMsg, setErrMsg] = useState('')
  const statusRef = useRef(null)

  useEffect(() => {
    const p = params.get('plan')
    if (p && pricing.tiers.some((t) => t.id === p)) setV((x) => ({ ...x, plan: p }))
  }, [params])

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setV((x) => ({ ...x, [k]: val }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const aria = (k, hint) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `${k}-err` : hint ? `${k}-hint` : undefined })

  async function onSubmit(e) {
    e.preventDefault()
    if (v.website) return // honeypot filled: silently ignore bots
    const er = validateLead(v)
    setErrors(er)
    if (Object.keys(er).length) {
      document.getElementById(Object.keys(er)[0])?.focus()
      return
    }
    if (!ENDPOINT) {
      window.location.href = mailtoHref(v)
      return
    }
    setState('sending')
    try {
      await submitLead(v)
      setState('sent')
      setV(empty)
    } catch (err) {
      setErrMsg(err.message)
      setState('error')
    }
    setTimeout(() => statusRef.current?.focus(), 50)
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Request early access">
        Tell us about your academy or team. The founder will reply personally. You can also email <a className="link" href={`mailto:${company.email}`}>{company.email}</a>.
      </PageHero>
      <section className="container-x grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr]">
        <div className="card p-6 sm:p-8">
          {state === 'sent' ? (
            <div ref={statusRef} tabIndex={-1} role="status" className="py-8 text-center outline-none">
              <CheckCircle2 size={44} className="mx-auto text-ok" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-semibold">Thanks, your request was sent.</h2>
              <p className="mt-2 text-ink-2">It reached {company.email}. A founder will reply to the email address you gave.</p>
              <Button variant="secondary" className="mt-6" onClick={() => setState('idle')}>Send another request</Button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} aria-describedby="form-note">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full name" error={errors.fullName}>
                  <input id="fullName" className="input" autoComplete="name" value={v.fullName} onChange={set('fullName')} {...aria('fullName')} />
                </Field>
                <Field id="email" label="Work email" error={errors.email} hint={v.email && isFreeEmail(v.email) ? 'A company email helps us verify your business, but personal email is fine.' : undefined}>
                  <input id="email" type="email" className="input" autoComplete="email" value={v.email} onChange={set('email')} {...aria('email', v.email && isFreeEmail(v.email))} />
                </Field>
                <Field id="company" label="Academy, school or organisation" error={errors.company}>
                  <input id="company" className="input" autoComplete="organization" value={v.company} onChange={set('company')} {...aria('company')} />
                </Field>
                <Field id="role" label="Role" error={errors.role}>
                  <input id="role" className="input" autoComplete="organization-title" placeholder="e.g. Head coach" value={v.role} onChange={set('role')} {...aria('role')} />
                </Field>
                <Field id="volume" label="Players you would track" error={errors.volume}>
                  <select id="volume" className="input" value={v.volume} onChange={set('volume')} {...aria('volume')}>
                    <option value="">Choose…</option>
                    {volumes.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </Field>
                <Field id="useCase" label="Primary use case" error={errors.useCase}>
                  <select id="useCase" className="input" value={v.useCase} onChange={set('useCase')} {...aria('useCase')}>
                    <option value="">Choose…</option>
                    {useCases.map((x) => <option key={x}>{x}</option>)}
                  </select>
                </Field>
                <Field id="plan" label="Plan of interest" required={false}>
                  <select id="plan" className="input" value={v.plan} onChange={set('plan')}>
                    <option value="">Not sure yet</option>
                    {pricing.tiers.map((t) => <option key={t.id} value={t.id}>{t.name} ({t.price}{t.period ? ` ${t.period}` : ''})</option>)}
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field id="message" label="Message" required={false} error={errors.message}>
                    <textarea id="message" rows={5} maxLength={MESSAGE_MAX + 200} className="input resize-y" placeholder="How do you assess players today? Age groups, number of coaches, location?" value={v.message} onChange={set('message')} {...aria('message')} />
                  </Field>
                  <p className={`mt-1 text-right text-[12.5px] ${v.message.length > MESSAGE_MAX ? 'text-err' : 'text-muted'}`} aria-live="polite">{v.message.length} / {MESSAGE_MAX}</p>
                </div>
              </div>
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set('website')} />
              </div>
              <div className="mt-4">
                <label className="flex items-start gap-3 text-[14.5px]">
                  <input id="consent" type="checkbox" className="mt-1 h-4 w-4 accent-[#134E3A]" checked={v.consent} onChange={set('consent')} {...aria('consent')} />
                  <span>I agree that Pitchpath may contact me about this request. <span className="text-stamp" aria-hidden="true">*</span> See our <a className="link" href="/privacy">Privacy Policy</a>.</span>
                </label>
                {errors.consent && <p id="consent-err" className="mt-1 flex items-center gap-1 text-[13px] text-err"><AlertCircle size={13} aria-hidden="true" />{errors.consent}</p>}
              </div>
              {state === 'error' && (
                <div ref={statusRef} tabIndex={-1} role="alert" className="mt-5 rounded-xl border border-err/30 bg-err-soft/60 p-4 text-[14.5px] outline-none">
                  <p className="font-semibold text-err">Your request was not sent.</p>
                  <p className="mt-1 text-ink-2">{errMsg}. Please try again, or <a className="link" href={mailtoHref(v)}>send it by email</a> to {company.email}.</p>
                </div>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" size="lg" disabled={state === 'sending'}>
                  {state === 'sending' ? <><Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…</> : ENDPOINT ? 'Send request' : <><Mail size={18} aria-hidden="true" /> Open email to send</>}
                </Button>
              </div>
              <p id="form-note" className="mt-4 text-[13px] text-muted">
                {ENDPOINT
                  ? `Your request is sent securely to ${company.email}. We only use it to reply to you.`
                  : `Your request opens as a pre-filled email to ${company.email} in your email app.`}
              </p>
            </form>
          )}
        </div>
        <aside className="space-y-6">
          <div className="card p-6">
            <h2 className="text-lg font-semibold">What happens next</h2>
            <ol className="mt-4 space-y-4 text-[15px]">
              {['The founder replies to arrange a call.', 'We talk through your squads, age groups and how you assess players today.', 'If it’s a fit, we agree a pilot: parent consent first, then monthly testing days compared with stopwatch times.'].map((s, i) => (
                <li key={s} className="flex gap-3"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mint font-mono text-[13px] text-forest">{i + 1}</span><span className="pt-0.5 text-ink-2">{s}</span></li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-line p-6">
            <h2 className="text-lg font-semibold">Email us directly</h2>
            <a className="link mt-2 inline-flex items-center gap-2" href={`mailto:${company.email}`}><Mail size={16} aria-hidden="true" />{company.email}</a>
            {company.linkedin && (
              <p className="mt-2 text-[14.5px] text-ink-2">
                Company page: <a className="link" href={company.linkedin} rel="noopener noreferrer" target="_blank">{company.name} on LinkedIn</a>
              </p>
            )}
            <p className="mt-3 text-[14px] text-muted">{company.status}</p>
          </div>
        </aside>
      </section>
    </>
  )
}
