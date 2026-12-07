import {
  BadgeCheck, Ban, CalendarCheck, Cpu, Database, EyeOff, Inbox, LayoutDashboard, Link2, Lock, School, Search, ShieldCheck,
  Smartphone, Sparkles, Timer, Trash2, TrendingUp, Trophy, UserCheck, Users, Video,
} from 'lucide-react'

const map = {
  BadgeCheck, Ban, CalendarCheck, Cpu, Database, EyeOff, Inbox, LayoutDashboard, Link2, Lock, School, Search, ShieldCheck,
  Smartphone, Sparkles, Timer, Trash2, TrendingUp, Trophy, UserCheck, Users, Video,
}

export function Icon({ name, ...props }) {
  const C = map[name] || Sparkles
  return <C aria-hidden="true" {...props} />
}
