import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { applyMeta } from '../../lib/seo.js'
import { Header } from './Header.jsx'
import { Footer } from './Footer.jsx'

export function useRouteEffects() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    applyMeta(pathname)
  }, [pathname])
  useEffect(() => {
    if (hash) {
      // Wait a frame so the target page has rendered, then scroll to the anchor.
      const id = decodeURIComponent(hash.slice(1))
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 30)
      return () => clearTimeout(t)
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
}

export function Layout() {
  useRouteEffects()
  return (
    <>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
