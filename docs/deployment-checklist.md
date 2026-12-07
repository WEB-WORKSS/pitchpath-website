# Deployment checklist

- [x] Vercel project `pitchpath` (team theabdulrazaqmail-1440), production deployment Ready
- [x] Connected to GitHub `WEB-WORKSS/pitchpath-website` (public): pushes to `main` deploy to production
- [x] Env vars (Production): `VITE_FORM_ENDPOINT=/api/contact`, `CONTACT_FORWARD_URL`, `ALLOWED_ORIGINS`
- [x] Domains: www.pitchpath.space (primary), pitchpath.space → 308 → www
- [x] Cloudflare zone active; DNS-only records: A @ 76.76.21.21, CNAME www cname.vercel-dns.com
- [x] Email Routing MX (route1/2/3.mx.cloudflare.net) and SPF TXT records added
- [x] HTTPS certificate issued by Vercel; HSTS, CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy headers
- [ ] Cloudflare dashboard → pitchpath.space → Email → Email Routing: enable, add destination inbox (verify it), create rule `hameedah@pitchpath.space` → destination
- [ ] Send one real test request from /contact, click the FormSubmit activation email, send again, confirm it arrives
- [ ] Enable 2FA on the Vercel account

Redeploy: push to `main`, or `vercel deploy --prod` from this folder.
