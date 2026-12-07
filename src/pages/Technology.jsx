import { aiDoes, aiDoesNot, aws } from '../data/site.js'
import { AwsPipeline, AwsServiceList, ClosingCta, PageHero } from '../components/sections/Sections.jsx'
import { Check, X } from 'lucide-react'

const flow = [
  ['Video arrives', 'The coach app uploads each drill clip with the player ID and drill type. Amazon API Gateway checks the coach’s Amazon Cognito token and the player’s recorded parental consent before accepting it.'],
  ['Stored, encrypted', 'The clip is written to Amazon S3 under the academy’s own prefix, encrypted at rest. A DynamoDB item records who uploaded it, for which player and drill, and when.'],
  ['Queued for measurement', 'AWS Lambda queues the clip for the tracking model and records its status, so a failed or slow job can be retried without losing the result.'],
  ['Measured', 'A player and ball tracking model on Amazon SageMaker AI measures times, touches and passes on target, with a confidence value. Clips below the threshold are flagged for the coach instead of scored.'],
  ['Scored and saved', 'Lambda converts results to skill scores against age-group reference values, saves them in Amazon DynamoDB and deletes the raw video unless the academy chose to keep that clip.'],
  ['Plans drafted', 'Weekly, Lambda sends the squad’s measured scores, never video or names, to a model on Amazon Bedrock to draft 2 or 3 session suggestions and short progress notes. The coach accepts, edits or ignores them.'],
  ['Shared only with consent', 'Before a profile link is created, Lambda checks that both academy and parent consent are recorded. Links go to one named recipient and expire.'],
]

const status = [
  ['Built today', ['This website, including the in-browser demo on sample data', 'Demo scoring and planning rules, and the architecture design'], 'ok'],
  ['Designed, not yet built', ['The AWS pipeline described on this page', 'The coach mobile app and the tracking model', 'Sign-in, roles and consent records on the server'], 'warn'],
  ['Later', ['Verified Showcase sharing with clubs and scouts', 'Search of consented profiles for scouts'], 'neutral'],
]

export default function Technology() {
  return (
    <>
      <PageHero eyebrow="Technology" title="Pitchpath’s architecture on Amazon Web Services">
        {aws.intro}
      </PageHero>

      <section className="container-x py-20" aria-labelledby="aws-h">
        <h2 id="aws-h" className="h-section">How We Use Amazon Web Services</h2>
        <div className="mt-10"><AwsPipeline /></div>
        <p className="mt-5 text-[14px] text-muted">{aws.status}</p>
      </section>

      <section className="container-x pb-20" aria-labelledby="diagram-h">
        <h2 id="diagram-h" className="text-2xl font-semibold sm:text-3xl">Architecture diagram</h2>
        <figure className="card mt-6 overflow-x-auto p-6">
          <div className="grid min-w-[760px] grid-cols-[1fr_auto_1.2fr_auto_1.2fr] items-stretch gap-3 text-[13.5px]">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Sources</p>
              {['Coach app: drill videos', 'Coach notes and consent records'].map((x) => <div key={x} className="rounded-lg border border-line bg-white p-3">{x}</div>)}
              <div className="rounded-lg border border-dashed border-line p-3 text-muted">Coaches, directors and parents sign in via <strong className="text-ink">Amazon Cognito</strong></div>
            </div>
            <div className="flex items-center text-stamp" aria-hidden="true">→</div>
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Ingest & store</p>
              <div className="rounded-lg border border-forest/30 bg-mint/60 p-3"><strong>Amazon API Gateway</strong><br />auth and consent check</div>
              <div className="rounded-lg border border-forest/30 bg-mint/60 p-3"><strong>Amazon S3</strong><br />encrypted videos and kept clips</div>
              <div className="rounded-lg border border-forest/30 bg-mint/60 p-3"><strong>Amazon DynamoDB</strong><br />players, scores, consents, links</div>
            </div>
            <div className="flex items-center text-stamp" aria-hidden="true">→</div>
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted">Process & serve</p>
              <div className="rounded-lg border border-forest/30 bg-mint/60 p-3"><strong>AWS Lambda</strong>: queue, score, delete raw video, consent checks</div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-forest/30 bg-mint/60 p-3"><strong>Amazon SageMaker AI</strong><br />measure drills</div>
                <div className="rounded-lg border border-stamp/30 bg-stamp-soft/60 p-3"><strong>Amazon Bedrock</strong><br />draft session plans</div>
              </div>
              <div className="rounded-lg border border-forest/30 bg-mint/60 p-3"><strong>Amazon CloudFront</strong>: coach dashboard and clips over HTTPS</div>
            </div>
          </div>
          <figcaption className="mt-5 text-[13px] text-muted">Proposed architecture. None of these services is deployed yet.</figcaption>
        </figure>
      </section>

      <section className="bg-paper-2/60">
        <div className="container-x py-20">
          <h2 className="text-2xl font-semibold sm:text-3xl">Each service and its job</h2>
          <div className="mt-8"><AwsServiceList /></div>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">How data flows</h2>
        <ol className="mt-8 grid gap-4 md:grid-cols-2">
          {flow.map(([t, d], i) => (
            <li key={t} className="card flex gap-4 p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest font-mono text-[13px] text-card">{i + 1}</span>
              <div><h3 className="font-semibold">{t}</h3><p className="mt-1 text-[15px] leading-relaxed text-ink-2">{d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-x grid gap-10 pb-20 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">Access and encryption</h2>
          <ul className="mt-6 space-y-3 text-[15.5px] leading-relaxed text-ink-2">
            <li><strong className="text-ink">In transit:</strong> all traffic uses HTTPS (TLS).</li>
            <li><strong className="text-ink">At rest:</strong> S3 objects and DynamoDB tables are encrypted at rest.</li>
            <li><strong className="text-ink">Raw video:</strong> deleted after measurement unless the academy keeps a specific clip.</li>
            <li><strong className="text-ink">Separation:</strong> every record carries an academy ID; queries are scoped to the signed-in user’s academy.</li>
            <li><strong className="text-ink">Roles:</strong> Cognito assigns coach, academy director, parent or invited scout; the API checks the role and consent on every request.</li>
            <li><strong className="text-ink">Least privilege:</strong> each Lambda function gets an IAM role with only the permissions it needs.</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold sm:text-3xl">What the AI model may and may not do</h2>
          <p className="mt-4 text-[15.5px] text-ink-2">In production, Pitchpath plans to measure drills with a tracking model on Amazon SageMaker AI and draft plans with a model on Amazon Bedrock. The demo on this site calls no model: measurements are pre-set sample values and plans come from simple rules.</p>
          <ul className="mt-5 space-y-2.5 text-[15px]">
            {aiDoes.map((x) => <li key={x} className="flex gap-2"><Check size={17} className="mt-0.5 shrink-0 text-ok" aria-hidden="true" />{x}</li>)}
            {aiDoesNot.map((x) => <li key={x} className="flex gap-2"><X size={17} className="mt-0.5 shrink-0 text-err" aria-hidden="true" />{x}</li>)}
          </ul>
        </div>
      </section>

      <section className="container-x pb-24">
        <h2 className="text-2xl font-semibold sm:text-3xl">Built versus planned</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {status.map(([t, items, tone]) => (
            <div key={t} className={`rounded-2xl border p-6 ${tone === 'ok' ? 'border-ok/30 bg-ok-soft/50' : tone === 'warn' ? 'border-gold/40 bg-gold-soft/50' : 'border-line bg-card'}`}>
              <h3 className="text-lg font-semibold">{t}</h3>
              <ul className="mt-3 space-y-2 text-[15px] text-ink-2">{items.map((x) => <li key={x}>• {x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[14px] text-muted">This public website is hosted on Vercel and is separate from the product architecture above. We do not claim any AWS partnership, credits or certification.</p>
      </section>
      <ClosingCta />
    </>
  )
}
