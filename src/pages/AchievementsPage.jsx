import { Link } from 'react-router-dom'
import { useProgress } from '../gamification/ProgressContext.jsx'

export default function AchievementsPage() {
  const { summary, liveStreak, streak, badges, badgeDefs } = useProgress()
  const unlocked = badges.length

  const stats = [
    { label: 'Quizzes', value: summary.quiz },
    { label: 'Flashcard decks', value: summary.deck },
    { label: 'Practice exams', value: summary.exam },
    { label: 'Days studied', value: summary.activeDays },
  ]

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-400 via-teal-400 to-orange-400">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
          <Link to="/" className="inline-flex items-center gap-1 text-sm font-semibold text-white/90 hover:text-white">
            ← Home
          </Link>
          <h1 className="mt-3 font-display text-3xl font-extrabold text-white drop-shadow-sm sm:text-4xl">
            🏆 Your Achievements
          </h1>
          <p className="mt-2 text-white/90">Keep your streak alive and collect every badge.</p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* Streak + stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-wide text-amber-600">Current streak</p>
            <p className="mt-1 font-display text-5xl font-extrabold text-amber-700">🔥 {liveStreak}</p>
            <p className="mt-1 text-sm text-amber-700/80">Longest: {streak.longest} day{streak.longest === 1 ? '' : 's'}</p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-slate-400">Badges earned</p>
            <p className="mt-1 font-display text-5xl font-extrabold text-slate-900">
              {unlocked}
              <span className="text-2xl text-slate-400"> / {badgeDefs.length}</span>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-display text-2xl font-extrabold text-slate-900">{s.value}</p>
                  <p className="text-xs font-semibold text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Badge grid */}
        <h2 className="mb-4 mt-8 font-display text-xl font-bold text-slate-900">Badges</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {badgeDefs.map((b) => {
            const earned = badges.includes(b.id)
            return (
              <div
                key={b.id}
                className={[
                  'rounded-2xl border p-5 text-center shadow-sm transition-all',
                  earned ? 'border-amber-200 bg-white' : 'border-slate-200 bg-slate-50',
                ].join(' ')}
              >
                <div className={`text-4xl ${earned ? '' : 'opacity-30 grayscale'}`}>{earned ? b.icon : '🔒'}</div>
                <p className={`mt-2 font-display font-bold ${earned ? 'text-slate-900' : 'text-slate-400'}`}>{b.title}</p>
                <p className={`mt-0.5 text-xs ${earned ? 'text-slate-500' : 'text-slate-400'}`}>{b.desc}</p>
              </div>
            )
          })}
        </div>

        <p className="mt-6 text-center text-xs text-slate-400">
          Progress is saved in this browser. Sign-in sync is coming soon.
        </p>
      </div>
    </div>
  )
}
