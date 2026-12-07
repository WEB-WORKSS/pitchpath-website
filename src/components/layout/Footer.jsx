import { Link } from 'react-router-dom'
import { company, footerColumns } from '../../data/site.js'
import { Logo } from '../ui/Logo.jsx'

export function Footer() {
  return (
    <footer className="bg-ink text-card/80">
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Link to="/" aria-label="Pitchpath home"><Logo light /></Link>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed">{company.shortDescription}</p>
          <p className="mt-5 text-[15px]">
            <a className="text-card underline decoration-card/30 underline-offset-4 hover:decoration-card" href={`mailto:${company.email}`}>{company.email}</a>
          </p>
          {company.linkedin && (
            <p className="mt-2 text-[15px]">
              <a className="text-card underline decoration-card/30 underline-offset-4 hover:decoration-card" href={company.linkedin} rel="noopener noreferrer" target="_blank">
                {company.name} company page on LinkedIn
              </a>
            </p>
          )}
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-card/20 px-3 py-1 text-[13px]">
            <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" /> {company.status}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h2 className="font-sans text-[13px] font-semibold uppercase tracking-wider text-card">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[14.5px]">
                {col.links.map((l) => (
                  <li key={l.to}><Link className="hover:text-card" to={l.to}>{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-card/10">
        <div className="container-x flex flex-col gap-2 py-6 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {company.foundingYear} {company.name} · {company.domain}</p>
          <p>Not affiliated with or endorsed by the NFF, FIFA or any club.</p>
        </div>
      </div>
    </footer>
  )
}
