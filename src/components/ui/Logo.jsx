// Pitchpath mark: a rising path of three points across a pitch, ending in a ball.
export function LogoMark({ size = 32, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="10" fill="#0E6A3B" />
      <path d="M0 26h40" stroke="#22A559" strokeWidth="1.5" />
      <path d="M8 30 L16 22 L23 25 L30 13" stroke="#C8F04A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="30" r="2.4" fill="#FCFDFA" />
      <circle cx="16" cy="22" r="2.4" fill="#FCFDFA" />
      <circle cx="23" cy="25" r="2.4" fill="#FCFDFA" />
      <circle cx="30.5" cy="11.5" r="4.6" fill="#FCFDFA" stroke="#0C1A13" strokeWidth="1.2" />
      <path d="m30.5 9.2 1.9 1.4-.7 2.2h-2.4l-.7-2.2Z" fill="#0C1A13" />
    </svg>
  )
}

export function Logo({ className = '', light = false }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className={`font-display text-[22px] font-bold tracking-[-0.03em] ${light ? 'text-card' : 'text-ink'}`}>Pitchpath</span>
    </span>
  )
}
