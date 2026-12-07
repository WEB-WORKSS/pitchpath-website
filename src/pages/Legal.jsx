import { company } from '../data/site.js'
import { PageHero } from '../components/sections/Sections.jsx'

function Doc({ title, updated, children }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title}><p className="text-[15px]">Last updated: {updated}</p></PageHero>
      <article className="container-x max-w-3xl py-14 text-[16px] leading-relaxed text-ink-2 [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </article>
    </>
  )
}

const mail = <a className="link" href={`mailto:${company.email}`}>{company.email}</a>

export function Privacy() {
  return (
    <Doc title="Privacy Policy" updated="7 December 2026">
      <p>This policy explains what information {company.name} (“we”, “us”) collects through {company.domain} (the “site”), why, and what choices you have. {company.name} is in development and does not yet process any real player data or video.</p>
      <h2>What we collect</h2>
      <ul>
        <li><strong>Contact and early-access requests.</strong> When you submit the contact form we receive your name, email, organisation, role, number of players, use case, plan of interest, your message and the page you sent it from. If you email us, we receive your email and its contents.</li>
        <li><strong>Technical data.</strong> Our hosting provider processes standard request data (such as IP address, browser type and the pages requested) to deliver the site and keep it secure. We do not use advertising or analytics cookies.</li>
        <li><strong>Demo data in your browser.</strong> The live demo stores your changes in your browser’s local storage only. It is never sent to us. You can clear it with “Reset demo data” or by clearing your browser storage.</li>
      </ul>
      <h2>Why we use it</h2>
      <ul>
        <li>To reply to your request, arrange a call and discuss a possible pilot.</li>
        <li>To operate, secure and improve the site.</li>
      </ul>
      <p>We rely on your consent (the checkbox on the form) and our legitimate interest in responding to business enquiries. We do not sell your information or use it for unrelated marketing.</p>
      <h2>Who processes it</h2>
      <ul>
        <li><strong>Vercel</strong> hosts the site and runs the form handler.</li>
        <li><strong>FormSubmit</strong> relays form submissions to our email inbox.</li>
        <li><strong>Cloudflare</strong> provides DNS and routes email sent to our domain.</li>
        <li><strong>Our email provider</strong> stores the messages we receive.</li>
      </ul>
      <p>These providers may process data outside Nigeria. They act on our instructions to provide their services.</p>
      <h2>How long we keep it</h2>
      <p>We keep enquiries for as long as needed to follow up and for up to 24 months after our last contact, unless you ask us to delete them sooner or a longer period is required by law.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct or delete the information we hold about you, object to its use or withdraw consent at any time by emailing {mail}. You may also have the right to complain to a data protection authority, such as the Nigeria Data Protection Commission.</p>
      <h2>Security</h2>
      <p>The site is served only over HTTPS. Access to enquiries is limited to the founding team.</p>
      <h2>Children</h2>
      <p>The site is intended for adults: academy staff, coaches, parents and partners. It is not directed at children, and the contact form should not be used to send information about a child. When the product launches, it will record a child’s data only after a parent or guardian’s consent is recorded by their academy.</p>
      <h2>Changes</h2>
      <p>We will update this page if our practices change and revise the date above.</p>
      <h2>Contact</h2>
      <p>Questions about privacy: {mail}.</p>
    </Doc>
  )
}

export function Terms() {
  return (
    <Doc title="Terms of Service" updated="7 December 2026">
      <p>These terms govern your use of {company.domain} (the “site”), including the live demo, and any early-access discussions with {company.name}. By using the site you agree to them.</p>
      <h2>About Pitchpath</h2>
      <p>{company.name} is software in development that helps youth football academies measure drills from phone video, track player progress and plan training. It is not yet generally available. {company.name} is not affiliated with or endorsed by the Nigeria Football Federation (NFF), FIFA or any club, and does not broker trials, transfers or agent contracts.</p>
      <h2>Use of the site</h2>
      <ul>
        <li>You may use the site and demo for evaluating {company.name}.</li>
        <li>You must not attempt to disrupt the site, access it by automated means that place undue load on it, probe it for vulnerabilities without permission, or submit unlawful, false or harmful content through the form.</li>
      </ul>
      <h2>The demo</h2>
      <p>The demo runs in your browser on fictional sample data. All players, results and consents in it are fictional, and video measurement is simulated. Do not enter real children’s names or data into it.</p>
      <h2>Not a talent assessment</h2>
      <p>Scores on the site and in the product describe specific drill results against demo or reference values. They are not an overall rating of a player, a prediction of a career or a promise of any opportunity. Information about football regulations is general and may change.</p>
      <h2>Early access and pilots</h2>
      <p>Any pilot or paid service will be governed by a separate written agreement. Prices shown on the site are proposed, in USD, exclude taxes and are not an offer.</p>
      <h2>Intellectual property</h2>
      <p>The site, its content, the {company.name} name and logo belong to {company.name}. You may not copy or reuse them except as allowed by law.</p>
      <h2>Third-party links</h2>
      <p>The site links to third-party sources for information. We are not responsible for their content.</p>
      <h2>Disclaimers</h2>
      <p>The site and demo are provided “as is” without warranties of any kind, to the extent permitted by law.</p>
      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, {company.name} is not liable for indirect or consequential losses arising from use of the site or demo.</p>
      <h2>Changes</h2>
      <p>We may update these terms and will revise the date above when we do.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: {mail}.</p>
    </Doc>
  )
}
