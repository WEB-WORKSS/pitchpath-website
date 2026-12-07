import { aiDoesNot, safeguards } from '../data/site.js'
import { ClosingCta, PageHero } from '../components/sections/Sections.jsx'
import { Icon } from '../components/ui/Icon.jsx'

const roles = [
  ['Coach', 'Record drills, correct results, add notes, use the Session Planner', 'Record consent or share a profile'],
  ['Academy director', 'Everything a coach can, plus record consents and approve sharing', 'Share a profile without parent consent'],
  ['Parent or guardian', 'See their own child’s profile, if the academy turns this on; give or withdraw consent', 'See other children or edit results'],
  ['Invited scout (later)', 'View one shared profile by private link until it expires', 'Search, download or see unshared players'],
]

export default function Security() {
  return (
    <>
      <PageHero eyebrow="Safety & security" title="How Pitchpath is designed to protect young players">
        Pitchpath handles video and performance data about children. These are the safeguards we are building in, and an honest account of what exists today.
      </PageHero>

      <section className="container-x py-16">
        <div className="rounded-2xl border border-gold/50 bg-gold-soft/60 p-6 text-[15.5px] leading-relaxed">
          <strong>Current status:</strong> Pitchpath is in development. No real player data or video is processed yet. The live demo runs entirely in your browser on fictional sample data, and nothing in it is sent to a server. Pitchpath holds no security certification today.
        </div>
      </section>

      <section className="container-x pb-16">
        <h2 className="h-section">Design commitments</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {safeguards.map((s) => (
            <div key={s.title} className="card p-6"><Icon name={s.icon} size={21} className="text-stamp" /><h3 className="mt-3 text-lg font-semibold">{s.title}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{s.text}</p></div>
          ))}
        </div>
      </section>

      <section className="bg-paper-2/60">
        <div className="container-x grid gap-12 py-20 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">Data handling</h2>
            <ul className="mt-6 space-y-3 text-[15.5px] leading-relaxed text-ink-2">
              <li><strong className="text-ink">Consent first:</strong> no drill is recorded for a player until a parent or guardian’s consent is recorded by the academy.</li>
              <li><strong className="text-ink">What we’ll store:</strong> player name, age group and position, drill results and scores, coach notes, consent records and clips the academy chooses to keep.</li>
              <li><strong className="text-ink">Raw video deleted:</strong> drill videos are deleted after measurement unless the academy keeps a specific clip.</li>
              <li><strong className="text-ink">Private by default:</strong> profiles are visible only inside the academy. There are no public rankings or leaderboards of children.</li>
              <li><strong className="text-ink">No training on children’s video:</strong> player video is not used to train models without separate, explicit consent.</li>
              <li><strong className="text-ink">Deletion:</strong> a parent can ask for a child’s data to be deleted, and it will be.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-semibold sm:text-3xl">How AI is constrained</h2>
            <ul className="mt-6 space-y-3 text-[15.5px] leading-relaxed text-ink-2">
              {aiDoesNot.map((x) => <li key={x}>• {x}</li>)}
              <li>• The planning model only sees measured scores for one squad, never video, names or other academies’ data.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="text-2xl font-semibold sm:text-3xl">Access roles</h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-left text-[15px]">
            <thead><tr className="border-b border-line bg-paper-2/60"><th scope="col" className="px-5 py-3">Role</th><th scope="col" className="px-5 py-3">Can</th><th scope="col" className="px-5 py-3">Cannot</th></tr></thead>
            <tbody>
              {roles.map(([r, c, n]) => <tr key={r} className="border-b border-line last:border-0"><th scope="row" className="px-5 py-3.5 font-semibold">{r}</th><td className="px-5 py-3.5 text-ink-2">{c}</td><td className="px-5 py-3.5 text-ink-2">{n}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[14px] text-muted">Roles and consent checks are planned to be enforced on the server. In the demo they are simulated in the browser.</p>

        <h2 className="mt-16 text-2xl font-semibold sm:text-3xl">Audit trail</h2>
        <p className="mt-4 max-w-3xl text-[15.5px] leading-relaxed text-ink-2">Every corrected result, confirmed clip, consent change and shared link records who did it and when. The log is append-only for users; nobody can edit past entries. You can see a working version in the <a className="link" href="/demo/activity">demo activity log</a>.</p>

        <h2 className="mt-16 text-2xl font-semibold sm:text-3xl">What is and isn’t built yet</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-ok/30 bg-ok-soft/50 p-6"><h3 className="font-semibold">Built</h3><ul className="mt-2 space-y-1.5 text-[15px] text-ink-2"><li>• Website over HTTPS with security headers</li><li>• Contact form with server-side validation and spam protection</li><li>• Browser-only demo: roles, consent gating and activity log on sample data</li></ul></div>
          <div className="rounded-2xl border border-gold/40 bg-gold-soft/50 p-6"><h3 className="font-semibold">Not built yet</h3><ul className="mt-2 space-y-1.5 text-[15px] text-ink-2"><li>• Server-side roles, consent records and activity storage</li><li>• Video deletion and data deletion workflows</li><li>• Safeguarding policy review with pilot academies</li></ul></div>
        </div>
        <p className="mt-8 text-[15px]">Safety or security questions, or a report? Email <a className="link" href="mailto:hameedah@pitchpath.space">hameedah@pitchpath.space</a>.</p>
      </section>
      <ClosingCta />
    </>
  )
}
