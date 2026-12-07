import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, ChevronDown, ExternalLink, Minus, PlayCircle, X } from 'lucide-react'
import {
  aiDoes, aiDoesNot, audiences, aws, comparison, company, faq, founders, modules, pricing, roadmap, safeguards, segments, sources, sourcesNote, problem, steps, todayVs,
} from '../../data/site.js'
import { Button } from '../ui/Button.jsx'
import { Icon } from '../ui/Icon.jsx'
import { Reveal } from '../ui/Reveal.jsx'
import { SectionHeader } from '../ui/SectionHeader.jsx'
import { SampleLabel } from '../ui/SampleLabel.jsx'
import { HeroVisual, featureVisuals } from './Visuals.jsx'
import { players as demoPlayers } from '../../data/demo/players.js'
import { plan } from '../../lib/scoring.js'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="paper-grid pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden="true" />
      <div className="container-x relative grid grid-cols-[minmax(0,1fr)] items-center gap-14 pt-14 pb-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:pt-20 lg:pb-28">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-[13px] text-ink-2">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" /> {company.statusPill}
          </p>
          <h1 className="mt-6 text-[40px] font-semibold leading-[1.04] sm:text-[56px] lg:text-[62px]">
            Measure every player. <span className="text-forest">With the phone you already have.</span>
          </h1>
          <p className="lede mt-6 max-w-xl">
            Pitchpath turns a phone video of simple drills into measured results for every player: sprint times, dribbling, passing, ball control and first touch.
            Coaches track each player’s progress month to month and plan training around what the squad actually lacks.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact" size="lg">Request early access <ArrowRight size={18} /></Button>
            <Button to="/demo" variant="secondary" size="lg"><PlayCircle size={18} className="text-stamp" /> Explore the live demo</Button>
          </div>
          <p className="mt-5 text-[13.5px] text-muted">For youth football academies and school teams coaching players aged 10–18, starting in Nigeria.</p>
        </div>
        <Reveal><HeroVisual /></Reveal>
      </div>
    </section>
  )
}

export function BuiltFor() {
  return (
    <section aria-labelledby="built-for" className="border-y border-line bg-card/60">
      <div className="container-x flex flex-col gap-4 py-6 md:flex-row md:items-center md:gap-8">
        <h2 id="built-for" className="shrink-0 font-sans text-[13px] font-semibold uppercase tracking-wider text-muted">Built for</h2>
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {audiences.map((a) => (
            <li key={a} className="font-display text-[17px] font-medium text-ink-2">{a}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Highlights() {
  const core = modules.filter((m) => m.stage !== 'Roadmap')
  return (
    <section className="container-x py-20">
      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {core.map((m, i) => (
          <Reveal key={m.id} delay={i * 60} className="bg-card p-6">
            <Icon name={m.icon} size={22} className="text-forest" />
            <h3 className="mt-4 text-lg font-semibold">{m.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{m.short}</p>
            <Link to={`/product#${m.id}`} className="link mt-4 inline-flex items-center gap-1 text-[14px]">Details <ArrowRight size={14} /></Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function ProblemSolution() {
  return (
    <section className="bg-forest text-card">
      <div className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow !text-gold">The problem</p>
            <h2 className="h-section mt-3 !text-card">{problem.title}</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-card/85">
              {problem.paras.map((t) => <p key={t}>{t}</p>)}
            </div>
          </div>
          <div className="grid gap-4">
            {sources.map((s) => (
              <Reveal key={s.url} className="rounded-2xl border border-card/15 bg-card/[0.06] p-6">
                <p className="font-display text-4xl font-semibold text-gold">{s.figure}</p>
                <p className="mt-2 text-[15.5px] leading-relaxed text-card/90">{s.label}</p>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-[13px] text-card/70 underline decoration-card/30 underline-offset-4 hover:text-card">
                  Source: {s.source} <ExternalLink size={12} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
                </a>
              </Reveal>
            ))}
            <p className="text-[13px] text-card/60">{sourcesNote}</p>
          </div>
        </div>
        <div className="mt-20">
          <h3 className="text-2xl font-semibold !text-card sm:text-3xl">Today vs. with Pitchpath</h3>
          <div className="mt-6 overflow-hidden rounded-2xl border border-card/15">
            <div className="grid grid-cols-2 bg-card/[0.08] text-[13px] font-semibold uppercase tracking-wider text-card/70">
              <p className="px-5 py-3">Today</p><p className="border-l border-card/15 px-5 py-3">With Pitchpath</p>
            </div>
            {todayVs.map(([a, b]) => (
              <div key={a} className="grid grid-cols-2 border-t border-card/15 text-[15px]">
                <p className="flex gap-2.5 px-5 py-4 text-card/75"><X size={17} className="mt-0.5 shrink-0 text-stamp-soft/70" aria-hidden="true" />{a}</p>
                <p className="flex gap-2.5 border-l border-card/15 px-5 py-4"><Check size={17} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />{b}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function StageChip({ stage }) {
  return (
    <span className={`chip ${stage === 'Roadmap' ? 'bg-paper-2 text-ink-2 border border-dashed border-line' : 'bg-gold-soft text-warn'}`}>{stage}</span>
  )
}

export function FeatureRows({ detailed = false, items = modules }) {
  return (
    <div className="space-y-20">
      {items.map((m, i) => {
        const V = featureVisuals[m.id]
        return (
          <Reveal key={m.id} id={m.id} className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
            <div>
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mint text-forest"><Icon name={m.icon} size={22} /></span>
                <StageChip stage={m.stage} />
              </div>
              <h3 className="mt-5 text-2xl font-semibold sm:text-3xl">{m.name}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{m.what}</p>
              <dl className="mt-5 grid gap-3 text-[15px] sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-card p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Benefit</dt><dd className="mt-1">{m.benefit}</dd></div>
                <div className="rounded-xl border border-line bg-card p-4"><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">{detailed ? 'Used by' : 'In the workflow'}</dt><dd className="mt-1">{detailed ? m.who : m.step}</dd></div>
                {detailed && <div className="rounded-xl border border-line bg-card p-4 sm:col-span-2"><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">In the workflow</dt><dd className="mt-1">{m.step}</dd></div>}
              </dl>
            </div>
            {V && <V />}
          </Reveal>
        )
      })}
    </div>
  )
}

export function FeaturesSection() {
  return (
    <section className="container-x py-24">
      <SectionHeader eyebrow="Platform" title="One product, four connected parts">
        Three modules are in development now; the Verified Showcase follows once consent flows are proven with pilot academies. Each is labelled with its real stage.
      </SectionHeader>
      <div className="mt-16"><FeatureRows /></div>
      <p className="mt-14"><Link className="link" to="/product">See the full platform overview →</Link></p>
    </section>
  )
}

export function StepsDiagram({ compact = false }) {
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${compact ? 'lg:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-6'}`}>
      {steps.map((s, i) => (
        <Reveal as="li" key={s.n} delay={i * 70} className="relative card p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] text-muted">STEP {s.n}</span>
            <Icon name={s.icon} size={20} className="text-stamp" />
          </div>
          <h3 className="mt-3 text-lg font-semibold">{s.name}</h3>
          {!compact && <p className="mt-2 text-[14.5px] leading-relaxed text-ink-2">{s.text}</p>}
          {i < steps.length - 1 && <ArrowRight size={18} aria-hidden="true" className="absolute top-1/2 -right-[17px] z-10 hidden -translate-y-1/2 text-muted xl:block" />}
        </Reveal>
      ))}
    </ol>
  )
}

export function HowItWorksSection() {
  return (
    <section className="bg-paper-2/60">
      <div className="container-x py-24">
        <SectionHeader eyebrow="How it works" title="From a testing day to a training plan, with the coach in charge">
          Every measured result can be checked against its clip, and nothing is shared without consent.
        </SectionHeader>
        <div className="mt-12"><StepsDiagram /></div>
        <p className="mt-10"><Link className="link" to="/how-it-works">How each step works in detail →</Link></p>
      </div>
    </section>
  )
}

export function SegmentCards() {
  return (
    <section className="container-x py-24">
      <SectionHeader eyebrow="Who it’s for" title="Built for the businesses enforcement reaches next" />
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {segments.map((s, i) => (
          <Reveal key={s.id} delay={i * 50} className="card flex flex-col p-6 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold">{s.name}</h3>
                <p className="mt-1 text-[14px] text-muted">{s.sub}</p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-forest"><Icon name={s.icon} size={21} /></span>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-2"><strong className="text-ink">Problem:</strong> {s.problem}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2"><strong className="text-ink">Benefit:</strong> {s.benefit}</p>
            <Link to={`/solutions#${s.id}`} className="link mt-auto inline-flex items-center gap-1 pt-5 text-[14px]">How they use Pitchpath <ArrowRight size={14} /></Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Mark({ v }) {
  if (v === 'yes') return <><Check size={18} className="mx-auto text-ok" aria-hidden="true" /><span className="sr-only">Yes</span></>
  if (v === 'no') return <><X size={18} className="mx-auto text-err/70" aria-hidden="true" /><span className="sr-only">No</span></>
  if (v === 'partial') return <><Minus size={18} className="mx-auto text-warn" aria-hidden="true" /><span className="sr-only">Partial</span></>
  return <span className="text-[13.5px]">{v}</span>
}

export function ComparisonTable() {
  return (
    <section className="container-x py-24">
      <SectionHeader eyebrow="Comparison" title="How Pitchpath compares with the way it’s done today" />
      <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-card">
        <table className="w-full min-w-[720px] text-left text-[14.5px]">
          <caption className="sr-only">Capabilities of current player-assessment methods compared with Pitchpath</caption>
          <thead>
            <tr className="border-b border-line bg-paper-2/60">
              <th scope="col" className="px-5 py-4 font-semibold">Capability</th>
              {comparison.methods.map((m, i) => (
                <th key={m} scope="col" className={`px-4 py-4 text-center font-semibold ${i === 3 ? 'bg-mint text-forest' : ''}`}>{m}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map(([cap, ...vals]) => (
              <tr key={cap} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-3.5 font-normal">{cap}</th>
                {vals.map((v, i) => <td key={i} className={`px-4 py-3.5 text-center ${i === 3 ? 'bg-mint/50' : ''}`}><Mark v={v} /></td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[13px] text-muted">{comparison.note} Pitchpath’s column describes the product as designed; it is in development.</p>
    </section>
  )
}

export function AiSection() {
  return (
    <section className="bg-paper-2/60">
      <div className="container-x grid gap-12 py-24 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="How the AI is used" title="The AI measures and suggests. Coaches decide." />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-[15px] font-semibold uppercase tracking-wider text-ok">What it does</h3>
              <ul className="mt-3 space-y-2.5 text-[15px]">
                {aiDoes.map((x) => <li key={x} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />{x}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-[15px] font-semibold uppercase tracking-wider text-err">What it doesn’t</h3>
              <ul className="mt-3 space-y-2.5 text-[15px]">
                {aiDoesNot.map((x) => <li key={x} className="flex gap-2"><X size={17} className="mt-0.5 shrink-0 text-err" aria-hidden="true" />{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <Reveal className="card self-start p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold">Session Planner · demo rules on sample data</p>
            <SampleLabel />
          </div>
          {(() => {
            const top = plan(demoPlayers, 'U13')[0]
            return (
              <div className="mt-4 rounded-2xl border border-line bg-white p-4 text-[14.5px] leading-relaxed">
                <p className="font-mono text-[11px] uppercase tracking-wider text-coral">Priority 1 · {top.skill}</p>
                <p className="mt-1 text-lg font-semibold">{top.title}</p>
                <p className="mt-2"><strong>Why:</strong> {top.why}</p>
                <ul className="mt-2 list-disc pl-5 text-ink-2">{top.drills.map((d) => <li key={d}>{d}</li>)}</ul>
                <p className="mt-3 font-mono text-[12px] text-muted">Based on: {top.based}</p>
              </div>
            )
          })()}
          <Button to="/demo/planner" variant="secondary" size="sm" className="mt-5">Try it in the demo <ArrowRight size={15} /></Button>
        </Reveal>
      </div>
    </section>
  )
}

export function SafeguardsSummary() {
  return (
    <section className="container-x py-24">
      <SectionHeader eyebrow="Safeguards" title="Design commitments for young players’ data">
        These are commitments in how Pitchpath is being built, not certifications.
      </SectionHeader>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {safeguards.map((s, i) => (
          <Reveal key={s.title} delay={i * 40} className="rounded-2xl border border-line p-6">
            <Icon name={s.icon} size={21} className="text-stamp" />
            <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{s.text}</p>
          </Reveal>
        ))}
      </div>
      <p className="mt-8"><Link className="link" to="/security">Read the safety overview →</Link></p>
    </section>
  )
}

export function AwsPipeline() {
  return (
    <ol className="grid gap-3 md:grid-cols-5">
      {aws.pipeline.map((p, i) => (
        <Reveal as="li" key={p.stage} delay={i * 70} className="relative rounded-2xl border border-line bg-card p-5">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">0{i + 1} · {p.stage}</span>
          <Icon name={p.icon} size={22} className="mt-3 text-forest" />
          <p className="mt-3 font-semibold leading-snug">{p.service}</p>
          <p className="mt-1 text-[14px] text-ink-2">{p.job}</p>
          {i < aws.pipeline.length - 1 && <ArrowRight size={18} aria-hidden="true" className="absolute top-1/2 -right-[15px] z-10 hidden -translate-y-1/2 text-stamp md:block" />}
        </Reveal>
      ))}
    </ol>
  )
}

export function AwsServiceList() {
  return (
    <ul className="grid gap-x-10 gap-y-4 md:grid-cols-2">
      {aws.services.map((s) => (
        <li key={s.name} className="border-t border-line pt-4 text-[15px] leading-relaxed">
          <strong>{s.name}:</strong> <span className="text-ink-2">{s.purpose}</span>
        </li>
      ))}
    </ul>
  )
}

export function AwsSection() {
  return (
    <section className="bg-paper-2/60" aria-labelledby="aws-heading">
      <div className="container-x py-24">
        <SectionHeader eyebrow="Architecture" title="How We Use Amazon Web Services" id="aws-heading">{aws.intro}</SectionHeader>
        <div className="mt-12"><AwsPipeline /></div>
        <p className="mt-5 text-[14px] text-muted">{aws.status} <Link to="/technology" className="link">See the full architecture →</Link></p>
        <div className="mt-12"><AwsServiceList /></div>
      </div>
    </section>
  )
}

export function Roadmap() {
  return (
    <section className="container-x py-24">
      <SectionHeader eyebrow="Roadmap" title="Where Pitchpath is, and where it’s going" />
      <div className="mt-12 grid gap-4 md:grid-cols-4">
        {roadmap.map((r, i) => (
          <Reveal key={r.col} delay={i * 60} className={`rounded-2xl p-6 ${i === 0 ? 'bg-forest text-card' : 'border border-line bg-card'}`}>
            <p className={`font-display text-2xl font-semibold ${i === 0 ? '!text-gold' : ''}`}>{r.col}</p>
            <ul className={`mt-4 space-y-2.5 text-[15px] leading-relaxed ${i === 0 ? 'text-card/90' : 'text-ink-2'}`}>
              {r.items.map((x) => <li key={x} className="flex gap-2"><span aria-hidden="true">•</span>{x}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
      <p className="mt-5 text-[14px] text-muted">The order is our plan and may change based on what pilots teach us.</p>
    </section>
  )
}

export function PricingCards() {
  return (
    <>
      <div className="grid gap-5 lg:grid-cols-3">
        {pricing.tiers.map((t) => (
          <div key={t.id} className={`relative flex flex-col rounded-2xl p-7 ${t.featured ? 'bg-ink text-card shadow-lift' : 'card'}`}>
            {t.featured && <span className="chip absolute -top-3 left-7 bg-gold text-ink">Main plan</span>}
            <h3 className={`text-xl font-semibold ${t.featured ? '!text-card' : ''}`}>{t.name}</h3>
            <p className={`mt-1.5 text-[14.5px] ${t.featured ? 'text-card/75' : 'text-ink-2'}`}>{t.desc}</p>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold">{t.price}</span>
              {t.period && <span className={t.featured ? 'text-card/70' : 'text-muted'}>{t.period}</span>}
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px]">
              {t.features.map((f) => <li key={f} className="flex gap-2"><Check size={17} className={`mt-0.5 shrink-0 ${t.featured ? 'text-gold' : 'text-ok'}`} aria-hidden="true" />{f}</li>)}
            </ul>
            <div className="mt-auto pt-8">
              <Button to={`/contact?plan=${t.id}`} variant={t.featured ? 'light' : 'secondary'} className="w-full">{t.cta}</Button>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-[14px] text-muted">{pricing.note} No free trials or discounts are offered at this stage.</p>
    </>
  )
}

export function PricingSection() {
  return (
    <section className="container-x py-24">
      <SectionHeader eyebrow="Pricing" title="Priced for mid-sized firms and accounting practices">
        Start with a Readiness Check: it shows your gaps right away and leads into the monthly plan.
      </SectionHeader>
      <div className="mt-12"><PricingCards /></div>
      <p className="mt-4"><Link to="/pricing" className="link">Compare plans in detail →</Link></p>
    </section>
  )
}

export function Faq({ items = faq }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-card">
      {items.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q}>
            <h3 className="font-sans">
              <button type="button" className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[16.5px] font-medium" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                {f.q}
                <ChevronDown size={19} aria-hidden="true" className={`shrink-0 text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <div id={`faq-${i}`} hidden={!isOpen} className="px-6 pb-6 text-[15.5px] leading-relaxed text-ink-2">{f.a}</div>
          </div>
        )
      })}
    </div>
  )
}

export function FaqSection() {
  return (
    <section className="container-x grid gap-10 py-24 lg:grid-cols-[1fr_1.6fr]">
      <SectionHeader eyebrow="FAQ" title="Questions buyers ask us">
        Something else? Email <a className="link" href={`mailto:${company.email}`}>{company.email}</a>.
      </SectionHeader>
      <Faq />
    </section>
  )
}

export function TeamSection({ headingAs = 'h2' }) {
  return (
    <section id="team" className="container-x py-24">
      <SectionHeader eyebrow="Team" title="The Team Behind Pitchpath" as={headingAs} />
      <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-5">
          {founders.map((p) => (
            <article key={p.name} className="card flex flex-col gap-5 p-7 sm:flex-row">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-forest font-display text-2xl font-semibold text-card" aria-hidden="true">{p.initials}</div>
              <div>
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="text-[15px] font-medium text-stamp">{p.title}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{p.bio}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.owns.map((o) => <li key={o} className="chip bg-mint text-forest">{o}</li>)}
                </ul>
                <a className="link mt-4 inline-block text-[15px]" href={`mailto:${p.email}`}>{p.email}</a>
              </div>
            </article>
          ))}
          {company.linkedin && (
            <p className="text-[15px] text-ink-2">
              <a className="link inline-flex items-center gap-1" href={company.linkedin} rel="noopener noreferrer" target="_blank">
                {company.name} company page on LinkedIn <ArrowRight size={14} aria-hidden="true" />
              </a>
            </p>
          )}
        </div>
        <div className="rounded-2xl border border-dashed border-line p-7">
          <h3 className="text-lg font-semibold">Who we’d like to hear from</h3>
          <ul className="mt-4 space-y-3 text-[15px] text-ink-2">
            <li className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />Academy directors and coaches in Lagos, Abuja and the South-West who want to pilot Pitchpath</li>
            <li className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />Schools with football programmes and youth league organisers</li>
            <li className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />Sports scientists and coaches who can help set fair age-group reference values</li>
            <li className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />Advisors on child safeguarding and data protection in youth sport</li>
          </ul>
          <Button to="/contact" variant="secondary" size="sm" className="mt-6">Get in touch</Button>
        </div>
      </div>
    </section>
  )
}

export function ClosingCta() {
  return (
    <section className="container-x pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-forest px-7 py-14 text-center sm:px-14">
        <div className="paper-grid pointer-events-none absolute inset-0 opacity-[0.07]" aria-hidden="true" />
        <h2 className="relative mx-auto max-w-2xl text-3xl font-semibold !text-card sm:text-4xl">Give every young player a measured path to improve.</h2>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/contact" variant="light" size="lg">Request early access <ArrowRight size={18} /></Button>
          <Button to="/demo" variant="outlineLight" size="lg"><PlayCircle size={18} /> Explore the live demo</Button>
        </div>
      </div>
    </section>
  )
}

export function PageHero({ eyebrow, title, children }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="paper-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container-x relative py-16 sm:py-20">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-[1.06] sm:text-[52px]">{title}</h1>
        {children && <div className="lede mt-5 max-w-2xl">{children}</div>}
      </div>
    </section>
  )
}
