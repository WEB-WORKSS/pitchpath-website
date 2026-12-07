import { faq, pricing } from '../data/site.js'
import { ClosingCta, Faq, PageHero, PricingCards } from '../components/sections/Sections.jsx'
import { Check, X } from 'lucide-react'

const cell = (v) =>
  v === 'yes' ? <><Check size={18} className="mx-auto text-ok" aria-hidden="true" /><span className="sr-only">Included</span></> :
  v === 'no' ? <><X size={18} className="mx-auto text-muted/60" aria-hidden="true" /><span className="sr-only">Not included</span></> : v

export default function Pricing() {
  return (
    <>
      <PageHero eyebrow="Pricing" title="Simple plans for squads, academies and leagues">
        Pay per academy, priced by the number of players you track. {pricing.note}
      </PageHero>
      <section className="container-x py-16"><PricingCards /></section>
      <section className="container-x pb-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">Compare plans</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-[15px]">
            <caption className="sr-only">Feature comparison of Pitchpath plans</caption>
            <thead><tr className="border-b border-line bg-paper-2/60"><th scope="col" className="px-5 py-4 text-left">Feature</th>{pricing.tiers.map((t) => <th key={t.id} scope="col" className="px-4 py-4 text-center">{t.name}<span className="block text-[13px] font-normal text-muted">{t.price} {t.period}</span></th>)}</tr></thead>
            <tbody>
              {pricing.compare.map(([f, ...v]) => <tr key={f} className="border-b border-line last:border-0"><th scope="row" className="px-5 py-3.5 text-left font-normal">{f}</th>{v.map((x, i) => <td key={i} className="px-4 py-3.5 text-center text-[14px]">{cell(x)}</td>)}</tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[14px] text-muted">{pricing.note}</p>
      </section>
      <section className="container-x pb-24">
        <h2 className="text-2xl font-semibold sm:text-3xl">Pricing questions</h2>
        <div className="mt-6"><Faq items={faq.filter((f) => /cost|available|pilot/i.test(f.q))} /></div>
      </section>
      <ClosingCta />
    </>
  )
}
