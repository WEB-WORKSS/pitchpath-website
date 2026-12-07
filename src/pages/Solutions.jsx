import { segments } from '../data/site.js'
import { ClosingCta, PageHero } from '../components/sections/Sections.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { Button } from '../components/ui/Button.jsx'

export default function Solutions() {
  return (
    <>
      <PageHero eyebrow="Solutions" title="Who Pitchpath is for">
        Pitchpath is built first for private youth football academies and schools in Nigeria, then for the leagues that bring them together and, with consent, the clubs and scouts who look for talent.
      </PageHero>
      <div className="container-x divide-y divide-line">
        {segments.map((s) => (
          <section key={s.id} id={s.id} className="grid gap-8 py-16 lg:grid-cols-[1fr_1.6fr]" aria-labelledby={`${s.id}-h`}>
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-forest"><Icon name={s.icon} size={22} /></span>
              <h2 id={`${s.id}-h`} className="mt-4 text-3xl font-semibold">{s.name}</h2>
              <p className="mt-1 text-muted">{s.sub}</p>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {[['Who they are', s.who], ['Their problem', s.problem], ['How they use Pitchpath', s.use], ['The benefit', s.benefit]].map(([k, v]) => (
                <div key={k} className="card p-5">
                  <dt className="text-[12px] font-semibold uppercase tracking-wider text-stamp">{k}</dt>
                  <dd className="mt-2 text-[15.5px] leading-relaxed text-ink-2">{v}</dd>
                </div>
              ))}
              <div className="sm:col-span-2"><Button to={s.id === 'leagues' ? '/contact?plan=league' : '/contact'} variant="secondary" size="sm">{s.id === 'scouts' ? 'Register interest' : 'Talk to us about a pilot'}</Button></div>
            </dl>
          </section>
        ))}
      </div>
      <ClosingCta />
    </>
  )
}
