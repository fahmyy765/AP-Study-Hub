import { Link } from 'react-router-dom'

export default function SubjectCard({ theme }) {
  return (
    <Link
      to={`/${theme.key}`}
      className="group relative block overflow-hidden rounded-3xl p-[2px] shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2"
    >
      <div className={`rounded-3xl bg-gradient-to-br ${theme.gradient} p-[2px]`}>
        <div className="rounded-[1.4rem] bg-white p-7">
          <div className="flex items-center gap-4">
            <div
              className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${theme.gradient} text-3xl shadow-inner`}
            >
              {theme.emoji}
            </div>
            <div>
              <h3 className="font-display text-2xl font-extrabold text-slate-900">{theme.name}</h3>
              <p className="mt-0.5 text-sm text-slate-500">{theme.tagline}</p>
            </div>
          </div>

          <div
            className={`mt-6 inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-bold text-white shadow ${theme.button}`}
          >
            Start studying
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
