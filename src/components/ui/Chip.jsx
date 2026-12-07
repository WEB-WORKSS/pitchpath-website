const tones = {
  ok: 'bg-ok-soft text-ok',
  'ok-soft': 'bg-mint text-forest',
  err: 'bg-err-soft text-err',
  warn: 'bg-warn-soft text-warn',
  info: 'bg-info-soft text-info',
  neutral: 'bg-paper-2 text-ink-2',
  stamp: 'bg-stamp-soft text-stamp',
}
export function Chip({ tone = 'neutral', className = '', children }) {
  return <span className={`chip ${tones[tone]} ${className}`}>{children}</span>
}
