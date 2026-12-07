# Test evidence — Pitchpath website

All tests were run on 7 December 2026. Screenshot: `docs/screenshots/live-home.jpg`.

## Build
`npm run build`: client build, SSR build and prerender OK. 41 HTML files (16 pages + 24 demo player pages + 404).

## Demo logic (`npm test`, Node): 9/9 passed
| Input changed | Expected | Observed |
| --- | --- | --- |
| Sample data | 24 players `DEMO-P…`, 3 without consent | As expected |
| Player without consent | No results recorded, no scores | All results `no-consent`, all scores null |
| 10 m sprint 2.0 s vs 2.3 s (U13) | Faster scores higher; clamped 0–100 | As expected |
| Flagged DEMO-P107 30 m sprint; unavailable DEMO-P103 slalom | Never scored or estimated; skill score unavailable | Speed and Dribbling null |
| Latest month issues | 5 flagged or unavailable results | 5 |
| U13 plan | First touch leads because it dropped | "U13 first touch averages 36, down 25 from last month." |
| Confirm DEMO-P107 flag | Speed score returns | As expected |
| All U15 passing set to 10/10 | Squad passing average rises to 100 | As expected |
| Simulated December testing day | Plan is rebuilt from the new month | All plan keys end in 2026-12 |

## Demo in the browser (local dev, in-app browser)
| Step | Expected | Observed |
| --- | --- | --- |
| Open /demo/players/DEMO-P107, "Confirm after review" | Flag cleared, Speed score shown | Speed 40 (+2) |
| /demo/testing-day, run U13 | December results appear, low-confidence flagged ⚑ | DEMO-P107 row filled, one ⚑ result |
| /demo/planner after testing day | Plan changes with new data | Priority 1 changed to Passing |
| Console errors | None | None |
| Mobile 375 px, /demo/players | No horizontal overflow | scrollWidth 375 |

## Contact form (live, https://www.pitchpath.space/api/contact)
| Input | Expected | Observed |
| --- | --- | --- |
| Empty body | 400 with field list | `{"ok":false,"error":"Please provide: full name, valid email, company, role, player count, use case, consent"}` |
| Origin https://evil.example | 403 | `{"ok":false,"error":"Origin not allowed"}` |
| Honeypot `website` filled | Accepted silently, nothing forwarded | `{"ok":true}` |
| Real submission arrives in inbox | Email received | **Not yet tested.** Needs Cloudflare Email Routing for hameedah@pitchpath.space and the FormSubmit activation click |

## Live site checks
- `node scripts/check-links.js https://www.pitchpath.space`: 47 URLs, all 200; unknown path → 404 with branded page.
- `https://pitchpath.space` → 308 → `https://www.pitchpath.space/`.
- Headers on /technology: HSTS (2 years, preload), CSP, X-Frame-Options DENY.
- Per-page `<title>` in static HTML ("Technology — How we use Amazon Web Services | Pitchpath").
- Bundle grep: no forward URL or secret in `dist/assets/*.js`.
