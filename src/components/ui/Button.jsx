import { Link } from 'react-router-dom'

const styles = {
  primary: 'bg-forest text-card hover:bg-forest-2 shadow-[0_1px_0_rgba(0,0,0,.1),0_8px_20px_-10px_rgba(19,78,58,.7)]',
  secondary: 'bg-card text-ink border border-line hover:border-ink/40',
  stamp: 'bg-stamp text-white hover:bg-[#ad431a]',
  ghost: 'text-ink hover:bg-paper-2',
  light: 'bg-card text-forest hover:bg-white',
  outlineLight: 'border border-card/40 text-card hover:bg-card/10',
}

export function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const sz = size === 'sm' ? 'px-3.5 py-2 text-sm' : size === 'lg' ? 'px-6 py-3.5 text-[16px]' : 'px-5 py-3 text-[15px]'
  const cls = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed ${sz} ${styles[variant]} ${className}`
  if (to) return <Link to={to} className={cls} {...rest}>{children}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{children}</a>
  return <button className={cls} {...rest}>{children}</button>
}
