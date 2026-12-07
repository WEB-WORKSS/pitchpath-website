export function SectionHeader({ eyebrow, title, children, center = false, as: H = 'h2', id }) {
  return (
    <div className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <H id={id} className="h-section">{title}</H>
      {children && <div className="lede mt-4">{children}</div>}
    </div>
  )
}
