import { Button } from '../components/ui/Button.jsx'
import { LogoMark } from '../components/ui/Logo.jsx'

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <div className="relative">
        <LogoMark size={64} />
        <span className="stamp-in absolute -right-16 -top-4 rounded-md border-2 border-stamp px-2 py-0.5 font-mono text-[13px] font-semibold text-stamp">404 · NOT FOUND</span>
      </div>
      <h1 className="mt-8 text-4xl font-semibold">This page isn’t on file.</h1>
      <p className="lede mt-3 max-w-md">The address may be mistyped, or the page has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/demo" variant="secondary">Explore the live demo</Button>
      </div>
    </section>
  )
}
