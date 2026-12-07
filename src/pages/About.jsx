import { company } from '../data/site.js'
import { ClosingCta, PageHero, Roadmap, TeamSection } from '../components/sections/Sections.jsx'

export default function About() {
  return (
    <>
      <PageHero eyebrow="About" title="We give youth football academies real data on how their players develop">
        {company.positioning}
      </PageHero>
      <section className="container-x grid gap-10 py-20 lg:grid-cols-2">
        <div>
          <h2 className="h-section">Why Pitchpath exists</h2>
          <div className="mt-5 space-y-4 text-[16.5px] leading-relaxed text-ink-2">
            <p>Nigeria produces a great deal of football talent, and many young players train at private academies and schools. Yet most academies keep few records. Coaches judge progress by eye, and scouting depends on who happens to be watching on the day.</p>
            <p>Video-analysis tools built for richer markets need special cameras and monthly fees, and focus on matches rather than individual skills. Pitchpath was started in {company.foundingYear} to fill that gap: measuring simple drills with the phone a coach already has, turning results into training plans, and keeping children’s data private and consented.</p>
          </div>
        </div>
        <div className="grid gap-4 self-start">
          <div className="card p-6"><h3 className="text-lg font-semibold">Mission</h3><p className="mt-2 text-[15.5px] text-ink-2">Give every young player an objective, private record of how they are developing, and give their coaches the data to help them improve.</p></div>
          <dl className="card grid grid-cols-2 gap-5 p-6 text-[15px]">
            <div><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Founded</dt><dd className="mt-1">{company.foundingYear}</dd></div>
            <div><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Stage</dt><dd className="mt-1">Building initial product</dd></div>
            <div><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">First market</dt><dd className="mt-1">Youth academies in Lagos, Abuja and the South-West</dd></div>
            <div><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Contact</dt><dd className="mt-1"><a className="link" href={`mailto:${company.email}`}>{company.email}</a></dd></div>
            {company.linkedin && (
              <div><dt className="text-[12px] font-semibold uppercase tracking-wider text-muted">Company page</dt><dd className="mt-1"><a className="link" href={company.linkedin} rel="noopener noreferrer" target="_blank">{company.name} on LinkedIn</a></dd></div>
            )}
          </dl>
        </div>
      </section>
      <section className="bg-paper-2/60">
        <div className="container-x py-20">
          <h2 className="h-section">How we work</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3 text-[15.5px] leading-relaxed">
            <li className="card p-6"><strong className="block">Honest about what exists.</strong><span className="text-ink-2">We label every feature with its real stage and every sample with “sample data”.</span></li>
            <li className="card p-6"><strong className="block">Coaches decide, software measures.</strong><span className="text-ink-2">AI measures drills and suggests sessions, but coaches confirm results and choose the training.</span></li>
            <li className="card p-6"><strong className="block">Children first.</strong><span className="text-ink-2">Parental consent before recording, no public rankings, and nothing shared without academy and parent agreement.</span></li>
          </ul>
        </div>
      </section>
      <TeamSection />
      <Roadmap />
      <ClosingCta />
    </>
  )
}
