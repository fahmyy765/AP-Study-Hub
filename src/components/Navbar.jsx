import { Link, NavLink } from 'react-router-dom'
import AuthMenu from './AuthMenu.jsx'
import Logo from './Logo.jsx'
import { useProgress } from '../gamification/ProgressContext.jsx'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/biology', label: '🧬 Biology' },
  { to: '/chemistry', label: '⚗️ Chemistry' },
]

export default function Navbar() {
  const { liveStreak } = useProgress()
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-extrabold">
          <Logo size={36} />
          <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-orange-600 bg-clip-text text-transparent">
            AP Study Hub
          </span>
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                [
                  'rounded-full px-3 py-1.5 text-sm font-semibold transition-colors',
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}

          <Link
            to="/achievements"
            title="Streak & achievements"
            className={[
              'flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-bold transition-colors',
              liveStreak > 0 ? 'bg-amber-100 text-amber-700 hover:bg-amber-200' : 'text-slate-600 hover:bg-slate-100',
            ].join(' ')}
          >
            {liveStreak > 0 ? `🔥 ${liveStreak}` : '🏆'}
          </Link>

          <span className="mx-1 hidden h-5 w-px bg-slate-200 sm:block" aria-hidden />
          <AuthMenu />
        </div>
      </nav>
    </header>
  )
}
