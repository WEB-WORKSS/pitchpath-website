import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, PlayCircle, X } from 'lucide-react'
import { nav } from '../../data/site.js'
import { Logo } from '../ui/Logo.jsx'
import { Button } from '../ui/Button.jsx'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const linkCls = ({ isActive }) =>
    `whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] transition-colors ${isActive ? 'text-forest font-medium' : 'text-ink-2 hover:text-ink'}`

  return (
    <header className={`sticky top-0 z-40 border-b transition-colors ${scrolled || open ? 'border-line bg-paper/95 backdrop-blur' : 'border-transparent bg-paper/70 backdrop-blur-sm'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-card">
        Skip to content
      </a>
      <div className="container-x flex h-[68px] items-center justify-between gap-4">
        <Link to="/" aria-label="Pitchpath home" className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center xl:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls} end>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <Link to="/demo" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[14.5px] font-medium text-stamp hover:bg-stamp-soft">
            <PlayCircle size={17} /> Live demo
          </Link>
          <Button to="/contact" size="sm" className="whitespace-nowrap">Request early access</Button>
        </div>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper xl:hidden">
          <div className="container-x flex flex-col py-3">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className="border-b border-line/60 py-3 text-[16px] text-ink" end>
                {n.label}
              </NavLink>
            ))}
            <Link to="/demo" className="flex items-center gap-2 border-b border-line/60 py-3 text-[16px] font-medium text-stamp">
              <PlayCircle size={18} /> Live demo
            </Link>
            <Button to="/contact" className="mt-4 mb-2">Request early access</Button>
          </div>
        </nav>
      )}
    </header>
  )
}
