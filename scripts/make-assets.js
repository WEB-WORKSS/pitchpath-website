// Generates favicon PNGs, logo and the 1200×630 Open Graph image from SVG.
import fs from 'node:fs'
import { Resvg } from '@resvg/resvg-js'

const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0E6A3B"/><path d="M0 26h40" stroke="#22A559" stroke-width="1.5"/><path d="M8 30 L16 22 L23 25 L30 13" stroke="#C8F04A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="8" cy="30" r="2.4" fill="#FCFDFA"/><circle cx="16" cy="22" r="2.4" fill="#FCFDFA"/><circle cx="23" cy="25" r="2.4" fill="#FCFDFA"/><circle cx="30.5" cy="11.5" r="4.6" fill="#FCFDFA" stroke="#0C1A13" stroke-width="1.2"/><path d="m30.5 9.2 1.9 1.4-.7 2.2h-2.4l-.7-2.2Z" fill="#0C1A13"/></svg>`
const inner = mark.replace(/^<svg[^>]*>/, '').replace('</svg>', '')

const png = (svg, w, out) => fs.writeFileSync(out, new Resvg(svg, { fitTo: { mode: 'width', value: w }, font: { loadSystemFonts: true } }).render().asPng())

fs.writeFileSync('public/favicon.svg', mark)
fs.writeFileSync('public/assets/logo-mark.svg', mark)
png(mark, 32, 'public/favicon-32.png')
png(mark, 180, 'public/apple-touch-icon.png')
png(mark, 192, 'public/icon-192.png')
png(mark, 512, 'public/icon-512.png')
png(mark, 512, 'public/assets/logo.png')

const wordmark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 48"><g transform="translate(4 4)">${inner}</g><text x="54" y="34" font-family="Helvetica Neue, Arial, sans-serif" font-size="28" font-weight="700" letter-spacing="-1" fill="#0C1A13">Pitchpath</text></svg>`
fs.writeFileSync('public/assets/logo.svg', wordmark)

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#F3F6F0"/>
<g transform="translate(760 0)"><rect width="440" height="630" fill="#1F8F4E"/>${Array.from({ length: 11 }, (_, i) => `<rect x="${i * 40}" width="20" height="630" fill="#22A559"/>`).join('')}
<path d="M60 520 L160 400 L250 440 L360 230" stroke="#C8F04A" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="60" cy="520" r="14" fill="#FCFDFA"/><circle cx="160" cy="400" r="14" fill="#FCFDFA"/><circle cx="250" cy="440" r="14" fill="#FCFDFA"/><circle cx="360" cy="215" r="28" fill="#FCFDFA" stroke="#0C1A13" stroke-width="4"/></g>
<g transform="translate(80 80) scale(1.6)">${inner}</g>
<text x="160" y="125" font-family="Helvetica Neue, Arial, sans-serif" font-size="44" font-weight="700" letter-spacing="-1.5" fill="#0C1A13">Pitchpath</text>
<text x="80" y="270" font-family="Helvetica Neue, Arial, sans-serif" font-size="58" font-weight="700" letter-spacing="-2" fill="#0C1A13">Measure every player.</text>
<text x="80" y="342" font-family="Helvetica Neue, Arial, sans-serif" font-size="58" font-weight="700" letter-spacing="-2" fill="#0E6A3B">With the phone you have.</text>
<text x="80" y="415" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" fill="#34463C">Drill Capture · Player Progress · Session Planner</text>
<rect x="80" y="490" width="470" height="56" rx="28" fill="#0E6A3B"/>
<text x="315" y="526" text-anchor="middle" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" fill="#FCFDFA">Early access open · pitchpath.space</text>
</svg>`
png(og, 1200, 'public/assets/og-image.png')
console.log('assets written')
