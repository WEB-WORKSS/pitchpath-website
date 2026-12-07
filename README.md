# Pitchpath — company website

Official website of **Pitchpath** (https://www.pitchpath.space): phone-video player development software for youth football academies. Includes the marketing site, an interactive browser-only demo on sample data (`/demo`), legal pages and a contact form handler.

Stack: Vite 8, React 19, JavaScript, Tailwind CSS 4, Lucide icons, React Router 7. Every route is prerendered to static HTML at build time, so content is crawlable without JavaScript.

## Quick start
```bash
npm install
npm run dev          # http://localhost:5173
npm test             # demo scoring and planning tests
npm run build        # client build + SSR build + prerender into dist/
npm run preview
node scripts/check-links.js https://www.pitchpath.space   # live link check
node scripts/make-assets.js                               # regenerate favicons, logo PNG, OG image
```
Requires Node.js 22+.

## Routes
`/`, `/product`, `/how-it-works`, `/solutions` (`#academies`, `#schools`, `#leagues`, `#scouts`), `/technology`, `/security`, `/pricing`, `/about` (`#team`), `/contact` (`?plan=squad|academy|league`), `/privacy`, `/terms`, `/demo`, `/demo/players`, `/demo/players/:id`, `/demo/testing-day`, `/demo/planner`, `/demo/activity`. Anything else serves the branded `404.html` with status 404.

## Environment variables
| Variable | Where | Purpose |
| --- | --- | --- |
| `VITE_FORM_ENDPOINT` | build (public) | Where the form POSTs. `/api/contact` on Vercel. If empty, the form opens a pre-filled email to hameedah@pitchpath.space and says so. |
| `CONTACT_FORWARD_URL` | server only | Where `api/contact.js` forwards validated leads, e.g. `https://formsubmit.co/ajax/hameedah@pitchpath.space`. |
| `ALLOWED_ORIGINS` | server only | Comma-separated origins allowed to call `/api/contact`. |

No secrets live in frontend code. `VITE_` values are public.

## Contact form
`src/pages/Contact.jsx` validates in the browser (required fields, email format, 1,000-character limit, consent checkbox, hidden honeypot) and POSTs JSON to `/api/contact`. `api/contact.js` (a Vercel serverless function) re-validates, checks the origin, drops honeypot submissions, forwards to `CONTACT_FORWARD_URL` and returns `{ok:true}` **only** if the forward succeeded. Otherwise the visitor sees an error with a mailto fallback.

FormSubmit needs a one-time activation: the first real submission sends an activation email to hameedah@pitchpath.space, and you must click the link in it.

## Demo
- Sample data: `src/data/demo/players.js`: fictional “Northfield Youth Academy”, 24 players `DEMO-P101…P124` in U11–U17, six drills over Sep–Nov 2026, generated with a seeded PRNG so it is identical on every load. Three players have no parental consent, and five latest results are flagged or unavailable.
- Logic: `src/lib/scoring.js` (drill results → 0–100 skill scores against demo reference values per age group; age-group medians; squad averages; session planner ranking weakest and falling skills), `src/lib/demoStore.jsx` (localStorage state, simulated roles coach/director/parent, consent gating, activity log, simulated December testing day, reset).
- Flagged or missing results are never estimated: they show “check clip” or “unavailable” and are left out of scores.
- Video measurement is simulated with pre-set sample values. No model is called.

## Deploy (current: Vercel)
Vercel project `pitchpath`, connected to this GitHub repo: pushes to `main` deploy to production. Domains: `www.pitchpath.space` (primary) and `pitchpath.space` (308 → www). DNS lives in Cloudflare (DNS-only): `A pitchpath.space 76.76.21.21`, `CNAME www cname.vercel-dns.com`, plus Email Routing MX and SPF. `vercel.json` sets clean URLs, HSTS, CSP and other security headers.

**Alternatives:** AWS Amplify Hosting (build `npm run build`, output `dist`, add a 404 rewrite to `/404.html`; port `api/contact.js` to a Lambda function URL) or S3 + CloudFront.

## Structure
```
api/contact.js          serverless form handler
src/data/site.js        single source of truth: company, team, modules, pricing, FAQ, AWS
src/data/demo/          fictional sample dataset
src/lib/                scoring, demo store, SEO, forms
src/components/         layout/, sections/, ui/
src/pages/              site pages, demo/ screens
scripts/                prerender, logic tests, link check, asset generation
docs/                   activate-readiness, test-evidence, deployment-checklist
public/                 favicons, manifest, robots.txt, sitemap.xml, assets/
```
