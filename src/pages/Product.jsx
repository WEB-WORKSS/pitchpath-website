import { ClosingCta, ComparisonTable, FeatureRows, PageHero, AiSection } from '../components/sections/Sections.jsx'
import { Button } from '../components/ui/Button.jsx'

export default function Product() {
  return (
    <>
      <PageHero eyebrow="Platform overview" title="Measure, track and plan player development with one phone">
        Pitchpath turns phone video of standard drills into measured results, keeps a private profile for every player and suggests training from what the
        squad actually lacks. Three modules are in development; the Verified Showcase is on the roadmap.
        <div className="mt-7 flex flex-wrap gap-3">
          <Button to="/demo">Try the modules in the demo</Button>
          <Button to="/contact" variant="secondary">Request early access</Button>
        </div>
      </PageHero>
      <section className="container-x py-20"><FeatureRows detailed /></section>
      <AiSection />
      <section className="container-x pt-24">
        <h2 className="h-section">What Pitchpath is not</h2>
        <ul className="mt-6 grid gap-4 text-[15.5px] leading-relaxed text-ink-2 md:grid-cols-3">
          <li className="card p-6"><strong className="block text-ink">Not a talent rating.</strong> Pitchpath measures specific skills. It never gives a player an overall rating or predicts a career.</li>
          <li className="card p-6"><strong className="block text-ink">Not a public marketplace.</strong> There are no public rankings or searchable lists of children. Profiles are private to the academy by default.</li>
          <li className="card p-6"><strong className="block text-ink">Not match analysis.</strong> We focus on repeatable individual drills a coach can run on any pitch, not full-match tracking that needs special cameras.</li>
        </ul>
      </section>
      <ComparisonTable />
      <ClosingCta />
    </>
  )
}
