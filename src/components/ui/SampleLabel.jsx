export function SampleLabel({ children = 'Sample data', className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border border-dashed border-stamp/60 bg-stamp-soft/70 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-stamp ${className}`}>
      {children}
    </span>
  )
}
