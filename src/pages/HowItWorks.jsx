import { Link } from 'react-router-dom'
import { steps } from '../data/site.js'
import { ClosingCta, PageHero, StepsDiagram } from '../components/sections/Sections.jsx'
import { Icon } from '../components/ui/Icon.jsx'
import { SampleLabel } from '../components/ui/SampleLabel.jsx'

const detail = {
  1: { who: 'Coach', example: 'Before the U13 monthly testing day, the coach lays out 4 cones using the on-screen guide and props a phone on a water bottle. The app confirms both cones are in frame.', out: 'A checked setup, ready to record.' },
  2: { who: 'Coach and players', example: 'The coach taps DEMO-P109 and records a 30 m sprint, then the slalom dribble. Players without recorded parental consent can’t be selected.', out: 'One clip per player per drill, tagged with player and drill.' },
  3: { who: 'Automatic (AI-assisted)', example: 'DEMO-P107’s 30 m sprint finish line is partly hidden, so the result is flagged “check clip” and left out of scores until the coach confirms it.', out: 'Measured results with a confidence value, and a short list of clips to check.' },
  4: { who: 'Automatic', example: 'Scores are added to each player’s history. The U13 group’s first touch average is lower than last month.', out: 'Updated profiles and squad averages, compared within the academy only.' },
  5: { who: 'Coach', example: 'The planner suggests “Receive and turn” because U13 first touch dropped. The coach edits one drill and accepts it.', out: 'A training week built on measured weaknesses.' },
  6: { who: 'Academy director, parent (roadmap)', example: 'A club asks about a U17 player. The director records academy approval, the parent consents, and a link that expires in 14 days is sent to that club only.', out: 'A verified profile seen by one named recipient.' },
}

export default function HowItWorks() {
  return (
    <>
      <PageHero eyebrow="How it works" title="From a monthly testing day to next week’s training, in six steps">
        Every result can be checked against its clip, the coach stays in charge, and nothing is shared without consent.
      </PageHero>
      <section className="container-x py-16"><StepsDiagram compact /></section>
      <section className="container-x pb-20">
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.n} id={`step-${s.n}`} className="card grid gap-6 p-7 md:grid-cols-[220px_1fr]">
              <div>
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-stamp-soft text-stamp"><Icon name={s.icon} size={22} /></span>
                <p className="mt-3 font-mono text-[12px] text-muted">STEP {s.n}</p>
                <h2 className="text-2xl font-semibold">{s.name}</h2>
                <p className="mt-1 text-[14px] text-muted">{detail[s.n].who}</p>
              </div>
              <div className="text-[15.5px] leading-relaxed">
                <p className="text-ink">{s.text}</p>
                <div className="mt-4 rounded-xl border border-dashed border-line bg-paper/60 p-4">
                  <p className="mb-1.5"><SampleLabel>Example · sample data</SampleLabel></p>
                  <p className="text-ink-2">{detail[s.n].example}</p>
                </div>
                <p className="mt-4 text-ink-2"><strong className="text-ink">Result:</strong> {detail[s.n].out}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-10 rounded-2xl bg-forest p-7 text-card">
          <h2 className="text-2xl font-semibold !text-card">Try a testing day in the demo</h2>
          <p className="mt-3 max-w-3xl text-card/85">Run a simulated testing day for an age group on fictional players. Results and flags appear, profiles update, and the Session Planner changes with them. Video measurement is simulated with pre-set sample results.</p>
          <Link to="/demo/testing-day" className="mt-5 inline-block font-medium text-gold underline underline-offset-4">Run a testing day in the demo →</Link>
        </div>
      </section>
      <ClosingCta />
    </>
  )
}
